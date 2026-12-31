import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { type Env } from "../src/index.js";
import { ALLOWED_CORS_ORIGINS, CORS_ALLOW_HEADERS, CORS_ALLOW_METHODS } from "../src/cors.js";
import { b64url, sealRaw, sha256Hex, unb64url } from "../src/seal.js";
import { cidForDigest, objectKeys, sealedPayload, shortDigest } from "../src/store.js";
import { toEdn } from "../src/edn.js";
import {
  buildAddressEdn,
  buildInboxEdn,
  buildOriginRegistryEdn,
  decryptSealedMail,
  generateX25519Keypair,
  type OriginAccountEntry,
} from "../src/mailbox-ops.js";

const SECRET_SUBJECT = "CONFIDENTIAL_AWAI_SUBJECT_998877";
const SECRET_BODY = "CONFIDENTIAL_AWAI_BODY_665544";
const SENDER_BEARER_KEY = "rk_sender_test_key_awai4778";
const OTHER_BEARER_KEY = "rk_wrong_key_never_echo_12345";
const B58_ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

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
    return this.map.has(k) ? { key: k } : null;
  }
  async put(
    k: string,
    v: Uint8Array | string,
    opts?: { onlyIf?: { etagDoesNotMatch?: string } },
  ): Promise<{ key: string } | null> {
    this.writes++;
    if (opts?.onlyIf?.etagDoesNotMatch === "*" && this.map.has(k)) {
      return null;
    }
    this.map.set(k, v instanceof Uint8Array ? new Uint8Array(v) : v);
    return { key: k };
  }
  async get(
    k: string,
  ): Promise<{ text(): Promise<string>; arrayBuffer(): Promise<ArrayBuffer> } | null> {
    const v = this.map.get(k);
    if (v === undefined) return null;
    if (typeof v === "string") {
      return {
        async text() { return v; },
        async arrayBuffer() { return new TextEncoder().encode(v).buffer as ArrayBuffer; },
      };
    }
    const copy = new Uint8Array(v);
    return {
      async text() { return new TextDecoder().decode(copy); },
      async arrayBuffer() { return copy.buffer as ArrayBuffer; },
    };
  }
}

function hasOriginVary(res: Response): boolean {
  const vary = res.headers.get("vary") ?? "";
  return vary.split(",").map((t) => t.trim().toLowerCase()).includes("origin");
}

function base58Decode(s: string): Uint8Array {
  let bytes = [0];
  for (const ch of s) {
    const val = B58_ALPHABET.indexOf(ch);
    assert.ok(val >= 0, "invalid base58 char");
    let carry = val;
    for (let i = 0; i < bytes.length; i++) {
      const x = bytes[i] * 58 + carry;
      bytes[i] = x & 0xff;
      carry = x >> 8;
    }
    while (carry > 0) {
      bytes.push(carry & 0xff);
      carry >>= 8;
    }
  }
  let leadingZeros = 0;
  for (const ch of s) {
    if (ch === "1") leadingZeros++;
    else break;
  }
  const out = new Uint8Array(leadingZeros + bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    out[leadingZeros + i] = bytes[bytes.length - 1 - i];
  }
  return out;
}

function concat(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

async function seedTwoMailboxes(opts?: {
  senderState?: "active" | "closed";
  recipientState?: "active" | "closed";
  includeBurnedPersona?: boolean;
}) {
  const kv = new FakeKV();
  const r2 = new FakeR2();
  const senderKeys = await generateX25519Keypair();
  const recipientKeys = await generateX25519Keypair();
  const senderKeyDigest = "sha256:" + (await sha256Hex(new TextEncoder().encode(SENDER_BEARER_KEY)));
  const recipientKeyDigest = "sha256:" + (await sha256Hex(new TextEncoder().encode("rk_recip_unused")));

  kv.map.set("address:j@mail.itonami.cloud", buildAddressEdn("inbox_awai_j", "base"));
  kv.map.set(
    "inbox:inbox_awai_j",
    await buildInboxEdn({
      origin: "email.awai.network",
      canonicalAddress: "j@mail.itonami.cloud",
      recipientId: senderKeys.didKey,
      recipientPubB64url: senderKeys.pubB64url,
      custody: "self",
    }),
  );

  kv.map.set("address:inbound@mail.itonami.cloud", buildAddressEdn("inbox_awai_inbound", "base"));
  const recipInboxEdn = opts?.includeBurnedPersona
    ? toEdn({
        ":origin": "email.awai.network",
        ":address": "inbound@mail.itonami.cloud",
        ":directory": {
          ":persona.directory/schema": "persona.core.v1",
          ":persona.directory/by-root": {
            [recipientKeys.didKey]: {
              "burned@mail.itonami.cloud": {
                ":persona/address": "burned@mail.itonami.cloud",
                ":persona/state": ":burned",
              },
            },
          },
          ":persona.directory/by-address": {
            "burned@mail.itonami.cloud": recipientKeys.didKey,
          },
          ":persona.directory/burned": new Set(["burned@mail.itonami.cloud"]),
        },
        ":recipient": {
          ":id": recipientKeys.didKey,
          ":pub": recipientKeys.pubB64url,
          ":custody": ":self",
        },
        ":webhooks": [],
      })
    : await buildInboxEdn({
        origin: "email.awai.network",
        canonicalAddress: "inbound@mail.itonami.cloud",
        recipientId: recipientKeys.didKey,
        recipientPubB64url: recipientKeys.pubB64url,
        custody: "self",
      });
  kv.map.set("inbox:inbox_awai_inbound", recipInboxEdn);

  if (opts?.includeBurnedPersona) {
    kv.map.set("address:burned@mail.itonami.cloud", buildAddressEdn("inbox_awai_inbound", "persona"));
  }

  const accounts: OriginAccountEntry[] = [
    {
      inboxId: "inbox_awai_j",
      root: senderKeys.didKey,
      origin: "email.awai.network",
      state: opts?.senderState ?? "active",
      openedAt: 1735000000000,
      keyDigest: senderKeyDigest,
    },
    {
      inboxId: "inbox_awai_inbound",
      root: recipientKeys.didKey,
      origin: "email.awai.network",
      state: opts?.recipientState ?? "active",
      openedAt: 1735000000001,
      keyDigest: recipientKeyDigest,
    },
  ];
  kv.map.set("origin:email.awai.network", buildOriginRegistryEdn(accounts));

  const env: Env = {
    RELAY_DIR: kv as unknown as KVNamespace,
    MAIL_BUCKET: r2 as unknown as R2Bucket,
    ALLOWED_INBOUND_DOMAINS: "email.awai.network",
    CANONICAL_MAIL_DOMAIN: "mail.itonami.cloud",
    MAX_MESSAGE_BYTES: "26214400",
  };

  return { kv, r2, env, senderKeys, recipientKeys };
}

async function buildSealedSendBody(opts: {
  senderInbox?: string;
  senderAddress?: string;
  to: string | string[];
  recipientId: string;
  recipientPubB64url: string;
  subject?: string;
  text?: string;
  tamperCid?: string;
  tamperDigest?: string;
}) {
  const subject = opts.subject ?? SECRET_SUBJECT;
  const text = opts.text ?? SECRET_BODY;
  const from = opts.senderAddress ?? "j@email.awai.network";
  const toArr = Array.isArray(opts.to) ? opts.to : [opts.to];
  const rawMime = new TextEncoder().encode(
    [
      `From: ${from}`,
      `To: ${toArr.join(", ")}`,
      `Subject: ${subject}`,
      "Content-Type: text/plain; charset=utf-8",
      "",
      text,
      "",
    ].join("\r\n"),
  );
  const plaintextDigest = await sha256Hex(rawMime);
  const shortId = shortDigest(plaintextDigest);
  const objectId = `mail:${opts.senderInbox ?? "inbox_awai_j"}:2026-12-29T08:00:00.000Z:${shortId}`;
  const rawSealed = await sealRaw(
    objectId + ":raw",
    rawMime,
    plaintextDigest,
    opts.recipientId,
    opts.recipientPubB64url,
  );
  const parts = {
    ":from": from,
    ":to": toArr,
    ":cc": [],
    ":subject": subject,
    ":message-id": `<${shortId}@email.awai.network>`,
    ":date": "2026-12-29T08:00:00.000Z",
    ":text": text,
    ":html": null,
    ":headers": {},
    ":spf": null,
    ":dkim": null,
    ":dmarc": null,
    ":attachments": [],
  };
  const parsedBytes = new TextEncoder().encode(toEdn(sealedPayload(parts, plaintextDigest)));
  const parsedSealed = await sealRaw(
    objectId + ":parsed",
    parsedBytes,
    plaintextDigest,
    opts.recipientId,
    opts.recipientPubB64url,
  );
  const ciphertextDigest = await sha256Hex(concat(rawSealed.chunks));
  const cid = cidForDigest(ciphertextDigest)!;

  return {
    rawMime,
    shortId,
    ciphertextDigest,
    cid,
    payload: {
      mode: "encrypted-envelope",
      address: from,
      to: toArr,
      cc: [],
      envelope: {
        raw: rawSealed.envelope,
        parsed: parsedSealed.envelope,
        schema: "awai-email-inbound.v1",
        custody: "self",
        cidCovers: "ciphertext",
        storeSchema: "mail-relay.store.v1",
      },
      raw: rawSealed.chunks.map(b64url),
      parsed: parsedSealed.chunks.map(b64url),
      cid: opts.tamperCid ?? cid,
      ciphertext_digest: opts.tamperDigest ?? ciphertextDigest,
    },
  };
}

test("Awai-to-Awai sealed send stores ciphertext-only in recipient R2, decrypts byte-exact, and replays idempotently", async () => {
  const { r2, env, recipientKeys } = await seedTwoMailboxes();
  const built = await buildSealedSendBody({
    to: "inbound@email.awai.network",
    recipientId: recipientKeys.didKey,
    recipientPubB64url: recipientKeys.pubB64url,
  });

  const sendReq = () =>
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Origin: "https://awai.network",
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
        "X-Idempotency-Key": "idem-e2e-1",
      },
      body: JSON.stringify(built.payload),
    });

  const res = await worker.fetch(sendReq(), env);
  assert.equal(res.status, 202);
  assert.equal(res.headers.get("access-control-allow-origin"), "https://awai.network");
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.equal(hasOriginVary(res), true);
  assert.equal(res.headers.get("x-ratelimit-limit"), "60");
  assert.equal(res.headers.get("x-ratelimit-remaining"), "59");

  const body = (await res.json()) as {
    ok: boolean;
    mode: string;
    status: string;
    id: string;
    message_id: string;
    inbox: string;
    from: string;
    to: string;
    cid: string;
    ciphertext_digest: string;
    zeroAccess: boolean;
    receipt: {
      schema: string;
      receiptDigest: string;
      signature: unknown;
      mode: string;
      messageId: string;
      recipientInbox: string;
      senderInbox: string;
      cid: string;
      ciphertextDigest: string;
    };
  };
  assert.equal(body.ok, true);
  assert.equal(body.mode, "awai-to-awai");
  assert.equal(body.status, "delivered");
  assert.equal(body.id, built.shortId);
  assert.equal(body.inbox, "inbox_awai_inbound");
  assert.equal(body.from, "j@email.awai.network");
  assert.equal(body.to, "inbound@mail.itonami.cloud");
  assert.equal(body.cid, built.cid);
  assert.equal(body.ciphertext_digest, built.ciphertextDigest);
  assert.equal(body.zeroAccess, true);
  assert.equal(body.receipt.schema, "mail-relay.delivery-receipt.v1");
  assert.match(body.receipt.receiptDigest, /^sha256:[0-9a-f]{64}$/);
  assert.equal(body.receipt.signature, null);

  // Verify zero plaintext leakage across ALL written R2 keys.
  const ks = objectKeys("inbox_awai_inbound", built.shortId);
  const envJson = r2.map.get(ks.envelope) as string;
  const idxText = r2.map.get(ks.index) as string;
  const rawChunk0 = r2.map.get(ks.raw + "/0") as Uint8Array;
  const parsedChunk0 = r2.map.get(ks.parsed + "/0") as Uint8Array;
  assert.ok(envJson && idxText && rawChunk0 && parsedChunk0);
  for (const text of [envJson, idxText, new TextDecoder().decode(rawChunk0), new TextDecoder().decode(parsedChunk0)]) {
    assert.ok(!text.includes(SECRET_SUBJECT), "subject leaked to R2");
    assert.ok(!text.includes(SECRET_BODY), "body leaked to R2");
    assert.ok(!text.includes(SENDER_BEARER_KEY), "bearer key leaked to R2");
  }

  // Round-trip decrypt using the exact mailbox-ops verifier.
  const decrypted = await decryptSealedMail(
    {
      envelopeJson: envJson,
      rawChunks: [rawChunk0],
      parsedChunks: [parsedChunk0],
      indexEdnText: idxText,
    },
    {
      privateKeyInput: recipientKeys.pkcs8,
      recipientId: recipientKeys.didKey,
      includeRawPlaintext: true,
      forbiddenPlaintextMarkers: [SECRET_SUBJECT, SECRET_BODY],
    },
  );
  assert.equal(decrypted.ok, true);
  assert.equal(decrypted.plaintextDigestMatched, true);
  assert.equal(decrypted.ciphertextDigestMatched, true);
  assert.equal(decrypted.zeroLeakageChecked, true);
  assert.equal(decrypted.leakedMarkersCount, 0);
  assert.equal(decrypted.indexChecked, true);
  assert.deepEqual([...decrypted.rawPlaintext!], [...built.rawMime]);

  // Replay with same X-Idempotency-Key returns identical receipt with zero extra writes.
  const writesBeforeReplay = r2.writes;
  const replay = await worker.fetch(sendReq(), env);
  assert.equal(replay.status, 202);
  assert.equal(replay.headers.get("x-idempotency-replay"), "true");
  assert.equal(r2.writes, writesBeforeReplay);
  const replayBody = (await replay.json()) as { receipt: unknown };
  assert.deepEqual(replayBody.receipt, body.receipt);

  // Replay same X-Idempotency-Key with DIFFERENT message fails closed 409.
  const other = await buildSealedSendBody({
    to: "inbound@email.awai.network",
    recipientId: recipientKeys.didKey,
    recipientPubB64url: recipientKeys.pubB64url,
    text: "DIFFERENT_MESSAGE_BODY_443322",
  });
  const conflict = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Origin: "https://awai.network",
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
        "X-Idempotency-Key": "idem-e2e-1",
      },
      body: JSON.stringify(other.payload),
    }),
    env,
  );
  assert.equal(conflict.status, 409);
  const conflictJson = (await conflict.json()) as { error: string };
  assert.equal(conflictJson.error, "mail-relay.send/idempotency-conflict");
});

test("Awai-to-Awai receipt is Ed25519 signed and verifiable when RELAY_SIGNING_KEY is configured", async () => {
  const { env, recipientKeys } = await seedTwoMailboxes();
  const signPair = (await crypto.subtle.generateKey(
    { name: "Ed25519" },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  const pkcs8 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", signPair.privateKey));
  env.RELAY_SIGNING_KEY = b64url(pkcs8);

  const built = await buildSealedSendBody({
    to: "inbound@email.awai.network",
    recipientId: recipientKeys.didKey,
    recipientPubB64url: recipientKeys.pubB64url,
  });
  const res = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(built.payload),
    }),
    env,
  );
  assert.equal(res.status, 202);
  const body = (await res.json()) as {
    receipt: {
      schema: string;
      mode: string;
      messageId: string;
      senderInbox: string;
      recipientInbox: string | null;
      from: string;
      to: string;
      cid: string | null;
      ciphertextDigest: string | null;
      size: number | null;
      custody: string;
      deliveredAt: string;
      idempotencyKeyHash: string | null;
      receiptDigest: string;
      signature: { alg: string; relay: string; sig: string } | null;
    };
  };
  assert.ok(body.receipt.signature);
  assert.equal(body.receipt.signature.alg, "ed25519");
  assert.ok(body.receipt.signature.relay.startsWith("did:key:z"));

  const multicodecAndPub = base58Decode(body.receipt.signature.relay.slice("did:key:z".length));
  assert.equal(multicodecAndPub[0], 0xed);
  assert.equal(multicodecAndPub[1], 0x01);
  const pubRaw = multicodecAndPub.subarray(2);
  const pubKey = await crypto.subtle.importKey("raw", pubRaw as BufferSource, { name: "Ed25519" }, false, ["verify"]);
  const { receiptDigest: _rd, signature, ...receiptPayload } = body.receipt;
  void _rd;
  const sigBytes = unb64url(signature.sig);
  const verified = await crypto.subtle.verify(
    { name: "Ed25519" },
    pubKey,
    sigBytes as BufferSource,
    new TextEncoder().encode(JSON.stringify(receiptPayload)) as BufferSource,
  );
  assert.equal(verified, true);
});

test("Zero-access rejects plaintext fields, wrong recipient key, and tampered CID/digest fail-closed with 400", async () => {
  const { r2, env, recipientKeys, senderKeys } = await seedTwoMailboxes();
  const base = await buildSealedSendBody({
    to: "inbound@email.awai.network",
    recipientId: recipientKeys.didKey,
    recipientPubB64url: recipientKeys.pubB64url,
  });

  for (const [label, extra] of [
    ["subject", { subject: "leaked" }],
    ["body", { body: "leaked" }],
    ["html", { html: "<p>leaked</p>" }],
    ["text", { text: "leaked" }],
    ["clearIndex.subject", { clearIndex: { subject: "leaked" } }],
    ["nested envelope plaintext", { envelope: { ...base.payload.envelope, subject: "leaked" } }],
  ] as const) {
    const res = await worker.fetch(
      new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
        method: "POST",
        headers: {
          Origin: "https://awai.network",
          Authorization: "Bearer " + SENDER_BEARER_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...base.payload, ...extra }),
      }),
      env,
    );
    assert.equal(res.status, 400, label);
    assert.equal(res.headers.get("access-control-allow-origin"), "https://awai.network", label);
    const json = (await res.json()) as { ok: boolean; error: string };
    assert.equal(json.ok, false, label);
    assert.equal(json.error, "mail-relay.send/plaintext-not-allowed", label);
    assert.equal(r2.writes, 0, label);
  }

  // Wrong recipient key in envelope rejected 400.
  const wrongKey = await buildSealedSendBody({
    to: "inbound@email.awai.network",
    recipientId: senderKeys.didKey,
    recipientPubB64url: senderKeys.pubB64url,
  });
  const wrongKeyRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(wrongKey.payload),
    }),
    env,
  );
  assert.equal(wrongKeyRes.status, 400);
  assert.equal(((await wrongKeyRes.json()) as { error: string }).error, "mail-relay.send/recipient-key-mismatch");

  // Tampered CID rejected 400.
  const badCid = await buildSealedSendBody({
    to: "inbound@email.awai.network",
    recipientId: recipientKeys.didKey,
    recipientPubB64url: recipientKeys.pubB64url,
    tamperCid: "bafkrei0000000000000000000000000000000000000000000000000000",
  });
  const badCidRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(badCid.payload),
    }),
    env,
  );
  assert.equal(badCidRes.status, 400);
  assert.equal(((await badCidRes.json()) as { error: string }).error, "mail-relay.send/cid-mismatch");

  // Tampered ciphertext digest rejected 400.
  const badDigest = await buildSealedSendBody({
    to: "inbound@email.awai.network",
    recipientId: recipientKeys.didKey,
    recipientPubB64url: recipientKeys.pubB64url,
    tamperDigest: "0".repeat(64),
  });
  const badDigestRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(badDigest.payload),
    }),
    env,
  );
  assert.equal(badDigestRes.status, 400);
  assert.equal(
    ((await badDigestRes.json()) as { error: string }).error,
    "mail-relay.send/ciphertext-digest-mismatch",
  );
  assert.equal(r2.writes, 0);
});

test("Strict Bearer auth rejects missing/blank/non-bearer 401 zero KV, wrong key 403, closed sender 403, spoofed from 403", async () => {
  const { kv, r2, env, recipientKeys } = await seedTwoMailboxes();
  for (const [label, auth] of [
    ["missing", null],
    ["blank", "Bearer   "],
    ["basic", "Basic dXNlcjpwYXNz"],
  ] as const) {
    const headers: Record<string, string> = {
      Origin: "https://awai.network",
      "Content-Type": "application/json",
    };
    if (auth !== null) headers["Authorization"] = auth;
    const res = await worker.fetch(
      new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
        method: "POST",
        headers,
        body: "{}",
      }),
      env,
    );
    assert.equal(res.status, 401, label);
    assert.equal(res.headers.get("access-control-allow-origin"), "https://awai.network", label);
    assert.deepEqual(await res.json(), {
      ok: false,
      error: "mail-relay.authz/missing-key",
      basis: null,
    });
    assert.equal(kv.reads, 0, label);
    assert.equal(r2.writes, 0, label);
  }

  const wrongRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Origin: "https://mail.awai.network",
        Authorization: "Bearer " + OTHER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: "{}",
    }),
    env,
  );
  assert.equal(wrongRes.status, 403);
  assert.equal(wrongRes.headers.get("access-control-allow-origin"), "https://mail.awai.network");
  const wrongText = await wrongRes.text();
  assert.ok(!wrongText.includes(OTHER_BEARER_KEY));
  assert.equal(JSON.parse(wrongText).error, "mail-relay/key-mismatch");
  assert.equal(r2.writes, 0);

  // Closed sender inbox.
  const closed = await seedTwoMailboxes({ senderState: "closed" });
  const closedRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: "{}",
    }),
    closed.env,
  );
  assert.equal(closedRes.status, 403);
  assert.equal(((await closedRes.json()) as { error: string }).error, "mail-relay/account-closed");

  // Spoofed sender address owned by another mailbox.
  const spoof = await buildSealedSendBody({
    senderAddress: "inbound@email.awai.network",
    to: "inbound@email.awai.network",
    recipientId: recipientKeys.didKey,
    recipientPubB64url: recipientKeys.pubB64url,
  });
  const spoofRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(spoof.payload),
    }),
    env,
  );
  assert.equal(spoofRes.status, 403);
  assert.equal(
    ((await spoofRes.json()) as { error: string }).error,
    "mail-relay.send/sender-address-not-owned",
  );
  assert.equal(r2.writes, 0);
});

test("Unregistered (404), closed (403), and burned persona (410) internal recipients fail closed with zero R2 writes", async () => {
  const active = await seedTwoMailboxes({ includeBurnedPersona: true });
  const ghost = await buildSealedSendBody({
    to: "ghost@email.awai.network",
    recipientId: active.recipientKeys.didKey,
    recipientPubB64url: active.recipientKeys.pubB64url,
  });
  const ghostRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(ghost.payload),
    }),
    active.env,
  );
  assert.equal(ghostRes.status, 404);
  assert.equal(((await ghostRes.json()) as { error: string }).error, "mail-relay.send/unknown-recipient");
  assert.equal(active.r2.writes, 0);

  const burned = await buildSealedSendBody({
    to: "burned@email.awai.network",
    recipientId: active.recipientKeys.didKey,
    recipientPubB64url: active.recipientKeys.pubB64url,
  });
  const burnedRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(burned.payload),
    }),
    active.env,
  );
  assert.equal(burnedRes.status, 410);
  assert.equal(
    ((await burnedRes.json()) as { error: string }).error,
    "mail-relay.send/recipient-address-burned",
  );
  assert.equal(active.r2.writes, 0);

  const closedRecip = await seedTwoMailboxes({ recipientState: "closed" });
  const toClosed = await buildSealedSendBody({
    to: "inbound@email.awai.network",
    recipientId: closedRecip.recipientKeys.didKey,
    recipientPubB64url: closedRecip.recipientKeys.pubB64url,
  });
  const closedRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(toClosed.payload),
    }),
    closedRecip.env,
  );
  assert.equal(closedRes.status, 403);
  assert.equal(
    ((await closedRes.json()) as { error: string }).error,
    "mail-relay.send/recipient-account-closed",
  );
  assert.equal(closedRecip.r2.writes, 0);
});

test("Size cap returns 413 zero R2 writes and hourly rate limit returns 429 on 3rd send", async () => {
  const { r2, env, recipientKeys } = await seedTwoMailboxes();
  env.MAX_MESSAGE_BYTES = "128";
  const tooBig = await buildSealedSendBody({
    to: "inbound@email.awai.network",
    recipientId: recipientKeys.didKey,
    recipientPubB64url: recipientKeys.pubB64url,
    text: "x".repeat(500),
  });
  const bigRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(tooBig.payload),
    }),
    env,
  );
  assert.equal(bigRes.status, 413);
  assert.equal(((await bigRes.json()) as { error: string }).error, "mail-relay.send/payload-too-large");
  assert.equal(r2.writes, 0);

  // Reset cap and test hourly rate limit = 2.
  env.MAX_MESSAGE_BYTES = "26214400";
  env.OUTBOUND_RATE_LIMIT_PER_HOUR = "2";
  for (let i = 0; i < 3; i++) {
    const built = await buildSealedSendBody({
      to: "inbound@email.awai.network",
      recipientId: recipientKeys.didKey,
      recipientPubB64url: recipientKeys.pubB64url,
      text: `msg-${i}-${"y".repeat(16)}`,
    });
    const res = await worker.fetch(
      new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + SENDER_BEARER_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(built.payload),
      }),
      env,
    );
    if (i < 2) {
      assert.equal(res.status, 202, `attempt ${i}`);
      assert.equal(res.headers.get("x-ratelimit-remaining"), String(1 - i));
    } else {
      assert.equal(res.status, 429);
      assert.ok(Number(res.headers.get("retry-after")) >= 1);
      assert.equal(res.headers.get("x-ratelimit-remaining"), "0");
      assert.equal(((await res.json()) as { error: string }).error, "mail-relay.send/rate-limited");
    }
  }
});

test("Mode B external recipient fails closed 503 when unconfigured and dispatches via Resend/SEND_EMAIL/SES mocks", async () => {
  const { r2, env } = await seedTwoMailboxes();
  const unconf = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Origin: "https://awai.network",
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: "alice@example.com",
        subject: "External hello",
        text: "Hello outside world",
      }),
    }),
    env,
  );
  assert.equal(unconf.status, 503);
  assert.equal(unconf.headers.get("access-control-allow-origin"), "https://awai.network");
  assert.deepEqual(await unconf.json(), {
    ok: false,
    error: "mail-relay.outbound/provider-not-configured",
    providers: { decentralizedRelay: false, resend: false, sendEmail: false, ses: false },
    requiresOwner: true,
  });
  assert.equal(r2.writes, 0);

  // Resend adapter success + secret-free 502 error handling.
  const resendSecret = "re_test_secret_never_leak_999";
  let seenResendAuth = "";
  let seenResendUrl = "";
  const resendEnv: Env = {
    ...env,
    RESEND_API_KEY: resendSecret,
    OUTBOUND_FETCH: async (input, init) => {
      seenResendUrl = String(input);
      seenResendAuth = new Headers(init?.headers).get("authorization") ?? "";
      return new Response(JSON.stringify({ id: "re_msg_123" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    },
  };
  const resendOk = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: "alice@example.com",
        subject: "Via Resend",
        text: "Hello Resend",
      }),
    }),
    resendEnv,
  );
  assert.equal(resendOk.status, 202);
  assert.equal(seenResendUrl, "https://api.resend.com/emails");
  assert.equal(seenResendAuth, "Bearer " + resendSecret);
  const resendOkText = await resendOk.text();
  assert.ok(!resendOkText.includes(resendSecret));
  const resendOkJson = JSON.parse(resendOkText) as { provider: string; message_id: string; zeroAccess: boolean };
  assert.equal(resendOkJson.provider, "resend");
  assert.equal(resendOkJson.message_id, "re_msg_123");
  assert.equal(resendOkJson.zeroAccess, false);

  const resendFail = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: "bob@example.com",
        subject: "Via Resend Fail",
        text: "Hello",
      }),
    }),
    {
      ...env,
      RESEND_API_KEY: resendSecret,
      OUTBOUND_FETCH: async () => new Response(resendSecret, { status: 500 }),
    },
  );
  assert.equal(resendFail.status, 502);
  const resendFailText = await resendFail.text();
  assert.ok(!resendFailText.includes(resendSecret));
  assert.deepEqual(JSON.parse(resendFailText), {
    ok: false,
    error: "mail-relay.outbound/provider-failed",
    provider: "resend",
    upstreamStatus: 500,
  });

  // SEND_EMAIL binding mock (structured EmailMessageBuilder + error fail-closed).
  const sentMessages: unknown[] = [];
  const cfEnv: Env = {
    ...env,
    SEND_EMAIL: {
      async send(msg) {
        sentMessages.push(msg);
        return { messageId: "cf_msg_456" };
      },
    },
  };
  const cfRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: "carol@example.com",
        cc: ["cc@example.com"],
        replyTo: "reply@email.awai.network",
        subject: "Via CF Email",
        text: "Hello CF",
        html: "<p>Hello CF</p>",
      }),
    }),
    cfEnv,
  );
  assert.equal(cfRes.status, 202);
  assert.equal(sentMessages.length, 1);
  assert.deepEqual(sentMessages[0], {
    from: "j@email.awai.network",
    to: ["carol@example.com"],
    cc: ["cc@example.com"],
    replyTo: "reply@email.awai.network",
    subject: "Via CF Email",
    text: "Hello CF",
    html: "<p>Hello CF</p>",
  });
  assert.equal(((await cfRes.json()) as { provider: string; message_id: string }).message_id, "cf_msg_456");

  const cfFailTextSecret = "cf_secret_body_never_echo_999";
  const cfFailEnv: Env = {
    ...env,
    SEND_EMAIL: {
      async send() {
        throw new Error(`destination unverified: ${cfFailTextSecret}`);
      },
    },
  };
  const cfFailRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: "carol@example.com",
        subject: "Via CF Fail",
        text: cfFailTextSecret,
      }),
    }),
    cfFailEnv,
  );
  assert.equal(cfFailRes.status, 502);
  const cfFailBody = await cfFailRes.text();
  assert.ok(!cfFailBody.includes(cfFailTextSecret));
  assert.deepEqual(JSON.parse(cfFailBody), {
    ok: false,
    error: "mail-relay.outbound/provider-failed",
    provider: "sendEmail",
    upstreamStatus: 502,
  });

  // AWS SES v2 SigV4 mock.
  const sesSecret = "ses_secret_never_leak_777";
  let seenSesAuth = "";
  let seenSesUrl = "";
  const sesEnv: Env = {
    ...env,
    SES_ACCESS_KEY_ID: "AKIA_TEST_KEY",
    SES_SECRET_ACCESS_KEY: sesSecret,
    SES_REGION: "ap-northeast-1",
    OUTBOUND_FETCH: async (input, init) => {
      seenSesUrl = String(input);
      seenSesAuth = new Headers(init?.headers).get("authorization") ?? "";
      return new Response(JSON.stringify({ MessageId: "ses_msg_789" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    },
  };
  const sesRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: "dave@example.com",
        subject: "Via SES",
        text: "Hello SES",
      }),
    }),
    sesEnv,
  );
  assert.equal(sesRes.status, 202);
  assert.equal(seenSesUrl, "https://email.ap-northeast-1.amazonaws.com/v2/email/outbound-emails");
  assert.ok(seenSesAuth.startsWith("AWS4-HMAC-SHA256 Credential=AKIA_TEST_KEY/"));
  assert.ok(seenSesAuth.includes("/ap-northeast-1/ses/aws4_request"));
  const sesText = await sesRes.text();
  assert.ok(!sesText.includes(sesSecret));
  assert.equal((JSON.parse(sesText) as { message_id: string }).message_id, "ses_msg_789");
});

test("GET /v1/outbound/status returns exact booleans, zero secrets, no-store, and OPTIONS preflight CORS", async () => {
  const { env } = await seedTwoMailboxes();
  for (const origin of ALLOWED_CORS_ORIGINS) {
    const res = await worker.fetch(
      new Request("https://relay.itonami.cloud/v1/outbound/status", {
        headers: { Origin: origin },
      }),
      env,
    );
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("access-control-allow-origin"), origin);
    assert.equal(res.headers.get("cache-control"), "no-store");
    assert.equal(hasOriginVary(res), true);
    assert.deepEqual(await res.json(), {
      ok: true,
      internalAwaiToAwai: true,
      externalProviders: { decentralizedRelay: false, resend: false, sendEmail: false, ses: false },
      fromDomains: ["email.awai.network", "mail.itonami.cloud"],
    });
  }

  const evil = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/outbound/status", {
      headers: { Origin: "https://evil.example" },
    }),
    env,
  );
  assert.equal(evil.status, 200);
  assert.equal(evil.headers.get("access-control-allow-origin"), null);
  assert.equal(hasOriginVary(evil), true);

  const secretResend = "re_status_secret_never_leak";
  const secretSes = "ses_status_secret_never_leak";
  const configured = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/outbound/status", {
      headers: { Origin: "https://awai.network" },
    }),
    {
      ...env,
      RESEND_API_KEY: secretResend,
      SEND_EMAIL: { async send() { return {}; } },
      SES_ACCESS_KEY_ID: "AKIA_X",
      SES_SECRET_ACCESS_KEY: secretSes,
      SES_REGION: "us-east-1",
    },
  );
  assert.equal(configured.status, 200);
  const cfgText = await configured.text();
  assert.ok(!cfgText.includes(secretResend));
  assert.ok(!cfgText.includes(secretSes));
  assert.ok(!cfgText.includes("AKIA_X"));
  assert.deepEqual(JSON.parse(cfgText), {
    ok: true,
    internalAwaiToAwai: true,
    externalProviders: { decentralizedRelay: false, resend: true, sendEmail: true, ses: true },
    fromDomains: ["email.awai.network", "mail.itonami.cloud"],
  });

  // OPTIONS preflight on /v1/outbound/status and /v1/inboxes/test/send.
  for (const path of ["/v1/outbound/status", "/v1/inboxes/test/send"]) {
    for (const origin of ALLOWED_CORS_ORIGINS) {
      const pre = await worker.fetch(
        new Request("https://relay.itonami.cloud" + path, {
          method: "OPTIONS",
          headers: {
            Origin: origin,
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "Authorization, Content-Type, X-Idempotency-Key",
          },
        }),
        env,
      );
      assert.equal(pre.status, 204, `${origin} ${path}`);
      assert.equal(pre.headers.get("access-control-allow-origin"), origin);
      assert.equal(pre.headers.get("access-control-allow-methods"), CORS_ALLOW_METHODS);
      assert.equal(pre.headers.get("access-control-allow-headers"), CORS_ALLOW_HEADERS);
      assert.equal(hasOriginVary(pre), true);
    }
    const denied = await worker.fetch(
      new Request("https://relay.itonami.cloud" + path, {
        method: "OPTIONS",
        headers: { Origin: "https://evil.example" },
      }),
      env,
    );
    assert.equal(denied.status, 403, path);
    assert.equal(denied.headers.get("access-control-allow-origin"), null);
  }
});

test("hardening: persona domain spoofing rejected, closed inbox avoids auth oracle, cc/subject bounds enforced, trailing slash send auth fails closed", async () => {
  const { kv, r2, env, senderKeys, recipientKeys } = await seedTwoMailboxes();
  // Seed an active persona alias@mail.itonami.cloud on sender inbox_awai_j.
  kv.map.set(
    "inbox:inbox_awai_j",
    toEdn({
      ":origin": "email.awai.network",
      ":address": "j@mail.itonami.cloud",
      ":directory": {
        ":persona.directory/schema": "persona.core.v1",
        ":persona.directory/by-root": {
          [senderKeys.didKey]: {
            "alias@mail.itonami.cloud": {
              ":persona/address": "alias@mail.itonami.cloud",
              ":persona/state": ":active",
            },
          },
        },
        ":persona.directory/by-address": {
          "alias@mail.itonami.cloud": senderKeys.didKey,
        },
        ":persona.directory/burned": new Set<string>(),
      },
      ":recipient": {
        ":id": senderKeys.didKey,
        ":pub": senderKeys.pubB64url,
        ":custody": ":self",
      },
      ":webhooks": [],
    }),
  );

  for (const spoofFrom of ["alias@awai.network", "alias@evil.example"]) {
    const built = await buildSealedSendBody({
      senderAddress: spoofFrom,
      to: "inbound@email.awai.network",
      recipientId: recipientKeys.didKey,
      recipientPubB64url: recipientKeys.pubB64url,
    });
    const res = await worker.fetch(
      new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + SENDER_BEARER_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(built.payload),
      }),
      env,
    );
    assert.equal(res.status, 403, spoofFrom);
    assert.equal(((await res.json()) as { error: string }).error, "mail-relay.send/sender-address-not-owned", spoofFrom);
    assert.equal(r2.writes, 0, spoofFrom);
  }

  const okPersona = await buildSealedSendBody({
    senderAddress: "alias@email.awai.network",
    to: "inbound@email.awai.network",
    recipientId: recipientKeys.didKey,
    recipientPubB64url: recipientKeys.pubB64url,
  });
  const okPersonaRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(okPersona.payload),
    }),
    env,
  );
  assert.equal(okPersonaRes.status, 202);

  // Mode A rejects non-empty cc (external mixed or internal silent-drop).
  const modeAMixedCc = await buildSealedSendBody({
    to: "inbound@email.awai.network",
    recipientId: recipientKeys.didKey,
    recipientPubB64url: recipientKeys.pubB64url,
    text: "mode-a-mixed-cc-test",
  });
  const modeAMixedRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...modeAMixedCc.payload, cc: ["outside@example.com"] }),
    }),
    env,
  );
  assert.equal(modeAMixedRes.status, 400);
  assert.equal(((await modeAMixedRes.json()) as { error: string }).error, "mail-relay.send/mixed-internal-external-recipients");

  const modeAInternalCc = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...modeAMixedCc.payload, cc: ["inbound@email.awai.network"] }),
    }),
    env,
  );
  assert.equal(modeAInternalCc.status, 400);
  assert.equal(((await modeAInternalCc.json()) as { error: string }).error, "mail-relay.send/invalid-recipient");

  // Closed inbox must return key-mismatch for wrong Bearer token (no state oracle), account-closed only for valid token.
  const closed = await seedTwoMailboxes({ senderState: "closed" });
  const wrongOnClosed = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + OTHER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: "{}",
    }),
    closed.env,
  );
  assert.equal(wrongOnClosed.status, 403);
  assert.equal(((await wrongOnClosed.json()) as { error: string }).error, "mail-relay/key-mismatch");

  const validOnClosed = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: "{}",
    }),
    closed.env,
  );
  assert.equal(validOnClosed.status, 403);
  assert.equal(((await validOnClosed.json()) as { error: string }).error, "mail-relay/account-closed");

  // Mode B cc cap, mixed internal domain via cc, and subject control/length bounds.
  const extEnv: Env = {
    ...env,
    RESEND_API_KEY: "re_test_mock_key",
    OUTBOUND_FETCH: async () => new Response(JSON.stringify({ id: "re_unused" }), { status: 200 }),
  };
  for (const [label, payload, expectedErr] of [
    [
      "cc > MAX_RECIPIENTS",
      {
        to: "alice@example.com",
        cc: Array.from({ length: 10 }, (_, i) => `c${i}@example.com`),
        subject: "Too many",
        text: "hi",
      },
      "mail-relay.send/invalid-message",
    ],
    [
      "mixed internal in cc",
      {
        to: "alice@example.com",
        cc: ["j@email.awai.network"],
        subject: "Mixed",
        text: "hi",
      },
      "mail-relay.send/mixed-internal-external-recipients",
    ],
    [
      "subject CRLF",
      { to: "alice@example.com", subject: "ok\r\nBcc: evil@example.com", text: "hi" },
      "mail-relay.send/invalid-message",
    ],
    [
      "subject NUL",
      { to: "alice@example.com", subject: "ok\x00bad", text: "hi" },
      "mail-relay.send/invalid-message",
    ],
    [
      "subject > 998",
      { to: "alice@example.com", subject: "s".repeat(999), text: "hi" },
      "mail-relay.send/invalid-message",
    ],
  ] as const) {
    const res = await worker.fetch(
      new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + SENDER_BEARER_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }),
      extEnv,
    );
    assert.equal(res.status, 400, label);
    assert.equal(((await res.json()) as { error: string }).error, expectedErr, label);
  }

  // Trailing slash on /send without auth fails closed 401 with nosniff + no-store.
  const trailingSlashSend = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }),
    env,
  );
  assert.equal(trailingSlashSend.status, 401);
  assert.equal(trailingSlashSend.headers.get("x-content-type-options"), "nosniff");
  assert.equal(trailingSlashSend.headers.get("cache-control"), "no-store");
});

test("decentralizedRelay fails closed when unconfigured or http://, and dispatches Ed25519-signed job over https://", async () => {
  const { env } = await seedTwoMailboxes();

  // Unconfigured decentralizedRelay fails closed 503 even when SEND_EMAIL is present (zero silent fallback).
  const sendEmailOnly: Env = {
    ...env,
    SEND_EMAIL: {
      async send() {
        throw new Error("SEND_EMAIL must never be called when provider=decentralizedRelay");
      },
    },
  };
  const uncfgRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        provider: "decentralizedRelay",
        to: "alice@example.com",
        subject: "Decentralized test",
        text: "Should fail closed 503",
      }),
    }),
    sendEmailOnly,
  );
  assert.equal(uncfgRes.status, 503);
  const uncfgJson = (await uncfgRes.json()) as {
    ok: boolean;
    error: string;
    requiresOwner: boolean;
    providers: { decentralizedRelay: boolean; sendEmail: boolean };
  };
  assert.equal(uncfgJson.ok, false);
  assert.equal(uncfgJson.error, "mail-relay.outbound/provider-not-configured");
  assert.equal(uncfgJson.requiresOwner, true);
  assert.equal(uncfgJson.providers.decentralizedRelay, false);
  assert.equal(uncfgJson.providers.sendEmail, true);

  // Generate an Ed25519 signer keypair via WebCrypto.
  const edPair = (await crypto.subtle.generateKey(
    { name: "Ed25519" },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  const pkcs8B64 = b64url(new Uint8Array(await crypto.subtle.exportKey("pkcs8", edPair.privateKey)));

  // Insecure http:// URL stays disabled (fail-closed).
  const httpStatus = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/outbound/status"),
    {
      ...env,
      DECENTRALIZED_MTA_URL: "http://mta-1.email.awai.network",
      DECENTRALIZED_MTA_SIGNING_KEY: pkcs8B64,
      DECENTRALIZED_MTA_SIGNER_ID: "worker-primary",
    },
  );
  assert.equal(httpStatus.status, 200);
  const httpJson = (await httpStatus.json()) as {
    externalProviders: { decentralizedRelay: boolean };
  };
  assert.equal(httpJson.externalProviders.decentralizedRelay, false);

  // Valid https:// URL + Ed25519 key reports true (zero secret leaked) and sends verifiable signed job.
  let capturedUrl = "";
  let capturedBody = "";
  const liveEnv: Env = {
    ...env,
    DECENTRALIZED_MTA_URL: "https://mta-1.email.awai.network",
    DECENTRALIZED_MTA_SIGNING_KEY: pkcs8B64,
    DECENTRALIZED_MTA_SIGNER_ID: "worker-primary",
    OUTBOUND_FETCH: async (input, init) => {
      capturedUrl = String(input);
      capturedBody = String(init?.body ?? "");
      return new Response(JSON.stringify({ ok: true, jobId: "mta-accepted-001" }), { status: 202 });
    },
  };

  const statusRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/outbound/status"),
    liveEnv,
  );
  const statusText = await statusRes.text();
  assert.ok(!statusText.includes(pkcs8B64));
  assert.equal(
    (JSON.parse(statusText) as { externalProviders: { decentralizedRelay: boolean } }).externalProviders
      .decentralizedRelay,
    true,
  );

  const sendRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/inbox_awai_j/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + SENDER_BEARER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        provider: "decentralizedRelay",
        to: "alice@example.com",
        subject: "Self-hosted outbound",
        text: "Delivered through decentralized pool",
      }),
    }),
    liveEnv,
  );
  assert.equal(sendRes.status, 202);
  const sendText = await sendRes.text();
  assert.ok(!sendText.includes(pkcs8B64));
  assert.equal((JSON.parse(sendText) as { provider: string }).provider, "decentralizedRelay");
  assert.equal((JSON.parse(sendText) as { message_id: string }).message_id, "mta-accepted-001");
  assert.equal(capturedUrl, "https://mta-1.email.awai.network/v1/jobs");

  // Verify the Ed25519 signature over canonical sorted-key payload.
  const sentJob = JSON.parse(capturedBody) as Record<string, unknown> & {
    signature: { alg: string; keyId: string; sig: string };
  };
  assert.equal(sentJob.schema, "awai.decentralized-mta.job.v1");
  assert.equal(sentJob.signature.alg, "ed25519");
  assert.equal(sentJob.signature.keyId, "worker-primary");
  const { signature: sigObj, ...unsignedJob } = sentJob;
  const stable = (v: unknown): string => {
    if (v === null || typeof v !== "object") return JSON.stringify(v);
    if (Array.isArray(v)) return "[" + v.map(stable).join(",") + "]";
    const o = v as Record<string, unknown>;
    return (
      "{" +
      Object.keys(o)
        .sort()
        .filter((k) => o[k] !== undefined)
        .map((k) => JSON.stringify(k) + ":" + stable(o[k]))
        .join(",") +
      "}"
    );
  };
  const canonical = `awai.decentralized-mta.job.v1\n${stable(unsignedJob)}`;
  const sigValid = await crypto.subtle.verify(
    { name: "Ed25519" },
    edPair.publicKey,
    unb64url(sigObj.sig) as BufferSource,
    new TextEncoder().encode(canonical) as BufferSource,
  );
  assert.equal(sigValid, true);
});
