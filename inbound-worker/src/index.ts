/**
 * awai-email-inbound: minimal inbound-only Cloudflare Email Worker for
 * email.awai.network. It never touches the live app-mail-relay worker
 * (relay.itonami.cloud). It reads the same RELAY_DIR KV and MAIL_BUCKET
 * R2 contract that app-mail-relay uses, and writes only sealed mail.
 *
 * Order of checks is the security contract:
 *   1. Parse recipient syntax. Malformed means reject, zero KV reads.
 *   2. Domain allowlist on the original domain. Unlisted means reject,
 *      zero KV reads, zero R2 writes. Apex awai.network is unlisted.
 *   3. Size. rawSize over the cap, or a stream that overflows while
 *      reading, means reject with zero KV reads.
 *   4. Map localpart to the canonical mail.itonami.cloud address and
 *      look it up. Unknown means reject unknown-address.
 *   5. Load inbox record (EDN). Closed, burned or disabled means reject.
 *      Missing or invalid recipient public key means reject
 *      missing-recipient-key. There is no plaintext fallback.
 *   6. Seal raw bytes with X25519 + HKDF-SHA256 + AES-256-GCM in the
 *      envelope.seal format and write ciphertext chunks, the envelope
 *      descriptor, and a minimal clear index to R2 without overwriting.
 * Any unexpected error rejects as temporary-processing-failure. Mail
 * bodies, subjects, raw MIME and secrets are never logged.
 */

import { parseEdn, asMap, type EdnMap } from "./edn.js";
import { unb64url, sealRaw, sha256Hex, objectIdFor, b64url } from "./seal.js";
import { bytesToBinaryString, parseMime, messageParts } from "./mime.js";
import { SCHEMA, indexEdn, objectKeys, shortDigest, cidForDigest, CID_COVERS, sealedPayload, kwOf } from "./store.js";
import { toEdn } from "./edn.js";
import { handleDairiMailRequest } from "./dairi-channels.js";
import { handleCorsPreflight, withCors } from "./cors.js";
import {
  handleInboxSend,
  handleOutboundStatus,
  type SendEmailBinding,
} from "./outbound.js";

export interface UpstreamFetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  RELAY_DIR: KVNamespace;
  MAIL_BUCKET: R2Bucket;
  RELAY_UPSTREAM?: UpstreamFetcher;
  /** did:key roots that may open a mailbox, separated by commas. Empty means nobody. */
  RELAY_INVITER_ROOTS?: string;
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

export interface InboundMessage {
  from: string;
  to: string;
  rawSize: number;
  raw: ReadableStream<Uint8Array>;
  setReject(reason: string): void;
}

const DEFAULT_ALLOWED = "email.awai.network";
const DEFAULT_CANONICAL = "mail.itonami.cloud";
const DEFAULT_MAX = "26214400";

export function allowedDomains(env: Env): Set<string> {
  const raw = env.ALLOWED_INBOUND_DOMAINS && env.ALLOWED_INBOUND_DOMAINS.trim() !== "" ? env.ALLOWED_INBOUND_DOMAINS : DEFAULT_ALLOWED;
  return new Set(raw.split(",").map((s) => s.trim().toLowerCase()).filter((s) => s.length > 0));
}

export function canonicalDomain(env: Env): string {
  const v = env.CANONICAL_MAIL_DOMAIN && env.CANONICAL_MAIL_DOMAIN.trim() !== "" ? env.CANONICAL_MAIL_DOMAIN : DEFAULT_CANONICAL;
  return v.trim().toLowerCase();
}

export function maxBytes(env: Env): number {
  const raw = env.MAX_MESSAGE_BYTES && env.MAX_MESSAGE_BYTES.trim() !== "" ? env.MAX_MESSAGE_BYTES : DEFAULT_MAX;
  const n = Number(raw);
  if (!Number.isSafeInteger(n) || n <= 0) return 26214400;
  return n;
}

export function normalizeAddress(a: unknown): string | null {
  if (typeof a !== "string") return null;
  const t = a.trim().toLowerCase();
  return t.length > 0 ? t : null;
}

/**
 * Strict recipient check. Returns canonical-ready parts or null when the
 * address is unparseable: missing local, multiple @, empty domain,
 * whitespace or control characters, angle brackets, comma, or a domain
 * without a dot. Domain extraction uses lastIndexOf as specified; a
 * second @ is caught by the localpart check.
 */
export function parseRecipient(rawTo: unknown): { local: string; domain: string; normalized: string } | null {
  const normalized = normalizeAddress(rawTo);
  if (!normalized || normalized.length > 254) return null;
  if (/[\s<>,"'\\]/.test(normalized)) return null;
  for (let i = 0; i < normalized.length; i++) { const c = normalized.charCodeAt(i); if (c < 0x21 || c > 0x7e) return null; }
  const at = normalized.lastIndexOf("@");
  if (at < 0) return null;
  const local = normalized.slice(0, at);
  const domain = normalized.slice(at + 1);
  if (!local || local.length > 64 || local.includes("@")) return null;
  if (!domain || domain.length > 253 || !domain.includes(".")) return null;
  if (local.startsWith(".") || local.endsWith(".")) return null;
  if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) return null;
  const labels_ok = domain.split(".").every((l) => l.length >= 1 && l.length <= 63 && /^[a-z0-9-]+$/.test(l) && !l.startsWith("-") && !l.endsWith("-"));
  if (!labels_ok) return null;
  return { local, domain, normalized };
}

export interface AddressRecord { inbox: string | null; kind: string | null; }

export function parseAddressRecord(text: string | null): AddressRecord | null {
  if (text === null) return null;
  let parsed: unknown;
  try { parsed = parseEdn(text); } catch { return null; }
  const m = asMap(parsed);
  if (!m) return null;
  const inboxV = m[":inbox"];
  const kindV = m[":kind"];
  return { inbox: typeof inboxV === "string" && inboxV.length > 0 ? inboxV : null, kind: kwOf(kindV) };
}

export interface RecipientInfo { id: string | null; pub: string | null; custody: string | null; }

export interface InboxRecord {
  origin: string | null;
  address: string | null;
  directory: EdnMap | null;
  recipient: RecipientInfo | null;
  webhooks: unknown[];
}

export function parseInboxRecord(text: string): InboxRecord | null {
  let parsed: unknown;
  try { parsed = parseEdn(text); } catch { return null; }
  const m = asMap(parsed);
  if (!m) return null;
  const recipMap = asMap(m[":recipient"]);
  let recipient: RecipientInfo | null = null;
  if (recipMap) {
    const idV = recipMap[":id"]; const pubV = recipMap[":pub"]; const custV = recipMap[":custody"];
    recipient = {
      id: typeof idV === "string" && idV.length > 0 ? idV : null,
      pub: typeof pubV === "string" && pubV.length > 0 ? pubV : null,
      custody: kwOf(custV),
    };
  }
  const dirMap = asMap(m[":directory"]);
  return {
    origin: typeof m[":origin"] === "string" ? (m[":origin"] as string) : null,
    address: typeof m[":address"] === "string" ? (m[":address"] as string) : null,
    directory: dirMap,
    recipient,
    webhooks: Array.isArray(m[":webhooks"]) ? (m[":webhooks"] as unknown[]) : [],
  };
}

/** Persona state for an address, mirroring persona.core/persona-at. */
export function personaState(directory: EdnMap | null, canonicalAddress: string): string | null {
  if (!directory) return null;
  const byAddress = asMap(directory[":persona.directory/by-address"]);
  const burned = boundaryText(directory);
  const addr = canonicalAddress;
  const root = byAddress ? byAddress[addr] : undefined;
  const byRoot = asMap(directory[":persona.directory/by-root"]);
  let persona: EdnMap | null = null;
  if (typeof root === "string") {
    const perRoot = byRoot ? asMap(byRoot[root]) : null;
    persona = perRoot ? asMap(perRoot[addr]) : null;
  }
  if (!persona && byRoot) {
    for (const perRootVal of Object.values(byRoot)) {
      const perRoot = asMap(perRootVal);
      if (perRoot) { const p = asMap(perRoot[addr]); if (p) { persona = p; break; } }
    }
  }
  if (!persona) return burned && burned.has(addr) ? "burned" : null;
  const st = kwOf(persona[":persona/state"]);
  if (st === "burned") return "burned";
  if (st === "disabled") return "disabled";
  if (st !== "active") return st;
  return "active";
}

function boundaryText(directory: EdnMap): Set<string> | null {
  const v = directory[":persona.directory/burned"];
  if (v instanceof Set) {
    const out = new Set<string>();
    for (const x of v) if (typeof x === "string") out.add(x);
    return out;
  }
  if (Array.isArray(v)) return new Set(v.filter((x): x is string => typeof x === "string"));
  return null;
}

async function readStreamCapped(stream: ReadableStream<Uint8Array>, cap: number): Promise<Uint8Array | null> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = new Uint8Array(value);
    total += chunk.length;
    if (total > cap) { try { await reader.cancel("message too large"); } catch { /* ignore */ } return null; }
    chunks.push(chunk);
  }
  const out = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) { out.set(c, off); off += c.length; }
  return out;
}

function concatBytes(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) { out.set(p, off); off += p.length; }
  return out;
}

function keyNameFor(inbox: string, id: string, suffix: string): string {
  return "mail/" + inbox + "/" + id + "/" + suffix;
}

export async function handleEmail(message: InboundMessage, env: Env): Promise<void> {
  const reject = (reason: string): void => { try { message.setReject(reason); } catch { /* already rejected */ } };
  try {
    const parsed = parseRecipient(message.to);
    if (!parsed) { reject("unparseable-recipient"); return; }
    const allowed = allowedDomains(env);
    if (!allowed.has(parsed.domain)) { reject("unlisted-domain"); return; }
    const cap = maxBytes(env);
    const rawSize = typeof message.rawSize === "number" ? message.rawSize : NaN;
    if (Number.isFinite(rawSize) && rawSize > cap) { reject("too-large"); return; }
    const rawBytes = await readStreamCapped(message.raw, cap);
    if (rawBytes === null) { reject("too-large"); return; }
    const canonDomain = canonicalDomain(env);
    const canonical = parsed.local + "@" + canonDomain;
    let addressRecord: AddressRecord | null = null;
    const canonicalHit = parseAddressRecord(await env.RELAY_DIR.get("address:" + canonical));
    if (canonicalHit && canonicalHit.inbox) addressRecord = canonicalHit;
    else if (parsed.normalized !== canonical) {
      const originalHit = parseAddressRecord(await env.RELAY_DIR.get("address:" + parsed.normalized));
      if (originalHit && originalHit.inbox) addressRecord = originalHit;
    }
    if (!addressRecord || !addressRecord.inbox) { reject("unknown-address"); return; }
    const inboxId = addressRecord.inbox;
    const inboxText = await env.RELAY_DIR.get("inbox:" + inboxId);
    if (inboxText === null) { reject("unknown-address"); return; }
    const inbox = parseInboxRecord(inboxText);
    if (!inbox) { reject("temporary-processing-failure"); return; }
    // Closed mailbox check, mirroring mail-relay.inbound/route: the
    // account registry under origin:<origin> carries the state. When a
    // registry record exists, its entry decides; a missing entry there
    // is an unknown address, not a pass. When no registry record exists
    // at all this worker does not invent one.
    if (inbox.origin) {
      const originText = await env.RELAY_DIR.get("origin:" + inbox.origin);
      if (originText !== null) {
        let regMap: EdnMap | null = null;
        try { regMap = asMap(parseEdn(originText)); } catch { regMap = null; }
        const accounts = regMap ? asMap(regMap[":mail-relay/accounts"]) : null;
        if (accounts) {
          const acct = asMap(accounts[inboxId]);
          if (!acct) { reject("unknown-address"); return; }
          const acctState = kwOf(acct[":mail-relay.account/state"]);
          if (acctState !== "active") { reject("account-closed"); return; }
        }
      }
    }
    const kind = addressRecord.kind;
    if (kind === "persona") {
      const state = personaState(inbox.directory, canonical);
      // Also check the original address form when it differs.
      const state2 = parsed.normalized !== canonical ? personaState(inbox.directory, parsed.normalized) : state;
      const effective = state === "burned" || state === "disabled" ? state : state2;
      if (effective === "burned") { reject("address-burned"); return; }
      if (effective === "disabled") { reject("address-disabled"); return; }
      if (state !== "active" && state2 !== "active") {
        // A known persona address whose record is absent or inactive
        // is treated like the existing relay treats a missing persona:
        // reject as unknown-address rather than storing blindly.
        // Base-kind addresses never reach this branch.
        reject("unknown-address"); return;
      }
    }
    const recipient = inbox.recipient;
    if (!recipient || !recipient.pub || !recipient.id) { reject("missing-recipient-key"); return; }
    let recipPubBytes: Uint8Array;
    try { recipPubBytes = unb64url(recipient.pub); } catch { reject("missing-recipient-key"); return; }
    if (recipPubBytes.length !== 32) { reject("missing-recipient-key"); return; }
    try {
      await crypto.subtle.importKey("raw", recipPubBytes as BufferSource, { name: "X25519" }, false, []);
    } catch { reject("missing-recipient-key"); return; }
    const receivedAt = new Date().toISOString();
    const plaintextDigest = await sha256Hex(rawBytes);
    const shortId = shortDigest(plaintextDigest);
    const objectId = objectIdFor(inboxId, receivedAt, shortId);
    const sealed = await sealRaw(objectId + ":raw", rawBytes, plaintextDigest, recipient.id, recipient.pub);
    const ciphertextDigest = await sha256Hex(concatBytes(sealed.chunks));
    const cid = cidForDigest(ciphertextDigest);
    const binaryString = bytesToBinaryString(rawBytes);
    const parsedParts = messagePartsSafe(binaryString);
    const spf = kwOf(parsedParts[":spf"]);
    const dkim = kwOf(parsedParts[":dkim"]);
    const dmarc = kwOf(parsedParts[":dmarc"]);
    const signals: unknown[] = [];
    const custody = recipient.custody && recipient.custody.length > 0 ? recipient.custody : "server";
    const indexInput = {
      inbox: inboxId, id: shortId,
      from: typeof message.from === "string" ? message.from : "",
      to: canonical, persona: kind === "persona" ? canonical : null,
      receivedAt, size: rawBytes.length, spf, dkim, dmarc, signals,
      ciphertextDigest, cid, custody,
    };
    const keys = objectKeys(inboxId, shortId);
    const onlyIf = { onlyIf: { etagDoesNotMatch: "*" } } as R2PutOptions;
    const puts: Promise<R2Object | null>[] = [];
    sealed.chunks.forEach((chunk, i) => { puts.push(env.MAIL_BUCKET.put(keyNameFor(inboxId, shortId, "raw/" + i), chunk, onlyIf)); });
    const parsedPayload = sealedPayload(parsedParts, plaintextDigest);
    const parsedSealed = await sealRaw(objectId + ":parsed", new TextEncoder().encode(toEdn(parsedPayload)), plaintextDigest, recipient.id, recipient.pub);
    parsedSealed.chunks.forEach((chunk, i) => { puts.push(env.MAIL_BUCKET.put(keyNameFor(inboxId, shortId, "parsed/" + i), chunk, onlyIf)); });
    const envelopeJson = JSON.stringify({
      raw: sealed.envelope,
      parsed: parsedSealed.envelope,
      schema: "awai-email-inbound.v1",
      custody, cidCovers: CID_COVERS,
      storeSchema: SCHEMA,
    });
    puts.push(env.MAIL_BUCKET.put(keys.envelope, envelopeJson, onlyIf));
    puts.push(env.MAIL_BUCKET.put(keys.index, indexEdn(indexInput), onlyIf));
    await Promise.all(puts);
  } catch {
    reject("temporary-processing-failure");
  }
}

function messagePartsSafe(binaryString: string): Record<string, unknown> {
  try { return messageParts(parseMime(binaryString)); }
  catch { return { ":from": null, ":to": [], ":cc": [], ":subject": null, ":message-id": null, ":date": null, ":text": null, ":html": null, ":headers": {}, ":spf": null, ":dkim": null, ":dmarc": null, ":attachments": [] }; }
}

const HEALTH_TIMEOUT_MS = 5000;

/**
 * 200 only when the address directory and the mail store of the relay both answer; 503 names the one that does not.
 * One read each of a key that does not exist. No address, mail or error text leaves the worker.
 */
export async function health(env: Env, timeoutMs = HEALTH_TIMEOUT_MS): Promise<Response> {
  const answers = async (read: () => Promise<unknown>): Promise<boolean> => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const late = new Promise<false>((resolve) => { timer = setTimeout(() => resolve(false), timeoutMs); });
      return await Promise.race([read().then(() => true), late]);
    } catch { return false; } finally { clearTimeout(timer); }
  };
  const [directory, mailStore] = await Promise.all([
    answers(async () => env.RELAY_DIR.get("health:probe")),
    answers(async () => env.MAIL_BUCKET.head("health/probe")),
  ]);
  const ok = directory && mailStore;
  return new Response(JSON.stringify({ ok, service: "awai-email-inbound", checks: { directory, mailStore }, allowedDomains: ["email.awai.network"], zeroAccess: true }), {
    status: ok ? 200 : 503, headers: { "content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff" },
  });
}

const MESSAGE_LIST_RE = /^\/v1\/inboxes\/[^/]+\/messages$/;
const MESSAGE_ITEM_RE = /^\/v1\/inboxes\/[^/]+\/messages\/[^/]+$/;
const INBOX_SEND_RE = /^\/v1\/inboxes\/([^/]+)\/send$/;

function hasBearerToken(request: Request): boolean {
  const raw = request.headers.get("Authorization");
  if (raw === null) return false;
  const trimmed = raw.trim();
  if (!trimmed.toLowerCase().startsWith("bearer ")) return false;
  return trimmed.slice(7).trim().length > 0;
}

function normalizePathname(pathname: string): string {
  const collapsed = pathname.replace(/\/{2,}/g, "/");
  return collapsed.length > 1 && collapsed.endsWith("/") ? collapsed.slice(0, -1) : collapsed;
}

/** Opening a mailbox, in any spelling. app-mail-relay checks the signature; this is the first look. */
export function opensInbox(method: string, pathname: string): boolean {
  if (method.toLowerCase() !== "post") return false;
  let path = pathname;
  for (let i = 0; i < 4; i++) {
    let next: string;
    try {
      next = decodeURIComponent(path);
    } catch {
      break;
    }
    if (next === path) break;
    path = next;
  }
  const parts = path.toLowerCase().split(/[/\\]/).map((s) => s.trim()).filter((s) => s !== "");
  return parts.length === 2 && parts[0] === "v1" && parts[1] === "inboxes";
}

function namesListedRoot(request: Request, env: Env): boolean {
  const root = request.headers.get("x-relay-root")?.trim() ?? "";
  return root !== "" && (env.RELAY_INVITER_ROOTS ?? "").split(",").some((s) => s.trim() === root);
}

function requiresBearerMessageAuth(method: string, pathname: string): boolean {
  if ((method === "GET" || method === "POST" || method === "HEAD") && MESSAGE_LIST_RE.test(pathname)) return true;
  if ((method === "GET" || method === "HEAD") && MESSAGE_ITEM_RE.test(pathname)) return true;
  return false;
}

export default {
  async email(message: InboundMessage, env: Env): Promise<void> { await handleEmail(message, env); },
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const normalizedPath = normalizePathname(url.pathname);
    if (request.method === "OPTIONS" && (url.pathname === "/health" || normalizedPath.startsWith("/v1/"))) {
      return handleCorsPreflight(request);
    }
    if (opensInbox(request.method, url.pathname) && !namesListedRoot(request, env)) {
      return withCors(
        request,
        new Response(JSON.stringify({ ok: false, error: "mail-relay/root-not-listed" }), {
          status: 403,
          headers: { "content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff" },
        }),
      );
    }
    const dairi = handleDairiMailRequest(request);
    if (dairi) return withCors(request, dairi);
    if (request.method === "GET" && url.pathname === "/health") {
      return withCors(request, await health(env));
    }
    if (normalizedPath === "/v1/outbound/status") {
      return withCors(request, handleOutboundStatus(request, env));
    }
    const sendMatch = INBOX_SEND_RE.exec(normalizedPath);
    if (sendMatch) {
      let decodedInbox: string;
      try {
        decodedInbox = decodeURIComponent(sendMatch[1]);
      } catch {
        return withCors(
          request,
          new Response(JSON.stringify({ ok: false, error: "invalid-inbox-id" }), {
            status: 400,
            headers: { "content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff" },
          }),
        );
      }
      return withCors(request, await handleInboxSend(request, env, decodedInbox));
    }
    if (normalizedPath.startsWith("/v1/")) {
      if (requiresBearerMessageAuth(request.method, normalizedPath) && !hasBearerToken(request)) {
        return withCors(
          request,
          new Response(JSON.stringify({ ok: false, error: "mail-relay.authz/missing-key", basis: null }), {
            status: 401,
            headers: { "content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff" },
          }),
        );
      }
      if (!env.RELAY_UPSTREAM) {
        return withCors(
          request,
          new Response(JSON.stringify({ ok: false, error: "relay-upstream-unavailable" }), {
            status: 503,
            headers: { "content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff" },
          }),
        );
      }
      try {
        const upstream = await env.RELAY_UPSTREAM.fetch(request);
        return withCors(request, upstream);
      } catch {
        return withCors(
          request,
          new Response(JSON.stringify({ ok: false, error: "relay-upstream-error" }), {
            status: 502,
            headers: { "content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff" },
          }),
        );
      }
    }
    return withCors(
      request,
      new Response(JSON.stringify({ ok: false, error: "not-found" }), {
        status: 404,
        headers: { "content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff" },
      }),
    );
  },
};
