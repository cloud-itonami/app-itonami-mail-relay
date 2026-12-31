/**
 * Canonical ontology types and fail-closed evaluators for Awai's
 * decentralized self-hosted outbound SMTP relay (`AWAI-5040` / `item:1761`).
 *
 * Security & honesty invariants:
 *   - Outbound-only signed dispatch (ZERO unauthenticated public SMTP relay).
 *   - External SMTP is NOT end-to-end encrypted (`AWAI-4011`); TLS protects
 *     transport only when negotiated.
 *   - Low initial IP reputation is explicitly modeled (`cold | warming |
 *     trusted | blocked`) with automatic quarantine on repeated reputation
 *     blocks (`550 5.7.1`, etc.).
 *   - Public node metadata never stores private keys or API secrets (`ADR-0093`).
 */

export type AsnClass =
  | "datacenter-dedicated"
  | "colocation-bgp"
  | "vps-static"
  | "residential-isp"
  | "unknown";

export type PtrStatus =
  | "fcrdns-matched"
  | "generic-isp"
  | "mismatch"
  | "missing";

export type Port25Status =
  | "open"
  | "blocked-op25b"
  | "filtered"
  | "untested";

export type ReputationTier = "cold" | "warming" | "trusted" | "blocked";

export type DkimAlgorithm = "rsa-sha256" | "ed25519-sha256";

export type NodeState = "active" | "draining" | "paused" | "quarantined";

export type TargetPolicy =
  | "decentralized-pool-only"
  | "decentralized-preferred-explicit-cf-fallback";

export type DeliveryOutcome =
  | "delivered"
  | "deferred"
  | "bounced"
  | "blocked-reputation"
  | "rejected-policy";

export interface MailRelayNode {
  nodeId: string;
  region: string;
  asnClass: AsnClass;
  ptrStatus: PtrStatus;
  port25Status: Port25Status;
  reputationTier: ReputationTier;
  dkimSelector: string;
  dkimAlg: DkimAlgorithm;
  /** Raw 32-byte Ed25519 public key encoded as unpadded base64url. */
  ed25519PubKey: string;
  maxPerMinute: number;
  state: NodeState;
  heloHost: string;
  endpointUrl?: string;
  consecutiveReputationBlocks?: number;
}

export interface JobSignature {
  alg: "ed25519";
  keyId: string;
  sig: string;
}

export interface UnsignedOutboundRelayJob {
  schema: "awai.decentralized-mta.job.v1";
  jobId: string;
  signerId: string;
  senderFrom: string;
  allowedDomain: string;
  recipients: string[];
  rawRfc5322: string;
  createdAt: string;
  expiresAt: string;
  maxAttempts: number;
  targetPolicy: TargetPolicy;
}

export interface OutboundRelayJob extends UnsignedOutboundRelayJob {
  signature: JobSignature;
}

export interface DeliveryReceiptCore {
  schema: "awai.decentralized-mta.receipt.v1";
  nodeId: string;
  jobId: string;
  recipient: string;
  recipientDomain: string;
  mxHost: string | null;
  tlsNegotiated: boolean;
  tlsVersion: string | null;
  smtpCode: number | null;
  enhancedCode: string | null;
  outcome: DeliveryOutcome;
  nextRetryAt: string | null;
  dsnSummary: string;
  attempt: number;
  recordedAt: string;
}

export interface DeliveryReceipt extends DeliveryReceiptCore {
  receiptDigest: string;
  nodeSignature: string | null;
}

export interface DesignDecisionSummary {
  schema: "design-decision.v1";
  decisionId: "awai-5040.decentralized-outbound-smtp";
  scope: "codex:AWAI-5040";
  criteriaSetId: "design-default@2026-12-18.2";
  winner: "a-pure-ts-decentralized-mta";
  ranking: readonly [
    "a-pure-ts-decentralized-mta",
    "b-containerized-stalwart-postfix-fleet",
    "c-single-gad-postfix-node",
  ];
  totals: {
    readonly "a-pure-ts-decentralized-mta": 141;
    readonly "b-containerized-stalwart-postfix-fleet": 102;
    readonly "c-single-gad-postfix-node": 61;
  };
  outcome: "agent-executes";
  requiresOwner: false;
  inputsDigest: "243180240dda402e320530314f21f48be618e241f9b3c8c8f0a078e69b2d7dc8";
  evaluatedAt: "2026-12-31T13:50:00.000Z";
  authority: "assessment-only";
  proposalOnly: true;
  grantsAuthority: false;
}

export const DESIGN_DECISION_AWAI_5040: DesignDecisionSummary = Object.freeze({
  schema: "design-decision.v1",
  decisionId: "awai-5040.decentralized-outbound-smtp",
  scope: "codex:AWAI-5040",
  criteriaSetId: "design-default@2026-12-18.2",
  winner: "a-pure-ts-decentralized-mta",
  ranking: Object.freeze([
    "a-pure-ts-decentralized-mta",
    "b-containerized-stalwart-postfix-fleet",
    "c-single-gad-postfix-node",
  ] as const),
  totals: Object.freeze({
    "a-pure-ts-decentralized-mta": 141,
    "b-containerized-stalwart-postfix-fleet": 102,
    "c-single-gad-postfix-node": 61,
  } as const),
  outcome: "agent-executes",
  requiresOwner: false,
  inputsDigest: "243180240dda402e320530314f21f48be618e241f9b3c8c8f0a078e69b2d7dc8",
  evaluatedAt: "2026-12-31T13:50:00.000Z",
  authority: "assessment-only",
  proposalOnly: true,
  grantsAuthority: false,
});

export const TIER_MAX_PER_MINUTE: Readonly<Record<ReputationTier, number>> = Object.freeze({
  cold: 5,
  warming: 20,
  trusted: 120,
  blocked: 0,
});

export const DEFAULT_MAX_MESSAGE_BYTES = 10 * 1024 * 1024;
export const MAX_RECIPIENTS_PER_JOB = 10;
export const MAX_ATTEMPTS_PER_JOB = 5;

const NODE_ID_RE = /^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/;
const SELECTOR_RE = /^[a-z0-9][a-z0-9._-]{0,62}$/;
const HOSTNAME_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
const STRICT_B64URL_RE = /^[A-Za-z0-9_-]+$/;
const CONTROL_CHAR_RE = /[\x00-\x1f\x7f]/;
const REPUTATION_ENHANCED_CODES = new Set(["5.7.1", "5.7.25", "5.7.26", "5.7.27"]);
const REPUTATION_MESSAGE_RE =
  /reputation|spam|blocklist|blacklist|rbl|spamhaus|poor reputation|reverse dns|ptr|rdns|policy block/i;

export interface ParsedMailbox {
  local: string;
  domain: string;
  normalized: string;
}

export function isValidDomain(raw: string): boolean {
  if (typeof raw !== "string") return false;
  const lower = raw.trim().toLowerCase();
  return HOSTNAME_RE.test(lower);
}

/**
 * Strict RFC 5321 mailbox validation (bare `local@domain` only).
 * Rejects angle brackets, display names, quotes, whitespace, control chars,
 * CRLF, null bytes, duplicate `@`, and invalid domain labels.
 */
export function parseStrictMailbox(raw: unknown): ParsedMailbox | null {
  if (typeof raw !== "string") return null;
  if (raw.length === 0 || raw.length > 254) return null;
  if (raw !== raw.trim()) return null;
  if (/[\s<>,"'\\]/.test(raw)) return null;
  for (let i = 0; i < raw.length; i++) {
    const code = raw.charCodeAt(i);
    if (code < 0x21 || code > 0x7e) return null;
  }
  const at = raw.lastIndexOf("@");
  if (at <= 0) return null;
  const local = raw.slice(0, at);
  const domain = raw.slice(at + 1).toLowerCase();
  if (local.length === 0 || local.length > 64 || local.includes("@")) return null;
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) return null;
  if (!HOSTNAME_RE.test(domain)) return null;
  return {
    local,
    domain,
    normalized: `${local.toLowerCase()}@${domain}`,
  };
}

export function decodeStrictBase64Url(value: unknown): Uint8Array | null {
  if (typeof value !== "string" || value.length === 0 || !STRICT_B64URL_RE.test(value)) {
    return null;
  }
  if (value.length % 4 === 1) return null;
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (normalized.length % 4)) % 4;
  const buf = Buffer.from(normalized + "=".repeat(padLen), "base64");
  const reEncoded = buf
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
  if (reEncoded !== value) return null;
  return new Uint8Array(buf);
}

export function encodeBase64Url(bytes: Uint8Array): string {
  return Buffer.from(bytes)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export interface ValidationResult {
  ok: boolean;
  reasons: string[];
}

export function validateMailRelayNode(node: MailRelayNode): ValidationResult {
  const reasons: string[] = [];
  if (!NODE_ID_RE.test(node.nodeId)) {
    reasons.push("invalid-node-id");
  }
  if (!node.region || node.region.trim().length === 0 || CONTROL_CHAR_RE.test(node.region)) {
    reasons.push("invalid-region");
  }
  const allowedAsn = new Set<AsnClass>([
    "datacenter-dedicated",
    "colocation-bgp",
    "vps-static",
    "residential-isp",
    "unknown",
  ]);
  if (!allowedAsn.has(node.asnClass)) reasons.push("invalid-asn-class");

  const allowedPtr = new Set<PtrStatus>([
    "fcrdns-matched",
    "generic-isp",
    "mismatch",
    "missing",
  ]);
  if (!allowedPtr.has(node.ptrStatus)) reasons.push("invalid-ptr-status");

  const allowedPort25 = new Set<Port25Status>([
    "open",
    "blocked-op25b",
    "filtered",
    "untested",
  ]);
  if (!allowedPort25.has(node.port25Status)) reasons.push("invalid-port25-status");

  const allowedTier = new Set<ReputationTier>(["cold", "warming", "trusted", "blocked"]);
  if (!allowedTier.has(node.reputationTier)) {
    reasons.push("invalid-reputation-tier");
  } else {
    const cap = TIER_MAX_PER_MINUTE[node.reputationTier];
    if (
      !Number.isSafeInteger(node.maxPerMinute) ||
      node.maxPerMinute < 0 ||
      node.maxPerMinute > cap
    ) {
      reasons.push("max-per-minute-exceeds-tier-cap");
    }
  }

  if (!SELECTOR_RE.test(node.dkimSelector)) reasons.push("invalid-dkim-selector");
  if (node.dkimAlg !== "rsa-sha256" && node.dkimAlg !== "ed25519-sha256") {
    reasons.push("invalid-dkim-alg");
  }
  const pubBytes = decodeStrictBase64Url(node.ed25519PubKey);
  if (!pubBytes || pubBytes.length !== 32) {
    reasons.push("invalid-ed25519-pubkey");
  }
  const allowedState = new Set<NodeState>(["active", "draining", "paused", "quarantined"]);
  if (!allowedState.has(node.state)) reasons.push("invalid-node-state");

  if (!HOSTNAME_RE.test(node.heloHost.toLowerCase())) {
    reasons.push("invalid-helo-host");
  }
  if (node.endpointUrl !== undefined) {
    try {
      const parsed = new URL(node.endpointUrl);
      if (parsed.protocol !== "https:") {
        reasons.push("endpoint-url-must-be-https");
      }
    } catch {
      reasons.push("invalid-endpoint-url");
    }
  }
  if (
    node.consecutiveReputationBlocks !== undefined &&
    (!Number.isSafeInteger(node.consecutiveReputationBlocks) ||
      node.consecutiveReputationBlocks < 0)
  ) {
    reasons.push("invalid-reputation-block-count");
  }
  return { ok: reasons.length === 0, reasons };
}

export function isNodeDispatchEligible(
  node: MailRelayNode,
  remainingInWindow: number,
): boolean {
  if (node.state !== "active") return false;
  if (node.port25Status !== "open") return false;
  if (node.reputationTier === "blocked") return false;
  if (!Number.isSafeInteger(remainingInWindow) || remainingInWindow <= 0) return false;
  if (node.maxPerMinute <= 0) return false;
  return true;
}

export function scoreNodeForDispatch(
  node: MailRelayNode,
  remainingInWindow: number,
): number {
  const tierScore: Record<ReputationTier, number> = {
    trusted: 100,
    warming: 60,
    cold: 30,
    blocked: -1000,
  };
  const ptrScore: Record<PtrStatus, number> = {
    "fcrdns-matched": 40,
    "generic-isp": 5,
    mismatch: -10,
    missing: -20,
  };
  const asnScore: Record<AsnClass, number> = {
    "colocation-bgp": 25,
    "datacenter-dedicated": 20,
    "vps-static": 15,
    unknown: 0,
    "residential-isp": -30,
  };
  const headroom =
    node.maxPerMinute > 0
      ? Math.max(0, Math.min(1, remainingInWindow / node.maxPerMinute)) * 10
      : 0;
  return tierScore[node.reputationTier] + ptrScore[node.ptrStatus] + asnScore[node.asnClass] + headroom;
}

function extractFromHeaderMailboxes(rawRfc5322: string): {
  ok: true;
  addresses: ParsedMailbox[];
} | { ok: false; reason: string } {
  const normalized = rawRfc5322.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const sepIdx = normalized.indexOf("\n\n");
  if (sepIdx <= 0) {
    return { ok: false, reason: "malformed-rfc5322-missing-header-separator" };
  }
  const headerBlock = normalized.slice(0, sepIdx);
  const rawLines = headerBlock.split("\n");
  const unfolded: Array<{ name: string; value: string }> = [];
  for (const line of rawLines) {
    if (line.startsWith(" ") || line.startsWith("\t")) {
      if (unfolded.length === 0) {
        return { ok: false, reason: "malformed-rfc5322-leading-fold" };
      }
      unfolded[unfolded.length - 1]!.value += " " + line.trim();
      continue;
    }
    const colon = line.indexOf(":");
    if (colon <= 0) {
      return { ok: false, reason: "malformed-rfc5322-header-line" };
    }
    const name = line.slice(0, colon);
    if (!/^[A-Za-z0-9-]+$/.test(name)) {
      return { ok: false, reason: "malformed-rfc5322-header-name" };
    }
    const value = line.slice(colon + 1).trim();
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value)) {
      return { ok: false, reason: "header-control-char-injection" };
    }
    unfolded.push({ name: name.toLowerCase(), value });
  }

  const fromHeaders = unfolded.filter((h) => h.name === "from");
  if (fromHeaders.length === 0) {
    return { ok: false, reason: "missing-from-header" };
  }
  if (fromHeaders.length > 1) {
    return { ok: false, reason: "multiple-from-headers" };
  }

  const fromVal = fromHeaders[0]!.value;
  if (fromVal.includes(",")) {
    return { ok: false, reason: "multiple-from-addresses" };
  }
  let candidate = fromVal;
  const angleMatch = /<([^<>]+)>\s*$/.exec(fromVal);
  if (angleMatch) {
    candidate = angleMatch[1]!.trim();
  }
  const parsed = parseStrictMailbox(candidate);
  if (!parsed) {
    return { ok: false, reason: "invalid-from-header-address" };
  }
  return { ok: true, addresses: [parsed] };
}

export interface AdmissionResult {
  ok: boolean;
  reason?: string;
  sender?: ParsedMailbox;
  recipients?: ParsedMailbox[];
}

/**
 * Deterministic fail-closed zero-open-relay admission check.
 */
export function evaluateRelayAdmission(
  job: UnsignedOutboundRelayJob,
  ownedDomains: ReadonlySet<string>,
  maxMessageBytes: number = DEFAULT_MAX_MESSAGE_BYTES,
): AdmissionResult {
  const normalizedOwned = new Set(
    [...ownedDomains].map((d) => d.trim().toLowerCase()).filter((d) => d.length > 0),
  );
  if (normalizedOwned.size === 0) {
    return { ok: false, reason: "no-owned-domains-configured" };
  }

  if (typeof job.allowedDomain !== "string" || CONTROL_CHAR_RE.test(job.allowedDomain)) {
    return { ok: false, reason: "invalid-allowed-domain" };
  }
  const allowedDomain = job.allowedDomain.trim().toLowerCase();
  if (!isValidDomain(allowedDomain) || !normalizedOwned.has(allowedDomain)) {
    return { ok: false, reason: "disallowed-sender-domain" };
  }

  const sender = parseStrictMailbox(job.senderFrom);
  if (!sender) {
    return { ok: false, reason: "invalid-sender-from" };
  }
  if (sender.domain !== allowedDomain || !normalizedOwned.has(sender.domain)) {
    return { ok: false, reason: "open-relay-sender-mismatch" };
  }

  if (
    !Array.isArray(job.recipients) ||
    job.recipients.length === 0 ||
    job.recipients.length > MAX_RECIPIENTS_PER_JOB
  ) {
    return { ok: false, reason: "invalid-recipient-count" };
  }

  const parsedRecipients: ParsedMailbox[] = [];
  const seenRecipients = new Set<string>();
  for (const rcpt of job.recipients) {
    const parsed = parseStrictMailbox(rcpt);
    if (!parsed) {
      return { ok: false, reason: "invalid-recipient-address" };
    }
    if (!seenRecipients.has(parsed.normalized)) {
      seenRecipients.add(parsed.normalized);
      parsedRecipients.push(parsed);
    }
  }
  if (parsedRecipients.length === 0) {
    return { ok: false, reason: "invalid-recipient-count" };
  }

  if (
    !Number.isSafeInteger(job.maxAttempts) ||
    job.maxAttempts < 1 ||
    job.maxAttempts > MAX_ATTEMPTS_PER_JOB
  ) {
    return { ok: false, reason: "invalid-max-attempts" };
  }

  if (
    job.targetPolicy !== "decentralized-pool-only" &&
    job.targetPolicy !== "decentralized-preferred-explicit-cf-fallback"
  ) {
    return { ok: false, reason: "invalid-target-policy" };
  }

  if (typeof job.rawRfc5322 !== "string" || job.rawRfc5322.length === 0) {
    return { ok: false, reason: "empty-rfc5322-payload" };
  }
  if (job.rawRfc5322.includes("\0")) {
    return { ok: false, reason: "null-byte-in-payload" };
  }
  if (Buffer.byteLength(job.rawRfc5322, "utf8") > maxMessageBytes) {
    return { ok: false, reason: "payload-too-large" };
  }

  const fromCheck = extractFromHeaderMailboxes(job.rawRfc5322);
  if (!fromCheck.ok) {
    return { ok: false, reason: fromCheck.reason };
  }
  if (fromCheck.addresses[0]!.normalized !== sender.normalized) {
    return { ok: false, reason: "header-from-envelope-mismatch" };
  }

  return { ok: true, sender, recipients: parsedRecipients };
}

export function classifySmtpReply(
  code: number | null,
  enhancedCode: string | null,
  lines: readonly string[],
): DeliveryOutcome {
  if (code === null) return "deferred";
  if (code >= 200 && code < 300) return "delivered";
  if (code >= 400 && code < 500) return "deferred";
  if (code >= 500 && code < 600) {
    if (enhancedCode && REPUTATION_ENHANCED_CODES.has(enhancedCode)) {
      return "blocked-reputation";
    }
    const joined = lines.join(" ");
    if (REPUTATION_MESSAGE_RE.test(joined)) {
      return "blocked-reputation";
    }
    return "bounced";
  }
  return "deferred";
}

export function sanitizeDsnSummary(raw: string): string {
  const cleaned = raw.replace(/[\x00-\x1f\x7f]+/g, " ").replace(/\s+/g, " ").trim();
  return cleaned.length > 200 ? cleaned.slice(0, 197) + "..." : cleaned;
}
