import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { health, handleEmail, type Env, type InboundMessage } from "../src/index.js";
import { parseEdn, toEdn, kw } from "../src/edn.js";
import { openRaw, sealRaw, sha256Hex, b64url, type EnvelopeDescriptor } from "../src/seal.js";
import { decodeBase64, MAX_MIME_DEPTH, MAX_MIME_PARTS, parseMime } from "../src/mime.js";
import { objectKeys, cidForDigest } from "../src/store.js";

const SUBJECT = "SECRET_SUBJECT_ZEBRA_12345";
const BODY = "SECRET_BODY_QUOKKA_67890";

function rawMessage(to: string): Uint8Array {
  const text = [
    "Authentication-Results: relay.itonami.cloud; spf=pass; dkim=pass; dmarc=pass",
    "From: Offers <offers@example.com>",
    "To: " + to,
    "Subject: " + SUBJECT,
    "Content-Type: text/plain; charset=utf-8",
    "",
    BODY,
    "",
  ].join("\r\n");
  return new TextEncoder().encode(text);
}

class FakeKV {
  map = new Map<string, string>();
  reads = 0;
  async get(k: string): Promise<string | null> { this.reads++; const v = this.map.get(k); return v === undefined ? null : v; }
  async put(k: string, v: string): Promise<void> { this.map.set(k, v); }
}

class FakeR2 {
  map = new Map<string, Uint8Array | string>();
  async head(k: string): Promise<object | null> { return this.map.has(k) ? {} : null; }
  writes = 0;
  async put(k: string, v: Uint8Array | string, opts?: { onlyIf?: { etagDoesNotMatch?: string } }): Promise<null> {
    this.writes++;
    if (opts?.onlyIf?.etagDoesNotMatch === "*" && this.map.has(k)) return null;
    this.map.set(k, v);
    return null;
  }
  async get(k: string): Promise<{ text(): Promise<string>; arrayBuffer(): Promise<ArrayBuffer> } | null> {
    const v = this.map.get(k);
    if (v === undefined) return null;
    if (typeof v === "string") return { async text() { return v; }, async arrayBuffer() { return new TextEncoder().encode(v).buffer as ArrayBuffer; } };
    const copy = new Uint8Array(v);
    return { async text() { return new TextDecoder().decode(copy); }, async arrayBuffer() { return copy.buffer as ArrayBuffer; } };
  }
}

function makeEnv(kv?: FakeKV, r2?: FakeR2): { env: Env; kv: FakeKV; r2: FakeR2 } {
  const k = kv ?? new FakeKV(); const r = r2 ?? new FakeR2();
  const env = { RELAY_DIR: k as unknown as KVNamespace, MAIL_BUCKET: r as unknown as R2Bucket, ALLOWED_INBOUND_DOMAINS: "email.awai.network", CANONICAL_MAIL_DOMAIN: "mail.itonami.cloud", MAX_MESSAGE_BYTES: "26214400" };
  return { env, kv: k, r2: r };
}

function makeMessage(to: string, raw: Uint8Array, rawSize?: number): InboundMessage & { rejected: string | null } {
  const stream = new ReadableStream<Uint8Array>({ start(c) { c.enqueue(new Uint8Array(raw)); c.close(); } });
  const m = { from: "offers@example.com", to, rawSize: rawSize ?? raw.length, raw: stream, rejected: null as string | null, setReject(r: string) { this.rejected = r; } };
  return m;
}

const EMPTY_DIR = "{:persona.directory/schema \"persona.core.v1\" :persona.directory/by-root {} :persona.directory/by-address {} :persona.directory/burned #{}}";

async function setupKeys(): Promise<{ priv: Uint8Array; pubB64: string }> {
  const pair = await crypto.subtle.generateKey({ name: "X25519" }, true, ["deriveBits"]) as CryptoKeyPair;
  const pub = new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey));
  const pkcs8 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", pair.privateKey));
  return { priv: pkcs8, pubB64: b64url(pub) };
}

function inboxEdn(pub: string, directory?: string): string {
  const dir = directory ?? EMPTY_DIR;
  return "{:origin \"203.0.113.9\" :address \"box@mail.itonami.cloud\" :directory " + dir + " :recipient {:id \"did:key:z6MkTestOwner\" :pub \"" + pub + "\" :custody :self} :webhooks []}";
}

function seedBox(kv: FakeKV, opts: { inbox: string; canonical: string; pub: string; directory?: string; originState?: string }): void {
  kv.map.set("address:" + opts.canonical, "{:inbox \"" + opts.inbox + "\" :kind :base}");
  kv.map.set("inbox:" + opts.inbox, inboxEdn(opts.pub, opts.directory));
  if (opts.originState) {
    kv.map.set("origin:203.0.113.9", "{:mail-relay/accounts {\"" + opts.inbox + "\" {:mail-relay.account/id \"" + opts.inbox + "\" :mail-relay.account/state :" + opts.originState + "}}}");
  }
}

test("seals round-trip byte-exact, no clear subject or body", async () => {
  const { priv, pubB64 } = await setupKeys();
  const kv = new FakeKV(); const r2 = new FakeR2();
  seedBox(kv, { inbox: "inbox_test1", canonical: "box@mail.itonami.cloud", pub: pubB64 });
  const { env } = makeEnv(kv, r2);
  const raw = rawMessage("box@email.awai.network");
  const msg = makeMessage("box@email.awai.network", raw);
  await handleEmail(msg, env);
  assert.equal(msg.rejected, null);
  const ks = objectKeys("inbox_test1", (await sha256Hex(raw)).slice(0, 16));
  const envelopeText = r2.map.get(ks.envelope) as string;
  assert.ok(envelopeText);
  assert.ok(!envelopeText.includes(SUBJECT) && !envelopeText.includes(BODY));
  const envelopeJson = JSON.parse(envelopeText) as { raw: EnvelopeDescriptor };
  const chunks: Uint8Array[] = [];
  for (let i = 0; i < envelopeJson.raw["envelope/chunks"]; i++) {
    const v = r2.map.get(ks.raw + "/" + i) as Uint8Array;
    assert.ok(v); chunks.push(v);
    assert.ok(!new TextDecoder().decode(v).includes(SUBJECT));
    assert.ok(!new TextDecoder().decode(v).includes(BODY));
  }
  const opened = await openRaw(envelopeJson.raw, "did:key:z6MkTestOwner", priv, chunks);
  assert.deepEqual([...opened], [...raw]);
  const indexText = r2.map.get(ks.index) as string;
  assert.ok(indexText);
  assert.ok(!indexText.includes(SUBJECT) && !indexText.includes(BODY));
  const index = parseEdn(indexText) as Record<string, unknown>;
  assert.equal(index[":mail/custody"], ":self");
  const cid = index[":mail/cid"] as string;
  assert.ok(cid.startsWith("b"));
  assert.equal(cidForDigest(String(index[":mail/ciphertext-digest"])), cid);
});

test("unlisted domains reject zero KV zero R2", async () => {
  for (const to of ["box@evil.example", "box@awai.network", "box@mail.itonami.cloud"]) {
    const kv = new FakeKV(); const r2 = new FakeR2(); const { env } = makeEnv(kv, r2);
    const msg = makeMessage(to, rawMessage(to));
    await handleEmail(msg, env);
    assert.equal(msg.rejected, "unlisted-domain", to);
    assert.equal(kv.reads, 0, to); assert.equal(r2.writes, 0, to);
  }
});

test("malformed multi-at reject zero KV zero R2", async () => {
  for (const to of ["no-at-sign", "a@@email.awai.network", "@email.awai.network", "a b@email.awai.network", "a@nodot"]) {
    const kv = new FakeKV(); const r2 = new FakeR2(); const { env } = makeEnv(kv, r2);
    const msg = makeMessage(to, rawMessage("box@email.awai.network"));
    await handleEmail(msg, env);
    assert.equal(msg.rejected, "unparseable-recipient", to);
    assert.equal(kv.reads, 0, to); assert.equal(r2.writes, 0, to);
  }
});

test("oversize header and stream reject zero KV zero R2", async () => {
  {
    const kv = new FakeKV(); const r2 = new FakeR2(); const { env } = makeEnv(kv, r2);
    const msg = makeMessage("box@email.awai.network", rawMessage("box@email.awai.network"), 26214401);
    await handleEmail(msg, env);
    assert.equal(msg.rejected, "too-large"); assert.equal(kv.reads, 0); assert.equal(r2.writes, 0);
  }
  {
    const kv = new FakeKV(); const r2 = new FakeR2(); const { env } = makeEnv(kv, r2);
    const big = new Uint8Array(26214401); big.fill(97);
    const msg = makeMessage("box@email.awai.network", big, 10);
    await handleEmail(msg, env);
    assert.equal(msg.rejected, "too-large"); assert.equal(kv.reads, 0); assert.equal(r2.writes, 0);
  }
});

test("unknown mailbox rejects zero R2", async () => {
  const kv = new FakeKV(); const r2 = new FakeR2(); const { env } = makeEnv(kv, r2);
  const msg = makeMessage("ghost@email.awai.network", rawMessage("ghost@email.awai.network"));
  await handleEmail(msg, env);
  assert.equal(msg.rejected, "unknown-address"); assert.equal(r2.writes, 0);
});

test("closed mailbox rejects zero R2", async () => {
  const { pubB64 } = await setupKeys();
  const kv = new FakeKV(); const r2 = new FakeR2();
  seedBox(kv, { inbox: "inbox_closed", canonical: "box@mail.itonami.cloud", pub: pubB64, originState: "closed" });
  const { env } = makeEnv(kv, r2);
  const msg = makeMessage("box@email.awai.network", rawMessage("box@email.awai.network"));
  await handleEmail(msg, env);
  assert.equal(msg.rejected, "account-closed"); assert.equal(r2.writes, 0);
});

test("burned disabled personas reject zero R2", async () => {
  const { pubB64 } = await setupKeys();
  for (const [state, reason] of [["burned", "address-burned"], ["disabled", "address-disabled"]] as const) {
    const kv = new FakeKV(); const r2 = new FakeR2();
    const burnedSet = state === "burned" ? "#{\"face@mail.itonami.cloud\"}" : "#{}";
    const dir = "{:persona.directory/schema \"persona.core.v1\" :persona.directory/by-root {\"did:key:z6MkTestOwner\" {\"face@mail.itonami.cloud\" {:persona/address \"face@mail.itonami.cloud\" :persona/state :" + state + "}}} :persona.directory/by-address {\"face@mail.itonami.cloud\" \"did:key:z6MkTestOwner\"} :persona.directory/burned " + burnedSet + "}";
    kv.map.set("address:face@mail.itonami.cloud", "{:inbox \"inbox_face\" :kind :persona}");
    kv.map.set("inbox:inbox_face", inboxEdn(pubB64, dir));
    const { env } = makeEnv(kv, r2);
    const msg = makeMessage("face@email.awai.network", rawMessage("face@email.awai.network"));
    await handleEmail(msg, env);
    assert.equal(msg.rejected, reason, state); assert.equal(r2.writes, 0, state);
  }
});

test("missing invalid key rejects zero R2", async () => {
  for (const pub of ["", "not-base64!!!", b64url(new Uint8Array(5))]) {
    const kv = new FakeKV(); const r2 = new FakeR2();
    seedBox(kv, { inbox: "inbox_nokey", canonical: "box@mail.itonami.cloud", pub });
    const { env } = makeEnv(kv, r2);
    const msg = makeMessage("box@email.awai.network", rawMessage("box@email.awai.network"));
    await handleEmail(msg, env);
    assert.equal(msg.rejected, "missing-recipient-key"); assert.equal(r2.writes, 0);
  }
});

test("EDN shapes parse and writer round-trips", () => {
  const addr = parseEdn("{:inbox \"inbox_abc\" :kind :base}") as Record<string, unknown>;
  assert.equal(addr[":inbox"], "inbox_abc"); assert.equal(addr[":kind"], ":base");
  const inbox = parseEdn("{:origin \"203.0.113.9\" :directory {:persona.directory/by-address {}} :recipient {:id \"did:key:z6MkX\" :pub \"QUJD\" :custody :self} :webhooks []}") as Record<string, unknown>;
  const recip = inbox[":recipient"] as Record<string, unknown>;
  assert.equal(recip[":pub"], "QUJD");
  const written = toEdn({ ":inbox": "inbox_abc", ":kind": kw("base") });
  const back = parseEdn(written) as Record<string, unknown>;
  assert.equal(back[":inbox"], "inbox_abc");
});

test("health 200 others 404 no CORS", async () => {
  const ok = await worker.fetch(new Request("https://x/health"), makeEnv().env);
  assert.equal(ok.status, 200);
  const body = await ok.json() as Record<string, unknown>;
  assert.equal(body["ok"], true);
  assert.equal(body["service"], "awai-email-inbound");
  assert.deepEqual(body["allowedDomains"], ["email.awai.network"]);
  assert.equal(body["zeroAccess"], true);
  assert.equal(ok.headers.get("access-control-allow-origin"), null);
  for (const p of ["/", "/inbox", "/health/extra"]) {
    const r = await worker.fetch(new Request("https://x" + p), makeEnv().env);
    assert.equal(r.status, 404, p);
    assert.equal(r.headers.get("access-control-allow-origin"), null, p);
  }
  const post = await worker.fetch(new Request("https://x/health", { method: "POST" }), makeEnv().env);
  assert.equal(post.status, 404);
});

test("health answers 503 and names the store that fails, hangs or is not bound", async () => {
  const read = async (env: Env): Promise<unknown[]> => {
    const r = await health(env, 50);
    const text = await r.text();
    assert.ok(!text.includes("secret-detail"), "no error text leaves the worker");
    const body = JSON.parse(text) as { ok: boolean; checks: { directory: boolean; mailStore: boolean } };
    return [r.status, body.ok, body.checks.directory, body.checks.mailStore];
  };
  assert.deepEqual(await read(makeEnv().env), [200, true, true, true]);
  const kv = new FakeKV(); kv.get = async () => { throw new Error("secret-detail"); };
  assert.deepEqual(await read(makeEnv(kv).env), [503, false, false, true]);
  const r2 = new FakeR2(); r2.head = () => new Promise(() => {});
  assert.deepEqual(await read(makeEnv(undefined, r2).env), [503, false, true, false]);
  assert.deepEqual(await read({} as Env), [503, false, false, false]);
});

test("deeply nested MIME and sibling part bombs are bounded and raw still seals byte-exact", async () => {
  let nested = "Content-Type: text/plain\r\n\r\nleaf";
  for (let i = 0; i < 80; i++) {
    const b = "b" + i;
    nested = `Content-Type: multipart/mixed; boundary=${b}\r\n\r\n--${b}\r\n${nested}\r\n--${b}--`;
  }
  const parsedNested = parseMime(nested);
  let depth = 0;
  let cur = parsedNested;
  let sawDepthExceeded = false;
  while (cur.parts && cur.parts.length > 0) {
    depth++;
    const next = cur.parts[0];
    if (next.malformed && next.malformed.name === "mime-depth-exceeded") {
      sawDepthExceeded = true;
      break;
    }
    cur = next;
  }
  assert.equal(sawDepthExceeded, true);
  assert.equal(depth, MAX_MIME_DEPTH + 1);

  const { priv, pubB64 } = await setupKeys();
  const kv = new FakeKV(); const r2 = new FakeR2();
  seedBox(kv, { inbox: "inbox_nested", canonical: "box@mail.itonami.cloud", pub: pubB64 });
  const rawNested = new TextEncoder().encode("From: a@example.com\r\nTo: box@email.awai.network\r\n" + nested);
  const msg = makeMessage("box@email.awai.network", rawNested);
  await handleEmail(msg, makeEnv(kv, r2).env);
  assert.equal(msg.rejected, null);
  const ks = objectKeys("inbox_nested", (await sha256Hex(rawNested)).slice(0, 16));
  const envJson = JSON.parse(r2.map.get(ks.envelope) as string) as { raw: EnvelopeDescriptor };
  const opened = await openRaw(envJson.raw, "did:key:z6MkTestOwner", priv, [r2.map.get(ks.raw + "/0") as Uint8Array]);
  assert.deepEqual([...opened], [...rawNested]);

  const chunks: string[] = [];
  for (let i = 0; i < 350; i++) {
    chunks.push(`--many\r\nContent-Type: text/plain\r\n\r\np${i}\r\n`);
  }
  const manyRaw = `Content-Type: multipart/mixed; boundary=many\r\n\r\n${chunks.join("")}--many--`;
  const parsedMany = parseMime(manyRaw);
  assert.ok(parsedMany.parts);
  assert.equal(parsedMany.parts.length, MAX_MIME_PARTS);
  const last = parsedMany.parts[parsedMany.parts.length - 1];
  assert.equal(last.malformed?.name, "mime-part-limit-exceeded");
});

test("streaming decodeBase64 preserves standard, whitespace, and partial outputs", () => {
  assert.equal(decodeBase64("SGVsbG8="), "Hello");
  assert.equal(decodeBase64("SGVs\r\nbG8 \t!"), "Hello");
  assert.equal(decodeBase64("SGVsbA=="), "Hell");
  assert.equal(decodeBase64("SGVsbA"), "Hell");
  assert.equal(decodeBase64("YQ"), "a");
});

test("overlong, non-ASCII, and control recipient addresses reject zero KV zero R2", async () => {
  const cases = [
    "a".repeat(65) + "@email.awai.network",
    "a".repeat(60) + "@" + ("x".repeat(60) + ".").repeat(4) + "email.awai.network",
    "user@" + "x".repeat(64) + ".email.awai.network",
    "bücher@email.awai.network",
    "user\r\n@email.awai.network",
    "user\x7f@email.awai.network",
  ];
  for (const to of cases) {
    const kv = new FakeKV(); const r2 = new FakeR2();
    const msg = makeMessage(to, rawMessage("box@email.awai.network"));
    await handleEmail(msg, makeEnv(kv, r2).env);
    assert.equal(msg.rejected, "unparseable-recipient", to);
    assert.equal(kv.reads, 0, to);
    assert.equal(r2.writes, 0, to);
  }
});

test("deeply nested EDN throws EDN nesting depth exceeded", () => {
  const deepVec = "[".repeat(70) + "]".repeat(70);
  assert.throws(() => parseEdn(deepVec), /EDN nesting depth exceeded/);
  const deepMap = "{:a ".repeat(70) + "1" + "}".repeat(70);
  assert.throws(() => parseEdn(deepMap), /EDN nesting depth exceeded/);
});

test("openRaw rejects unsupported envelope params, bad ephPub length, and out-of-range nonce-epoch", async () => {
  const { priv, pubB64 } = await setupKeys();
  const sealed = await sealRaw("mail:test:2026-12-29T00:00:00Z:0000000000000000:raw", new Uint8Array([1, 2, 3]), "0".repeat(64), "did:key:z6MkTestOwner", pubB64);
  await assert.rejects(() => openRaw({ ...sealed.envelope, "envelope/version": 2 }, "did:key:z6MkTestOwner", priv, sealed.chunks), /unsupported envelope version/);
  await assert.rejects(() => openRaw({ ...sealed.envelope, "envelope/alg": "aes-128-gcm" }, "did:key:z6MkTestOwner", priv, sealed.chunks), /unsupported envelope alg/);
  await assert.rejects(() => openRaw({ ...sealed.envelope, "envelope/kem": "ml-kem-768" }, "did:key:z6MkTestOwner", priv, sealed.chunks), /unsupported envelope kem/);
  await assert.rejects(() => openRaw({ ...sealed.envelope, "envelope/nonce-epoch": -1 }, "did:key:z6MkTestOwner", priv, sealed.chunks), /invalid nonce epoch/);
  await assert.rejects(() => openRaw({ ...sealed.envelope, "envelope/nonce-epoch": 0x100000000 }, "did:key:z6MkTestOwner", priv, sealed.chunks), /invalid nonce epoch/);
  const badEph = {
    ...sealed.envelope,
    "envelope/recipients": [{ ...sealed.envelope["envelope/recipients"][0], "recipient/ephemeral-pub": b64url(new Uint8Array(16)) }],
  };
  await assert.rejects(() => openRaw(badEph, "did:key:z6MkTestOwner", priv, sealed.chunks), /ephemeral pub length/);
});
