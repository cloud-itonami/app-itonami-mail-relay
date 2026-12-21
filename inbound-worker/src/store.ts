/**
 * Storage naming and clear-index record, mirroring mail-relay.store.
 * CID covers ciphertext only (cidCovers returns ciphertext always).
 */

import { Kw, kw, toEdn } from "./edn.js";

export const SCHEMA = "mail-relay.store.v1";
export const CHUNK_BYTES = 1024 * 1024;
export const MAX_MESSAGE_BYTES = 25 * 1024 * 1024;
export const CID_COVERS = "ciphertext" as const;

export interface ObjectKeys { raw: string; parsed: string; envelope: string; index: string; }

export function objectKeys(inbox: string, id: string): ObjectKeys {
  return {
    raw: "mail/" + inbox + "/" + id + "/raw",
    parsed: "mail/" + inbox + "/" + id + "/parsed",
    envelope: "mail/" + inbox + "/" + id + "/envelope.json",
    index: "index/" + inbox + "/" + id,
  };
}

export function shortDigest(plaintextDigestHex: string): string {
  return plaintextDigestHex.slice(0, 16);
}

const B32 = "abcdefghijklmnopqrstuvwxyz234567";
function base32Lower(bytes: number[]): string {
  let out = "";
  let buffer = 0; let bits = 0;
  for (const b of bytes) {
    buffer = (buffer << 8) | b; bits += 8;
    while (bits >= 5) { bits -= 5; out += B32[(buffer >> bits) & 31]; }
  }
  if (bits > 0) out += B32[(buffer << (5 - bits)) & 31];
  return out;
}

export function cidForDigest(hexDigest: string): string | null {
  if (!/^[0-9a-f]{64}$/.test(hexDigest)) return null;
  const bytes: number[] = [0x01, 0x55, 0x12, 0x20];
  for (let i = 0; i < hexDigest.length; i += 2) bytes.push(parseInt(hexDigest.slice(i, i + 2), 16));
  return "b" + base32Lower(bytes);
}

export interface IndexInput {
  inbox: string; id: string; from: string; to: string; persona: string | null;
  receivedAt: string; size: number; spf: string | null; dkim: string | null; dmarc: string | null;
  signals: unknown[]; ciphertextDigest: string; cid: string | null; custody: string;
}

/** EDN map with mail/* keyword keys, as worker.cljk pr-str writes the index. */
export function indexRecord(input: IndexInput): Record<string, unknown> {
  return {
    ":mail/id": input.id,
    ":mail/inbox": input.inbox,
    ":mail/envelope-from": input.from,
    ":mail/envelope-to": input.to,
    ":mail/persona": input.persona,
    ":mail/received-at": input.receivedAt,
    ":mail/size": input.size,
    ":mail/spf": input.spf === null ? null : kw(input.spf),
    ":mail/dkim": input.dkim === null ? null : kw(input.dkim),
    ":mail/dmarc": input.dmarc === null ? null : kw(input.dmarc),
    ":mail/signals": input.signals,
    ":mail/ciphertext-digest": input.ciphertextDigest,
    ":mail/cid": input.cid,
    ":mail/custody": kw(input.custody),
    ":mail/sealed": true,
  };
}

export function indexEdn(input: IndexInput): string { return toEdn(indexRecord(input)); }

export function sealedPayload(parts: Record<string, unknown>, plaintextDigest: string): Record<string, unknown> {
  return {
    ":mail-relay.store/schema": SCHEMA,
    ":mail-relay.store/parts": parts,
    ":mail-relay.store/plaintext-digest": plaintextDigest,
  };
}

export function kwOf(value: unknown): string | null {
  if (value instanceof Kw) return value.name;
  if (typeof value === "string" && value.startsWith(":")) return value.slice(1);
  if (typeof value === "string") return value;
  return null;
}

export { kw };
