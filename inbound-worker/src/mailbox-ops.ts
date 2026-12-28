/**
 * Key custody, KV registration planning, fail-closed KV entry verification,
 * Kagitaba vault piping, and zero-access decrypt verification for
 * awai-email-inbound.
 *
 * Not imported by index.ts, so the Cloudflare Worker bundle remains minimal.
 * Private keys, raw MIME, and decrypted message content are never logged or
 * included in error messages or receipt JSON.
 */

import { execFileSync, spawn } from "node:child_process";
import { createPrivateKey, createPublicKey } from "node:crypto";
import {
  chmodSync,
  closeSync,
  constants as fsConstants,
  existsSync,
  mkdtempSync,
  openSync,
  promises as fsPromises,
  readFileSync,
  rmSync,
} from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

import { asMap, kw, parseEdn, toEdn, type EdnMap } from "./edn.js";
import { parseRecipient } from "./index.js";
import { b64url, openRaw, sha256Hex, unb64url, type EnvelopeDescriptor } from "./seal.js";
import { SCHEMA, cidForDigest, kwOf, shortDigest } from "./store.js";

export const DEFAULT_ORIGIN = "email.awai.network";
export const DEFAULT_CANONICAL_DOMAIN = "mail.itonami.cloud";
export const DEFAULT_KAGITABA_BIN = join(homedir(), ".local", "bin", "kagitaba");
export const DEFAULT_KAGITABA_FIELD = "x25519 pkcs8 b64url";
export const ALLOWED_KAGITABA_COMPARTMENTS = new Set(["fleet", "personal"]);

const B58_ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const X25519_MULTICODEC = new Uint8Array([0xec, 0x01]);
const X25519_PKCS8_PREFIX = new Uint8Array([
  0x30, 0x2e, 0x02, 0x01, 0x00, 0x30, 0x05, 0x06,
  0x03, 0x2b, 0x65, 0x6e, 0x04, 0x22, 0x04, 0x20,
]);
const X25519_SPKI_PREFIX = new Uint8Array([
  0x30, 0x2a, 0x30, 0x05, 0x06, 0x03, 0x2b, 0x65,
  0x6e, 0x03, 0x21, 0x00,
]);

const INBOX_ID_RE = /^[A-Za-z0-9_-]{3,64}$/;
const STRICT_B64URL_RE = /^[A-Za-z0-9_-]+$/;
const STRICT_HEX_RE = /^[0-9a-fA-F]+$/;
const SHA256_PREF_RE = /^sha256:[0-9a-f]{64}$/;
const SHORT_SHA256_PREF_RE = /^sha256:[0-9a-f]{16}$/;

const RAW_SECRET_PATTERNS: Array<{ label: string; pattern: RegExp }> = [
  { label: "pem-marker", pattern: /-----BEGIN\b/i },
  { label: "private-key-phrase", pattern: /PRIVATE\s+KEY/i },
  { label: "pkcs8-marker", pattern: /pkcs8/i },
  { label: "x25519-priv-marker", pattern: /x25519[-_ ]?priv/i },
  { label: "privkey-marker", pattern: /\bpriv(?:ate)?[-_]?key\b/i },
  { label: "privateKey-marker", pattern: /\bprivateKey\b/ },
  { label: "mnemonic-marker", pattern: /\bmnemonic\b/i },
  { label: "passphrase-marker", pattern: /\bpassphrase\b/i },
  { label: "password-marker", pattern: /\bpassword\b/i },
  { label: "op-ref-marker", pattern: /op:\/\//i },
  { label: "x25519-pkcs8-asn1-b64", pattern: /MC4CAQAwBQYDK2VwBCIE/ },
  { label: "x25519-pkcs8-asn1-hex", pattern: /302e020100300506032b656e04220420/i },
];

const FORBIDDEN_EXACT_KEYS = new Set(["d", "p", "q", "dp", "dq", "qi", "oth", "k"]);
const FORBIDDEN_KEY_PATTERN =
  /(?:^|[:/_.-])(priv|private|pkcs8|secret|seed|scalar|sk|key-material|jwk-priv|token|password|passwd|passphrase|mnemonic)(?:$|[:/_.-])/i;

const ADDRESS_ALLOWED_KEYS = new Set([":inbox", ":kind"]);
const INBOX_ALLOWED_KEYS = new Set([":origin", ":address", ":directory", ":recipient", ":webhooks"]);
const RECIPIENT_ALLOWED_KEYS = new Set([":id", ":pub", ":custody"]);
const ORIGIN_ALLOWED_KEYS = new Set([":mail-relay/accounts"]);
const ACCOUNT_ALLOWED_KEYS = new Set([
  ":mail-relay.account/id",
  ":mail-relay.account/root",
  ":mail-relay.account/origin",
  ":mail-relay.account/state",
  ":mail-relay.account/opened-at",
  ":mail-relay.account/key-digest",
  ":mail-relay.account/invited-by",
]);

const utf8Encoder = new TextEncoder();
const utf8Decoder = new TextDecoder("utf-8", { fatal: false });

export interface GeneratedX25519Keypair {
  pubRaw: Uint8Array;
  pubB64url: string;
  pkcs8: Uint8Array;
  didKey: string;
  pubFingerprint: string;
}

export interface KvEntryPayload {
  key: string;
  value: string;
}

export interface OriginAccountEntry {
  inboxId: string;
  root: string;
  origin: string;
  state?: "active" | "closed";
  openedAt: number;
  keyDigest?: string;
  invitedBy?: string;
}

export interface RegistrationSpec {
  address: string;
  inboxId: string;
  recipientPubB64url: string;
  recipientId?: string;
  kind?: "base" | "persona";
}

export interface RegistrationPlan {
  origin: string;
  canonicalDomain: string;
  mailboxes: Array<{
    inputAddress: string;
    canonicalAddress: string;
    inboxId: string;
    recipientId: string;
    recipientPub: string;
    recipientPubFingerprint: string;
    custody: "self";
    kind: "base" | "persona";
  }>;
  entries: KvEntryPayload[];
}

export interface KvVerifyResult {
  ok: boolean;
  key: string;
  kind?: "address" | "inbox" | "origin";
  summary?: Record<string, unknown>;
  errors: string[];
}

export interface KagitabaStoreResult {
  stored: boolean;
  id: string;
  title: string;
  compartment: string;
  field: string;
  kagitabaFingerprint: string;
  publicKeyVerifiedFromVault: true;
  pubFingerprint: string;
}

export interface SealedMailBundle {
  envelopeJson: string;
  rawChunks: Uint8Array[];
  parsedChunks: Uint8Array[];
  indexEdnText?: string;
}

export interface DecryptVerifyResult {
  ok: true;
  envelopeId: string;
  recipientId: string;
  recipientPubFingerprint: string;
  custody: "self" | string;
  rawBytesLength: number;
  rawChunksCount: number;
  parsedChunksCount: number;
  plaintextDigest: string;
  plaintextDigestMatched: true;
  ciphertextDigest: string;
  ciphertextDigestMatched: boolean | null;
  cid: string | null;
  zeroLeakageChecked: true;
  leakedMarkersCount: 0;
  indexChecked: boolean;
  rawPlaintext?: Uint8Array;
}

export function zeroBytes(buf: Uint8Array | Buffer | undefined | null): void {
  if (!buf) return;
  buf.fill(0);
}

export function concatBytes(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

function bytesEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export function base58Encode(bytes: Uint8Array): string {
  const digits: number[] = [0];
  for (const b of bytes) {
    let carry = b;
    for (let i = 0; i < digits.length; i++) {
      const x = digits[i] * 256 + carry;
      digits[i] = x % 58;
      carry = Math.floor(x / 58);
    }
    while (carry > 0) {
      digits.push(carry % 58);
      carry = Math.floor(carry / 58);
    }
  }
  let leadingZeros = 0;
  for (const b of bytes) {
    if (b === 0) leadingZeros++;
    else break;
  }
  let out = "1".repeat(leadingZeros);
  for (let i = digits.length - 1; i >= 0; i--) out += B58_ALPHABET[digits[i]];
  return out;
}

export function x25519DidKey(pubRaw32: Uint8Array): string {
  if (pubRaw32.length !== 32) throw new Error("X25519 public key must be 32 bytes");
  return "did:key:z" + base58Encode(concatBytes([X25519_MULTICODEC, pubRaw32]));
}

export function decodeStrictB64url(s: string): Uint8Array {
  if (typeof s !== "string" || s.length === 0 || !STRICT_B64URL_RE.test(s)) {
    throw new Error("Invalid base64url encoding");
  }
  if (s.length % 4 === 1) throw new Error("Invalid base64url length");
  const out = unb64url(s);
  if (b64url(out) !== s) throw new Error("Non-canonical base64url encoding");
  return out;
}

function decodeStandardOrUrlBase64(s: string): Uint8Array {
  const clean = s.replace(/\s+/g, "");
  if (clean.length === 0 || !/^[A-Za-z0-9+/_-]+={0,2}$/.test(clean)) {
    throw new Error("Invalid base64 private key input");
  }
  const normalized = clean.replace(/-/g, "+").replace(/_/g, "/");
  const pad = (4 - (normalized.length % 4)) % 4;
  const bin = atob(normalized + "=".repeat(pad));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function decodeHexBytes(hex: string): Uint8Array {
  if (hex.length % 2 !== 0 || !STRICT_HEX_RE.test(hex)) {
    throw new Error("Invalid hex private key input");
  }
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function wrapRawX25519Pkcs8(raw32: Uint8Array): Uint8Array {
  if (raw32.length !== 32) throw new Error("X25519 raw private key must be 32 bytes");
  return concatBytes([X25519_PKCS8_PREFIX, raw32]);
}

function normalizePkcs8Bytes(bytes: Uint8Array): Uint8Array {
  if (bytes.length === 32) {
    return wrapRawX25519Pkcs8(bytes);
  }
  if (bytes.length === 48) {
    const prefix = bytes.subarray(0, 16);
    if (!bytesEqual(prefix, X25519_PKCS8_PREFIX)) {
      throw new Error("Unsupported PKCS#8 header (expected X25519)");
    }
    return new Uint8Array(bytes);
  }
  throw new Error("Unsupported X25519 private key length");
}

/**
 * Parses a private key from memory/stdin into normalized 48-byte X25519 PKCS#8 DER.
 * Never includes key bytes in thrown error messages.
 */
export function parsePrivateKeyInput(input: string | Uint8Array): Uint8Array {
  if (input instanceof Uint8Array) {
    if (input.length === 32 || input.length === 48) {
      return normalizePkcs8Bytes(input);
    }
    const text = utf8Decoder.decode(input);
    return parsePrivateKeyInput(text);
  }
  if (typeof input !== "string") throw new Error("Private key input must be string or bytes");
  const trimmed = input.trim();
  if (trimmed.length === 0) throw new Error("Private key input is empty");

  if (trimmed.startsWith("{")) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      throw new Error("Invalid JWK private key JSON");
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid JWK private key object");
    }
    const jwk = parsed as Record<string, unknown>;
    if (jwk["kty"] !== "OKP" || jwk["crv"] !== "X25519" || typeof jwk["d"] !== "string") {
      throw new Error("JWK must be OKP/X25519 with private field d");
    }
    const raw = decodeStrictB64url(jwk["d"]);
    try {
      if (raw.length !== 32) throw new Error("JWK X25519 scalar must be 32 bytes");
      return wrapRawX25519Pkcs8(raw);
    } finally {
      zeroBytes(raw);
    }
  }

  if (trimmed.includes("-----BEGIN")) {
    const match = /-----BEGIN PRIVATE KEY-----([\s\S]+?)-----END PRIVATE KEY-----/.exec(trimmed);
    if (!match) throw new Error("Unsupported PEM private key format");
    const der = decodeStandardOrUrlBase64(match[1]);
    try {
      return normalizePkcs8Bytes(der);
    } finally {
      zeroBytes(der);
    }
  }

  if ((trimmed.length === 64 || trimmed.length === 96) && STRICT_HEX_RE.test(trimmed)) {
    const raw = decodeHexBytes(trimmed);
    try {
      return normalizePkcs8Bytes(raw);
    } finally {
      zeroBytes(raw);
    }
  }

  const decoded = decodeStandardOrUrlBase64(trimmed);
  try {
    return normalizePkcs8Bytes(decoded);
  } finally {
    zeroBytes(decoded);
  }
}

export async function validateX25519PublicKey(pubB64url: string): Promise<Uint8Array> {
  const raw = decodeStrictB64url(pubB64url);
  if (raw.length !== 32) throw new Error("X25519 public key must decode to 32 bytes");
  try {
    await globalThis.crypto.subtle.importKey("raw", raw as BufferSource, { name: "X25519" }, false, []);
  } catch {
    throw new Error("Invalid X25519 public key bytes");
  }
  return raw;
}

export async function publicKeyFingerprint(pubB64url: string): Promise<string> {
  const raw = await validateX25519PublicKey(pubB64url);
  return "sha256:" + (await sha256Hex(raw));
}

export async function deriveX25519PublicFromPrivate(privBytes: Uint8Array): Promise<Uint8Array> {
  const pkcs8 = normalizePkcs8Bytes(privBytes);
  try {
    const privKeyObj = createPrivateKey({
      key: Buffer.from(pkcs8),
      format: "der",
      type: "pkcs8",
    });
    const pubKeyObj = createPublicKey(privKeyObj);
    const spki = new Uint8Array(pubKeyObj.export({ format: "der", type: "spki" }));
    if (spki.length !== 44 || !bytesEqual(spki.subarray(0, 12), X25519_SPKI_PREFIX)) {
      throw new Error("Derived public key is not X25519 SPKI");
    }
    const pubRaw = new Uint8Array(spki.subarray(12));
    await globalThis.crypto.subtle.importKey("raw", pubRaw as BufferSource, { name: "X25519" }, false, []);
    return pubRaw;
  } finally {
    zeroBytes(pkcs8);
  }
}

export async function generateX25519Keypair(): Promise<GeneratedX25519Keypair> {
  const pair = (await globalThis.crypto.subtle.generateKey(
    { name: "X25519" },
    true,
    ["deriveBits"],
  )) as CryptoKeyPair;
  const pubRaw = new Uint8Array(await globalThis.crypto.subtle.exportKey("raw", pair.publicKey));
  const pkcs8 = new Uint8Array(await globalThis.crypto.subtle.exportKey("pkcs8", pair.privateKey));
  const pubB64url = b64url(pubRaw);
  const didKey = x25519DidKey(pubRaw);
  const pubFingerprint = "sha256:" + (await sha256Hex(pubRaw));
  return { pubRaw, pubB64url, pkcs8, didKey, pubFingerprint };
}

export function canonicalizeAddress(
  rawAddress: string,
  canonicalDomain = DEFAULT_CANONICAL_DOMAIN,
): { local: string; domain: string; normalized: string; canonicalAddress: string } {
  const parsed = parseRecipient(rawAddress);
  if (!parsed) throw new Error("Invalid recipient address syntax");
  const canon = canonicalDomain.trim().toLowerCase();
  if (!canon || !parseRecipient(parsed.local + "@" + canon)) {
    throw new Error("Invalid canonical mail domain");
  }
  return {
    ...parsed,
    canonicalAddress: parsed.local + "@" + canon,
  };
}

function assertValidInboxId(inboxId: string): string {
  if (!INBOX_ID_RE.test(inboxId)) {
    throw new Error("Invalid inbox ID (expected 3..64 chars of [A-Za-z0-9_-])");
  }
  return inboxId;
}

export function emptyPersonaDirectory(): Record<string, unknown> {
  return {
    ":persona.directory/schema": "persona.core.v1",
    ":persona.directory/by-root": {},
    ":persona.directory/by-address": {},
    ":persona.directory/burned": new Set<string>(),
  };
}

export function buildAddressEdn(inboxId: string, kind: "base" | "persona" = "base"): string {
  assertValidInboxId(inboxId);
  if (kind !== "base" && kind !== "persona") throw new Error("Invalid address kind");
  return toEdn({ ":inbox": inboxId, ":kind": kw(kind) });
}

export async function buildInboxEdn(opts: {
  origin: string;
  canonicalAddress: string;
  recipientId: string;
  recipientPubB64url: string;
  custody?: "self";
}): Promise<string> {
  const custody = opts.custody ?? "self";
  if (custody !== "self") throw new Error("Only :self custody is permitted");
  if (!opts.origin || opts.origin.trim().length === 0) throw new Error("Origin is required");
  if (!parseRecipient(opts.canonicalAddress)) throw new Error("Invalid canonical address");
  if (!opts.recipientId || opts.recipientId.trim().length === 0) throw new Error("Recipient ID is required");
  await validateX25519PublicKey(opts.recipientPubB64url);
  return toEdn({
    ":origin": opts.origin.trim().toLowerCase(),
    ":address": opts.canonicalAddress.trim().toLowerCase(),
    ":directory": emptyPersonaDirectory(),
    ":recipient": {
      ":id": opts.recipientId.trim(),
      ":pub": opts.recipientPubB64url,
      ":custody": kw("self"),
    },
    ":webhooks": [],
  });
}

export function buildOriginRegistryEdn(entries: OriginAccountEntry[]): string {
  const accounts: Record<string, Record<string, unknown>> = {};
  for (const e of entries) {
    assertValidInboxId(e.inboxId);
    if (!e.root || e.root.trim().length === 0) throw new Error("Account root is required");
    if (!e.origin || e.origin.trim().length === 0) throw new Error("Account origin is required");
    const state = e.state ?? "active";
    if (state !== "active" && state !== "closed") throw new Error("Invalid account state");
    if (!Number.isSafeInteger(e.openedAt) || e.openedAt < 0) throw new Error("Invalid account openedAt");
    const acct: Record<string, unknown> = {
      ":mail-relay.account/id": e.inboxId,
      ":mail-relay.account/root": e.root.trim(),
      ":mail-relay.account/origin": e.origin.trim().toLowerCase(),
      ":mail-relay.account/state": kw(state),
      ":mail-relay.account/opened-at": e.openedAt,
    };
    if (e.keyDigest !== undefined) {
      if (!SHA256_PREF_RE.test(e.keyDigest)) throw new Error("Invalid key-digest format");
      acct[":mail-relay.account/key-digest"] = e.keyDigest;
    }
    if (e.invitedBy !== undefined) {
      if (!e.invitedBy.trim()) throw new Error("Invalid invitedBy");
      acct[":mail-relay.account/invited-by"] = e.invitedBy.trim();
    }
    accounts[e.inboxId] = acct;
  }
  return toEdn({ ":mail-relay/accounts": accounts });
}

function scanStringForSecrets(value: string, path: string, errors: string[]): void {
  for (const { label, pattern } of RAW_SECRET_PATTERNS) {
    if (pattern.test(value)) {
      errors.push(`forbidden-secret-pattern:${label}@${path}`);
    }
  }
  const trimmed = value.trim();
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    try {
      const obj = JSON.parse(trimmed) as unknown;
      if (obj && typeof obj === "object" && !Array.isArray(obj)) {
        const rec = obj as Record<string, unknown>;
        if (Object.prototype.hasOwnProperty.call(rec, "d") && ("kty" in rec || "crv" in rec)) {
          errors.push(`embedded-jwk-private-field@${path}`);
        }
      }
    } catch {
      // Not JSON; ignore.
    }
  }
}

function scanValueRecursive(value: unknown, path: string, errors: string[]): void {
  if (typeof value === "string") {
    scanStringForSecrets(value, path, errors);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => scanValueRecursive(item, `${path}[${idx}]`, errors));
    return;
  }
  if (value instanceof Set) {
    let idx = 0;
    for (const item of value) {
      scanValueRecursive(item, `${path}#{${idx++}}`, errors);
    }
    return;
  }
  const m = asMap(value);
  if (m) {
    for (const [rawKey, v] of Object.entries(m)) {
      const normalizedKey = rawKey.startsWith(":") ? rawKey.slice(1) : rawKey;
      const lowerKey = normalizedKey.toLowerCase();
      if (FORBIDDEN_EXACT_KEYS.has(lowerKey) || FORBIDDEN_KEY_PATTERN.test(normalizedKey)) {
        errors.push(`forbidden-key:${rawKey}@${path}`);
      }
      scanValueRecursive(v, `${path}.${rawKey}`, errors);
    }
  }
}

function assertOnlyKeys(map: EdnMap, allowed: Set<string>, path: string, errors: string[]): void {
  for (const k of Object.keys(map)) {
    if (!allowed.has(k)) errors.push(`unexpected-key:${k}@${path}`);
  }
}

export async function verifyKvEntry(key: string, ednText: string): Promise<KvVerifyResult> {
  const errors: string[] = [];
  if (typeof key !== "string" || key.trim().length === 0) {
    return { ok: false, key: String(key), errors: ["empty-kv-key"] };
  }
  if (typeof ednText !== "string" || ednText.trim().length === 0) {
    return { ok: false, key, errors: ["empty-edn"] };
  }

  for (const { label, pattern } of RAW_SECRET_PATTERNS) {
    if (pattern.test(ednText)) {
      errors.push(`raw-forbidden-pattern:${label}`);
    }
  }

  let parsed: unknown;
  try {
    parsed = parseEdn(ednText);
  } catch {
    errors.push("invalid-edn");
    return { ok: false, key, errors };
  }

  const root = asMap(parsed);
  if (!root) {
    errors.push("edn-root-not-map");
    return { ok: false, key, errors };
  }

  scanValueRecursive(root, "$", errors);

  if (key.startsWith("address:")) {
    const addr = key.slice("address:".length);
    if (!parseRecipient(addr)) errors.push("invalid-address-kv-key");
    assertOnlyKeys(root, ADDRESS_ALLOWED_KEYS, "$", errors);
    const inboxId = root[":inbox"];
    const kind = kwOf(root[":kind"]);
    if (typeof inboxId !== "string" || !INBOX_ID_RE.test(inboxId)) {
      errors.push("invalid-address-inbox-id");
    }
    if (kind !== "base" && kind !== "persona") {
      errors.push("invalid-address-kind");
    }
    return {
      ok: errors.length === 0,
      key,
      kind: "address",
      summary: errors.length === 0 ? { inbox: inboxId, addressKind: kind } : undefined,
      errors,
    };
  }

  if (key.startsWith("inbox:")) {
    const inboxId = key.slice("inbox:".length);
    if (!INBOX_ID_RE.test(inboxId)) errors.push("invalid-inbox-kv-key");
    assertOnlyKeys(root, INBOX_ALLOWED_KEYS, "$", errors);

    const origin = root[":origin"];
    if (typeof origin !== "string" || origin.trim().length === 0) {
      errors.push("invalid-inbox-origin");
    }
    const addr = root[":address"];
    if (typeof addr !== "string" || !parseRecipient(addr)) {
      errors.push("invalid-inbox-address");
    }
    const dir = asMap(root[":directory"]);
    if (!dir) {
      errors.push("invalid-inbox-directory");
    } else if (dir[":persona.directory/schema"] !== "persona.core.v1") {
      errors.push("invalid-persona-directory-schema");
    }
    const webhooks = root[":webhooks"];
    if (!Array.isArray(webhooks) || !webhooks.every((w) => typeof w === "string")) {
      errors.push("invalid-inbox-webhooks");
    }

    let pubFingerprint: string | undefined;
    let recipientId: string | undefined;
    const recip = asMap(root[":recipient"]);
    if (!recip) {
      errors.push("missing-recipient-map");
    } else {
      assertOnlyKeys(recip, RECIPIENT_ALLOWED_KEYS, "$.:recipient", errors);
      const idV = recip[":id"];
      const pubV = recip[":pub"];
      const custV = kwOf(recip[":custody"]);
      if (typeof idV !== "string" || idV.trim().length === 0) {
        errors.push("invalid-recipient-id");
      } else {
        recipientId = idV;
      }
      if (custV !== "self") {
        errors.push("recipient-custody-must-be-self");
      }
      if (typeof pubV !== "string" || pubV.length === 0) {
        errors.push("invalid-recipient-pub");
      } else {
        try {
          pubFingerprint = await publicKeyFingerprint(pubV);
        } catch {
          errors.push("invalid-recipient-x25519-pub");
        }
      }
    }

    return {
      ok: errors.length === 0,
      key,
      kind: "inbox",
      summary:
        errors.length === 0
          ? {
              inbox: inboxId,
              origin,
              address: addr,
              recipientId,
              recipientPubFingerprint: pubFingerprint,
              custody: "self",
            }
          : undefined,
      errors,
    };
  }

  if (key.startsWith("origin:")) {
    const originName = key.slice("origin:".length);
    if (!originName || originName.trim().length === 0) errors.push("invalid-origin-kv-key");
    assertOnlyKeys(root, ORIGIN_ALLOWED_KEYS, "$", errors);
    const accounts = asMap(root[":mail-relay/accounts"]);
    const accountIds: string[] = [];
    if (!accounts) {
      errors.push("invalid-origin-accounts-map");
    } else {
      for (const [acctKey, acctVal] of Object.entries(accounts)) {
        if (!INBOX_ID_RE.test(acctKey)) errors.push(`invalid-account-key:${acctKey}`);
        const acct = asMap(acctVal);
        if (!acct) {
          errors.push(`invalid-account-entry:${acctKey}`);
          continue;
        }
        assertOnlyKeys(acct, ACCOUNT_ALLOWED_KEYS, `$.:mail-relay/accounts.${acctKey}`, errors);
        if (acct[":mail-relay.account/id"] !== acctKey) {
          errors.push(`account-id-mismatch:${acctKey}`);
        }
        if (typeof acct[":mail-relay.account/root"] !== "string" || !String(acct[":mail-relay.account/root"]).trim()) {
          errors.push(`invalid-account-root:${acctKey}`);
        }
        if (acct[":mail-relay.account/origin"] !== originName) {
          errors.push(`account-origin-mismatch:${acctKey}`);
        }
        const st = kwOf(acct[":mail-relay.account/state"]);
        if (st !== "active" && st !== "closed") {
          errors.push(`invalid-account-state:${acctKey}`);
        }
        const openedAt = acct[":mail-relay.account/opened-at"];
        if (typeof openedAt !== "number" || !Number.isSafeInteger(openedAt) || openedAt < 0) {
          errors.push(`invalid-account-opened-at:${acctKey}`);
        }
        if (acct[":mail-relay.account/key-digest"] !== undefined) {
          const kd = acct[":mail-relay.account/key-digest"];
          if (typeof kd !== "string" || !SHA256_PREF_RE.test(kd)) {
            errors.push(`invalid-account-key-digest:${acctKey}`);
          }
        }
        if (acct[":mail-relay.account/invited-by"] !== undefined) {
          const ib = acct[":mail-relay.account/invited-by"];
          if (typeof ib !== "string" || !ib.trim()) {
            errors.push(`invalid-account-invited-by:${acctKey}`);
          }
        }
        accountIds.push(acctKey);
      }
    }
    return {
      ok: errors.length === 0,
      key,
      kind: "origin",
      summary: errors.length === 0 ? { origin: originName, accountCount: accountIds.length, accountIds } : undefined,
      errors,
    };
  }

  errors.push("unsupported-kv-key-prefix");
  return { ok: false, key, errors };
}

export async function planRegistration(
  specs: RegistrationSpec[],
  opts?: { origin?: string; canonicalDomain?: string; openedAt?: number },
): Promise<RegistrationPlan> {
  if (specs.length === 0) throw new Error("At least one registration entry is required");
  const origin = (opts?.origin ?? DEFAULT_ORIGIN).trim().toLowerCase();
  const canonicalDomain = (opts?.canonicalDomain ?? DEFAULT_CANONICAL_DOMAIN).trim().toLowerCase();
  const openedAt = opts?.openedAt ?? Date.now();
  const mailboxes: RegistrationPlan["mailboxes"] = [];
  const entries: KvEntryPayload[] = [];
  const originAccounts: OriginAccountEntry[] = [];
  const seenCanonical = new Set<string>();
  const seenInbox = new Set<string>();

  for (const spec of specs) {
    const addr = canonicalizeAddress(spec.address, canonicalDomain);
    const inboxId = assertValidInboxId(spec.inboxId);
    if (seenCanonical.has(addr.canonicalAddress)) {
      throw new Error("Duplicate canonical address in plan");
    }
    if (seenInbox.has(inboxId)) {
      throw new Error("Duplicate inbox ID in plan");
    }
    seenCanonical.add(addr.canonicalAddress);
    seenInbox.add(inboxId);

    const pubRaw = await validateX25519PublicKey(spec.recipientPubB64url);
    const recipientId = spec.recipientId?.trim() || x25519DidKey(pubRaw);
    const pubFingerprint = "sha256:" + (await sha256Hex(pubRaw));
    const kind = spec.kind ?? "base";

    const addrKey = "address:" + addr.canonicalAddress;
    const addrVal = buildAddressEdn(inboxId, kind);
    const inboxKey = "inbox:" + inboxId;
    const inboxVal = await buildInboxEdn({
      origin,
      canonicalAddress: addr.canonicalAddress,
      recipientId,
      recipientPubB64url: spec.recipientPubB64url,
      custody: "self",
    });

    entries.push({ key: addrKey, value: addrVal });
    entries.push({ key: inboxKey, value: inboxVal });
    originAccounts.push({
      inboxId,
      root: recipientId,
      origin,
      state: "active",
      openedAt,
    });
    mailboxes.push({
      inputAddress: addr.normalized,
      canonicalAddress: addr.canonicalAddress,
      inboxId,
      recipientId,
      recipientPub: spec.recipientPubB64url,
      recipientPubFingerprint: pubFingerprint,
      custody: "self",
      kind,
    });
  }

  entries.push({
    key: "origin:" + origin,
    value: buildOriginRegistryEdn(originAccounts),
  });

  for (const entry of entries) {
    const check = await verifyKvEntry(entry.key, entry.value);
    if (!check.ok) {
      throw new Error(`Generated KV entry failed verification (${entry.key}): ${check.errors.join(",")}`);
    }
  }

  return { origin, canonicalDomain, mailboxes, entries };
}

/**
 * Stores an X25519 PKCS#8 private key in Kagitaba via a 0600 kernel FIFO
 * (zero plaintext bytes written to disk, zero secrets in argv), then reads it
 * back in memory to confirm the derived public key matches byte-for-byte.
 */
export async function storeKeyInKagitabaAndVerify(opts: {
  pkcs8: Uint8Array;
  expectedPubB64url: string;
  title: string;
  compartment?: string;
  field?: string;
  kagitabaBin?: string;
  vaultPath?: string;
  updateIfExists?: boolean;
}): Promise<KagitabaStoreResult> {
  const compartment = opts.compartment ?? "fleet";
  if (!ALLOWED_KAGITABA_COMPARTMENTS.has(compartment)) {
    throw new Error(`Unsupported kagitaba compartment (allowed: fleet, personal)`);
  }
  const field = opts.field ?? DEFAULT_KAGITABA_FIELD;
  const kagitabaBin = opts.kagitabaBin ?? DEFAULT_KAGITABA_BIN;
  if (!opts.title || opts.title.trim().length === 0) throw new Error("Kagitaba item title is required");

  const pkcs8B64 = b64url(opts.pkcs8);
  const expectedKagitabaFp = "sha256:" + (await sha256Hex(utf8Encoder.encode(pkcs8B64))).slice(0, 16);
  const payloadBuf = Buffer.from(pkcs8B64 + "\n", "utf8");
  const tmpDir = mkdtempSync(join(tmpdir(), "awai-kagitaba-"));
  const fifoPath = join(tmpDir, "secret.fifo");
  let childExited = false;
  let unblocked = false;

  const unblockFifoIfWaiting = (): void => {
    if (unblocked) return;
    unblocked = true;
    try {
      const fd = openSync(fifoPath, fsConstants.O_RDONLY | fsConstants.O_NONBLOCK);
      closeSync(fd);
    } catch {
      // FIFO already closed or removed.
    }
  };

  try {
    chmodSync(tmpDir, 0o700);
    execFileSync("mkfifo", ["-m", "0600", fifoPath], { stdio: ["ignore", "ignore", "pipe"] });
    chmodSync(fifoPath, 0o600);

    const importArgs = [
      "import-file",
      "--title",
      opts.title,
      "--kind",
      "api",
      "--compartment",
      compartment,
      "--field",
      field,
      "--file",
      fifoPath,
    ];
    if (opts.vaultPath) importArgs.push("--vault", opts.vaultPath);
    if (opts.updateIfExists) importArgs.push("--update-if-exists");

    const child = spawn(kagitabaBin, importArgs, { stdio: ["ignore", "pipe", "pipe"] });
    const stdoutChunks: Buffer[] = [];
    const stderrChunks: Buffer[] = [];
    child.stdout.on("data", (chunk: Buffer) => stdoutChunks.push(chunk));
    child.stderr.on("data", (chunk: Buffer) => stderrChunks.push(chunk));

    const writerPromise = (async (): Promise<void> => {
      let handle: fsPromises.FileHandle | undefined;
      try {
        handle = await fsPromises.open(fifoPath, "w");
        if (!childExited) {
          await handle.write(payloadBuf, 0, payloadBuf.length, null);
        }
      } catch (err) {
        if (!childExited) throw err;
      } finally {
        zeroBytes(payloadBuf);
        if (handle) {
          try {
            await handle.close();
          } catch {
            // Ignore close error on broken pipe.
          }
        }
      }
    })();

    const exitCode = await new Promise<number>((resolve, reject) => {
      child.on("error", (err) => {
        childExited = true;
        unblockFifoIfWaiting();
        reject(err);
      });
      child.on("close", (code) => {
        childExited = true;
        unblockFifoIfWaiting();
        resolve(code ?? 1);
      });
    });

    await writerPromise;

    const stdoutText = Buffer.concat(stdoutChunks).toString("utf8").trim();
    const stderrText = Buffer.concat(stderrChunks).toString("utf8").trim();
    if (exitCode !== 0) {
      throw new Error(`kagitaba import-file failed (exit ${exitCode}): ${stderrText || "unknown error"}`);
    }

    const importJson = JSON.parse(stdoutText) as {
      stored?: boolean;
      id?: string;
      title?: string;
      field?: string;
      fingerprint?: string;
    };
    if (!importJson.stored || !importJson.id || !importJson.fingerprint) {
      throw new Error("kagitaba import-file did not confirm storage receipt");
    }
    if (!SHORT_SHA256_PREF_RE.test(importJson.fingerprint) || importJson.fingerprint !== expectedKagitabaFp) {
      throw new Error("kagitaba import-file fingerprint mismatch");
    }

    const revealArgs = ["reveal", "--title", opts.title, "--field", field];
    if (opts.vaultPath) revealArgs.push("--vault", opts.vaultPath);
    const revealedBuf = execFileSync(kagitabaBin, revealArgs, {
      stdio: ["ignore", "pipe", "pipe"],
      maxBuffer: 1024 * 1024,
    }) as Buffer;

    let parsedPriv: Uint8Array | undefined;
    let derivedPub: Uint8Array | undefined;
    try {
      parsedPriv = parsePrivateKeyInput(revealedBuf);
      zeroBytes(revealedBuf);
      derivedPub = await deriveX25519PublicFromPrivate(parsedPriv);
      const expectedPub = decodeStrictB64url(opts.expectedPubB64url);
      if (!bytesEqual(derivedPub, expectedPub)) {
        throw new Error("Kagitaba read-back public key mismatch");
      }
      const pubFingerprint = "sha256:" + (await sha256Hex(derivedPub));
      return {
        stored: true,
        id: importJson.id,
        title: opts.title,
        compartment,
        field,
        kagitabaFingerprint: importJson.fingerprint,
        publicKeyVerifiedFromVault: true,
        pubFingerprint,
      };
    } finally {
      zeroBytes(revealedBuf);
      zeroBytes(parsedPriv);
      zeroBytes(derivedPub);
    }
  } finally {
    zeroBytes(payloadBuf);
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

function containsSubsequence(haystack: Uint8Array, needle: Uint8Array): boolean {
  if (needle.length === 0 || needle.length > haystack.length) return false;
  return Buffer.from(haystack).indexOf(Buffer.from(needle)) >= 0;
}

function collectLeakageMarkers(
  parts: EdnMap | null,
  extraMarkers?: string[],
): string[] {
  const markers = new Set<string>();
  const addIfSubstantive = (v: unknown): void => {
    if (typeof v !== "string") return;
    const trimmed = v.trim();
    if (trimmed.length >= 4) markers.add(trimmed);
  };
  if (parts) {
    addIfSubstantive(parts[":subject"]);
    addIfSubstantive(parts[":text"]);
    addIfSubstantive(parts[":html"]);
  }
  for (const m of extraMarkers ?? []) {
    if (typeof m === "string" && m.trim().length > 0) markers.add(m.trim());
  }
  return [...markers];
}

export async function decryptSealedMail(
  bundle: SealedMailBundle,
  opts: {
    privateKeyInput: string | Uint8Array;
    recipientId?: string;
    includeRawPlaintext?: boolean;
    forbiddenPlaintextMarkers?: string[];
  },
): Promise<DecryptVerifyResult> {
  let envelopeObj: { raw: EnvelopeDescriptor; parsed: EnvelopeDescriptor; custody?: string };
  try {
    envelopeObj = JSON.parse(bundle.envelopeJson) as {
      raw: EnvelopeDescriptor;
      parsed: EnvelopeDescriptor;
      custody?: string;
    };
  } catch {
    throw new Error("Invalid envelope.json");
  }
  if (!envelopeObj.raw || !envelopeObj.parsed) {
    throw new Error("envelope.json must contain raw and parsed descriptors");
  }

  let pkcs8: Uint8Array | undefined;
  let derivedPub: Uint8Array | undefined;
  try {
    pkcs8 = parsePrivateKeyInput(opts.privateKeyInput);
    derivedPub = await deriveX25519PublicFromPrivate(pkcs8);
    const derivedPubB64 = b64url(derivedPub);
    const pubFingerprint = "sha256:" + (await sha256Hex(derivedPub));

    const recipients = envelopeObj.raw["envelope/recipients"];
    if (!Array.isArray(recipients) || recipients.length === 0) {
      throw new Error("Envelope contains no recipients");
    }

    let recipientId = opts.recipientId;
    if (recipientId) {
      const entry = recipients.find((r) => r["recipient/id"] === recipientId);
      if (!entry) throw new Error("Specified recipient ID not found in envelope");
      if (entry["recipient/pub"] !== derivedPubB64) {
        throw new Error("Private key does not match recipient public key");
      }
    } else {
      const match = recipients.find((r) => r["recipient/pub"] === derivedPubB64);
      if (!match) throw new Error("No envelope recipient matches supplied private key");
      recipientId = match["recipient/id"];
    }

    const rawPlaintext = await openRaw(envelopeObj.raw, recipientId, pkcs8, bundle.rawChunks);
    const parsedBytes = await openRaw(envelopeObj.parsed, recipientId, pkcs8, bundle.parsedChunks);
    const parsedEdnText = utf8Decoder.decode(parsedBytes);
    const parsedPayload = asMap(parseEdn(parsedEdnText));
    if (!parsedPayload) throw new Error("Decrypted parsed payload is not an EDN map");
    if (parsedPayload[":mail-relay.store/schema"] !== SCHEMA) {
      throw new Error("Unexpected sealed payload schema");
    }

    const expectedPlaintextDigest = parsedPayload[":mail-relay.store/plaintext-digest"];
    if (typeof expectedPlaintextDigest !== "string" || !/^[0-9a-f]{64}$/.test(expectedPlaintextDigest)) {
      throw new Error("Missing or invalid plaintext-digest inside sealed parsed payload");
    }

    const actualPlaintextDigest = await sha256Hex(rawPlaintext);
    if (actualPlaintextDigest !== expectedPlaintextDigest) {
      throw new Error("plaintext-digest-mismatch");
    }

    const shortId = shortDigest(actualPlaintextDigest);
    const envelopeId = envelopeObj.raw["envelope/id"];
    if (
      typeof envelopeId !== "string" ||
      (!envelopeId.endsWith(":" + shortId + ":raw") && !envelopeId.endsWith(":" + shortId))
    ) {
      throw new Error("envelope-id-digest-mismatch");
    }
    const parsedEnvelopeId = envelopeObj.parsed["envelope/id"];
    if (
      typeof parsedEnvelopeId !== "string" ||
      (!parsedEnvelopeId.endsWith(":" + shortId + ":parsed") && !parsedEnvelopeId.endsWith(":" + shortId))
    ) {
      throw new Error("parsed-envelope-id-digest-mismatch");
    }

    const actualCiphertextDigest = await sha256Hex(concatBytes(bundle.rawChunks));
    const expectedCid = cidForDigest(actualCiphertextDigest);
    let ciphertextDigestMatched: boolean | null = null;
    let custody: string = envelopeObj.custody ?? "unknown";
    let indexChecked = false;

    if (bundle.indexEdnText !== undefined) {
      indexChecked = true;
      const idx = asMap(parseEdn(bundle.indexEdnText));
      if (!idx) throw new Error("Clear index is not a valid EDN map");
      if (idx[":mail/sealed"] !== true) throw new Error("index-not-marked-sealed");
      if (idx[":mail/id"] !== shortId) throw new Error("index-id-mismatch");
      if (idx[":mail/size"] !== rawPlaintext.length) throw new Error("index-size-mismatch");
      if (idx[":mail/ciphertext-digest"] !== actualCiphertextDigest) {
        throw new Error("index-ciphertext-digest-mismatch");
      }
      if (idx[":mail/cid"] !== expectedCid) {
        throw new Error("index-cid-mismatch");
      }
      ciphertextDigestMatched = true;
      const idxCustody = kwOf(idx[":mail/custody"]);
      if (idxCustody) custody = idxCustody;
    }

    const parts = asMap(parsedPayload[":mail-relay.store/parts"]);
    const markers = collectLeakageMarkers(parts, opts.forbiddenPlaintextMarkers);
    for (const marker of markers) {
      const markerBytes = utf8Encoder.encode(marker);
      if (bundle.envelopeJson.includes(marker)) {
        throw new Error("plaintext-leakage-detected:envelope");
      }
      if (bundle.indexEdnText !== undefined && bundle.indexEdnText.includes(marker)) {
        throw new Error("plaintext-leakage-detected:index");
      }
      for (let i = 0; i < bundle.rawChunks.length; i++) {
        if (containsSubsequence(bundle.rawChunks[i], markerBytes)) {
          throw new Error(`plaintext-leakage-detected:raw-chunk-${i}`);
        }
      }
      for (let i = 0; i < bundle.parsedChunks.length; i++) {
        if (containsSubsequence(bundle.parsedChunks[i], markerBytes)) {
          throw new Error(`plaintext-leakage-detected:parsed-chunk-${i}`);
        }
      }
    }

    return {
      ok: true,
      envelopeId,
      recipientId,
      recipientPubFingerprint: pubFingerprint,
      custody,
      rawBytesLength: rawPlaintext.length,
      rawChunksCount: bundle.rawChunks.length,
      parsedChunksCount: bundle.parsedChunks.length,
      plaintextDigest: actualPlaintextDigest,
      plaintextDigestMatched: true,
      ciphertextDigest: actualCiphertextDigest,
      ciphertextDigestMatched,
      cid: expectedCid,
      zeroLeakageChecked: true,
      leakedMarkersCount: 0,
      indexChecked,
      ...(opts.includeRawPlaintext ? { rawPlaintext } : {}),
    };
  } finally {
    zeroBytes(pkcs8);
    zeroBytes(derivedPub);
  }
}

export function loadFromFixtureDir(dir: string, indexPath?: string): SealedMailBundle {
  const envelopeJson = readFileSync(join(dir, "envelope.json"), "utf8");
  const parsedEnvelope = JSON.parse(envelopeJson) as {
    raw: EnvelopeDescriptor;
    parsed: EnvelopeDescriptor;
  };
  const rawCount = parsedEnvelope.raw["envelope/chunks"];
  const parsedCount = parsedEnvelope.parsed["envelope/chunks"];
  const rawChunks: Uint8Array[] = [];
  for (let i = 0; i < rawCount; i++) {
    rawChunks.push(new Uint8Array(readFileSync(join(dir, "raw", String(i)))));
  }
  const parsedChunks: Uint8Array[] = [];
  for (let i = 0; i < parsedCount; i++) {
    parsedChunks.push(new Uint8Array(readFileSync(join(dir, "parsed", String(i)))));
  }

  let indexEdnText: string | undefined;
  if (indexPath) {
    indexEdnText = readFileSync(indexPath, "utf8");
  } else if (existsSync(join(dir, "index.edn"))) {
    indexEdnText = readFileSync(join(dir, "index.edn"), "utf8");
  } else if (existsSync(join(dir, "index"))) {
    indexEdnText = readFileSync(join(dir, "index"), "utf8");
  }

  return { envelopeJson, rawChunks, parsedChunks, indexEdnText };
}

export function loadFromR2ViaWrangler(opts: {
  bucket: string;
  inbox: string;
  id: string;
  remote?: boolean;
}): SealedMailBundle {
  assertValidInboxId(opts.inbox);
  if (!/^[0-9a-f]{16}$/.test(opts.id)) throw new Error("Invalid message short digest ID");
  if (!opts.bucket || !/^[a-z0-9-]+$/.test(opts.bucket)) throw new Error("Invalid R2 bucket name");

  const getObject = (key: string): Uint8Array => {
    const args = ["r2", "object", "get", `${opts.bucket}/${key}`, "--pipe"];
    if (opts.remote) args.push("--remote");
    const buf = execFileSync("wrangler", args, {
      stdio: ["ignore", "pipe", "pipe"],
      maxBuffer: 64 * 1024 * 1024,
    }) as Buffer;
    return new Uint8Array(buf);
  };

  const prefix = `mail/${opts.inbox}/${opts.id}`;
  const envelopeJson = utf8Decoder.decode(getObject(`${prefix}/envelope.json`));
  const parsedEnvelope = JSON.parse(envelopeJson) as {
    raw: EnvelopeDescriptor;
    parsed: EnvelopeDescriptor;
  };
  const rawChunks: Uint8Array[] = [];
  for (let i = 0; i < parsedEnvelope.raw["envelope/chunks"]; i++) {
    rawChunks.push(getObject(`${prefix}/raw/${i}`));
  }
  const parsedChunks: Uint8Array[] = [];
  for (let i = 0; i < parsedEnvelope.parsed["envelope/chunks"]; i++) {
    parsedChunks.push(getObject(`${prefix}/parsed/${i}`));
  }
  const indexEdnText = utf8Decoder.decode(getObject(`index/${opts.inbox}/${opts.id}`));

  return { envelopeJson, rawChunks, parsedChunks, indexEdnText };
}
