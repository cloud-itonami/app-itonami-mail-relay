/**
 * Minimal EDN reader/writer for the record shapes mail-relay.worker
 * writes to KV/R2 with pr-str and reads back with reader/read-string.
 *
 * Keywords decode to colon-prefixed strings. Sets decode to JS Set.
 * Anything outside the supported subset is a parse error, and callers
 * fail closed on it.
 */

export class Kw {
  readonly name: string;
  constructor(name: string) {
    this.name = name;
  }
}

export function kw(name: string): Kw {
  return new Kw(name);
}

const BACKSLASH = String.fromCharCode(92);
const DOUBLE_QUOTE = String.fromCharCode(34);
const NEWLINE = String.fromCharCode(10);
const RETURN = String.fromCharCode(13);
const TAB = String.fromCharCode(9);

const MAX_EDN_DEPTH = 64;

class Parser {
  private pos = 0;
  private depth = 0;
  constructor(private readonly text: string) {}

  parse(): unknown {
    this.skipSpace();
    const value = this.readValue();
    this.skipSpace();
    if (this.pos !== this.text.length) throw new Error("trailing EDN");
    return value;
  }

  private peek(): string {
    return this.pos < this.text.length ? this.text[this.pos] : "";
  }

  private skipSpace(): void {
    for (;;) {
      const ch = this.peek();
      if (ch === "") return;
      if (ch === ";") {
        while (this.pos < this.text.length && this.text[this.pos] !== NEWLINE) this.pos++;
        continue;
      }
      if (ch === " " || ch === TAB || ch === NEWLINE || ch === RETURN || ch === ",") {
        this.pos++;
        continue;
      }
      return;
    }
  }

  private expect(ch: string): void {
    if (this.peek() !== ch) throw new Error("unexpected EDN char");
    this.pos++;
  }

  private readValue(): unknown {
    this.skipSpace();
    if (++this.depth > MAX_EDN_DEPTH) throw new Error("EDN nesting depth exceeded");
    try {
      const ch = this.peek();
      if (ch === "{") return this.readMap();
      if (ch === "[") return this.readVector();
      if (ch === "#" && this.text[this.pos + 1] === "{") return this.readSet();
      if (ch === DOUBLE_QUOTE) return this.readString();
      if (ch === ":") return this.readKeyword();
      return this.readAtom();
    } finally {
      this.depth--;
    }
  }

  private readMap(): Record<string, unknown> {
    this.expect("{");
    const out: Record<string, unknown> = {};
    for (;;) {
      this.skipSpace();
      if (this.peek() === "}") { this.pos++; return out; }
      const key = this.readValue();
      if (typeof key !== "string") throw new Error("EDN map key not string");
      out[key] = this.readValue();
    }
  }

  private readVector(): unknown[] {
    this.expect("[");
    const out: unknown[] = [];
    for (;;) {
      this.skipSpace();
      if (this.peek() === "]") { this.pos++; return out; }
      out.push(this.readValue());
    }
  }

  private readSet(): Set<unknown> {
    this.pos += 2;
    const out = new Set<unknown>();
    for (;;) {
      this.skipSpace();
      if (this.peek() === "}") { this.pos++; return out; }
      out.add(this.readValue());
    }
  }

  private readString(): string {
    this.expect(DOUBLE_QUOTE);
    let out = "";
    for (;;) {
      if (this.pos >= this.text.length) throw new Error("unterminated EDN string");
      const ch = this.text[this.pos++];
      if (ch === DOUBLE_QUOTE) return out;
      if (ch !== BACKSLASH) { out += ch; continue; }
      const esc = this.text[this.pos++];
      if (esc === DOUBLE_QUOTE) out += DOUBLE_QUOTE;
      else if (esc === BACKSLASH) out += BACKSLASH;
      else if (esc === "n") out += NEWLINE;
      else if (esc === "r") out += RETURN;
      else if (esc === "t") out += TAB;
      else if (esc === "b") out += String.fromCharCode(8);
      else if (esc === "f") out += String.fromCharCode(12);
      else if (esc === "u") {
        const hex = this.text.slice(this.pos, this.pos + 4);
        if (!/^[0-9a-fA-F]{4}$/.test(hex)) throw new Error("bad unicode escape");
        out += String.fromCharCode(parseInt(hex, 16));
        this.pos += 4;
      } else {
        throw new Error("bad EDN string escape");
      }
    }
  }

  private readToken(): string {
    const start = this.pos;
    while (this.pos < this.text.length) {
      const ch = this.text[this.pos];
      if (ch === " " || ch === TAB || ch === NEWLINE || ch === RETURN || ch === "," ||
          ch === "[" || ch === "]" || ch === "{" || ch === "}" || ch === "(" || ch === ")" ||
          ch === DOUBLE_QUOTE || ch === ";") break;
      this.pos++;
    }
    if (this.pos === start) throw new Error("empty EDN token");
    return this.text.slice(start, this.pos);
  }

  private readKeyword(): string {
    const token = this.readToken();
    if (token.length < 2) throw new Error("empty EDN keyword");
    return token;
  }

  private readAtom(): unknown {
    const token = this.readToken();
    if (token === "nil") return null;
    if (token === "true") return true;
    if (token === "false") return false;
    if (/^-?(0|[1-9][0-9]*)$/.test(token)) {
      const n = Number(token);
      if (!Number.isSafeInteger(n)) throw new Error("EDN integer range");
      return n;
    }
    if (/^-?[0-9]+[.][0-9]+([eE][-+]?[0-9]+)?$/.test(token)) return Number(token);
    return token;
  }
}

export function parseEdn(text: string): unknown {
  if (typeof text !== "string" || text.trim() === "") throw new Error("empty EDN");
  return new Parser(text).parse();
}

function escapeString(s: string): string {
  let out = DOUBLE_QUOTE;
  for (const ch of s) {
    if (ch === DOUBLE_QUOTE) out += BACKSLASH + DOUBLE_QUOTE;
    else if (ch === BACKSLASH) out += BACKSLASH + BACKSLASH;
    else if (ch === NEWLINE) out += BACKSLASH + "n";
    else if (ch === RETURN) out += BACKSLASH + "r";
    else if (ch === TAB) out += BACKSLASH + "t";
    else out += ch;
  }
  return out + DOUBLE_QUOTE;
}

export function toEdn(value: unknown): string {
  if (value instanceof Kw) return ":" + value.name;
  if (value === null || value === undefined) return "nil";
  if (typeof value === "string") return escapeString(value);
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error("non-finite EDN number");
    return String(value);
  }
  if (typeof value === "boolean") return value ? "true" : "false";
  if (value instanceof Set) return "#{" + [...value].map(toEdn).join(" ") + "}";
  if (Array.isArray(value)) return "[" + value.map(toEdn).join(" ") + "]";
  if (typeof value === "object") {
    const parts: string[] = [];
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const encodedKey = k.startsWith(":") ? k : escapeString(k);
      parts.push(encodedKey + " " + toEdn(v));
    }
    return "{" + parts.join(" ") + "}";
  }
  throw new Error("unsupported EDN value");
}

export type EdnMap = Record<string, unknown>;

export function asMap(value: unknown): EdnMap | null {
  if (value !== null && typeof value === "object" && !Array.isArray(value) && !(value instanceof Set)) {
    return value as EdnMap;
  }
  return null;
}
