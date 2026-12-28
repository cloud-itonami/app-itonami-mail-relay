import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { handleEmail, type Env, type InboundMessage } from "../src/index.js";
import { parseEdn, toEdn, kw } from "../src/edn.js";
import { b64url, sha256Hex, type EnvelopeDescriptor } from "../src/seal.js";
import { objectKeys } from "../src/store.js";
import {
  buildOriginRegistryEdn,
  decryptSealedMail,
  generateX25519Keypair,
  planRegistration,
  verifyKvEntry,
  zeroBytes,
} from "../src/mailbox-ops.js";
import { runCli, type CliIo } from "../src/mailbox-cli.js";

const SUBJECT = "CONFIDENTIAL_SUBJECT_ALPACA_98765";
const BODY = "CONFIDENTIAL_BODY_CAPYBARA_43210";
const THIS_DIR = dirname(fileURLToPath(import.meta.url));
const CLI_PATH = join(THIS_DIR, "..", "src", "mailbox-cli.js");

function rawMessage(to: string, body = BODY): Uint8Array {
  const text = [
    "Authentication-Results: relay.itonami.cloud; spf=pass; dkim=pass; dmarc=pass",
    "From: Sender <sender@example.com>",
    "To: " + to,
    "Subject: " + SUBJECT,
    "Content-Type: text/plain; charset=utf-8",
    "",
    body,
    "",
  ].join("\r\n");
  return new TextEncoder().encode(text);
}

class FakeKV {
  map = new Map<string, string>();
  reads = 0;
  async get(k: string): Promise<string | null> {
    this.reads++;
    const v = this.map.get(k);
    return v === undefined ? null : v;
  }
  async put(k: string, v: string): Promise<void> {
    this.map.set(k, v);
  }
}

class FakeR2 {
  map = new Map<string, Uint8Array | string>();
  writes = 0;
  async head(k: string): Promise<object | null> {
    return this.map.has(k) ? {} : null;
  }
  async put(
    k: string,
    v: Uint8Array | string,
    opts?: { onlyIf?: { etagDoesNotMatch?: string } },
  ): Promise<null> {
    this.writes++;
    if (opts?.onlyIf?.etagDoesNotMatch === "*" && this.map.has(k)) return null;
    this.map.set(k, v);
    return null;
  }
}

function makeEnv(kv: FakeKV, r2: FakeR2): Env {
  return {
    RELAY_DIR: kv as unknown as KVNamespace,
    MAIL_BUCKET: r2 as unknown as R2Bucket,
    ALLOWED_INBOUND_DOMAINS: "email.awai.network",
    CANONICAL_MAIL_DOMAIN: "mail.itonami.cloud",
    MAX_MESSAGE_BYTES: "26214400",
  };
}

function makeMessage(to: string, raw: Uint8Array): InboundMessage & { rejected: string | null } {
  const stream = new ReadableStream<Uint8Array>({
    start(c) {
      c.enqueue(new Uint8Array(raw));
      c.close();
    },
  });
  return {
    from: "sender@example.com",
    to,
    rawSize: raw.length,
    raw: stream,
    rejected: null,
    setReject(reason: string) {
      this.rejected = reason;
    },
  };
}

function writeR2ObjectToDir(
  r2: FakeR2,
  inboxId: string,
  shortId: string,
  dir: string,
): { indexPath: string; envelope: { raw: EnvelopeDescriptor; parsed: EnvelopeDescriptor } } {
  const ks = objectKeys(inboxId, shortId);
  const envelopeJson = r2.map.get(ks.envelope) as string;
  assert.ok(envelopeJson, "envelope missing in R2");
  const envelope = JSON.parse(envelopeJson) as {
    raw: EnvelopeDescriptor;
    parsed: EnvelopeDescriptor;
  };
  mkdirSync(join(dir, "raw"), { recursive: true });
  mkdirSync(join(dir, "parsed"), { recursive: true });
  writeFileSync(join(dir, "envelope.json"), envelopeJson);
  for (let i = 0; i < envelope.raw["envelope/chunks"]; i++) {
    writeFileSync(join(dir, "raw", String(i)), r2.map.get(ks.raw + "/" + i) as Uint8Array);
  }
  for (let i = 0; i < envelope.parsed["envelope/chunks"]; i++) {
    writeFileSync(join(dir, "parsed", String(i)), r2.map.get(ks.parsed + "/" + i) as Uint8Array);
  }
  const indexPath = join(dir, "index.edn");
  writeFileSync(indexPath, r2.map.get(ks.index) as string);
  return { indexPath, envelope };
}

function memoryIo(stdinText = ""): { io: CliIo; out: () => string } {
  let buf = "";
  return {
    io: {
      stdout(t) {
        buf += t;
      },
      stderr(t) {
        buf += t;
      },
      readStdin() {
        return Buffer.from(stdinText, "utf8");
      },
      isStdinTty() {
        return false;
      },
    },
    out: () => buf,
  };
}

test("toEdn quotes non-keyword string map keys and round-trips origin registry", () => {
  const edn = buildOriginRegistryEdn([
    {
      inboxId: "inbox_awai_inbound",
      root: "did:key:z6LSInboundTest",
      origin: "email.awai.network",
      state: "active",
      openedAt: 1798490000000,
    },
    {
      inboxId: "inbox_awai_j",
      root: "did:key:z6LSJTest",
      origin: "email.awai.network",
      state: "active",
      openedAt: 1798490000001,
    },
  ]);
  assert.ok(edn.includes('{"inbox_awai_inbound"'));
  assert.ok(edn.includes('"inbox_awai_j"'));
  const parsed = parseEdn(edn) as Record<string, Record<string, Record<string, unknown>>>;
  assert.equal(parsed[":mail-relay/accounts"]["inbox_awai_inbound"][":mail-relay.account/state"], ":active");
  assert.equal(parsed[":mail-relay/accounts"]["inbox_awai_j"][":mail-relay.account/id"], "inbox_awai_j");
  assert.equal(toEdn({ plain: kw("ok") }), '{"plain" :ok}');
});

test("planRegistration generates exact EDN accepted by handleEmail for inbound and j", async () => {
  const kpInbound = await generateX25519Keypair();
  const kpJ = await generateX25519Keypair();
  try {
    const plan = await planRegistration(
      [
        {
          address: "inbound@email.awai.network",
          inboxId: "inbox_awai_inbound",
          recipientPubB64url: kpInbound.pubB64url,
          recipientId: kpInbound.didKey,
        },
        {
          address: "j@email.awai.network",
          inboxId: "inbox_awai_j",
          recipientPubB64url: kpJ.pubB64url,
          recipientId: kpJ.didKey,
        },
      ],
      { origin: "email.awai.network", canonicalDomain: "mail.itonami.cloud", openedAt: 1798490000000 },
    );

    assert.equal(plan.entries.length, 5);
    const kv = new FakeKV();
    const r2 = new FakeR2();
    for (const entry of plan.entries) {
      const check = await verifyKvEntry(entry.key, entry.value);
      assert.equal(check.ok, true, `${entry.key}: ${check.errors.join(",")}`);
      await kv.put(entry.key, entry.value);
    }
    assert.ok(kv.map.has("address:inbound@mail.itonami.cloud"));
    assert.ok(kv.map.has("address:j@mail.itonami.cloud"));
    assert.ok(kv.map.has("inbox:inbox_awai_inbound"));
    assert.ok(kv.map.has("inbox:inbox_awai_j"));
    assert.ok(kv.map.has("origin:email.awai.network"));

    const env = makeEnv(kv, r2);
    const rawIn = rawMessage("inbound@email.awai.network");
    const msgIn = makeMessage("inbound@email.awai.network", rawIn);
    await handleEmail(msgIn, env);
    assert.equal(msgIn.rejected, null);

    const rawJ = rawMessage("j@email.awai.network");
    const msgJ = makeMessage("j@email.awai.network", rawJ);
    await handleEmail(msgJ, env);
    assert.equal(msgJ.rejected, null);

    // Unregistered address still rejects with zero additional R2 writes
    const writesBefore = r2.writes;
    const msgUnknown = makeMessage("unregistered@email.awai.network", rawMessage("unregistered@email.awai.network"));
    await handleEmail(msgUnknown, env);
    assert.equal(msgUnknown.rejected, "unknown-address");
    assert.equal(r2.writes, writesBefore);

    // Cross-key decrypt must fail
    const shortIdIn = (await sha256Hex(rawIn)).slice(0, 16);
    const tmp = mkdtempSync(join(tmpdir(), "awai-crosskey-"));
    try {
      const { indexPath } = writeR2ObjectToDir(r2, "inbox_awai_inbound", shortIdIn, tmp);
      const res = spawnSync(
        process.execPath,
        [CLI_PATH, "decrypt", "--dir", tmp, "--index", indexPath, "--key-stdin"],
        { input: b64url(kpJ.pkcs8) + "\n", encoding: "utf8" },
      );
      assert.equal(res.status, 1);
      const parsedOut = JSON.parse(res.stdout) as { ok: boolean };
      assert.equal(parsedOut.ok, false);
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }

    // Closed account in origin registry rejects with account-closed
    const closedOrigin = buildOriginRegistryEdn([
      {
        inboxId: "inbox_awai_inbound",
        root: kpInbound.didKey,
        origin: "email.awai.network",
        state: "closed",
        openedAt: 1798490000000,
      },
      {
        inboxId: "inbox_awai_j",
        root: kpJ.didKey,
        origin: "email.awai.network",
        state: "active",
        openedAt: 1798490000000,
      },
    ]);
    await kv.put("origin:email.awai.network", closedOrigin);
    const msgClosed = makeMessage("inbound@email.awai.network", rawIn);
    await handleEmail(msgClosed, env);
    assert.equal(msgClosed.rejected, "account-closed");
  } finally {
    zeroBytes(kpInbound.pkcs8);
    zeroBytes(kpJ.pkcs8);
  }
});

test("verifyKvEntry fails closed on private keys, JWK d, pkcs8, server custody, and bad schemas", async () => {
  const kp = await generateX25519Keypair();
  try {
    const pkcs8B64 = b64url(kp.pkcs8);
    const validInbox =
      `{:origin "email.awai.network" :address "inbound@mail.itonami.cloud" ` +
      `:directory {:persona.directory/schema "persona.core.v1" :persona.directory/by-root {} :persona.directory/by-address {} :persona.directory/burned #{}} ` +
      `:recipient {:id "${kp.didKey}" :pub "${kp.pubB64url}" :custody :self} :webhooks []}`;

    assert.equal((await verifyKvEntry("inbox:inbox_awai_inbound", validInbox)).ok, true);

    const badCases: Array<[string, string, string]> = [
      ["address:inbound@mail.itonami.cloud", '{:inbox "inbox_awai_inbound" :kind :base :priv "abc"}', "priv-field"],
      ["address:inbound@mail.itonami.cloud", '{:inbox "inbox_awai_inbound" :kind :base :private-key "abc"}', "private-key-field"],
      ["address:inbound@mail.itonami.cloud", '{:inbox "inbox_awai_inbound" :kind :base :d "abc"}', "jwk-d-field"],
      [
        "inbox:inbox_awai_inbound",
        validInbox.replace(":webhooks []", ':webhooks ["{\\"kty\\":\\"OKP\\",\\"crv\\":\\"X25519\\",\\"d\\":\\"leak\\"}"]'),
        "embedded-jwk-d",
      ],
      ["inbox:inbox_awai_inbound", validInbox.replace(kp.pubB64url, pkcs8B64), "pkcs8-in-pub"],
      ["inbox:inbox_awai_inbound", validInbox.replace(":webhooks []", ':webhooks ["-----BEGIN PRIVATE KEY-----"]'), "pem"],
      ["inbox:inbox_awai_inbound", validInbox.replace(":custody :self", ":custody :server"), "server-custody"],
      ["inbox:inbox_awai_inbound", validInbox.replace(kp.pubB64url, "bad!!!"), "invalid-pub"],
      ["inbox:inbox_awai_inbound", validInbox.replace(kp.pubB64url, b64url(new Uint8Array(5))), "short-pub"],
      ["address:inbound@mail.itonami.cloud", '{:inbox "inbox_awai_inbound" :kind :base :extra true}', "extra-key"],
      ["address:inbound@mail.itonami.cloud", "{not valid edn", "bad-edn"],
      ["secret:foo", '{:inbox "inbox_awai_inbound" :kind :base}', "unknown-prefix"],
    ];

    for (const [key, value, label] of badCases) {
      const check = await verifyKvEntry(key, value);
      assert.equal(check.ok, false, `expected reject for ${label}`);
      assert.ok(check.errors.length > 0, label);
      assert.ok(!check.errors.join(",").includes(pkcs8B64), `error leaked secret for ${label}`);
    }
  } finally {
    zeroBytes(kp.pkcs8);
  }
});

test("full seal -> R2 mock -> cli decrypt round-trip (single and multi-chunk >1 MiB) + tamper rejections", async () => {
  const kp = await generateX25519Keypair();
  const tmp = mkdtempSync(join(tmpdir(), "awai-decrypt-e2e-"));
  try {
    const plan = await planRegistration(
      [
        {
          address: "inbound@email.awai.network",
          inboxId: "inbox_awai_inbound",
          recipientPubB64url: kp.pubB64url,
          recipientId: kp.didKey,
        },
      ],
      { openedAt: 1798490000000 },
    );
    const kv = new FakeKV();
    const r2 = new FakeR2();
    for (const e of plan.entries) await kv.put(e.key, e.value);
    const env = makeEnv(kv, r2);

    const bigBody = BODY + "\n" + "X".repeat(1024 * 1024 + 2500);
    for (const [label, body] of [
      ["single-chunk", BODY],
      ["multi-chunk", bigBody],
    ] as const) {
      const subDir = join(tmp, label);
      const raw = rawMessage("inbound@email.awai.network", body);
      const msg = makeMessage("inbound@email.awai.network", raw);
      await handleEmail(msg, env);
      assert.equal(msg.rejected, null, label);

      const digest = await sha256Hex(raw);
      const shortId = digest.slice(0, 16);
      const { indexPath, envelope } = writeR2ObjectToDir(r2, "inbox_awai_inbound", shortId, subDir);
      if (label === "multi-chunk") assert.ok(envelope.raw["envelope/chunks"] >= 2);

      const outRawPath = join(tmp, `${label}.eml`);
      const privB64 = b64url(kp.pkcs8);
      const res = spawnSync(
        process.execPath,
        [CLI_PATH, "decrypt", "--dir", subDir, "--index", indexPath, "--key-stdin", "--write-raw", outRawPath],
        { input: privB64 + "\n", encoding: "utf8" },
      );
      assert.equal(res.status, 0, `${label}: ${res.stdout} ${res.stderr}`);
      assert.ok(!res.stdout.includes(privB64), "stdout leaked private key");
      assert.ok(!res.stdout.includes(SUBJECT), "stdout leaked subject");
      assert.ok(!res.stdout.includes(BODY), "stdout leaked body");
      const receipt = JSON.parse(res.stdout) as Record<string, unknown>;
      assert.equal(receipt["ok"], true);
      assert.equal(receipt["plaintextDigest"], digest);
      assert.equal(receipt["plaintextDigestMatched"], true);
      assert.equal(receipt["ciphertextDigestMatched"], true);
      assert.equal(receipt["zeroLeakageChecked"], true);
      assert.equal(receipt["leakedMarkersCount"], 0);
      assert.equal(receipt["custody"], "self");
      assert.equal(receipt["recipientPubFingerprint"], kp.pubFingerprint);

      const recovered = new Uint8Array(readFileSync(outRawPath));
      assert.deepEqual([...recovered], [...raw]);
      assert.equal(statSync(outRawPath).mode & 0o777, 0o600);
    }

    // Tamper tests against single-chunk dir
    const baseDir = join(tmp, "single-chunk");
    const baseIndex = join(baseDir, "index.edn");
    const baseBundle = {
      envelopeJson: readFileSync(join(baseDir, "envelope.json"), "utf8"),
      rawChunks: [new Uint8Array(readFileSync(join(baseDir, "raw", "0")))],
      parsedChunks: [new Uint8Array(readFileSync(join(baseDir, "parsed", "0")))],
      indexEdnText: readFileSync(baseIndex, "utf8"),
    };

    // 1. Tampered raw ciphertext byte
    const badRaw = new Uint8Array(baseBundle.rawChunks[0]);
    badRaw[badRaw.length - 1] ^= 0x01;
    await assert.rejects(() =>
      decryptSealedMail({ ...baseBundle, rawChunks: [badRaw] }, { privateKeyInput: kp.pkcs8 }),
    );

    // 2. Tampered parsed chunk byte
    const badParsed = new Uint8Array(baseBundle.parsedChunks[0]);
    badParsed[badParsed.length - 1] ^= 0x01;
    await assert.rejects(() =>
      decryptSealedMail({ ...baseBundle, parsedChunks: [badParsed] }, { privateKeyInput: kp.pkcs8 }),
    );

    // 3. Mismatched clear index ciphertext digest
    const badIndexDigest = baseBundle.indexEdnText.replace(
      /:mail\/ciphertext-digest "[0-9a-f]{64}"/,
      ':mail/ciphertext-digest "' + "0".repeat(64) + '"',
    );
    await assert.rejects(
      () => decryptSealedMail({ ...baseBundle, indexEdnText: badIndexDigest }, { privateKeyInput: kp.pkcs8 }),
      /index-ciphertext-digest-mismatch/,
    );

    // 4. Subject plaintext injected into clear index
    const leakedIndex = baseBundle.indexEdnText.replace(
      /:mail\/sealed true/,
      `:mail/sealed true :mail/leak "${SUBJECT}"`,
    );
    await assert.rejects(
      () => decryptSealedMail({ ...baseBundle, indexEdnText: leakedIndex }, { privateKeyInput: kp.pkcs8 }),
      /plaintext-leakage-detected:index/,
    );

    // 5. CLI rejects --private-key on argv
    const argvIo = memoryIo(b64url(kp.pkcs8));
    const exitCode = await runCli(
      ["decrypt", "--dir", baseDir, "--private-key", b64url(kp.pkcs8)],
      argvIo.io,
    );
    assert.equal(exitCode, 1);
    assert.ok(argvIo.out().includes("Refusing private key or secret on CLI argv"));

    // 6. Plaintext digest mismatch inside sealed parsed payload fails closed
    const badDigestDir = join(tmp, "bad-plaintext-digest");
    const rawMsg = rawMessage("inbound@email.awai.network");
    const { sealRaw } = await import("../src/seal.js");
    const idForTest = "mail:inbox_awai_inbound:2026-12-29T00:00:00.000Z:" + (await sha256Hex(rawMsg)).slice(0, 16);
    const goodRawSealed = await sealRaw(idForTest + ":raw", rawMsg, "f".repeat(64), kp.didKey, kp.pubB64url);
    const badParsedPayload = toEdn({
      ":mail-relay.store/schema": "mail-relay.store.v1",
      ":mail-relay.store/parts": { ":subject": SUBJECT, ":text": BODY },
      ":mail-relay.store/plaintext-digest": "f".repeat(64),
    });
    const badParsedSealed = await sealRaw(
      idForTest + ":parsed",
      new TextEncoder().encode(badParsedPayload),
      "f".repeat(64),
      kp.didKey,
      kp.pubB64url,
    );
    mkdirSync(badDigestDir, { recursive: true });
    await assert.rejects(
      () =>
        decryptSealedMail(
          {
            envelopeJson: JSON.stringify({ raw: goodRawSealed.envelope, parsed: badParsedSealed.envelope }),
            rawChunks: goodRawSealed.chunks,
            parsedChunks: badParsedSealed.chunks,
          },
          { privateKeyInput: kp.pkcs8 },
        ),
      /plaintext-digest-mismatch/,
    );
  } finally {
    zeroBytes(kp.pkcs8);
    rmSync(tmp, { recursive: true, force: true });
  }
});

test("cli keygen --dry-run-ephemeral emits valid public EDN with zero private key material", async () => {
  const io = memoryIo();
  const code = await runCli(
    ["keygen", "--address", "inbound@email.awai.network", "--dry-run-ephemeral"],
    io.io,
  );
  assert.equal(code, 0, io.out());
  const parsed = JSON.parse(io.out()) as {
    ok: boolean;
    ephemeral: boolean;
    kagitabaStored: boolean;
    entries: Array<{ key: string; value: string }>;
  };
  assert.equal(parsed.ok, true);
  assert.equal(parsed.ephemeral, true);
  assert.equal(parsed.kagitabaStored, false);
  assert.equal(parsed.entries.length, 3);
  for (const e of parsed.entries) {
    assert.equal((await verifyKvEntry(e.key, e.value)).ok, true);
  }
  assert.ok(!io.out().includes("MC4CAQAwBQYDK2VwBCIE"));
});
