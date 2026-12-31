/**
 * Outbound send & provider status endpoints for awai-email-inbound
 * (relay.itonami.cloud, AWAI-4778 Phase 2).
 *
 * Pure WebCrypto / Web APIs only — zero Node.js built-ins so the
 * Cloudflare Worker bundle stays minimal and self-contained.
 *
 * Security invariants:
 *   - Strict Bearer auth matched against SHA-256 digest in RELAY_DIR
 *     (`origin:<origin>` -> `:mail-relay/accounts` -> `:mail-relay.account/key-digest`).
 *     NEVER an open relay; missing tokens fail closed 401 before KV/body reads.
 *   - Mode A (internal Awai-to-Awai): ZERO plaintext fields allowed (400 fail-closed),
 *     strict EnvelopeDescriptor whitelist, recipient X25519 public key verification,
 *     ciphertext-only R2 storage matching inbound Email Routing byte-for-byte,
 *     idempotency replay check, per-inbox hourly rate-limit metadata check, and
 *     hashed/optionally Ed25519-signed delivery receipt.
 *   - Mode B (external recipient): pluggable Resend / Cloudflare Email Workers
 *     SEND_EMAIL / AWS SES v2 SigV4 adapter. Unconfigured providers fail closed
 *     with HTTP 503 (`requiresOwner: true`) — never fakes 200 sent.
 *   - Zero plaintext mail bodies, subjects, Authorization tokens, or provider
 *     secrets are ever logged or returned (ADR-0093).
 */

import { asMap, parseEdn, type EdnMap } from "./edn.js";
import {
  allowedDomains,
  canonicalDomain,
  maxBytes,
  parseAddressRecord,
  parseInboxRecord,
  parseRecipient,
  personaState,
  type AddressRecord,
  type InboxRecord,
} from "./index.js";
import {
  b64url,
  sha256Hex,
  unb64url,
  type EnvelopeDescriptor,
  type EnvelopeRecipient,
} from "./seal.js";
import {
  CID_COVERS,
  SCHEMA,
  cidForDigest,
  indexEdn,
  kwOf,
  objectKeys,
} from "./store.js";

export type ExternalProviderName = "decentralizedRelay" | "resend" | "sendEmail" | "ses";

export interface ExternalProviderFlags {
  decentralizedRelay: boolean;
  resend: boolean;
  sendEmail: boolean;
  ses: boolean;
}

export interface SendEmailBinding {
  send(message: unknown): Promise<unknown>;
}

export interface OutboundEnv {
  RELAY_DIR: KVNamespace;
  MAIL_BUCKET: R2Bucket;
  ALLOWED_INBOUND_DOMAINS?: string;
  CANONICAL_MAIL_DOMAIN?: string;
  MAX_MESSAGE_BYTES?: string;
  RESEND_API_KEY?: string;
  RESEND_API_BASE?: string;
  SEND_EMAIL?: SendEmailBinding;
  DECENTRALIZED_MTA_URL?: string;
  DECENTRALIZED_MTA_SIGNING_KEY?: string;
  DECENTRALIZED_MTA_SIGNER_ID?: string;
  SES_ACCESS_KEY_ID?: string;
  SES_SECRET_ACCESS_KEY?: string;
  SES_REGION?: string;
  SES_ENDPOINT?: string;
  RELAY_SIGNING_KEY?: string;
  OUTBOUND_RATE_LIMIT_PER_HOUR?: string;
  OUTBOUND_FETCH?: typeof fetch;
}

export interface DeliveryReceiptSignature {
  alg: "ed25519";
  relay: string;
  sig: string;
}

export interface DeliveryReceipt {
  schema: "mail-relay.delivery-receipt.v1";
  mode: "awai-to-awai" | "external";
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
  signature: DeliveryReceiptSignature | null;
}

const INBOX_ID_RE = /^[A-Za-z0-9_-]{3,64}$/;
const SHA256_PREF_RE = /^sha256:[0-9a-f]{64}$/;
const HEX64_RE = /^[0-9a-f]{64}$/;
const IDEMPOTENCY_KEY_RE = /^[A-Za-z0-9._:-]{1,128}$/;
const STRICT_B64URL_RE = /^[A-Za-z0-9_-]+$/;
const BASE64_ANY_RE = /^[A-Za-z0-9+/_-]+={0,2}$/;
const RAW_ENVELOPE_ID_RE = /:([0-9a-f]{16})(?::raw)?$/;
const PARSED_ENVELOPE_ID_RE = /:([0-9a-f]{16})(?::parsed)?$/;
const DEFAULT_RATE_LIMIT_PER_HOUR = 60;
const CONTROL_CHAR_RE = /[\x00-\x1f\x7f]/;
const MAX_SUBJECT_LENGTH = 998;
const MAX_RECIPIENTS = 10;
const MAX_ENVELOPE_RECIPIENTS = 16;
const MAX_CHUNK_COUNT = 64;
const MAX_CHUNK_BYTES = 4 * 1024 * 1024;
const GCM_TAG_BYTES = 16;
const MAX_HTTP_BODY_CAP = 40 * 1024 * 1024;
const B58_ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const ED25519_MULTICODEC = new Uint8Array([0xed, 0x01]);

const FORBIDDEN_PLAINTEXT_FIELDS = new Set([
  "subject",
  "body",
  "html",
  "text",
  "plaintext",
  "rawtext",
  "rawmime",
  "mime",
  "message",
  "content",
  "attachments",
  "headers",
]);

const FORBIDDEN_PRIVATE_KEY_FIELDS = new Set([
  "d",
  "priv",
  "private",
  "pkcs8",
  "secret",
  "seed",
  "scalar",
  "sk",
  "privatekey",
]);

const ENVELOPE_ALLOWED_KEYS = new Set([
  "envelope/id",
  "envelope/version",
  "envelope/alg",
  "envelope/kdf",
  "envelope/kem",
  "envelope/chunk-bytes",
  "envelope/chunks",
  "envelope/nonce-epoch",
  "envelope/recipients",
]);

const RECIPIENT_ALLOWED_KEYS = new Set([
  "recipient/id",
  "recipient/kind",
  "recipient/pub",
  "recipient/ephemeral-pub",
  "recipient/iv",
  "recipient/wrapped",
]);

const CLEAR_INDEX_ALLOWED_KEYS = new Set([
  "size",
  "receivedAt",
  "custody",
  "signals",
]);

const utf8Encoder = new TextEncoder();

function utf8(s: string): Uint8Array {
  return utf8Encoder.encode(s);
}

function jsonResponse(
  status: number,
  body: Record<string, unknown>,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...extraHeaders,
    },
  });
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function concatBytes(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

function constantTimeEqualUtf8(a: string, b: string): boolean {
  const ab = utf8(a);
  const bb = utf8(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) {
    diff |= ab[i] ^ bb[i];
  }
  return diff === 0;
}

function nonEmptyEnv(value: string | undefined): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

function hasCrLf(value: string): boolean {
  return value.includes("\r") || value.includes("\n");
}

function base58Encode(bytes: Uint8Array): string {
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
  for (let i = digits.length - 1; i >= 0; i--) {
    out += B58_ALPHABET[digits[i]];
  }
  return out;
}

function decodeStrictB64url(value: string): Uint8Array | null {
  if (typeof value !== "string" || value.length === 0 || !STRICT_B64URL_RE.test(value)) {
    return null;
  }
  if (value.length % 4 === 1) return null;
  try {
    const out = unb64url(value);
    if (b64url(out) !== value) return null;
    return out;
  } catch {
    return null;
  }
}

function decodeChunkBase64(value: string): Uint8Array | null {
  if (typeof value !== "string" || value.length === 0 || !BASE64_ANY_RE.test(value)) {
    return null;
  }
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const unpadded = normalized.replace(/=+$/, "");
  if (unpadded.length === 0 || unpadded.length % 4 === 1) return null;
  const pad = (4 - (unpadded.length % 4)) % 4;
  try {
    const bin = atob(unpadded + "=".repeat(pad));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

function decodeKeyBytes(raw: string): Uint8Array | null {
  const cleaned = raw.trim().replace(/\s+/g, "");
  if (!cleaned || !BASE64_ANY_RE.test(cleaned)) return null;
  const normalized = cleaned.replace(/-/g, "+").replace(/_/g, "/");
  const unpadded = normalized.replace(/=+$/, "");
  if (unpadded.length % 4 === 1) return null;
  const pad = (4 - (unpadded.length % 4)) % 4;
  try {
    const bin = atob(unpadded + "=".repeat(pad));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

function parseBearerToken(request: Request): string | null {
  const raw = request.headers.get("Authorization");
  if (raw === null) return null;
  const trimmed = raw.trim();
  if (!trimmed.toLowerCase().startsWith("bearer ")) return null;
  const token = trimmed.slice(7).trim();
  return token.length > 0 ? token : null;
}

function parseRateLimitPerHour(env: OutboundEnv): number {
  const raw = env.OUTBOUND_RATE_LIMIT_PER_HOUR?.trim();
  if (!raw) return DEFAULT_RATE_LIMIT_PER_HOUR;
  const n = Number(raw);
  if (!Number.isSafeInteger(n) || n <= 0 || n > 100000) {
    return DEFAULT_RATE_LIMIT_PER_HOUR;
  }
  return n;
}

export function fromDomainsList(env: OutboundEnv): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const d of allowedDomains(env)) {
    if (!seen.has(d)) {
      seen.add(d);
      out.push(d);
    }
  }
  const canon = canonicalDomain(env);
  if (canon && !seen.has(canon)) {
    seen.add(canon);
    out.push(canon);
  }
  return out;
}

export function internalDomainsSet(env: OutboundEnv): Set<string> {
  return new Set(fromDomainsList(env));
}

function isHttpsUrl(raw: string | undefined): boolean {
  if (typeof raw !== "string" || raw.trim().length === 0) return false;
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === "https:" && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

function stableJson(value: unknown): string {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return "[" + value.map((item) => stableJson(item)).join(",") + "]";
  }
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj).sort();
  return (
    "{" +
    keys
      .filter((k) => obj[k] !== undefined)
      .map((k) => JSON.stringify(k) + ":" + stableJson(obj[k]))
      .join(",") +
    "}"
  );
}

export function detectExternalProviders(env: OutboundEnv): ExternalProviderFlags {
  const decentralizedRelay =
    isHttpsUrl(env.DECENTRALIZED_MTA_URL) &&
    nonEmptyEnv(env.DECENTRALIZED_MTA_SIGNING_KEY) &&
    nonEmptyEnv(env.DECENTRALIZED_MTA_SIGNER_ID);
  const resend = nonEmptyEnv(env.RESEND_API_KEY);
  const sendEmail = Boolean(env.SEND_EMAIL && typeof env.SEND_EMAIL.send === "function");
  const ses =
    nonEmptyEnv(env.SES_ACCESS_KEY_ID) &&
    nonEmptyEnv(env.SES_SECRET_ACCESS_KEY) &&
    nonEmptyEnv(env.SES_REGION);
  return { decentralizedRelay, resend, sendEmail, ses };
}

/**
 * Read-only provider readiness endpoint (`GET /v1/outbound/status`).
 * Exposes boolean flags and allowed sender domains only — zero secrets.
 */
export function handleOutboundStatus(request: Request, env: OutboundEnv): Response {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse(
      405,
      { ok: false, error: "method-not-allowed" },
      { allow: "GET, HEAD, OPTIONS" },
    );
  }
  const payload = {
    ok: true,
    internalAwaiToAwai: true,
    externalProviders: detectExternalProviders(env),
    fromDomains: fromDomainsList(env),
  };
  if (request.method === "HEAD") {
    return new Response(null, {
      status: 200,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
      },
    });
  }
  return jsonResponse(200, payload);
}

async function readBodyCapped(
  request: Request,
  maxHttpBodyBytes: number,
  maxMessageBytes: number,
): Promise<{ ok: true; text: string } | { ok: false; response: Response }> {
  const contentLengthRaw = request.headers.get("Content-Length");
  if (contentLengthRaw !== null) {
    const contentLength = Number(contentLengthRaw);
    if (Number.isFinite(contentLength) && contentLength > maxHttpBodyBytes) {
      return {
        ok: false,
        response: jsonResponse(413, {
          ok: false,
          error: "mail-relay.send/payload-too-large",
          maxBytes: maxMessageBytes,
        }),
      };
    }
  }
  if (!request.body) {
    return { ok: true, text: "" };
  }
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = new Uint8Array(value);
    total += chunk.length;
    if (total > maxHttpBodyBytes) {
      try {
        await reader.cancel("payload too large");
      } catch {
        /* ignore */
      }
      return {
        ok: false,
        response: jsonResponse(413, {
          ok: false,
          error: "mail-relay.send/payload-too-large",
          maxBytes: maxMessageBytes,
        }),
      };
    }
    chunks.push(chunk);
  }
  return { ok: true, text: new TextDecoder().decode(concatBytes(chunks)) };
}

async function authenticateSenderInbox(
  env: OutboundEnv,
  senderInboxId: string,
  token: string,
): Promise<{ ok: true; inbox: InboxRecord } | { ok: false; response: Response }> {
  if (!INBOX_ID_RE.test(senderInboxId)) {
    return { ok: false, response: jsonResponse(404, { ok: false, error: "unknown-inbox" }) };
  }
  const inboxText = await env.RELAY_DIR.get("inbox:" + senderInboxId);
  if (inboxText === null) {
    return { ok: false, response: jsonResponse(404, { ok: false, error: "unknown-inbox" }) };
  }
  const inbox = parseInboxRecord(inboxText);
  if (!inbox || !inbox.origin) {
    return { ok: false, response: jsonResponse(403, { ok: false, error: "mail-relay/unknown-account" }) };
  }
  const originText = await env.RELAY_DIR.get("origin:" + inbox.origin);
  if (originText === null) {
    return { ok: false, response: jsonResponse(403, { ok: false, error: "mail-relay/unknown-account" }) };
  }
  let regMap: EdnMap | null = null;
  try {
    regMap = asMap(parseEdn(originText));
  } catch {
    regMap = null;
  }
  const accounts = regMap ? asMap(regMap[":mail-relay/accounts"]) : null;
  const acct = accounts ? asMap(accounts[senderInboxId]) : null;
  if (!acct) {
    return { ok: false, response: jsonResponse(403, { ok: false, error: "mail-relay/unknown-account" }) };
  }
  const storedDigest = acct[":mail-relay.account/key-digest"];
  if (typeof storedDigest !== "string" || !SHA256_PREF_RE.test(storedDigest)) {
    return { ok: false, response: jsonResponse(403, { ok: false, error: "mail-relay/key-mismatch" }) };
  }
  const presentedDigest = "sha256:" + (await sha256Hex(utf8(token)));
  if (!constantTimeEqualUtf8(presentedDigest, storedDigest)) {
    return { ok: false, response: jsonResponse(403, { ok: false, error: "mail-relay/key-mismatch" }) };
  }
  const acctState = kwOf(acct[":mail-relay.account/state"]);
  if (acctState !== "active") {
    return { ok: false, response: jsonResponse(403, { ok: false, error: "mail-relay/account-closed" }) };
  }
  return { ok: true, inbox };
}

function resolveSenderFrom(
  env: OutboundEnv,
  senderInbox: InboxRecord,
  body: Record<string, unknown>,
): { ok: true; from: string } | { ok: false; response: Response } {
  const allowed = allowedDomains(env);
  const canon = canonicalDomain(env);
  const firstAllowed = [...allowed][0] ?? canon;
  const baseParsed = senderInbox.address ? parseRecipient(senderInbox.address) : null;
  const baseLocal = baseParsed?.local ?? null;

  const requestedRaw =
    body["address"] !== undefined
      ? body["address"]
      : body["from"] !== undefined
        ? body["from"]
        : undefined;

  if (requestedRaw === undefined) {
    if (baseLocal) {
      return { ok: true, from: baseLocal + "@" + firstAllowed };
    }
    if (baseParsed) {
      return { ok: true, from: baseParsed.normalized };
    }
    return { ok: false, response: jsonResponse(403, { ok: false, error: "mail-relay.send/sender-address-not-owned" }) };
  }

  const requested = parseRecipient(requestedRaw);
  if (!requested) {
    return { ok: false, response: jsonResponse(403, { ok: false, error: "mail-relay.send/sender-address-not-owned" }) };
  }

  const internal = internalDomainsSet(env);
  if (!internal.has(requested.domain)) {
    return { ok: false, response: jsonResponse(403, { ok: false, error: "mail-relay.send/sender-address-not-owned" }) };
  }
  if (baseLocal && requested.local === baseLocal) {
    return { ok: true, from: requested.normalized };
  }

  const canonicalCandidate = requested.local + "@" + canon;
  const st1 = personaState(senderInbox.directory, canonicalCandidate);
  const st2 = requested.normalized !== canonicalCandidate
    ? personaState(senderInbox.directory, requested.normalized)
    : st1;
  if (st1 === "active" || st2 === "active") {
    return { ok: true, from: requested.normalized };
  }

  return { ok: false, response: jsonResponse(403, { ok: false, error: "mail-relay.send/sender-address-not-owned" }) };
}

function parseToRecipients(
  rawTo: unknown,
): { ok: true; recipients: Array<{ local: string; domain: string; normalized: string }> } | { ok: false; response: Response } {
  const list = typeof rawTo === "string"
    ? [rawTo]
    : Array.isArray(rawTo)
      ? rawTo
      : null;
  if (!list || list.length === 0 || list.length > MAX_RECIPIENTS) {
    return { ok: false, response: jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-recipient" }) };
  }
  const out: Array<{ local: string; domain: string; normalized: string }> = [];
  const seen = new Set<string>();
  for (const item of list) {
    const parsed = parseRecipient(item);
    if (!parsed) {
      return { ok: false, response: jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-recipient" }) };
    }
    if (!seen.has(parsed.normalized)) {
      seen.add(parsed.normalized);
      out.push(parsed);
    }
  }
  if (out.length === 0) {
    return { ok: false, response: jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-recipient" }) };
  }
  return { ok: true, recipients: out };
}

function normalizeFieldKey(rawKey: string): string {
  const noColon = rawKey.startsWith(":") ? rawKey.slice(1) : rawKey;
  return noColon.toLowerCase();
}

function collectForbiddenPlaintextFields(body: Record<string, unknown>): string[] {
  const found = new Set<string>();
  for (const key of Object.keys(body)) {
    const norm = normalizeFieldKey(key);
    if (FORBIDDEN_PLAINTEXT_FIELDS.has(norm)) {
      found.add(key);
    }
  }
  const clearIndex = body["clearIndex"];
  if (isPlainObject(clearIndex)) {
    for (const key of Object.keys(clearIndex)) {
      const norm = normalizeFieldKey(key);
      if (FORBIDDEN_PLAINTEXT_FIELDS.has(norm)) {
        found.add("clearIndex." + key);
      }
    }
  }
  const scanEnvelope = (value: unknown, path: string, depth: number): void => {
    if (depth > 8 || value === null || typeof value !== "object") return;
    if (Array.isArray(value)) {
      value.forEach((item, idx) => scanEnvelope(item, `${path}[${idx}]`, depth + 1));
      return;
    }
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      const norm = normalizeFieldKey(key);
      const leaf = norm.includes("/") ? norm.slice(norm.lastIndexOf("/") + 1) : norm;
      if (FORBIDDEN_PLAINTEXT_FIELDS.has(norm) || FORBIDDEN_PLAINTEXT_FIELDS.has(leaf)) {
        found.add(`${path}.${key}`);
      }
      if (FORBIDDEN_PRIVATE_KEY_FIELDS.has(norm) || FORBIDDEN_PRIVATE_KEY_FIELDS.has(leaf)) {
        found.add(`${path}.${key}`);
      }
      scanEnvelope(val, `${path}.${key}`, depth + 1);
    }
  };
  if (body["envelope"] !== undefined) {
    scanEnvelope(body["envelope"], "envelope", 0);
  }
  return [...found];
}

function validateEnvelopeDescriptor(
  raw: unknown,
  kind: "raw" | "parsed",
): { ok: true; descriptor: EnvelopeDescriptor; shortId: string } | { ok: false; error: string } {
  if (!isPlainObject(raw)) return { ok: false, error: `invalid-${kind}-envelope` };
  for (const key of Object.keys(raw)) {
    if (!ENVELOPE_ALLOWED_KEYS.has(key)) {
      return { ok: false, error: `unexpected-${kind}-envelope-field` };
    }
  }
  const id = raw["envelope/id"];
  const version = raw["envelope/version"];
  const alg = raw["envelope/alg"];
  const kdf = raw["envelope/kdf"];
  const kem = raw["envelope/kem"];
  const chunkBytes = raw["envelope/chunk-bytes"];
  const chunks = raw["envelope/chunks"];
  const nonceEpoch = raw["envelope/nonce-epoch"];
  const recipientsRaw = raw["envelope/recipients"];

  if (typeof id !== "string" || id.length === 0 || id.length > 256) {
    return { ok: false, error: `invalid-${kind}-envelope-id` };
  }
  const idMatch = (kind === "raw" ? RAW_ENVELOPE_ID_RE : PARSED_ENVELOPE_ID_RE).exec(id);
  if (!idMatch) {
    return { ok: false, error: `invalid-${kind}-envelope-id` };
  }
  const shortId = idMatch[1];
  if (version !== 1) return { ok: false, error: `invalid-${kind}-envelope-version` };
  if (alg !== "aes-256-gcm") return { ok: false, error: `invalid-${kind}-envelope-alg` };
  if (kdf !== "hkdf-sha256") return { ok: false, error: `invalid-${kind}-envelope-kdf` };
  if (kem !== "x25519") return { ok: false, error: `invalid-${kind}-envelope-kem` };
  if (
    typeof chunkBytes !== "number" ||
    !Number.isSafeInteger(chunkBytes) ||
    chunkBytes < 1 ||
    chunkBytes > MAX_CHUNK_BYTES
  ) {
    return { ok: false, error: `invalid-${kind}-chunk-bytes` };
  }
  if (
    typeof chunks !== "number" ||
    !Number.isSafeInteger(chunks) ||
    chunks < 1 ||
    chunks > MAX_CHUNK_COUNT
  ) {
    return { ok: false, error: `invalid-${kind}-chunks` };
  }
  if (typeof nonceEpoch !== "number" || !Number.isSafeInteger(nonceEpoch) || nonceEpoch < 0) {
    return { ok: false, error: `invalid-${kind}-nonce-epoch` };
  }
  if (
    !Array.isArray(recipientsRaw) ||
    recipientsRaw.length < 1 ||
    recipientsRaw.length > MAX_ENVELOPE_RECIPIENTS
  ) {
    return { ok: false, error: `invalid-${kind}-recipients` };
  }

  const recipients: EnvelopeRecipient[] = [];
  for (const item of recipientsRaw) {
    if (!isPlainObject(item)) return { ok: false, error: `invalid-${kind}-recipient-entry` };
    for (const key of Object.keys(item)) {
      if (!RECIPIENT_ALLOWED_KEYS.has(key)) {
        return { ok: false, error: `unexpected-${kind}-recipient-field` };
      }
    }
    const rId = item["recipient/id"];
    const rKind = item["recipient/kind"];
    const rPub = item["recipient/pub"];
    const rEph = item["recipient/ephemeral-pub"];
    const rIv = item["recipient/iv"];
    const rWrapped = item["recipient/wrapped"];
    if (typeof rId !== "string" || rId.length === 0 || rId.length > 256) {
      return { ok: false, error: `invalid-${kind}-recipient-id` };
    }
    if (typeof rKind !== "string" || rKind.length === 0 || rKind.length > 32) {
      return { ok: false, error: `invalid-${kind}-recipient-kind` };
    }
    const pubBytes = typeof rPub === "string" ? decodeStrictB64url(rPub) : null;
    const ephBytes = typeof rEph === "string" ? decodeStrictB64url(rEph) : null;
    const ivBytes = typeof rIv === "string" ? decodeStrictB64url(rIv) : null;
    const wrappedBytes = typeof rWrapped === "string" ? decodeStrictB64url(rWrapped) : null;
    if (!pubBytes || pubBytes.length !== 32) return { ok: false, error: `invalid-${kind}-recipient-pub` };
    if (!ephBytes || ephBytes.length !== 32) return { ok: false, error: `invalid-${kind}-ephemeral-pub` };
    if (!ivBytes || ivBytes.length !== 12) return { ok: false, error: `invalid-${kind}-recipient-iv` };
    if (!wrappedBytes || wrappedBytes.length !== 48) return { ok: false, error: `invalid-${kind}-recipient-wrapped` };
    recipients.push({
      "recipient/id": rId,
      "recipient/kind": rKind,
      "recipient/pub": rPub as string,
      "recipient/ephemeral-pub": rEph as string,
      "recipient/iv": rIv as string,
      "recipient/wrapped": rWrapped as string,
    });
  }

  return {
    ok: true,
    shortId,
    descriptor: {
      "envelope/id": id,
      "envelope/version": version,
      "envelope/alg": alg,
      "envelope/kdf": kdf,
      "envelope/kem": kem,
      "envelope/chunk-bytes": chunkBytes,
      "envelope/chunks": chunks,
      "envelope/nonce-epoch": nonceEpoch,
      "envelope/recipients": recipients,
    },
  };
}

interface ResolvedRecipient {
  canonicalAddress: string;
  normalizedAddress: string;
  inboxId: string;
  kind: string | null;
  pub: string;
  custody: string;
}

async function resolveInternalRecipient(
  env: OutboundEnv,
  parsed: { local: string; domain: string; normalized: string },
): Promise<{ ok: true; recipient: ResolvedRecipient } | { ok: false; response: Response }> {
  const canon = canonicalDomain(env);
  const canonical = parsed.local + "@" + canon;
  let addressRecord: AddressRecord | null = null;
  const canonicalHit = parseAddressRecord(await env.RELAY_DIR.get("address:" + canonical));
  if (canonicalHit && canonicalHit.inbox) {
    addressRecord = canonicalHit;
  } else if (parsed.normalized !== canonical) {
    const originalHit = parseAddressRecord(await env.RELAY_DIR.get("address:" + parsed.normalized));
    if (originalHit && originalHit.inbox) {
      addressRecord = originalHit;
    }
  }
  if (!addressRecord || !addressRecord.inbox) {
    return {
      ok: false,
      response: jsonResponse(404, { ok: false, error: "mail-relay.send/unknown-recipient" }),
    };
  }
  const inboxId = addressRecord.inbox;
  const inboxText = await env.RELAY_DIR.get("inbox:" + inboxId);
  if (inboxText === null) {
    return {
      ok: false,
      response: jsonResponse(404, { ok: false, error: "mail-relay.send/unknown-recipient" }),
    };
  }
  const inbox = parseInboxRecord(inboxText);
  if (!inbox) {
    return {
      ok: false,
      response: jsonResponse(503, { ok: false, error: "temporary-processing-failure" }),
    };
  }
  if (inbox.origin) {
    const originText = await env.RELAY_DIR.get("origin:" + inbox.origin);
    if (originText !== null) {
      let regMap: EdnMap | null = null;
      try {
        regMap = asMap(parseEdn(originText));
      } catch {
        regMap = null;
      }
      const accounts = regMap ? asMap(regMap[":mail-relay/accounts"]) : null;
      if (accounts) {
        const acct = asMap(accounts[inboxId]);
        if (!acct) {
          return {
            ok: false,
            response: jsonResponse(404, { ok: false, error: "mail-relay.send/unknown-recipient" }),
          };
        }
        if (kwOf(acct[":mail-relay.account/state"]) !== "active") {
          return {
            ok: false,
            response: jsonResponse(403, { ok: false, error: "mail-relay.send/recipient-account-closed" }),
          };
        }
      }
    }
  }
  if (addressRecord.kind === "persona") {
    const state = personaState(inbox.directory, canonical);
    const state2 = parsed.normalized !== canonical ? personaState(inbox.directory, parsed.normalized) : state;
    const effective = state === "burned" || state === "disabled" ? state : state2;
    if (effective === "burned") {
      return {
        ok: false,
        response: jsonResponse(410, { ok: false, error: "mail-relay.send/recipient-address-burned" }),
      };
    }
    if (effective === "disabled") {
      return {
        ok: false,
        response: jsonResponse(403, { ok: false, error: "mail-relay.send/recipient-address-disabled" }),
      };
    }
    if (state !== "active" && state2 !== "active") {
      return {
        ok: false,
        response: jsonResponse(404, { ok: false, error: "mail-relay.send/unknown-recipient" }),
      };
    }
  }
  const recip = inbox.recipient;
  if (!recip || !recip.pub || !recip.id) {
    return {
      ok: false,
      response: jsonResponse(422, { ok: false, error: "mail-relay.send/missing-recipient-key" }),
    };
  }
  let pubBytes: Uint8Array;
  try {
    pubBytes = unb64url(recip.pub);
  } catch {
    return {
      ok: false,
      response: jsonResponse(422, { ok: false, error: "mail-relay.send/missing-recipient-key" }),
    };
  }
  if (pubBytes.length !== 32) {
    return {
      ok: false,
      response: jsonResponse(422, { ok: false, error: "mail-relay.send/missing-recipient-key" }),
    };
  }
  try {
    await crypto.subtle.importKey("raw", pubBytes as BufferSource, { name: "X25519" }, false, []);
  } catch {
    return {
      ok: false,
      response: jsonResponse(422, { ok: false, error: "mail-relay.send/missing-recipient-key" }),
    };
  }
  const custody = recip.custody && recip.custody.length > 0 ? recip.custody : "self";
  return {
    ok: true,
    recipient: {
      canonicalAddress: canonical,
      normalizedAddress: parsed.normalized,
      inboxId,
      kind: addressRecord.kind,
      pub: recip.pub,
      custody,
    },
  };
}

interface StoredIdempotencyRecord {
  requestDigest: string;
  responseBody: Record<string, unknown>;
}

async function readIdempotencyRecord(
  bucket: R2Bucket,
  senderInboxId: string,
  idempotencyKeyHash: string,
): Promise<StoredIdempotencyRecord | null> {
  const key = `send-idempotency/${senderInboxId}/${idempotencyKeyHash}`;
  const obj = await bucket.get(key);
  if (!obj) return null;
  try {
    const parsed = JSON.parse(await obj.text()) as Partial<StoredIdempotencyRecord>;
    if (typeof parsed.requestDigest === "string" && isPlainObject(parsed.responseBody)) {
      return {
        requestDigest: parsed.requestDigest,
        responseBody: parsed.responseBody,
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function writeIdempotencyRecord(
  bucket: R2Bucket,
  senderInboxId: string,
  idempotencyKeyHash: string,
  record: StoredIdempotencyRecord,
): Promise<void> {
  const key = `send-idempotency/${senderInboxId}/${idempotencyKeyHash}`;
  await bucket.put(key, JSON.stringify(record), {
    onlyIf: { etagDoesNotMatch: "*" },
  } as R2PutOptions);
}

async function checkRateLimit(
  bucket: R2Bucket,
  senderInboxId: string,
  nowIso: string,
  limit: number,
): Promise<{
  allowed: true;
  window: string;
  currentCount: number;
  remainingAfterSend: number;
} | {
  allowed: false;
  response: Response;
}> {
  const window = nowIso.slice(0, 13);
  const key = `send-ratelimit/${senderInboxId}/${window}`;
  let currentCount = 0;
  const obj = await bucket.get(key);
  if (obj) {
    try {
      const parsed = JSON.parse(await obj.text()) as { count?: unknown };
      if (typeof parsed.count === "number" && Number.isSafeInteger(parsed.count) && parsed.count >= 0) {
        currentCount = parsed.count;
      }
    } catch {
      currentCount = 0;
    }
  }
  if (currentCount >= limit) {
    const nowMs = Date.parse(nowIso);
    const nextHourMs = Date.parse(window + ":00:00.000Z") + 3600 * 1000;
    const retryAfterSeconds = Math.max(1, Math.ceil((nextHourMs - nowMs) / 1000));
    return {
      allowed: false,
      response: jsonResponse(
        429,
        {
          ok: false,
          error: "mail-relay.send/rate-limited",
          limit,
          remaining: 0,
          window,
          retryAfterSeconds,
        },
        {
          "retry-after": String(retryAfterSeconds),
          "x-ratelimit-limit": String(limit),
          "x-ratelimit-remaining": "0",
        },
      ),
    };
  }
  return {
    allowed: true,
    window,
    currentCount,
    remainingAfterSend: Math.max(0, limit - currentCount - 1),
  };
}

async function incrementRateLimit(
  bucket: R2Bucket,
  senderInboxId: string,
  window: string,
  nextCount: number,
  limit: number,
  updatedAt: string,
): Promise<void> {
  const key = `send-ratelimit/${senderInboxId}/${window}`;
  await bucket.put(
    key,
    JSON.stringify({
      inbox: senderInboxId,
      window,
      count: nextCount,
      limit,
      updatedAt,
    }),
  );
}

async function signReceiptIfConfigured(
  env: OutboundEnv,
  canonicalMessage: string,
): Promise<DeliveryReceiptSignature | null> {
  const rawKey = env.RELAY_SIGNING_KEY;
  if (!rawKey || rawKey.trim().length === 0) return null;
  const pkcs8 = decodeKeyBytes(rawKey);
  if (!pkcs8) return null;
  try {
    const key = await crypto.subtle.importKey(
      "pkcs8",
      pkcs8 as BufferSource,
      { name: "Ed25519" },
      true,
      ["sign"],
    );
    const jwk = (await crypto.subtle.exportKey("jwk", key)) as { x?: string };
    if (typeof jwk.x !== "string" || jwk.x.length === 0) return null;
    const pubRaw = unb64url(jwk.x);
    if (pubRaw.length !== 32) return null;
    const did = "did:key:z" + base58Encode(concatBytes([ED25519_MULTICODEC, pubRaw]));
    const sigBuf = await crypto.subtle.sign(
      { name: "Ed25519" },
      key,
      utf8(canonicalMessage) as BufferSource,
    );
    return {
      alg: "ed25519",
      relay: did,
      sig: b64url(new Uint8Array(sigBuf)),
    };
  } catch {
    return null;
  }
}

async function buildDeliveryReceipt(
  env: OutboundEnv,
  input: Omit<DeliveryReceipt, "schema" | "receiptDigest" | "signature">,
): Promise<DeliveryReceipt> {
  const body = {
    schema: "mail-relay.delivery-receipt.v1" as const,
    mode: input.mode,
    messageId: input.messageId,
    senderInbox: input.senderInbox,
    recipientInbox: input.recipientInbox,
    from: input.from,
    to: input.to,
    cid: input.cid,
    ciphertextDigest: input.ciphertextDigest,
    size: input.size,
    custody: input.custody,
    deliveredAt: input.deliveredAt,
    idempotencyKeyHash: input.idempotencyKeyHash,
  };
  const canonicalMessage = JSON.stringify(body);
  const receiptDigest = "sha256:" + (await sha256Hex(utf8(canonicalMessage)));
  const signature = await signReceiptIfConfigured(env, canonicalMessage);
  return { ...body, receiptDigest, signature };
}

function keyNameFor(inbox: string, id: string, suffix: string): string {
  return "mail/" + inbox + "/" + id + "/" + suffix;
}

async function handleInternalSend(
  env: OutboundEnv,
  senderInboxId: string,
  senderFrom: string,
  recipients: Array<{ local: string; domain: string; normalized: string }>,
  body: Record<string, unknown>,
  idempotencyKeyHash: string | null,
  cap: number,
): Promise<Response> {
  // Zero-access invariant: reject plaintext fields FIRST before any recipient KV/R2 work.
  const forbiddenFields = collectForbiddenPlaintextFields(body);
  if (forbiddenFields.length > 0) {
    return jsonResponse(400, {
      ok: false,
      error: "mail-relay.send/plaintext-not-allowed",
      forbiddenFields,
    });
  }

  if (body["cc"] !== undefined) {
    if (!Array.isArray(body["cc"])) {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-recipient" });
    }
    if (body["cc"].length > 0) {
      const internal = internalDomainsSet(env);
      for (const item of body["cc"]) {
        const parsed = parseRecipient(item);
        if (!parsed) {
          return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-recipient" });
        }
        if (!internal.has(parsed.domain)) {
          return jsonResponse(400, {
            ok: false,
            error: "mail-relay.send/mixed-internal-external-recipients",
          });
        }
      }
      return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-recipient" });
    }
  }

  const envelopeRaw = body["envelope"];
  if (!isPlainObject(envelopeRaw)) {
    return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-envelope" });
  }
  const rawCheck = validateEnvelopeDescriptor(envelopeRaw["raw"], "raw");
  if (!rawCheck.ok) {
    return jsonResponse(400, { ok: false, error: "mail-relay.send/" + rawCheck.error });
  }
  const parsedCheck = validateEnvelopeDescriptor(envelopeRaw["parsed"], "parsed");
  if (!parsedCheck.ok) {
    return jsonResponse(400, { ok: false, error: "mail-relay.send/" + parsedCheck.error });
  }
  if (rawCheck.shortId !== parsedCheck.shortId) {
    return jsonResponse(400, { ok: false, error: "mail-relay.send/envelope-id-mismatch" });
  }
  const shortId = rawCheck.shortId;

  const rawChunksInput = body["raw"] !== undefined ? body["raw"] : body["rawChunks"];
  const parsedChunksInput = body["parsed"] !== undefined ? body["parsed"] : body["parsedChunks"];
  if (
    !Array.isArray(rawChunksInput) ||
    rawChunksInput.length !== rawCheck.descriptor["envelope/chunks"] ||
    !Array.isArray(parsedChunksInput) ||
    parsedChunksInput.length !== parsedCheck.descriptor["envelope/chunks"]
  ) {
    return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-ciphertext-chunk" });
  }

  const rawChunks: Uint8Array[] = [];
  let rawCiphertextBytes = 0;
  let rawPlaintextSize = 0;
  for (const item of rawChunksInput) {
    if (typeof item !== "string") {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-ciphertext-chunk" });
    }
    const decoded = decodeChunkBase64(item);
    if (!decoded || decoded.length < GCM_TAG_BYTES) {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-ciphertext-chunk" });
    }
    rawCiphertextBytes += decoded.length;
    rawPlaintextSize += decoded.length - GCM_TAG_BYTES;
    rawChunks.push(decoded);
  }

  const parsedChunks: Uint8Array[] = [];
  let parsedCiphertextBytes = 0;
  for (const item of parsedChunksInput) {
    if (typeof item !== "string") {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-ciphertext-chunk" });
    }
    const decoded = decodeChunkBase64(item);
    if (!decoded || decoded.length < GCM_TAG_BYTES) {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-ciphertext-chunk" });
    }
    parsedCiphertextBytes += decoded.length;
    parsedChunks.push(decoded);
  }

  if (
    rawPlaintextSize > cap ||
    rawCiphertextBytes > cap + rawChunks.length * GCM_TAG_BYTES ||
    parsedCiphertextBytes > cap + parsedChunks.length * GCM_TAG_BYTES
  ) {
    return jsonResponse(413, {
      ok: false,
      error: "mail-relay.send/payload-too-large",
      maxBytes: cap,
    });
  }

  const clearIndexRaw = body["clearIndex"];
  if (clearIndexRaw !== undefined) {
    if (!isPlainObject(clearIndexRaw)) {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-clear-index" });
    }
    for (const key of Object.keys(clearIndexRaw)) {
      if (!CLEAR_INDEX_ALLOWED_KEYS.has(key)) {
        return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-clear-index" });
      }
    }
    if (clearIndexRaw["size"] !== undefined && clearIndexRaw["size"] !== rawPlaintextSize) {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/size-mismatch" });
    }
  }

  const ciphertextDigest = await sha256Hex(concatBytes(rawChunks));
  const cid = cidForDigest(ciphertextDigest);
  if (!cid) {
    return jsonResponse(500, { ok: false, error: "temporary-processing-failure" });
  }

  const providedDigest =
    body["ciphertext_digest"] !== undefined
      ? body["ciphertext_digest"]
      : body["ciphertextDigest"];
  if (providedDigest !== undefined) {
    if (typeof providedDigest !== "string" || !HEX64_RE.test(providedDigest) || providedDigest !== ciphertextDigest) {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/ciphertext-digest-mismatch" });
    }
  }

  if (body["cid"] !== undefined) {
    if (typeof body["cid"] !== "string" || body["cid"] !== cid) {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/cid-mismatch" });
    }
  }

  // Resolve and verify every internal recipient + public key match in envelope.
  const resolvedRecipients: ResolvedRecipient[] = [];
  const seenInboxes = new Set<string>();
  const rawPubs = new Set(rawCheck.descriptor["envelope/recipients"].map((r) => r["recipient/pub"]));
  const parsedPubs = new Set(parsedCheck.descriptor["envelope/recipients"].map((r) => r["recipient/pub"]));

  for (const parsed of recipients) {
    const resolved = await resolveInternalRecipient(env, parsed);
    if (!resolved.ok) return resolved.response;
    const r = resolved.recipient;
    if (!rawPubs.has(r.pub) || !parsedPubs.has(r.pub)) {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/recipient-key-mismatch" });
    }
    if (!seenInboxes.has(r.inboxId)) {
      seenInboxes.add(r.inboxId);
      resolvedRecipients.push(r);
    }
  }

  const requestDigest = await sha256Hex(
    utf8(
      JSON.stringify({
        mode: "awai-to-awai",
        senderInboxId,
        recipients: resolvedRecipients.map((r) => r.canonicalAddress).sort(),
        shortId,
        ciphertextDigest,
      }),
    ),
  );

  // Idempotency replay check BEFORE rate-limit and R2 writes.
  if (idempotencyKeyHash) {
    const existing = await readIdempotencyRecord(env.MAIL_BUCKET, senderInboxId, idempotencyKeyHash);
    if (existing) {
      if (existing.requestDigest !== requestDigest) {
        return jsonResponse(409, { ok: false, error: "mail-relay.send/idempotency-conflict" });
      }
      return jsonResponse(202, existing.responseBody, { "x-idempotency-replay": "true" });
    }
  }

  const deliveredAt = new Date().toISOString();
  const limit = parseRateLimitPerHour(env);
  const rate = await checkRateLimit(env.MAIL_BUCKET, senderInboxId, deliveredAt, limit);
  if (!rate.allowed) return rate.response;

  // Duplicate check before writing any chunks.
  for (const r of resolvedRecipients) {
    const keys = objectKeys(r.inboxId, shortId);
    const [idxHead, envHead] = await Promise.all([
      env.MAIL_BUCKET.head(keys.index),
      env.MAIL_BUCKET.head(keys.envelope),
    ]);
    if (idxHead !== null || envHead !== null) {
      return jsonResponse(409, {
        ok: false,
        error: "mail-relay.send/duplicate-message",
        id: shortId,
      });
    }
  }

  const onlyIf = { onlyIf: { etagDoesNotMatch: "*" } } as R2PutOptions;
  const puts: Promise<unknown>[] = [];
  for (const r of resolvedRecipients) {
    const keys = objectKeys(r.inboxId, shortId);
    rawChunks.forEach((chunk, i) => {
      puts.push(env.MAIL_BUCKET.put(keyNameFor(r.inboxId, shortId, "raw/" + i), chunk, onlyIf));
    });
    parsedChunks.forEach((chunk, i) => {
      puts.push(env.MAIL_BUCKET.put(keyNameFor(r.inboxId, shortId, "parsed/" + i), chunk, onlyIf));
    });
    const envelopeJson = JSON.stringify({
      raw: rawCheck.descriptor,
      parsed: parsedCheck.descriptor,
      schema: "awai-email-inbound.v1",
      custody: r.custody,
      cidCovers: CID_COVERS,
      storeSchema: SCHEMA,
    });
    puts.push(env.MAIL_BUCKET.put(keys.envelope, envelopeJson, onlyIf));
    puts.push(
      env.MAIL_BUCKET.put(
        keys.index,
        indexEdn({
          inbox: r.inboxId,
          id: shortId,
          from: senderFrom,
          to: r.canonicalAddress,
          persona: r.kind === "persona" ? r.canonicalAddress : null,
          receivedAt: deliveredAt,
          size: rawPlaintextSize,
          spf: null,
          dkim: null,
          dmarc: null,
          signals: [],
          ciphertextDigest,
          cid,
          custody: r.custody,
        }),
        onlyIf,
      ),
    );
  }
  await Promise.all(puts);

  await incrementRateLimit(
    env.MAIL_BUCKET,
    senderInboxId,
    rate.window,
    rate.currentCount + 1,
    limit,
    deliveredAt,
  );

  const primary = resolvedRecipients[0];
  const receipt = await buildDeliveryReceipt(env, {
    mode: "awai-to-awai",
    messageId: shortId,
    senderInbox: senderInboxId,
    recipientInbox: primary.inboxId,
    from: senderFrom,
    to: primary.canonicalAddress,
    cid,
    ciphertextDigest,
    size: rawPlaintextSize,
    custody: primary.custody,
    deliveredAt,
    idempotencyKeyHash,
  });

  const responseBody: Record<string, unknown> = {
    ok: true,
    mode: "awai-to-awai",
    status: "delivered",
    id: shortId,
    message_id: shortId,
    inbox: primary.inboxId,
    from: senderFrom,
    to: primary.canonicalAddress,
    cid,
    ciphertext_digest: ciphertextDigest,
    delivered_at: deliveredAt,
    zeroAccess: true,
    receipt,
  };
  if (resolvedRecipients.length > 1) {
    responseBody["deliveries"] = resolvedRecipients.map((r) => ({
      inbox: r.inboxId,
      to: r.canonicalAddress,
    }));
  }

  if (idempotencyKeyHash) {
    await writeIdempotencyRecord(env.MAIL_BUCKET, senderInboxId, idempotencyKeyHash, {
      requestDigest,
      responseBody,
    });
  }

  return jsonResponse(202, responseBody, {
    "x-ratelimit-limit": String(limit),
    "x-ratelimit-remaining": String(rate.remainingAfterSend),
  });
}

function toHex(bytes: Uint8Array): string {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hmacSha256(key: Uint8Array, data: Uint8Array): Promise<Uint8Array> {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    key as BufferSource,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", cryptoKey, data as BufferSource);
  return new Uint8Array(sig);
}

async function sendViaResend(
  env: OutboundEnv,
  payload: {
    from: string;
    to: string[];
    cc: string[];
    replyTo?: string;
    subject: string;
    text?: string;
    html?: string;
    idempotencyKey?: string | null;
  },
): Promise<{ ok: true; messageId: string } | { ok: false; upstreamStatus: number }> {
  const fetchFn = env.OUTBOUND_FETCH ?? fetch;
  const base = (env.RESEND_API_BASE?.trim() || "https://api.resend.com").replace(/\/+$/, "");
  const headers: Record<string, string> = {
    authorization: "Bearer " + env.RESEND_API_KEY!.trim(),
    "content-type": "application/json",
  };
  if (payload.idempotencyKey) {
    headers["idempotency-key"] = payload.idempotencyKey;
  }
  const reqBody: Record<string, unknown> = {
    from: payload.from,
    to: payload.to,
    subject: payload.subject,
  };
  if (payload.cc.length > 0) reqBody["cc"] = payload.cc;
  if (payload.replyTo) reqBody["reply_to"] = payload.replyTo;
  if (payload.text !== undefined) reqBody["text"] = payload.text;
  if (payload.html !== undefined) reqBody["html"] = payload.html;

  try {
    const res = await fetchFn(base + "/emails", {
      method: "POST",
      headers,
      body: JSON.stringify(reqBody),
    });
    if (!res.ok) {
      return { ok: false, upstreamStatus: res.status };
    }
    const json = (await res.json().catch(() => null)) as { id?: unknown } | null;
    if (!json || typeof json.id !== "string" || json.id.length === 0) {
      return { ok: false, upstreamStatus: 502 };
    }
    return { ok: true, messageId: json.id };
  } catch {
    return { ok: false, upstreamStatus: 502 };
  }
}

function buildSimpleMime(payload: {
  from: string;
  to: string[];
  cc: string[];
  replyTo?: string;
  subject: string;
  text?: string;
  html?: string;
  dateIso: string;
  messageIdHeader?: string;
}): string {
  const lines = [
    `From: ${payload.from}`,
    `To: ${payload.to.join(", ")}`,
    ...(payload.cc.length > 0 ? [`Cc: ${payload.cc.join(", ")}`] : []),
    ...(payload.replyTo ? [`Reply-To: ${payload.replyTo}`] : []),
    ...(payload.messageIdHeader ? [`Message-ID: ${payload.messageIdHeader}`] : []),
    `Subject: ${payload.subject}`,
    `Date: ${new Date(payload.dateIso).toUTCString()}`,
    "MIME-Version: 1.0",
    payload.html !== undefined
      ? 'Content-Type: text/html; charset="utf-8"'
      : 'Content-Type: text/plain; charset="utf-8"',
    "",
    payload.html !== undefined ? payload.html : (payload.text ?? ""),
  ];
  return lines.join("\r\n");
}

function isLegacyEmailMessageError(err: unknown): boolean {
  if (err instanceof TypeError) return true;
  if (err instanceof Error && /EmailMessage|raw mime|expected.*EmailMessage/i.test(err.message)) {
    return true;
  }
  return false;
}

async function sendViaEmailBinding(
  env: OutboundEnv,
  payload: {
    from: string;
    to: string[];
    cc: string[];
    replyTo?: string;
    subject: string;
    text?: string;
    html?: string;
    dateIso: string;
  },
): Promise<{ ok: true; messageId: string } | { ok: false; upstreamStatus: number }> {
  const atIdx = payload.from.lastIndexOf("@");
  const fromDomain = atIdx >= 0 ? payload.from.slice(atIdx + 1) : "email.awai.network";
  const seedMime = buildSimpleMime(payload);
  const fallbackDigest = (await sha256Hex(utf8(seedMime))).slice(0, 16);
  const messageIdHeader = `<${fallbackDigest}@${fromDomain}>`;

  const builderMsg: Record<string, unknown> = {
    from: payload.from,
    to: payload.to,
    subject: payload.subject,
  };
  if (payload.cc.length > 0) builderMsg["cc"] = payload.cc;
  if (payload.replyTo) builderMsg["replyTo"] = payload.replyTo;
  if (payload.text !== undefined) builderMsg["text"] = payload.text;
  if (payload.html !== undefined) builderMsg["html"] = payload.html;

  try {
    const res = (await env.SEND_EMAIL!.send(builderMsg)) as { messageId?: unknown } | undefined;
    const msgId = res && typeof res.messageId === "string" && res.messageId.length > 0
      ? res.messageId
      : `cf-email-${fallbackDigest}`;
    return { ok: true, messageId: msgId };
  } catch (err) {
    if (!isLegacyEmailMessageError(err)) {
      return { ok: false, upstreamStatus: 502 };
    }
  }

  const rawMime = buildSimpleMime({ ...payload, messageIdHeader });
  let EmailMessageCtor: (new (from: string, to: string, raw: string) => unknown) | null = null;
  try {
    const cfEmail = (await import("cloudflare:email")) as {
      EmailMessage?: new (from: string, to: string, raw: string) => unknown;
    };
    if (typeof cfEmail.EmailMessage === "function") {
      EmailMessageCtor = cfEmail.EmailMessage;
    }
  } catch {
    EmailMessageCtor = null;
  }
  if (!EmailMessageCtor) {
    return { ok: false, upstreamStatus: 502 };
  }

  try {
    let lastId: string | null = null;
    const allTargets = [...payload.to, ...payload.cc];
    for (const recipient of allTargets) {
      const msg = new EmailMessageCtor(payload.from, recipient, rawMime);
      const res = (await env.SEND_EMAIL!.send(msg)) as { messageId?: unknown } | undefined;
      if (res && typeof res.messageId === "string" && res.messageId.length > 0) {
        lastId = res.messageId;
      }
    }
    return { ok: true, messageId: lastId ?? `cf-email-${fallbackDigest}` };
  } catch {
    return { ok: false, upstreamStatus: 502 };
  }
}

async function sendViaSes(
  env: OutboundEnv,
  payload: {
    from: string;
    to: string[];
    cc: string[];
    replyTo?: string;
    subject: string;
    text?: string;
    html?: string;
    dateIso: string;
  },
): Promise<{ ok: true; messageId: string } | { ok: false; upstreamStatus: number }> {
  const fetchFn = env.OUTBOUND_FETCH ?? fetch;
  const region = env.SES_REGION!.trim();
  const accessKeyId = env.SES_ACCESS_KEY_ID!.trim();
  const secretAccessKey = env.SES_SECRET_ACCESS_KEY!.trim();
  const base = (env.SES_ENDPOINT?.trim() || `https://email.${region}.amazonaws.com`).replace(/\/+$/, "");
  const path = "/v2/email/outbound-emails";
  const url = new URL(base + path);

  const bodyObj: Record<string, unknown> = {
    FromEmailAddress: payload.from,
    Destination: {
      ToAddresses: payload.to,
      ...(payload.cc.length > 0 ? { CcAddresses: payload.cc } : {}),
    },
    ...(payload.replyTo ? { ReplyToAddresses: [payload.replyTo] } : {}),
    Content: {
      Simple: {
        Subject: { Data: payload.subject, Charset: "UTF-8" },
        Body: {
          ...(payload.text !== undefined ? { Text: { Data: payload.text, Charset: "UTF-8" } } : {}),
          ...(payload.html !== undefined ? { Html: { Data: payload.html, Charset: "UTF-8" } } : {}),
        },
      },
    },
  };
  const bodyStr = JSON.stringify(bodyObj);
  const bodyHash = await sha256Hex(utf8(bodyStr));

  const amzDate = payload.dateIso.replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const service = "ses";
  const signedHeaders = "content-type;host;x-amz-content-sha256;x-amz-date";
  const canonicalHeaders =
    `content-type:application/json\n` +
    `host:${url.host}\n` +
    `x-amz-content-sha256:${bodyHash}\n` +
    `x-amz-date:${amzDate}\n`;
  const canonicalRequest = [
    "POST",
    url.pathname,
    "",
    canonicalHeaders,
    signedHeaders,
    bodyHash,
  ].join("\n");
  const canonicalRequestHash = await sha256Hex(utf8(canonicalRequest));
  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    canonicalRequestHash,
  ].join("\n");

  const kDate = await hmacSha256(utf8("AWS4" + secretAccessKey), utf8(dateStamp));
  const kRegion = await hmacSha256(kDate, utf8(region));
  const kService = await hmacSha256(kRegion, utf8(service));
  const kSigning = await hmacSha256(kService, utf8("aws4_request"));
  const signature = toHex(await hmacSha256(kSigning, utf8(stringToSign)));
  const authorization =
    `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  try {
    const res = await fetchFn(url.toString(), {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-amz-content-sha256": bodyHash,
        "x-amz-date": amzDate,
        authorization,
      },
      body: bodyStr,
    });
    if (!res.ok) {
      return { ok: false, upstreamStatus: res.status };
    }
    const json = (await res.json().catch(() => null)) as { MessageId?: unknown } | null;
    if (!json || typeof json.MessageId !== "string" || json.MessageId.length === 0) {
      return { ok: false, upstreamStatus: 502 };
    }
    return { ok: true, messageId: json.MessageId };
  } catch {
    return { ok: false, upstreamStatus: 502 };
  }
}

async function sendViaDecentralizedRelay(
  env: OutboundEnv,
  payload: {
    from: string;
    to: string[];
    cc: string[];
    replyTo?: string;
    subject: string;
    text?: string;
    html?: string;
    dateIso: string;
    idempotencyKeyHash: string | null;
  },
): Promise<{ ok: true; messageId: string } | { ok: false; upstreamStatus: number }> {
  if (!isHttpsUrl(env.DECENTRALIZED_MTA_URL)) {
    return { ok: false, upstreamStatus: 503 };
  }
  const signerId = env.DECENTRALIZED_MTA_SIGNER_ID?.trim() ?? "";
  const pkcs8 = env.DECENTRALIZED_MTA_SIGNING_KEY
    ? decodeKeyBytes(env.DECENTRALIZED_MTA_SIGNING_KEY)
    : null;
  if (!signerId || !pkcs8) {
    return { ok: false, upstreamStatus: 503 };
  }

  let signingKey: CryptoKey;
  try {
    signingKey = await crypto.subtle.importKey(
      "pkcs8",
      pkcs8 as BufferSource,
      { name: "Ed25519" },
      false,
      ["sign"],
    );
  } catch {
    return { ok: false, upstreamStatus: 503 };
  }

  const atIdx = payload.from.lastIndexOf("@");
  const allowedDomain = atIdx >= 0 ? payload.from.slice(atIdx + 1).toLowerCase() : "";
  if (!allowedDomain) {
    return { ok: false, upstreamStatus: 400 };
  }
  const seedMime = buildSimpleMime(payload);
  const fallbackDigest = (await sha256Hex(utf8(seedMime))).slice(0, 24);
  const messageIdHeader = `<${fallbackDigest}@${allowedDomain}>`;
  const rawRfc5322 = buildSimpleMime({ ...payload, messageIdHeader });
  const jobId = payload.idempotencyKeyHash
    ? `mta-${payload.idempotencyKeyHash.slice(0, 32)}`
    : `mta-${fallbackDigest}`;
  const expiresAt = new Date(Date.parse(payload.dateIso) + 5 * 60 * 1000).toISOString();

  const unsignedJob = {
    schema: "awai.decentralized-mta.job.v1" as const,
    jobId,
    signerId,
    senderFrom: payload.from,
    allowedDomain,
    recipients: [...payload.to, ...payload.cc],
    rawRfc5322,
    createdAt: payload.dateIso,
    expiresAt,
    maxAttempts: 2,
    targetPolicy: "decentralized-pool-only" as const,
  };

  let sigB64url: string;
  try {
    const canonical = `awai.decentralized-mta.job.v1\n${stableJson(unsignedJob)}`;
    const sigBuf = await crypto.subtle.sign(
      { name: "Ed25519" },
      signingKey,
      utf8(canonical) as BufferSource,
    );
    sigB64url = b64url(new Uint8Array(sigBuf));
  } catch {
    return { ok: false, upstreamStatus: 503 };
  }

  const base = env.DECENTRALIZED_MTA_URL!.trim().replace(/\/+$/, "");
  const fetchFn = env.OUTBOUND_FETCH ?? fetch;
  try {
    const res = await fetchFn(base + "/v1/jobs", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...unsignedJob,
        signature: {
          alg: "ed25519",
          keyId: signerId,
          sig: sigB64url,
        },
      }),
    });
    if (!res.ok) {
      return { ok: false, upstreamStatus: res.status };
    }
    const json = (await res.json().catch(() => null)) as { jobId?: unknown; id?: unknown } | null;
    const messageId =
      json && typeof json.jobId === "string" && json.jobId.length > 0
        ? json.jobId
        : json && typeof json.id === "string" && json.id.length > 0
          ? json.id
          : jobId;
    return { ok: true, messageId };
  } catch {
    return { ok: false, upstreamStatus: 502 };
  }
}

async function handleExternalSend(
  env: OutboundEnv,
  senderInboxId: string,
  senderFrom: string,
  recipients: Array<{ local: string; domain: string; normalized: string }>,
  body: Record<string, unknown>,
  idempotencyKey: string | null,
  idempotencyKeyHash: string | null,
): Promise<Response> {
  const providers = detectExternalProviders(env);
  const requestedRaw = body["provider"];
  let activeProvider: ExternalProviderName | null = null;

  if (requestedRaw !== undefined) {
    if (
      requestedRaw !== "decentralizedRelay" &&
      requestedRaw !== "resend" &&
      requestedRaw !== "sendEmail" &&
      requestedRaw !== "ses"
    ) {
      return jsonResponse(400, {
        ok: false,
        error: "mail-relay.outbound/unsupported-provider",
        providers,
      });
    }
    if (providers[requestedRaw]) {
      activeProvider = requestedRaw;
    }
  } else {
    if (providers.decentralizedRelay) activeProvider = "decentralizedRelay";
    else if (providers.resend) activeProvider = "resend";
    else if (providers.sendEmail) activeProvider = "sendEmail";
    else if (providers.ses) activeProvider = "ses";
  }

  if (activeProvider === null) {
    return jsonResponse(503, {
      ok: false,
      error: "mail-relay.outbound/provider-not-configured",
      providers,
      requiresOwner: true,
    });
  }

  const subject = typeof body["subject"] === "string" ? body["subject"] : "";
  const text = typeof body["text"] === "string" ? body["text"] : undefined;
  const html = typeof body["html"] === "string" ? body["html"] : undefined;
  if (
    subject.trim().length === 0 ||
    subject.length > MAX_SUBJECT_LENGTH ||
    CONTROL_CHAR_RE.test(subject) ||
    CONTROL_CHAR_RE.test(senderFrom) ||
    ((text === undefined || text.trim().length === 0) &&
      (html === undefined || html.trim().length === 0))
  ) {
    return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-message" });
  }

  const ccList: string[] = [];
  if (body["cc"] !== undefined) {
    if (!Array.isArray(body["cc"])) {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-message" });
    }
    const internal = internalDomainsSet(env);
    const seenTargets = new Set<string>(recipients.map((r) => r.normalized));
    for (const item of body["cc"]) {
      const parsed = parseRecipient(item);
      if (!parsed) {
        return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-message" });
      }
      if (internal.has(parsed.domain)) {
        return jsonResponse(400, {
          ok: false,
          error: "mail-relay.send/mixed-internal-external-recipients",
        });
      }
      if (!seenTargets.has(parsed.normalized)) {
        seenTargets.add(parsed.normalized);
        ccList.push(parsed.normalized);
      }
      if (recipients.length + ccList.length > MAX_RECIPIENTS) {
        return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-message" });
      }
    }
  }

  let replyTo: string | undefined;
  if (body["replyTo"] !== undefined) {
    const parsed = parseRecipient(body["replyTo"]);
    if (!parsed) {
      return jsonResponse(400, { ok: false, error: "mail-relay.send/invalid-message" });
    }
    replyTo = parsed.normalized;
  }

  const toAddresses = recipients.map((r) => r.normalized);
  const requestDigest = await sha256Hex(
    utf8(
      JSON.stringify({
        mode: "external",
        provider: activeProvider,
        senderInboxId,
        from: senderFrom,
        to: toAddresses,
        cc: ccList,
        replyTo: replyTo ?? null,
        subject,
        textDigest: text !== undefined ? await sha256Hex(utf8(text)) : null,
        htmlDigest: html !== undefined ? await sha256Hex(utf8(html)) : null,
      }),
    ),
  );

  if (idempotencyKeyHash) {
    const existing = await readIdempotencyRecord(env.MAIL_BUCKET, senderInboxId, idempotencyKeyHash);
    if (existing) {
      if (existing.requestDigest !== requestDigest) {
        return jsonResponse(409, { ok: false, error: "mail-relay.send/idempotency-conflict" });
      }
      return jsonResponse(202, existing.responseBody, { "x-idempotency-replay": "true" });
    }
  }

  const nowIso = new Date().toISOString();
  const limit = parseRateLimitPerHour(env);
  const rate = await checkRateLimit(env.MAIL_BUCKET, senderInboxId, nowIso, limit);
  if (!rate.allowed) return rate.response;

  const dispatchResult =
    activeProvider === "decentralizedRelay"
      ? await sendViaDecentralizedRelay(env, {
          from: senderFrom,
          to: toAddresses,
          cc: ccList,
          replyTo,
          subject,
          text,
          html,
          dateIso: nowIso,
          idempotencyKeyHash,
        })
      : activeProvider === "resend"
        ? await sendViaResend(env, {
            from: senderFrom,
            to: toAddresses,
            cc: ccList,
            replyTo,
            subject,
            text,
            html,
            idempotencyKey,
          })
        : activeProvider === "sendEmail"
          ? await sendViaEmailBinding(env, {
              from: senderFrom,
              to: toAddresses,
              cc: ccList,
              replyTo,
              subject,
              text,
              html,
              dateIso: nowIso,
            })
          : await sendViaSes(env, {
              from: senderFrom,
              to: toAddresses,
              cc: ccList,
              replyTo,
              subject,
              text,
              html,
              dateIso: nowIso,
            });

  if (!dispatchResult.ok) {
    return jsonResponse(502, {
      ok: false,
      error: "mail-relay.outbound/provider-failed",
      provider: activeProvider,
      upstreamStatus: dispatchResult.upstreamStatus,
    });
  }

  await incrementRateLimit(
    env.MAIL_BUCKET,
    senderInboxId,
    rate.window,
    rate.currentCount + 1,
    limit,
    nowIso,
  );

  const receipt = await buildDeliveryReceipt(env, {
    mode: "external",
    messageId: dispatchResult.messageId,
    senderInbox: senderInboxId,
    recipientInbox: null,
    from: senderFrom,
    to: toAddresses[0],
    cid: null,
    ciphertextDigest: null,
    size: null,
    custody: "external",
    deliveredAt: nowIso,
    idempotencyKeyHash,
  });

  const responseBody: Record<string, unknown> = {
    ok: true,
    mode: "external",
    status: "accepted",
    provider: activeProvider,
    id: dispatchResult.messageId,
    message_id: dispatchResult.messageId,
    from: senderFrom,
    to: toAddresses,
    zeroAccess: false,
    receipt,
  };

  if (idempotencyKeyHash) {
    await writeIdempotencyRecord(env.MAIL_BUCKET, senderInboxId, idempotencyKeyHash, {
      requestDigest,
      responseBody,
    });
  }

  return jsonResponse(202, responseBody, {
    "x-ratelimit-limit": String(limit),
    "x-ratelimit-remaining": String(rate.remainingAfterSend),
  });
}

/**
 * `POST /v1/inboxes/{inbox}/send`
 * Dispatches either Mode A (zero-access Awai-to-Awai sealed delivery into R2)
 * or Mode B (fail-closed external outbound provider adapter).
 */
export async function handleInboxSend(
  request: Request,
  env: OutboundEnv,
  senderInboxId: string,
): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse(
      405,
      { ok: false, error: "method-not-allowed" },
      { allow: "POST, OPTIONS" },
    );
  }

  // Fail closed before any KV reads or body reads.
  const token = parseBearerToken(request);
  if (token === null) {
    return jsonResponse(401, {
      ok: false,
      error: "mail-relay.authz/missing-key",
      basis: null,
    });
  }

  const auth = await authenticateSenderInbox(env, senderInboxId, token);
  if (!auth.ok) return auth.response;

  const rawIdempotencyKey = request.headers.get("X-Idempotency-Key");
  let idempotencyKey: string | null = null;
  let idempotencyKeyHash: string | null = null;
  if (rawIdempotencyKey !== null) {
    const trimmed = rawIdempotencyKey.trim();
    if (!IDEMPOTENCY_KEY_RE.test(trimmed)) {
      return jsonResponse(400, {
        ok: false,
        error: "mail-relay.send/invalid-idempotency-key",
      });
    }
    idempotencyKey = trimmed;
    idempotencyKeyHash = await sha256Hex(utf8(trimmed));
  }

  const cap = maxBytes(env);
  const maxHttpBodyBytes = Math.min(cap * 2 + 65536, MAX_HTTP_BODY_CAP);
  const bodyRead = await readBodyCapped(request, maxHttpBodyBytes, cap);
  if (!bodyRead.ok) return bodyRead.response;

  let parsedBody: unknown;
  try {
    parsedBody = bodyRead.text.trim() === "" ? {} : JSON.parse(bodyRead.text);
  } catch {
    return jsonResponse(400, { ok: false, error: "invalid-json" });
  }
  if (!isPlainObject(parsedBody)) {
    return jsonResponse(400, { ok: false, error: "invalid-json" });
  }

  const senderFromRes = resolveSenderFrom(env, auth.inbox, parsedBody);
  if (!senderFromRes.ok) return senderFromRes.response;

  const recipientsRes = parseToRecipients(parsedBody["to"]);
  if (!recipientsRes.ok) return recipientsRes.response;

  const internal = internalDomainsSet(env);
  let internalCount = 0;
  let externalCount = 0;
  for (const r of recipientsRes.recipients) {
    if (internal.has(r.domain)) internalCount++;
    else externalCount++;
  }
  if (internalCount > 0 && externalCount > 0) {
    return jsonResponse(400, {
      ok: false,
      error: "mail-relay.send/mixed-internal-external-recipients",
    });
  }

  if (internalCount > 0) {
    return await handleInternalSend(
      env,
      senderInboxId,
      senderFromRes.from,
      recipientsRes.recipients,
      parsedBody,
      idempotencyKeyHash,
      cap,
    );
  }

  return await handleExternalSend(
    env,
    senderInboxId,
    senderFromRes.from,
    recipientsRes.recipients,
    parsedBody,
    idempotencyKey,
    idempotencyKeyHash,
  );
}
