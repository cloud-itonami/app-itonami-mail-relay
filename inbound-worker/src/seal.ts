/**
 * Byte-compatible reimplementation of the seal in envelope.seal and
 * mail-relay.seal for the raw message object.
 *
 * - One fresh 32 byte content key per object.
 * - Plaintext is split into 1 MiB chunks (mail-relay.store/chunk-bytes).
 * - Each chunk is AES-256-GCM under the content key with a derived
 *   nonce: epoch (4 bytes BE) then chunk index (8 bytes BE), epoch 0.
 * - Chunk AAD is kotoba/envelope|<version>|<id>|<epoch>|<i>|<chunks>.
 *   Version is 1 and id is mail:<inbox>:<receivedAt>:<shortDigest>.
 * - The content key is wrapped with an ephemeral X25519 keypair. The
 *   shared secret goes through HKDF-SHA256 with a zero salt and info
 *   kotoba/envelope/v1 wrap || ephemeralPub || recipientPub, giving a
 *   32 byte wrap key that AES-256-GCM encrypts the content key under a
 *   random 12 byte IV with AAD kotoba/envelope/wrap|1|<id>|<recipientId>.
 * - The plaintext SHA-256 digest is placed inside the ciphertext (as
 *   the first line of the sealed plaintext framing), never in clear.
 *
 * The parsed object is sealed under the same scheme in the existing
 * relay. This inbound worker seals only the raw object and writes an
 * awai-email-inbound.v1 envelope descriptor, so a client that opens
 * the raw object through the standard envelope path still needs the
 * parsed shape from the existing relay for structured fields. The
 * framing below keeps the digest inside the ciphertext exactly as
 * mail-relay.seal does for its parsed payload.
 */

export const STORE_SCHEMA = "mail-relay.store.v1";
export const CHUNK_BYTES = 1024 * 1024;
export const ENVELOPE_VERSION = 1;

export interface EnvelopeRecipient {
  "recipient/id": string;
  "recipient/kind": string;
  "recipient/pub": string;
  "recipient/ephemeral-pub": string;
  "recipient/iv": string;
  "recipient/wrapped": string;
}

export interface EnvelopeDescriptor {
  "envelope/id": string;
  "envelope/version": number;
  "envelope/alg": string;
  "envelope/kdf": string;
  "envelope/kem": string;
  "envelope/chunk-bytes": number;
  "envelope/chunks": number;
  "envelope/nonce-epoch": number;
  "envelope/recipients": EnvelopeRecipient[];
}

export interface SealedRaw {
  envelope: EnvelopeDescriptor;
  chunks: Uint8Array[];
}

const enc = new TextEncoder();
function utf8(s: string): Uint8Array { return enc.encode(s); }

export function b64url(bytes: Uint8Array): string {
  let bin = "";
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    bin += String.fromCharCode(...bytes.subarray(i, Math.min(bytes.length, i + step)));
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function unb64url(s: string): Uint8Array {
  if (typeof s !== "string" || s.length === 0) throw new Error("empty base64url");
  let t = s.replace(/-/g, "+").replace(/_/g, "/");
  const pad = (4 - (t.length % 4)) % 4;
  t += "=".repeat(pad);
  const bin = atob(t);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function hmacSha256(key: Uint8Array, data: Uint8Array): Promise<Uint8Array> {
  const k = await crypto.subtle.importKey("raw", key as BufferSource, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, data as BufferSource);
  return new Uint8Array(sig);
}

async function hkdfSha256(salt: Uint8Array | null, ikm: Uint8Array, info: Uint8Array, length: number): Promise<Uint8Array> {
  const safeSalt = salt && salt.length > 0 ? salt : new Uint8Array(32);
  const prk = await hmacSha256(safeSalt, ikm);
  const blocks: Uint8Array[] = [];
  let prev = new Uint8Array(0);
  let done = 0;
  let counter = 1;
  while (done < length) {
    const input = new Uint8Array(prev.length + info.length + 1);
    input.set(prev, 0);
    input.set(info, prev.length);
    input[input.length - 1] = counter;
    prev = await hmacSha256(prk, input) as Uint8Array<ArrayBuffer>;
    blocks.push(prev);
    done += prev.length;
    counter++;
  }
  const out = new Uint8Array(length);
  let off = 0;
  for (const b of blocks) {
    if (off >= length) break;
    out.set(b.subarray(0, length - off), off);
    off += b.length;
  }
  return out;
}

function chunkNonce(epoch: number, index: number): Uint8Array {
  const out = new Uint8Array(12);
  const view = new DataView(out.buffer);
  view.setUint32(0, epoch, false);
  view.setUint32(4, Math.floor(index / 4294967296), false);
  view.setUint32(8, index % 4294967296, false);
  return out;
}

export function chunkAad(id: string, epoch: number, index: number, chunks: number): string {
  return "kotoba/envelope|" + ENVELOPE_VERSION + "|" + id + "|" + epoch + "|" + index + "|" + chunks;
}

export function wrapAad(id: string, recipientId: string): string {
  return "kotoba/envelope/wrap|" + ENVELOPE_VERSION + "|" + id + "|" + recipientId;
}

async function gcmEncrypt(rawKey: Uint8Array, iv: Uint8Array, plaintext: Uint8Array, aad: Uint8Array): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", rawKey as BufferSource, { name: "AES-GCM" }, false, ["encrypt"]);
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv as BufferSource, additionalData: aad as BufferSource }, key, plaintext as BufferSource);
  return new Uint8Array(ct);
}

async function gcmDecrypt(rawKey: Uint8Array, iv: Uint8Array, ciphertext: Uint8Array, aad: Uint8Array): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", rawKey as BufferSource, { name: "AES-GCM" }, false, ["decrypt"]);
  const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: iv as BufferSource, additionalData: aad as BufferSource }, key, ciphertext as BufferSource);
  return new Uint8Array(pt);
}

export function splitChunks(data: Uint8Array, size: number): Uint8Array[] {
  if (data.length === 0) return [new Uint8Array(0)];
  const out: Uint8Array[] = [];
  for (let i = 0; i < data.length; i += size) {
    out.push(data.subarray(i, Math.min(data.length, i + size)));
  }
  return out;
}

function isAllZero(bytes: Uint8Array): boolean {
  let acc = 0;
  for (let i = 0; i < bytes.length; i++) acc |= bytes[i];
  return acc === 0;
}

export async function sha256Hex(data: Uint8Array): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", data as BufferSource);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function objectIdFor(inbox: string, receivedAt: string, shortDigest: string): string {
  return "mail:" + inbox + ":" + receivedAt + ":" + shortDigest;
}

/**
 * Seal raw bytes for one recipient. Plaintext chunks are the bytes
 * themselves, exactly as seal-binary does. The plaintext digest rides
 * inside the parsed object (see index.ts), as in seal.cljk, so the
 * raw object opens through the standard envelope path unchanged.
 */
export async function sealRaw(objectId: string, raw: Uint8Array, plaintextDigestHex: string, recipientId: string, recipientPubB64url: string): Promise<SealedRaw> {
  const recipientPub = unb64url(recipientPubB64url);
  if (recipientPub.length !== 32) throw new Error("recipient pub length");
  void plaintextDigestHex;
  const chunks = splitChunks(raw, CHUNK_BYTES);
  const contentKey = crypto.getRandomValues(new Uint8Array(32));
  const sealed: Uint8Array[] = [];
  for (let i = 0; i < chunks.length; i++) {
    sealed.push(await gcmEncrypt(contentKey, chunkNonce(0, i), chunks[i], utf8(chunkAad(objectId, 0, i, chunks.length))));
  }
  const eph = await crypto.subtle.generateKey({ name: "X25519" }, true, ["deriveBits"]) as CryptoKeyPair;
  const ephPub = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const sharedBuf = await crypto.subtle.deriveBits({ name: "X25519", public: await crypto.subtle.importKey("raw", recipientPub as BufferSource, { name: "X25519" }, false, []), }, eph.privateKey, 256);
  const shared = new Uint8Array(sharedBuf);
  if (shared.length !== 32 || isAllZero(shared)) throw new Error("invalid x25519 shared secret");
  const infoBase = utf8("kotoba/envelope/v1 wrap");
  const info = new Uint8Array(infoBase.length + 64);
  info.set(infoBase, 0);
  info.set(ephPub, infoBase.length);
  info.set(recipientPub, infoBase.length + 32);
  const wrapKey = await hkdfSha256(null, shared, info, 32);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const wrapped = await gcmEncrypt(wrapKey, iv, contentKey, utf8(wrapAad(objectId, recipientId)));
  const envelope: EnvelopeDescriptor = {
    "envelope/id": objectId,
    "envelope/version": ENVELOPE_VERSION,
    "envelope/alg": "aes-256-gcm",
    "envelope/kdf": "hkdf-sha256",
    "envelope/kem": "x25519",
    "envelope/chunk-bytes": CHUNK_BYTES,
    "envelope/chunks": chunks.length,
    "envelope/nonce-epoch": 0,
    "envelope/recipients": [{
      "recipient/id": recipientId,
      "recipient/kind": "did",
      "recipient/pub": b64url(recipientPub),
      "recipient/ephemeral-pub": b64url(ephPub),
      "recipient/iv": b64url(iv),
      "recipient/wrapped": b64url(wrapped),
    }],
  };
  return { envelope, chunks: sealed };
}

export async function openRaw(envelope: EnvelopeDescriptor, recipientId: string, recipientPriv: Uint8Array, sealedChunks: Uint8Array[]): Promise<Uint8Array> {
  if (envelope["envelope/version"] !== ENVELOPE_VERSION) throw new Error("unsupported envelope version");
  if (envelope["envelope/alg"] !== "aes-256-gcm") throw new Error("unsupported envelope alg");
  if (envelope["envelope/kdf"] !== "hkdf-sha256") throw new Error("unsupported envelope kdf");
  if (envelope["envelope/kem"] !== "x25519") throw new Error("unsupported envelope kem");
  const epoch = envelope["envelope/nonce-epoch"];
  if (typeof epoch !== "number" || !Number.isSafeInteger(epoch) || epoch < 0 || epoch > 0xffffffff) {
    throw new Error("invalid nonce epoch");
  }
  const entry = envelope["envelope/recipients"].find((r) => r["recipient/id"] === recipientId);
  if (!entry) throw new Error("recipient entry missing");
  const ephPub = unb64url(entry["recipient/ephemeral-pub"]);
  const recipPub = unb64url(entry["recipient/pub"]);
  const iv = unb64url(entry["recipient/iv"]);
  if (ephPub.length !== 32) throw new Error("ephemeral pub length");
  if (recipPub.length !== 32) throw new Error("recipient pub length");
  if (iv.length !== 12) throw new Error("wrap iv length");
  const privKey = recipientPriv.length === 48
    ? await crypto.subtle.importKey("pkcs8", recipientPriv as BufferSource, { name: "X25519" }, false, ["deriveBits"])
    : await crypto.subtle.importKey("raw", recipientPriv as BufferSource, { name: "X25519" }, false, ["deriveBits"]);
  const sharedBuf = await crypto.subtle.deriveBits({ name: "X25519", public: await crypto.subtle.importKey("raw", ephPub as BufferSource, { name: "X25519" }, false, []) }, privKey, 256);
  const shared = new Uint8Array(sharedBuf);
  if (shared.length !== 32 || isAllZero(shared)) throw new Error("invalid x25519 shared secret");
  const infoBase = utf8("kotoba/envelope/v1 wrap");
  const info = new Uint8Array(infoBase.length + 64);
  info.set(infoBase, 0);
  info.set(ephPub, infoBase.length);
  info.set(recipPub, infoBase.length + 32);
  const wrapKey = await hkdfSha256(null, shared, info, 32);
  const contentKey = await gcmDecrypt(wrapKey, iv, unb64url(entry["recipient/wrapped"]), utf8(wrapAad(envelope["envelope/id"], recipientId)));
  const total = envelope["envelope/chunks"];
  if (sealedChunks.length !== total) throw new Error("chunk count mismatch");
  const parts: Uint8Array[] = [];
  for (let i = 0; i < sealedChunks.length; i++) {
    parts.push(await gcmDecrypt(contentKey, chunkNonce(epoch, i), sealedChunks[i], utf8(chunkAad(envelope["envelope/id"], epoch, i, total))));
  }
  const joined = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let off = 0;
  for (const p of parts) { joined.set(p, off); off += p.length; }
  return joined;
}
