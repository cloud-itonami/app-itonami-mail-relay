/**
 * Direct-MX outbound SMTP client with multiline reply parsing, enhanced status
 * codes, RFC 5321 dot-stuffing, STARTTLS upgrade, and strictly read-only
 * banner probing.
 */

import { resolveMx } from "node:dns/promises";
import net from "node:net";
import tls from "node:tls";
import { sanitizeDsnSummary } from "./ontology.js";

export type TlsMode =
  | "require-starttls"
  | "opportunistic-starttls"
  | "plaintext-test-only";

export interface SmtpReply {
  code: number;
  enhancedCode: string | null;
  lines: string[];
}

export interface SmtpSendOptions {
  mxHost: string;
  port?: number;
  heloHost: string;
  senderFrom: string;
  recipients: readonly string[];
  rawRfc5322: string;
  tlsMode?: TlsMode;
  tlsRejectUnauthorized?: boolean;
  tlsCa?: string | Buffer;
  tlsServername?: string;
  connectTimeoutMs?: number;
  commandTimeoutMs?: number;
}

export interface SmtpSendResult {
  ok: boolean;
  tlsNegotiated: boolean;
  tlsVersion: string | null;
  smtpCode: number | null;
  enhancedCode: string | null;
  lines: string[];
  dsnSummary: string;
}

export interface SmtpBannerProbeResult {
  host: string;
  port: number;
  ok: boolean;
  ms: number;
  banner?: string;
  error?: string;
}

const ENHANCED_CODE_RE = /^([245]\.\d{1,3}\.\d{1,3})\b/;
const SMTP_LINE_RE = /^(\d{3})([ -])(.*)$/;
const FORBIDDEN_CMD_CHARS_RE = /[\x00-\x1f\x7f<>]/;

export function dotStuffRfc5322(raw: string): string {
  const normalized = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/\n/g, "\r\n");
  const stuffed = normalized
    .split("\r\n")
    .map((line) => (line.startsWith(".") ? "." + line : line))
    .join("\r\n");
  return stuffed.endsWith("\r\n") ? stuffed + ".\r\n" : stuffed + "\r\n.\r\n";
}

class LineSocketReader {
  private buffer = "";
  private lines: string[] = [];
  private closedError: Error | null = null;
  private waiters: Array<{
    resolve: (line: string) => void;
    reject: (err: Error) => void;
  }> = [];
  private socket: net.Socket | tls.TLSSocket;

  private readonly onData = (chunk: Buffer): void => {
    this.buffer += chunk.toString("utf8");
    for (;;) {
      const idx = this.buffer.indexOf("\n");
      if (idx < 0) break;
      const line = this.buffer.slice(0, idx).replace(/\r$/, "");
      this.buffer = this.buffer.slice(idx + 1);
      const waiter = this.waiters.shift();
      if (waiter) waiter.resolve(line);
      else this.lines.push(line);
    }
  };

  private readonly onError = (err: Error): void => {
    this.failAll(err);
  };

  private readonly onClose = (): void => {
    this.failAll(new Error("smtp: connection closed"));
  };

  constructor(socket: net.Socket | tls.TLSSocket) {
    this.socket = socket;
    socket.on("data", this.onData);
    socket.on("error", this.onError);
    socket.on("close", this.onClose);
  }

  private failAll(err: Error): void {
    if (!this.closedError) this.closedError = err;
    while (this.waiters.length > 0) {
      this.waiters.shift()!.reject(this.closedError);
    }
  }

  detach(): void {
    this.socket.off("data", this.onData);
    this.socket.off("error", this.onError);
    this.socket.off("close", this.onClose);
    this.buffer = "";
    this.lines = [];
    this.failAll(new Error("smtp: reader detached for TLS upgrade"));
  }

  private nextLine(timeoutMs: number): Promise<string> {
    if (this.lines.length > 0) {
      return Promise.resolve(this.lines.shift()!);
    }
    if (this.closedError) {
      return Promise.reject(this.closedError);
    }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const idx = this.waiters.indexOf(entry);
        if (idx >= 0) this.waiters.splice(idx, 1);
        reject(new Error("smtp: command timeout"));
      }, timeoutMs);
      const entry = {
        resolve: (line: string) => {
          clearTimeout(timer);
          resolve(line);
        },
        reject: (err: Error) => {
          clearTimeout(timer);
          reject(err);
        },
      };
      this.waiters.push(entry);
    });
  }

  async readReply(timeoutMs: number): Promise<SmtpReply> {
    const collected: string[] = [];
    let replyCode: number | null = null;
    for (let i = 0; i < 64; i++) {
      const line = await this.nextLine(timeoutMs);
      collected.push(line);
      const match = SMTP_LINE_RE.exec(line);
      if (match) {
        replyCode = Number(match[1]);
        if (match[2] === " ") break;
        continue;
      }
      if (/^\d{3}$/.test(line)) {
        replyCode = Number(line);
        break;
      }
    }
    if (replyCode === null) {
      throw new Error(`smtp: malformed reply (${sanitizeDsnSummary(collected.join(" "))})`);
    }
    let enhancedCode: string | null = null;
    for (const l of collected) {
      const m = SMTP_LINE_RE.exec(l);
      const text = m ? m[3]!.trim() : "";
      const em = ENHANCED_CODE_RE.exec(text);
      if (em) {
        enhancedCode = em[1]!;
        break;
      }
    }
    return { code: replyCode, enhancedCode, lines: collected };
  }
}

function sendLine(socket: net.Socket | tls.TLSSocket, line: string): void {
  if (!socket.destroyed) {
    socket.write(line + "\r\n");
  }
}

function safeQuitAndDestroy(socket: net.Socket | tls.TLSSocket): void {
  try {
    if (!socket.destroyed && socket.writable) {
      socket.end("QUIT\r\n");
    }
  } catch {
    // ignore
  }
  try {
    socket.destroy();
  } catch {
    // ignore
  }
}

function connectTcp(
  host: string,
  port: number,
  timeoutMs: number,
): Promise<net.Socket> {
  return new Promise((resolve, reject) => {
    const socket = net.createConnection({ host, port });
    const timer = setTimeout(() => {
      socket.destroy();
      reject(new Error("smtp: connect timeout"));
    }, timeoutMs);
    const onConnect = (): void => {
      clearTimeout(timer);
      socket.off("error", onError);
      resolve(socket);
    };
    const onError = (err: Error): void => {
      clearTimeout(timer);
      socket.destroy();
      reject(err);
    };
    socket.once("connect", onConnect);
    socket.once("error", onError);
  });
}

function upgradeStartTls(
  rawSocket: net.Socket,
  servername: string,
  rejectUnauthorized: boolean,
  ca: string | Buffer | undefined,
  timeoutMs: number,
): Promise<tls.TLSSocket> {
  return new Promise((resolve, reject) => {
    const tlsSocket = tls.connect({
      socket: rawSocket,
      servername,
      rejectUnauthorized,
      ...(ca !== undefined ? { ca } : {}),
    });
    const timer = setTimeout(() => {
      tlsSocket.destroy();
      reject(new Error("smtp: STARTTLS handshake timeout"));
    }, timeoutMs);
    const onSecure = (): void => {
      clearTimeout(timer);
      tlsSocket.off("error", onError);
      resolve(tlsSocket);
    };
    const onError = (err: Error): void => {
      clearTimeout(timer);
      tlsSocket.destroy();
      reject(err);
    };
    tlsSocket.once("secureConnect", onSecure);
    tlsSocket.once("error", onError);
  });
}

function advertiseStartTls(ehloLines: readonly string[]): boolean {
  return ehloLines.some((line) => /^250[ -]STARTTLS(?:\s|$)/i.test(line));
}

export async function resolveMxHosts(domain: string): Promise<string[]> {
  const records = await resolveMx(domain);
  return records
    .slice()
    .sort((a, b) => a.priority - b.priority || a.exchange.localeCompare(b.exchange))
    .map((r) => r.exchange.replace(/\.$/, ""));
}

export async function sendViaSmtp(opts: SmtpSendOptions): Promise<SmtpSendResult> {
  const port = opts.port ?? 25;
  const tlsMode = opts.tlsMode ?? "require-starttls";
  const connectTimeoutMs = opts.connectTimeoutMs ?? 5000;
  const commandTimeoutMs = opts.commandTimeoutMs ?? 8000;
  const tlsRejectUnauthorized = opts.tlsRejectUnauthorized ?? true;
  const tlsServername = opts.tlsServername ?? opts.mxHost;

  if (
    !opts.heloHost ||
    FORBIDDEN_CMD_CHARS_RE.test(opts.heloHost) ||
    !opts.senderFrom ||
    FORBIDDEN_CMD_CHARS_RE.test(opts.senderFrom) ||
    opts.recipients.length === 0 ||
    opts.recipients.some((r) => !r || FORBIDDEN_CMD_CHARS_RE.test(r))
  ) {
    return {
      ok: false,
      tlsNegotiated: false,
      tlsVersion: null,
      smtpCode: null,
      enhancedCode: "5.5.2",
      lines: ["invalid-smtp-envelope"],
      dsnSummary: "Rejected invalid SMTP command characters before connect",
    };
  }

  let activeSocket: net.Socket | tls.TLSSocket | null = null;
  let reader: LineSocketReader | null = null;
  let tlsNegotiated = false;
  let tlsVersion: string | null = null;

  try {
    const rawSocket = await connectTcp(opts.mxHost, port, connectTimeoutMs);
    activeSocket = rawSocket;
    reader = new LineSocketReader(rawSocket);

    const greeting = await reader.readReply(commandTimeoutMs);
    if (greeting.code < 200 || greeting.code >= 300) {
      safeQuitAndDestroy(activeSocket);
      return {
        ok: false,
        tlsNegotiated,
        tlsVersion,
        smtpCode: greeting.code,
        enhancedCode: greeting.enhancedCode,
        lines: greeting.lines,
        dsnSummary: sanitizeDsnSummary(`greeting ${greeting.lines.join(" ")}`),
      };
    }

    sendLine(activeSocket, `EHLO ${opts.heloHost}`);
    let ehlo = await reader.readReply(commandTimeoutMs);
    if (ehlo.code < 200 || ehlo.code >= 300) {
      safeQuitAndDestroy(activeSocket);
      return {
        ok: false,
        tlsNegotiated,
        tlsVersion,
        smtpCode: ehlo.code,
        enhancedCode: ehlo.enhancedCode,
        lines: ehlo.lines,
        dsnSummary: sanitizeDsnSummary(`ehlo ${ehlo.lines.join(" ")}`),
      };
    }

    const hasStartTls = advertiseStartTls(ehlo.lines);
    if (tlsMode !== "plaintext-test-only") {
      if (!hasStartTls) {
        if (tlsMode === "require-starttls") {
          safeQuitAndDestroy(activeSocket);
          return {
            ok: false,
            tlsNegotiated: false,
            tlsVersion: null,
            smtpCode: null,
            enhancedCode: "5.7.0",
            lines: ["STARTTLS not advertised"],
            dsnSummary: "STARTTLS required by policy but not advertised by remote MX",
          };
        }
      } else {
        sendLine(activeSocket, "STARTTLS");
        const stlsReply = await reader.readReply(commandTimeoutMs);
        if (stlsReply.code !== 220) {
          safeQuitAndDestroy(activeSocket);
          return {
            ok: false,
            tlsNegotiated: false,
            tlsVersion: null,
            smtpCode: stlsReply.code,
            enhancedCode: stlsReply.enhancedCode,
            lines: stlsReply.lines,
            dsnSummary: sanitizeDsnSummary(`starttls ${stlsReply.lines.join(" ")}`),
          };
        }
        reader.detach();
        const tlsSocket = await upgradeStartTls(
          rawSocket,
          tlsServername,
          tlsRejectUnauthorized,
          opts.tlsCa,
          commandTimeoutMs,
        );
        activeSocket = tlsSocket;
        tlsNegotiated = true;
        tlsVersion = tlsSocket.getProtocol() ?? null;
        reader = new LineSocketReader(tlsSocket);

        sendLine(activeSocket, `EHLO ${opts.heloHost}`);
        ehlo = await reader.readReply(commandTimeoutMs);
        if (ehlo.code < 200 || ehlo.code >= 300) {
          safeQuitAndDestroy(activeSocket);
          return {
            ok: false,
            tlsNegotiated,
            tlsVersion,
            smtpCode: ehlo.code,
            enhancedCode: ehlo.enhancedCode,
            lines: ehlo.lines,
            dsnSummary: sanitizeDsnSummary(`post-tls ehlo ${ehlo.lines.join(" ")}`),
          };
        }
      }
    }

    sendLine(activeSocket, `MAIL FROM:<${opts.senderFrom}>`);
    const mailReply = await reader.readReply(commandTimeoutMs);
    if (mailReply.code < 200 || mailReply.code >= 300) {
      safeQuitAndDestroy(activeSocket);
      return {
        ok: false,
        tlsNegotiated,
        tlsVersion,
        smtpCode: mailReply.code,
        enhancedCode: mailReply.enhancedCode,
        lines: mailReply.lines,
        dsnSummary: sanitizeDsnSummary(mailReply.lines.join(" ")),
      };
    }

    for (const rcpt of opts.recipients) {
      sendLine(activeSocket, `RCPT TO:<${rcpt}>`);
      const rcptReply = await reader.readReply(commandTimeoutMs);
      if (rcptReply.code < 200 || rcptReply.code >= 300) {
        safeQuitAndDestroy(activeSocket);
        return {
          ok: false,
          tlsNegotiated,
          tlsVersion,
          smtpCode: rcptReply.code,
          enhancedCode: rcptReply.enhancedCode,
          lines: rcptReply.lines,
          dsnSummary: sanitizeDsnSummary(rcptReply.lines.join(" ")),
        };
      }
    }

    sendLine(activeSocket, "DATA");
    const dataPrompt = await reader.readReply(commandTimeoutMs);
    if (dataPrompt.code !== 354) {
      safeQuitAndDestroy(activeSocket);
      return {
        ok: false,
        tlsNegotiated,
        tlsVersion,
        smtpCode: dataPrompt.code,
        enhancedCode: dataPrompt.enhancedCode,
        lines: dataPrompt.lines,
        dsnSummary: sanitizeDsnSummary(dataPrompt.lines.join(" ")),
      };
    }

    activeSocket.write(dotStuffRfc5322(opts.rawRfc5322));
    const dataReply = await reader.readReply(commandTimeoutMs);
    safeQuitAndDestroy(activeSocket);

    return {
      ok: dataReply.code >= 200 && dataReply.code < 300,
      tlsNegotiated,
      tlsVersion,
      smtpCode: dataReply.code,
      enhancedCode: dataReply.enhancedCode,
      lines: dataReply.lines,
      dsnSummary: sanitizeDsnSummary(dataReply.lines.join(" ")),
    };
  } catch (err) {
    if (activeSocket) {
      try {
        activeSocket.destroy();
      } catch {
        // ignore
      }
    }
    return {
      ok: false,
      tlsNegotiated,
      tlsVersion,
      smtpCode: null,
      enhancedCode: null,
      lines: [err instanceof Error ? err.message : "smtp-error"],
      dsnSummary: sanitizeDsnSummary(err instanceof Error ? err.message : "smtp-error"),
    };
  }
}

/**
 * Strictly read-only TCP banner probe (`connect` -> read `220` -> `QUIT`).
 * Never sends `EHLO`, `MAIL FROM`, `RCPT TO`, or `DATA`.
 */
export function probeSmtpBanner(
  host: string,
  port = 25,
  timeoutMs = 4500,
): Promise<SmtpBannerProbeResult> {
  return new Promise((resolve) => {
    const start = Date.now();
    const socket = net.createConnection({ host, port });
    let banner = "";
    let done = false;

    const finish = (res: Omit<SmtpBannerProbeResult, "host" | "port" | "ms">): void => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try {
        socket.destroy();
      } catch {
        // ignore
      }
      resolve({ host, port, ms: Date.now() - start, ...res });
    };

    const timer = setTimeout(() => finish({ ok: false, error: "TIMEOUT" }), timeoutMs);

    socket.on("data", (chunk: Buffer) => {
      banner += chunk.toString("utf8");
      if (banner.includes("\n")) {
        try {
          socket.write("QUIT\r\n");
        } catch {
          // ignore
        }
        finish({ ok: true, banner: sanitizeDsnSummary(banner).slice(0, 140) });
      }
    });
    socket.on("error", (err: NodeJS.ErrnoException) => {
      finish({ ok: false, error: err.code || err.message });
    });
  });
}
