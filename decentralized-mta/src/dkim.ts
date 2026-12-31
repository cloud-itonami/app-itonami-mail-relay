/**
 * RFC 6376 (`rsa-sha256`) and RFC 8463 (`ed25519-sha256`) DKIM signer
 * and independent verifier.
 *
 * Uses relaxed/relaxed canonicalization (`c=relaxed/relaxed`), enforces
 * minimum 2048-bit RSA keys, and keeps private keys strictly in memory
 * or operator-managed 0600 files (ADR-0093).
 */

import {
  createHash,
  createPublicKey,
  generateKeyPairSync,
  sign as cryptoSign,
  timingSafeEqual,
  verify as cryptoVerify,
  type KeyObject,
} from "node:crypto";
import type { DkimAlgorithm } from "./ontology.js";

const DEFAULT_SIGNED_HEADERS = [
  "from",
  "to",
  "cc",
  "reply-to",
  "subject",
  "date",
  "message-id",
  "mime-version",
  "content-type",
] as const;

const ED25519_SPKI_PREFIX = Buffer.from("302a300506032b6570032100", "hex");
const MIN_RSA_MODULUS_BITS = 2048;

export interface ParsedHeader {
  name: string;
  lowerName: string;
  /** Original raw header value including any original folding (CRLF + WSP). */
  rawValue: string;
}

export interface SplitMessage {
  headers: ParsedHeader[];
  body: string;
}

function normalizeCrlf(raw: string): string {
  return raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/\n/g, "\r\n");
}

export function splitRfc5322(raw: string): SplitMessage {
  const normalized = normalizeCrlf(raw);
  const sepIdx = normalized.indexOf("\r\n\r\n");
  let headerSection: string;
  let body: string;
  if (sepIdx >= 0) {
    headerSection = normalized.slice(0, sepIdx);
    body = normalized.slice(sepIdx + 4);
  } else {
    headerSection = normalized;
    body = "";
  }

  const lines = headerSection.length > 0 ? headerSection.split("\r\n") : [];
  const headers: ParsedHeader[] = [];
  for (const line of lines) {
    if (line.startsWith(" ") || line.startsWith("\t")) {
      if (headers.length === 0) {
        throw new Error("dkim: malformed RFC 5322 header folding");
      }
      headers[headers.length - 1]!.rawValue += "\r\n" + line;
      continue;
    }
    const colon = line.indexOf(":");
    if (colon <= 0) {
      throw new Error("dkim: malformed RFC 5322 header line");
    }
    const name = line.slice(0, colon);
    const rawValue = line.slice(colon + 1);
    headers.push({ name, lowerName: name.toLowerCase(), rawValue });
  }
  return { headers, body };
}

/**
 * RFC 6376 §3.4.2 relaxed header canonicalization.
 */
export function canonicalizeHeaderRelaxed(name: string, rawValue: string): string {
  const lower = name.trim().toLowerCase();
  const unfolded = rawValue.replace(/\r\n/g, " ");
  const collapsed = unfolded.replace(/[ \t]+/g, " ").trim();
  return `${lower}:${collapsed}`;
}

/**
 * RFC 6376 §3.4.4 relaxed body canonicalization.
 */
export function canonicalizeBodyRelaxed(body: string): string {
  const normalized = normalizeCrlf(body);
  if (normalized.length === 0) return "";
  const lines = normalized.split("\r\n");
  // Trailing empty element comes from a final CRLF.
  if (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  const canonLines = lines.map((line) =>
    line.replace(/[ \t]+$/g, "").replace(/[ \t]+/g, " "),
  );
  while (canonLines.length > 0 && canonLines[canonLines.length - 1] === "") {
    canonLines.pop();
  }
  if (canonLines.length === 0) return "";
  return canonLines.join("\r\n") + "\r\n";
}

function sha256Buffer(data: string | Uint8Array): Buffer {
  return createHash("sha256").update(data).digest();
}

export interface DkimKeypair {
  alg: DkimAlgorithm;
  publicKey: KeyObject;
  privateKey: KeyObject;
}

export function generateRsaDkimKeypair(modulusLength = 2048): DkimKeypair {
  if (!Number.isSafeInteger(modulusLength) || modulusLength < MIN_RSA_MODULUS_BITS) {
    throw new Error(`dkim: RSA modulus must be >= ${MIN_RSA_MODULUS_BITS} bits`);
  }
  const { publicKey, privateKey } = generateKeyPairSync("rsa", {
    modulusLength,
    publicExponent: 0x10001,
  });
  return { alg: "rsa-sha256", publicKey, privateKey };
}

export function generateEd25519DkimKeypair(): DkimKeypair {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  return { alg: "ed25519-sha256", publicKey, privateKey };
}

export function formatDkimDnsRecord(alg: DkimAlgorithm, publicKey: KeyObject): string {
  if (alg === "rsa-sha256") {
    const bits = publicKey.asymmetricKeyDetails?.modulusLength ?? 0;
    if (bits < MIN_RSA_MODULUS_BITS) {
      throw new Error(`dkim: RSA public key must be >= ${MIN_RSA_MODULUS_BITS} bits`);
    }
    const spkiDer = publicKey.export({ type: "spki", format: "der" }) as Buffer;
    return `v=DKIM1; k=rsa; h=sha256; p=${spkiDer.toString("base64")}`;
  }
  if (alg === "ed25519-sha256") {
    const spkiDer = publicKey.export({ type: "spki", format: "der" }) as Buffer;
    const raw32 = spkiDer.subarray(spkiDer.length - 32);
    return `v=DKIM1; k=ed25519; p=${raw32.toString("base64")}`;
  }
  throw new Error(`dkim: unsupported algorithm ${String(alg)}`);
}

export interface SignDkimOptions {
  rawRfc5322: string;
  domain: string;
  selector: string;
  alg: DkimAlgorithm;
  privateKey: KeyObject;
  timestampSec?: number;
}

function buildSigningInput(
  headers: readonly ParsedHeader[],
  hList: readonly string[],
  dkimSigValueWithEmptyB: string,
): string {
  // RFC 6376 §5.4: walk header instances bottom-to-top per header name.
  const indicesByName = new Map<string, number[]>();
  for (let i = headers.length - 1; i >= 0; i--) {
    const lower = headers[i]!.lowerName;
    const arr = indicesByName.get(lower);
    if (arr) arr.push(i);
    else indicesByName.set(lower, [i]);
  }
  const usedCursor = new Map<string, number>();
  const lines: string[] = [];
  for (const hNameRaw of hList) {
    const hName = hNameRaw.trim().toLowerCase();
    const list = indicesByName.get(hName);
    const cursor = usedCursor.get(hName) ?? 0;
    if (list && cursor < list.length) {
      const h = headers[list[cursor]!]!;
      usedCursor.set(hName, cursor + 1);
      lines.push(canonicalizeHeaderRelaxed(h.name, h.rawValue) + "\r\n");
    }
  }
  lines.push(canonicalizeHeaderRelaxed("DKIM-Signature", dkimSigValueWithEmptyB));
  return lines.join("");
}

export function signDkim(opts: SignDkimOptions): string {
  if (opts.alg === "rsa-sha256") {
    const bits = opts.privateKey.asymmetricKeyDetails?.modulusLength ?? 0;
    if (opts.privateKey.asymmetricKeyType !== "rsa" || bits < MIN_RSA_MODULUS_BITS) {
      throw new Error(`dkim: rsa-sha256 requires RSA key >= ${MIN_RSA_MODULUS_BITS} bits`);
    }
  } else if (opts.alg === "ed25519-sha256") {
    if (opts.privateKey.asymmetricKeyType !== "ed25519") {
      throw new Error("dkim: ed25519-sha256 requires Ed25519 private key");
    }
  } else {
    throw new Error(`dkim: unsupported algorithm ${String(opts.alg)}`);
  }

  const normalized = normalizeCrlf(opts.rawRfc5322);
  const { headers, body } = splitRfc5322(normalized);
  const hasFrom = headers.some((h) => h.lowerName === "from");
  if (!hasFrom) {
    throw new Error("dkim: From header is required for signing");
  }

  const domain = opts.domain.trim().toLowerCase();
  const selector = opts.selector.trim().toLowerCase();
  if (!domain || !selector) {
    throw new Error("dkim: domain and selector are required");
  }

  // Pick signed headers in canonical order, always including every present instance.
  const countByName = new Map<string, number>();
  for (const h of headers) {
    countByName.set(h.lowerName, (countByName.get(h.lowerName) ?? 0) + 1);
  }
  const hList: string[] = [];
  for (const name of DEFAULT_SIGNED_HEADERS) {
    const count = countByName.get(name) ?? 0;
    for (let i = 0; i < count; i++) {
      hList.push(name);
    }
  }

  const canonBody = canonicalizeBodyRelaxed(body);
  const bh = sha256Buffer(canonBody).toString("base64");
  const timestampSec = opts.timestampSec ?? Math.floor(Date.now() / 1000);

  const unsignedValue =
    `v=1; a=${opts.alg}; c=relaxed/relaxed; d=${domain}; s=${selector}; ` +
    `t=${timestampSec}; h=${hList.join(":")}; bh=${bh}; b=`;

  const signingInput = buildSigningInput(headers, hList, unsignedValue);
  let signatureB64: string;
  if (opts.alg === "rsa-sha256") {
    signatureB64 = cryptoSign(
      "sha256",
      Buffer.from(signingInput, "utf8"),
      opts.privateKey,
    ).toString("base64");
  } else {
    // RFC 8463 §3.3: Ed25519 signs the SHA-256 digest of the canonicalized header input.
    const digest = sha256Buffer(Buffer.from(signingInput, "utf8"));
    signatureB64 = cryptoSign(null, digest, opts.privateKey).toString("base64");
  }

  const dkimHeader = `DKIM-Signature: ${unsignedValue}${signatureB64}\r\n`;
  return dkimHeader + normalized;
}

function parseTagList(raw: string): Map<string, string> {
  const unfolded = raw.replace(/\r\n[ \t]+/g, " ");
  const out = new Map<string, string>();
  for (const part of unfolded.split(";")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim().toLowerCase();
    const value = trimmed.slice(eq + 1).trim();
    out.set(key, value);
  }
  return out;
}

function stripBTagValue(rawDkimValue: string): string | null {
  const match = /(^|;\s*)b=([^;]*)/i.exec(rawDkimValue);
  if (!match) return null;
  const start = match.index + match[1]!.length + 2;
  const end = match.index + match[0]!.length;
  return rawDkimValue.slice(0, start) + rawDkimValue.slice(end);
}

export interface VerifyDkimResult {
  ok: boolean;
  reason?: string;
  alg?: DkimAlgorithm;
  domain?: string;
  selector?: string;
}

export function verifyDkimSignature(
  rawSignedRfc5322: string,
  dnsTxtValue: string,
): VerifyDkimResult {
  let split: SplitMessage;
  try {
    split = splitRfc5322(rawSignedRfc5322);
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.message : "malformed-message" };
  }

  const dkimIdx = split.headers.findIndex((h) => h.lowerName === "dkim-signature");
  if (dkimIdx < 0) {
    return { ok: false, reason: "missing-dkim-signature-header" };
  }
  const dkimHeader = split.headers[dkimIdx]!;
  const tags = parseTagList(dkimHeader.rawValue);
  const v = tags.get("v");
  const algRaw = tags.get("a")?.toLowerCase();
  const c = (tags.get("c") ?? "simple/simple").toLowerCase();
  const domain = tags.get("d")?.toLowerCase();
  const selector = tags.get("s")?.toLowerCase();
  const hRaw = tags.get("h");
  const bhRaw = tags.get("bh")?.replace(/\s+/g, "");
  const bRaw = tags.get("b")?.replace(/\s+/g, "");

  if (v !== "1") return { ok: false, reason: "unsupported-dkim-version" };
  if (algRaw !== "rsa-sha256" && algRaw !== "ed25519-sha256") {
    return { ok: false, reason: "unsupported-dkim-alg" };
  }
  if (c !== "relaxed/relaxed") {
    return { ok: false, reason: "unsupported-canonicalization" };
  }
  if (!domain || !selector || !hRaw || !bhRaw || !bRaw) {
    return { ok: false, reason: "missing-required-dkim-tag" };
  }
  const hList = hRaw
    .split(":")
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 0);
  if (!hList.includes("from")) {
    return { ok: false, reason: "from-header-not-signed" };
  }

  const dnsTags = parseTagList(dnsTxtValue);
  const dnsV = dnsTags.get("v");
  if (dnsV && dnsV.toUpperCase() !== "DKIM1") {
    return { ok: false, reason: "invalid-dkim-dns-version" };
  }
  const k = (dnsTags.get("k") ?? "rsa").toLowerCase();
  const pRaw = dnsTags.get("p")?.replace(/\s+/g, "");
  if (!pRaw) {
    return { ok: false, reason: "revoked-or-missing-dkim-dns-key" };
  }

  let pubKey: KeyObject;
  try {
    const pBuf = Buffer.from(pRaw, "base64");
    if (algRaw === "rsa-sha256") {
      if (k !== "rsa") return { ok: false, reason: "dkim-key-alg-mismatch" };
      pubKey = createPublicKey({ key: pBuf, format: "der", type: "spki" });
      const bits = pubKey.asymmetricKeyDetails?.modulusLength ?? 0;
      if (pubKey.asymmetricKeyType !== "rsa" || bits < MIN_RSA_MODULUS_BITS) {
        return { ok: false, reason: "dkim-rsa-key-too-short" };
      }
    } else {
      if (k !== "ed25519") return { ok: false, reason: "dkim-key-alg-mismatch" };
      if (pBuf.length !== 32) return { ok: false, reason: "invalid-ed25519-dns-key-length" };
      pubKey = createPublicKey({
        key: Buffer.concat([ED25519_SPKI_PREFIX, pBuf]),
        format: "der",
        type: "spki",
      });
    }
  } catch {
    return { ok: false, reason: "invalid-dkim-dns-public-key" };
  }

  const expectedBh = sha256Buffer(canonicalizeBodyRelaxed(split.body));
  const actualBh = Buffer.from(bhRaw, "base64");
  if (
    expectedBh.length !== actualBh.length ||
    !timingSafeEqual(expectedBh, actualBh)
  ) {
    return { ok: false, reason: "body-hash-mismatch", alg: algRaw, domain, selector };
  }

  const dkimValueWithoutB = stripBTagValue(dkimHeader.rawValue);
  if (dkimValueWithoutB === null) {
    return { ok: false, reason: "missing-b-tag" };
  }
  const headersWithoutSelf = split.headers.filter((_, idx) => idx !== dkimIdx);
  const signingInput = buildSigningInput(headersWithoutSelf, hList, dkimValueWithoutB);
  const sigBuf = Buffer.from(bRaw, "base64");

  let sigOk = false;
  try {
    if (algRaw === "rsa-sha256") {
      sigOk = cryptoVerify(
        "sha256",
        Buffer.from(signingInput, "utf8"),
        pubKey,
        sigBuf,
      );
    } else {
      const digest = sha256Buffer(Buffer.from(signingInput, "utf8"));
      sigOk = cryptoVerify(null, digest, pubKey, sigBuf);
    }
  } catch {
    sigOk = false;
  }

  if (!sigOk) {
    return { ok: false, reason: "signature-verification-failed", alg: algRaw, domain, selector };
  }
  return { ok: true, alg: algRaw, domain, selector };
}
