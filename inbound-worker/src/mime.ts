/**
 * RFC 5322 / MIME parsing mirroring mime.parse, mime.header, mime.codec
 * and mime.address from org.ietf.mime, which mail-relay.seal feeds into
 * store/sealed-payload. Input is a binary string (one byte per char).
 * Output messageParts produces the same EDN map shape as
 * mime.parse/message-parts: keyword keys as colon strings, keyword
 * values as Kw, headers as a plain string map.
 */

import { Kw, kw } from "./edn.js";

const BS = String.fromCharCode(92);
const DQ = String.fromCharCode(34);

export function bytesToBinaryString(bytes: Uint8Array): string {
  let out = "";
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    out += String.fromCharCode(...bytes.subarray(i, Math.min(bytes.length, i + step)));
  }
  return out;
}

export function binaryStringToBytes(s: string): Uint8Array {
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xff;
  return out;
}

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const B64IDX = new Map<string, number>([...B64].map((c, i) => [c, i]));

export const MAX_MIME_DEPTH = 32;
export const MAX_MIME_PARTS = 256;

export function decodeBase64(s: string): string {
  let out = "";
  let g0 = 0;
  let g1 = 0;
  let g2 = 0;
  let g3 = 0;
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    const v = B64IDX.get(s[i]);
    if (v === undefined) continue;
    if (count === 0) g0 = v;
    else if (count === 1) g1 = v;
    else if (count === 2) g2 = v;
    else g3 = v;
    count++;
    if (count === 4) {
      const n = g0 * 262144 + g1 * 4096 + g2 * 64 + g3;
      out += String.fromCharCode((n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff);
      count = 0;
    }
  }
  if (count > 0) {
    const hasC = count >= 3;
    const n = g0 * 262144 + (count >= 2 ? g1 : 0) * 4096 + (hasC ? g2 : 0) * 64;
    out += String.fromCharCode((n >> 16) & 0xff);
    if (hasC) out += String.fromCharCode((n >> 8) & 0xff);
  }
  return out;
}

function hexVal(c: string): number | undefined {
  const l = c.toLowerCase();
  const i = "0123456789abcdef".indexOf(l);
  return i < 0 ? undefined : i;
}

export function decodeQuotedPrintable(s: string, underscoreIsSpace = false): string {
  const n = s.length;
  let out = "";
  let i = 0;
  while (i < n) {
    const c = s[i];
    if (underscoreIsSpace && c === "_") { out += " "; i++; continue; }
    if (c !== "=") { out += c; i++; continue; }
    if (i + 2 < n && s[i + 1] === String.fromCharCode(13) && s[i + 2] === String.fromCharCode(10)) { i += 3; continue; }
    if (i + 1 < n && s[i + 1] === String.fromCharCode(10)) { i += 2; continue; }
    const h1 = i + 1 < n ? hexVal(s[i + 1]) : undefined;
    const h2 = i + 2 < n ? hexVal(s[i + 2]) : undefined;
    if (h1 !== undefined && h2 !== undefined) { out += String.fromCharCode(h1 * 16 + h2); i += 3; }
    else { out += c; i++; }
  }
  return out;
}

export function decodePercent(s: string): string {
  let out = "";
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c !== "%") { out += c; i++; continue; }
    const h1 = i + 1 < s.length ? hexVal(s[i + 1]) : undefined;
    const h2 = i + 2 < s.length ? hexVal(s[i + 2]) : undefined;
    if (h1 !== undefined && h2 !== undefined) { out += String.fromCharCode(h1 * 16 + h2); i += 3; }
    else { out += c; i++; }
  }
  return out;
}

export function decodeTransfer(encoding: string | null | undefined, s: string): string {
  const e = encoding ? encoding.trim().toLowerCase() : "";
  if (e === "base64") return decodeBase64(s);
  if (e === "quoted-printable") return decodeQuotedPrintable(s);
  return s;
}

export function utf8Decode(s: string): string {
  const b = (i: number) => s.charCodeAt(i) & 0xff;
  let out = "";
  let i = 0;
  while (i < s.length) {
    const c = b(i);
    if (c < 0x80) { out += String.fromCharCode(c); i++; }
    else if ((c & 0xe0) === 0xc0 && i + 1 < s.length) { out += String.fromCharCode((c & 0x1f) * 64 + (b(i + 1) & 0x3f)); i += 2; }
    else if ((c & 0xf0) === 0xe0 && i + 2 < s.length) { out += String.fromCharCode((c & 0x0f) * 4096 + (b(i + 1) & 0x3f) * 64 + (b(i + 2) & 0x3f)); i += 3; }
    else if ((c & 0xf8) === 0xf0 && i + 3 < s.length) {
      const cp = (c & 0x07) * 262144 + (b(i + 1) & 0x3f) * 4096 + (b(i + 2) & 0x3f) * 64 + (b(i + 3) & 0x3f);
      const v = cp - 0x10000;
      out += String.fromCharCode(0xd800 + Math.floor(v / 1024)) + String.fromCharCode(0xdc00 + (v % 1024));
      i += 4;
    } else { out += String.fromCharCode(0xfffd); i++; }
  }
  return out;
}

export function validUtf8(s: string): boolean {
  let i = 0;
  while (i < s.length) {
    const c = s.charCodeAt(i) & 0xff;
    const width = c < 0x80 ? 1 : (c & 0xe0) === 0xc0 ? 2 : (c & 0xf0) === 0xe0 ? 3 : (c & 0xf8) === 0xf0 ? 4 : 0;
    if (width === 0 || i + width > s.length) return false;
    for (let j = 1; j < width; j++) { if ((s.charCodeAt(i + j) & 0xc0) !== 0x80) return false; }
    i += width;
  }
  return true;
}

const NATIVE = new Set(["utf-8", "utf8", "us-ascii", "ascii", "iso-8859-1", "latin1", "latin-1", "8859-1"]);

export function decodeCharset(s: string, charset: string | null | undefined): string {
  const cs = charset ? charset.trim().toLowerCase().replace(/"/g, "") : "";
  if (cs === "" || cs === "utf-8" || cs === "utf8") return utf8Decode(s);
  if (NATIVE.has(cs)) return s;
  return s;
}

export function decode8bitHeader(s: string): string {
  let hasHigh = false;
  for (const ch of s) { if (ch.charCodeAt(0) >= 0x80) { hasHigh = true; break; } }
  if (hasHigh && validUtf8(s)) return utf8Decode(s);
  return s;
}

export function decodeEncodedWords(s: string): string {
  const re = /=\?([^?]+)\?([BbQq])\?([^?]*)\?=/;
  let rest = s;
  let out = "";
  let prevWasWord = false;
  for (;;) {
    const m = re.exec(rest);
    if (!m) { out += decode8bitHeader(rest); return out; }
    const whole = m[0];
    const idx = rest.indexOf(whole);
    const before = rest.slice(0, idx);
    const gapOnly = before.length > 0 && before.trim() === "";
    out += prevWasWord && gapOnly ? "" : before;
    const raw = m[2] === "B" || m[2] === "b" ? decodeBase64(m[3]) : decodeQuotedPrintable(m[3], true);
    out += decodeCharset(raw, m[1]);
    rest = rest.slice(idx + whole.length);
    prevWasWord = true;
  }
}

export type HeaderList = [string, string][];

export function splitLines(s: string): string[] { return s.split(/\r\n|\n/); }

export function parseHeaders(block: string): HeaderList {
  const lines = splitLines(block);
  const unfolded: string[] = [];
  for (const line of lines) {
    if (/^[ \t]/.test(line) && unfolded.length > 0) {
      unfolded[unfolded.length - 1] = unfolded[unfolded.length - 1] + " " + line.replace(/^[ \t]+/, "");
    } else unfolded.push(line);
  }
  const out: HeaderList = [];
  for (const line of unfolded) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    const name = line.slice(0, i).trim().toLowerCase();
    if (name) out.push([name, line.slice(i + 1).replace(/^[ \t]+/, "")]);
  }
  return out;
}

export function rawHeader(hs: HeaderList, name: string): string | null {
  const n = name.toLowerCase();
  for (const [k, v] of hs) if (k === n) return v;
  return null;
}

export function headerValue(hs: HeaderList, name: string): string | null {
  const v = rawHeader(hs, name);
  return v === null ? null : decodeEncodedWords(v);
}

export function parseParameters(s: string): { value: string; params: Record<string, string> } {
  if (!s || s.trim() === "") return { value: "", params: {} };
  const segments: string[] = [];
  let inQ = false; let esc = false; let start = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (esc) { esc = false; continue; }
    if (c === BS) { esc = true; continue; }
    if (c === DQ) { inQ = !inQ; continue; }
    if (c === ";" && !inQ) { segments.push(s.slice(start, i)); start = i + 1; }
  }
  segments.push(s.slice(start));
  const unquote = (v: string): string => {
    const t = v.trim();
    if (t.length > 1 && t.startsWith(DQ) && t.endsWith(DQ)) return t.slice(1, -1).split(BS + DQ).join(DQ);
    return t;
  };
  const params: Record<string, string> = {};
  for (const seg of segments.slice(1)) {
    const i = seg.indexOf("=");
    if (i >= 0) params[seg.slice(0, i).trim().toLowerCase()] = unquote(seg.slice(i + 1));
  }
  return { value: (segments[0] ?? "").trim(), params };
}

function extendedValue(v: string): { charset: string | null; text: string } {
  const parts = v.split("'");
  if (parts.length === 3) return { charset: parts[0].toLowerCase() || null, text: decodePercent(parts[2]) };
  return { charset: null, text: decodePercent(v) };
}

export function assembleParameters(params: Record<string, string>): Record<string, string> {
  type Seg = { base: string; index: number | null; extended: boolean; value: string };
  const grouped = new Map<string, Seg[]>();
  for (const [k, v] of Object.entries(params)) {
    let base = k; let index: number | null = null; let extended = false;
    const m = /^([^*]+)\*(\d+)(\*?)$/.exec(k);
    if (m) { base = m[1]; index = parseInt(m[2], 10); extended = m[3] === "*"; }
    else if (k.endsWith("*")) { base = k.slice(0, -1); extended = true; }
    const arr = grouped.get(base) ?? []; arr.push({ base, index, extended, value: v }); grouped.set(base, arr);
  }
  const out: Record<string, string> = {};
  for (const [base, segs] of grouped) {
    const ext = segs.filter((x) => x.extended);
    const chosen = (ext.length > 0 ? ext : segs.filter((x) => !x.extended)).slice().sort((a, b) => (a.index ?? -1) - (b.index ?? -1));
    let charset: string | null = null;
    for (const seg of chosen) { if (seg.extended) { const e = extendedValue(seg.value); if (e.charset) charset = e.charset; } }
    let text = "";
    for (const seg of chosen) text += seg.extended ? extendedValue(seg.value).text : seg.value;
    out[base] = ext.length > 0 ? decodeCharset(text, charset) : decodeEncodedWords(text);
  }
  return out;
}

export function contentTypeOf(hs: HeaderList): { type: string; charset: string | null; boundary: string | null } {
  const raw = rawHeader(hs, "content-type") ?? "text/plain";
  const { value, params } = parseParameters(raw);
  const assembled = assembleParameters(params);
  return { type: (value.trim() === "" ? "text/plain" : value).toLowerCase(), charset: assembled["charset"] ?? null, boundary: assembled["boundary"] ?? null };
}

export function contentDispositionOf(hs: HeaderList): { disposition: string | null; filename: string | null } | null {
  const raw = rawHeader(hs, "content-disposition");
  if (raw === null) return null;
  const { value, params } = parseParameters(raw);
  const assembled = assembleParameters(params);
  return { disposition: value.toLowerCase(), filename: assembled["filename"] ?? null };
}

export function splitList(s: string): string[] {
  const n = s.length;
  let start = 0; let inQ = false; let inC = 0; let inA = false; let esc = false;
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const c = s[i];
    if (esc) { esc = false; continue; }
    if (c === BS) { esc = true; continue; }
    if (c === DQ) { inQ = !inQ; continue; }
    if (c === "(" && !inQ) { inC++; continue; }
    if (c === ")" && !inQ && inC > 0) { inC--; continue; }
    if (c === "<" && !inQ && inC === 0) { inA = true; continue; }
    if (c === ">" && !inQ && inC === 0) { inA = false; continue; }
    if (c === "," && !inQ && inC === 0 && !inA) { out.push(s.slice(start, i)); start = i + 1; }
  }
  out.push(s.slice(start));
  return out.map((x) => x.trim()).filter((x) => x.length > 0);
}

function stripComments(s: string): string {
  let out = ""; let depth = 0; let inQ = false; let esc = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (esc) { esc = false; if (depth === 0) out += c; continue; }
    if (c === BS) { esc = true; if (depth === 0) out += c; continue; }
    if (c === DQ) { inQ = !inQ; if (depth === 0) out += c; continue; }
    if (c === "(" && !inQ) { depth++; continue; }
    if (c === ")" && !inQ && depth > 0) { depth--; continue; }
    if (depth === 0) out += c;
  }
  return out;
}

export function parseAddressList(s: string): string[] {
  if (!s) return [];
  const out: string[] = [];
  for (const entry of splitList(s)) {
    const trimmed = stripComments(entry).trim();
    const open = trimmed.lastIndexOf("<");
    if (open >= 0) {
      const closeIdx = trimmed.indexOf(">", open);
      const close = closeIdx < 0 ? trimmed.length : closeIdx;
      out.push(trimmed.slice(open + 1, close).trim());
    } else out.push(trimmed);
  }
  return out;
}

export interface MimePart {
  headers: HeaderList;
  contentType: string;
  charset: string | null;
  encoding: string | null;
  disposition: string | null;
  filename: string | null;
  body?: string;
  bytes?: string;
  parts?: MimePart[];
  malformed?: Kw;
}

export function splitMessage(raw: string): { headers: HeaderList; body: string } {
  const seps = ["\r\n\r\n", "\n\n"];
  let at = raw.length; let len = 0;
  for (const sep of seps) { const j = raw.indexOf(sep); if (j >= 0) { at = j; len = sep.length; break; } }
  return { headers: parseHeaders(raw.slice(0, at)), body: raw.slice(Math.min(raw.length, at + len)) };
}

function splitMultipart(body: string, boundary: string): string[] {
  const delim = "--" + boundary;
  const lines = splitLines(body);
  const parts: string[] = [];
  let current: string[] | null = null;
  for (const l of lines) {
    if (l === delim + "--") { if (current) parts.push(current.join("\r\n")); current = null; break; }
    if (l === delim) { if (current) parts.push(current.join("\r\n")); current = []; continue; }
    if (current) current.push(l);
  }
  if (current) parts.push(current.join("\r\n"));
  return parts;
}

export function parsePart(raw: string, depth = 0, state: { count: number } = { count: 0 }): MimePart {
  state.count++;
  const { headers, body } = splitMessage(raw);
  const ct = contentTypeOf(headers);
  const disp = contentDispositionOf(headers);
  const encodingRaw = rawHeader(headers, "content-transfer-encoding");
  const encoding = encodingRaw ? encodingRaw.trim().toLowerCase() : null;
  const multipart = ct.type.startsWith("multipart/");
  const text = ct.type.startsWith("text/");
  const part: MimePart = { headers, contentType: ct.type, charset: ct.charset, encoding, disposition: disp ? disp.disposition : null, filename: disp ? disp.filename : null };
  if (multipart) {
    if (!ct.boundary) {
      part.parts = [{ headers: [], contentType: "text/plain", charset: ct.charset, encoding: null, disposition: null, filename: null, body: decodeCharset(body, ct.charset), malformed: kw("multipart-without-boundary") }];
    } else if (depth >= MAX_MIME_DEPTH) {
      part.parts = [{ headers: [], contentType: "text/plain", charset: ct.charset, encoding: null, disposition: null, filename: null, body: "", malformed: kw("mime-depth-exceeded") }];
    } else {
      const subParts: MimePart[] = [];
      for (const p of splitMultipart(body, ct.boundary)) {
        if (state.count >= MAX_MIME_PARTS) {
          subParts.push({ headers: [], contentType: "text/plain", charset: ct.charset, encoding: null, disposition: null, filename: null, body: "", malformed: kw("mime-part-limit-exceeded") });
          break;
        }
        subParts.push(parsePart(p, depth + 1, state));
      }
      part.parts = subParts;
    }
  } else {
    const decoded = decodeTransfer(encodingRaw, body);
    if (text) part.body = decodeCharset(decoded, ct.charset);
    else part.bytes = decoded;
  }
  return part;
}

export function parseMime(raw: string): MimePart { return parsePart(raw); }

function walkParts(part: MimePart, out: MimePart[], depth = 0): void {
  if (depth > MAX_MIME_DEPTH + 2 || out.length >= MAX_MIME_PARTS + 8) return;
  out.push(part);
  for (const c of part.parts ?? []) walkParts(c, out, depth + 1);
}

export function isAttachment(p: MimePart): boolean {
  return p.disposition === "attachment" || (p.filename !== null && p.contentType !== "text/plain") || (p.disposition === "inline" && p.filename !== null);
}

function bodyOf(root: MimePart, type: string): string | null {
  const all: MimePart[] = []; walkParts(root, all);
  let found: string | null = null;
  for (const p of all) { if (p.contentType === type && !isAttachment(p) && p.body !== undefined) found = p.body; }
  return found;
}

function authResult(hs: HeaderList, mechanism: string): Kw | null {
  const line = rawHeader(hs, "authentication-results");
  if (!line) return null;
  const m = new RegExp("\\b" + mechanism + "=(\\w+)", "i").exec(line);
  return m ? kw(m[1].toLowerCase()) : null;
}

/** Same EDN map shape as mime.parse/message-parts. Keys are colon strings. */
export function messageParts(root: MimePart): Record<string, unknown> {
  const hs = root.headers;
  const addrs = (name: string): string[] => parseAddressList(rawHeader(hs, name) ?? "");
  const headersMap: Record<string, unknown> = {};
  for (const [k, v] of hs) headersMap[k] = v;
  const all: MimePart[] = []; walkParts(root, all);
  const attachments = all.filter(isAttachment).map((p) => ({
    ":filename": p.filename,
    ":content-type": p.contentType,
    ":size": (p.bytes ?? p.body ?? "").length,
    ":bytes": p.bytes ?? null,
    ":body": p.body ?? null,
  }));
  const fromList = addrs("from");
  return {
    ":from": fromList.length > 0 ? fromList[0] : null,
    ":to": addrs("to"),
    ":cc": addrs("cc"),
    ":subject": headerValue(hs, "subject"),
    ":message-id": (rawHeader(hs, "message-id") ?? "").trim() || null,
    ":date": headerValue(hs, "date"),
    ":text": bodyOf(root, "text/plain"),
    ":html": bodyOf(root, "text/html"),
    ":headers": headersMap,
    ":spf": authResult(hs, "spf"),
    ":dkim": authResult(hs, "dkim"),
    ":dmarc": authResult(hs, "dmarc"),
    ":attachments": attachments,
  };
}
