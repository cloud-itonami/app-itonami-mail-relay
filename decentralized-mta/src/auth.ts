/**
 * Ed25519 job dispatch authentication and signed delivery receipt helpers.
 *
 * Fail-closed invariants:
 *   - Every outbound relay job MUST carry a valid Ed25519 signature bound to
 *     an explicitly authorized `signerId`.
 *   - Expired, future-dated, excessive-TTL, or replayed `jobId` requests are
 *     rejected BEFORE any SMTP connection is opened.
 *   - Canonical serialization sorts object keys recursively (`stableJson`).
 */

import {
  createHash,
  createPrivateKey,
  createPublicKey,
  generateKeyPairSync,
  sign as cryptoSign,
  verify as cryptoVerify,
  type KeyObject,
} from "node:crypto";
import {
  DEFAULT_MAX_MESSAGE_BYTES,
  decodeStrictBase64Url,
  encodeBase64Url,
  evaluateRelayAdmission,
  type DeliveryReceipt,
  type DeliveryReceiptCore,
  type OutboundRelayJob,
  type ParsedMailbox,
  type UnsignedOutboundRelayJob,
} from "./ontology.js";

const JOB_SCHEMA = "awai.decentralized-mta.job.v1" as const;
const JOB_ID_RE = /^[A-Za-z0-9][A-Za-z0-9._:-]{2,127}$/;
const SIGNER_ID_RE = /^[A-Za-z0-9][A-Za-z0-9._:-]{1,127}$/;
const ED25519_SPKI_PREFIX = Buffer.from("302a300506032b6570032100", "hex");

export const MAX_JOB_TTL_MS = 15 * 60 * 1000;
export const MAX_CLOCK_SKEW_MS = 60 * 1000;

export function stableJson(value: unknown): string {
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

export function sha256Hex(input: string | Uint8Array): string {
  return createHash("sha256").update(input).digest("hex");
}

export interface Ed25519Keypair {
  publicKeyB64url: string;
  publicKey: KeyObject;
  privateKey: KeyObject;
}

export function generateEd25519Keypair(): Ed25519Keypair {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const spki = publicKey.export({ type: "spki", format: "der" }) as Buffer;
  const rawPub = spki.subarray(spki.length - 32);
  return {
    publicKeyB64url: encodeBase64Url(rawPub),
    publicKey,
    privateKey,
  };
}

export function ed25519PublicKeyFromB64url(pubB64url: string): KeyObject | null {
  const raw = decodeStrictBase64Url(pubB64url);
  if (!raw || raw.length !== 32) return null;
  try {
    const der = Buffer.concat([ED25519_SPKI_PREFIX, raw]);
    return createPublicKey({ key: der, format: "der", type: "spki" });
  } catch {
    return null;
  }
}

export function ed25519PublicKeyB64urlFromPrivate(privateKey: KeyObject): string {
  const pub = createPublicKey(privateKey);
  const spki = pub.export({ type: "spki", format: "der" }) as Buffer;
  return encodeBase64Url(spki.subarray(spki.length - 32));
}

export function importEd25519PrivateKeyPem(pem: string): KeyObject {
  return createPrivateKey({ key: pem, format: "pem" });
}

export function canonicalJobPayload(unsignedJob: UnsignedOutboundRelayJob): string {
  return `${JOB_SCHEMA}\n${stableJson({
    schema: unsignedJob.schema,
    jobId: unsignedJob.jobId,
    signerId: unsignedJob.signerId,
    senderFrom: unsignedJob.senderFrom,
    allowedDomain: unsignedJob.allowedDomain,
    recipients: unsignedJob.recipients,
    rawRfc5322: unsignedJob.rawRfc5322,
    createdAt: unsignedJob.createdAt,
    expiresAt: unsignedJob.expiresAt,
    maxAttempts: unsignedJob.maxAttempts,
    targetPolicy: unsignedJob.targetPolicy,
  })}`;
}

export function signOutboundJob(
  unsignedJob: UnsignedOutboundRelayJob,
  privateKey: KeyObject,
): OutboundRelayJob {
  const payload = Buffer.from(canonicalJobPayload(unsignedJob), "utf8");
  const sig = cryptoSign(null, payload, privateKey);
  return {
    ...unsignedJob,
    signature: {
      alg: "ed25519",
      keyId: unsignedJob.signerId,
      sig: encodeBase64Url(sig),
    },
  };
}

export interface VerifyJobOptions {
  authorizedSigners: ReadonlyMap<string, string>;
  ownedDomains: ReadonlySet<string>;
  replayLedger: ReadonlySet<string>;
  nowMs: number;
  maxMessageBytes?: number;
}

export type VerifyJobResult =
  | {
      ok: true;
      job: OutboundRelayJob;
      sender: ParsedMailbox;
      recipients: ParsedMailbox[];
    }
  | {
      ok: false;
      reason: string;
    };

export function verifyOutboundJob(
  rawJob: unknown,
  opts: VerifyJobOptions,
): VerifyJobResult {
  if (!rawJob || typeof rawJob !== "object" || Array.isArray(rawJob)) {
    return { ok: false, reason: "invalid-job-object" };
  }
  const job = rawJob as Partial<OutboundRelayJob>;
  if (job.schema !== JOB_SCHEMA) {
    return { ok: false, reason: "invalid-job-schema" };
  }
  if (typeof job.jobId !== "string" || !JOB_ID_RE.test(job.jobId)) {
    return { ok: false, reason: "invalid-job-id" };
  }
  if (typeof job.signerId !== "string" || !SIGNER_ID_RE.test(job.signerId)) {
    return { ok: false, reason: "invalid-signer-id" };
  }
  if (
    !job.signature ||
    typeof job.signature !== "object" ||
    Array.isArray(job.signature)
  ) {
    return { ok: false, reason: "missing-job-signature" };
  }
  if (job.signature.alg !== "ed25519") {
    return { ok: false, reason: "unsupported-signature-alg" };
  }
  if (job.signature.keyId !== job.signerId) {
    return { ok: false, reason: "signature-key-id-mismatch" };
  }
  const sigBytes = decodeStrictBase64Url(job.signature.sig);
  if (!sigBytes || sigBytes.length !== 64) {
    return { ok: false, reason: "invalid-signature-encoding" };
  }

  const signerPubB64url = opts.authorizedSigners.get(job.signerId);
  if (!signerPubB64url) {
    return { ok: false, reason: "unknown-signer" };
  }
  const signerPubKey = ed25519PublicKeyFromB64url(signerPubB64url);
  if (!signerPubKey) {
    return { ok: false, reason: "invalid-signer-pubkey" };
  }

  const createdMs = typeof job.createdAt === "string" ? Date.parse(job.createdAt) : NaN;
  const expiresMs = typeof job.expiresAt === "string" ? Date.parse(job.expiresAt) : NaN;
  if (!Number.isFinite(createdMs) || !Number.isFinite(expiresMs)) {
    return { ok: false, reason: "invalid-job-timestamps" };
  }
  if (createdMs > opts.nowMs + MAX_CLOCK_SKEW_MS) {
    return { ok: false, reason: "job-created-in-future" };
  }
  if (expiresMs <= opts.nowMs) {
    return { ok: false, reason: "job-expired" };
  }
  const ttlMs = expiresMs - createdMs;
  if (ttlMs <= 0 || ttlMs > MAX_JOB_TTL_MS) {
    return { ok: false, reason: "invalid-job-ttl" };
  }

  if (opts.replayLedger.has(job.jobId)) {
    return { ok: false, reason: "replayed-job-id" };
  }

  const unsignedJob: UnsignedOutboundRelayJob = {
    schema: JOB_SCHEMA,
    jobId: job.jobId,
    signerId: job.signerId,
    senderFrom: job.senderFrom as string,
    allowedDomain: job.allowedDomain as string,
    recipients: job.recipients as string[],
    rawRfc5322: job.rawRfc5322 as string,
    createdAt: job.createdAt as string,
    expiresAt: job.expiresAt as string,
    maxAttempts: job.maxAttempts as number,
    targetPolicy: job.targetPolicy as UnsignedOutboundRelayJob["targetPolicy"],
  };

  const admission = evaluateRelayAdmission(
    unsignedJob,
    opts.ownedDomains,
    opts.maxMessageBytes ?? DEFAULT_MAX_MESSAGE_BYTES,
  );
  if (!admission.ok || !admission.sender || !admission.recipients) {
    return { ok: false, reason: admission.reason ?? "admission-rejected" };
  }

  const payload = Buffer.from(canonicalJobPayload(unsignedJob), "utf8");
  const sigValid = cryptoVerify(null, payload, signerPubKey, sigBytes);
  if (!sigValid) {
    return { ok: false, reason: "invalid-job-signature" };
  }

  return {
    ok: true,
    job: job as OutboundRelayJob,
    sender: admission.sender,
    recipients: admission.recipients,
  };
}

export function computeReceiptDigest(core: DeliveryReceiptCore): string {
  return "sha256:" + sha256Hex(stableJson(core));
}

export function buildSignedReceipt(
  core: DeliveryReceiptCore,
  nodePrivateKey: KeyObject | null,
): DeliveryReceipt {
  const receiptDigest = computeReceiptDigest(core);
  let nodeSignature: string | null = null;
  if (nodePrivateKey) {
    const payload = Buffer.from(
      `awai.decentralized-mta.receipt.v1\n${receiptDigest}`,
      "utf8",
    );
    nodeSignature = encodeBase64Url(cryptoSign(null, payload, nodePrivateKey));
  }
  return {
    ...core,
    receiptDigest,
    nodeSignature,
  };
}

export function verifyDeliveryReceipt(
  receipt: DeliveryReceipt,
  nodePubKeyB64url: string,
): boolean {
  if (!receipt.nodeSignature) return false;
  const pubKey = ed25519PublicKeyFromB64url(nodePubKeyB64url);
  if (!pubKey) return false;
  const sigBytes = decodeStrictBase64Url(receipt.nodeSignature);
  if (!sigBytes || sigBytes.length !== 64) return false;

  const core: DeliveryReceiptCore = {
    schema: receipt.schema,
    nodeId: receipt.nodeId,
    jobId: receipt.jobId,
    recipient: receipt.recipient,
    recipientDomain: receipt.recipientDomain,
    mxHost: receipt.mxHost,
    tlsNegotiated: receipt.tlsNegotiated,
    tlsVersion: receipt.tlsVersion,
    smtpCode: receipt.smtpCode,
    enhancedCode: receipt.enhancedCode,
    outcome: receipt.outcome,
    nextRetryAt: receipt.nextRetryAt,
    dsnSummary: receipt.dsnSummary,
    attempt: receipt.attempt,
    recordedAt: receipt.recordedAt,
  };
  const expectedDigest = computeReceiptDigest(core);
  if (receipt.receiptDigest !== expectedDigest) return false;

  const payload = Buffer.from(
    `awai.decentralized-mta.receipt.v1\n${expectedDigest}`,
    "utf8",
  );
  return cryptoVerify(null, payload, pubKey, sigBytes);
}
