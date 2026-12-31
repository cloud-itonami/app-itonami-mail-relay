/**
 * Pure-TypeScript X.509 v3 self-signed certificate generator (ECDSA P-256)
 * and loopback ESMTP/STARTTLS mock MX server for deterministic E2E testing.
 * Zero subprocesses, zero OpenSSL CLI dependency — works identically on
 * macOS Node 24 and Linux CI Node 22.
 */

import {
  generateKeyPairSync,
  randomBytes,
  sign as cryptoSign,
} from "node:crypto";
import net from "node:net";
import tls from "node:tls";

function derLen(length: number): Buffer {
  if (length < 0x80) return Buffer.from([length]);
  const bytes: number[] = [];
  let n = length;
  while (n > 0) {
    bytes.unshift(n & 0xff);
    n >>= 8;
  }
  return Buffer.from([0x80 | bytes.length, ...bytes]);
}

function derTlv(tag: number, content: Buffer): Buffer {
  return Buffer.concat([Buffer.from([tag]), derLen(content.length), content]);
}

function derSeq(...items: Buffer[]): Buffer {
  return derTlv(0x30, Buffer.concat(items));
}

function derSet(...items: Buffer[]): Buffer {
  return derTlv(0x31, Buffer.concat(items));
}

function derCtx(tagNum: number, content: Buffer): Buffer {
  return derTlv(0xa0 | tagNum, content);
}

function derOid(oid: string): Buffer {
  const parts = oid.split(".").map((p) => Number(p));
  const out: number[] = [parts[0]! * 40 + parts[1]!];
  for (let i = 2; i < parts.length; i++) {
    let val = parts[i]!;
    if (val === 0) {
      out.push(0);
      continue;
    }
    const enc: number[] = [];
    enc.unshift(val & 0x7f);
    val >>= 7;
    while (val > 0) {
      enc.unshift(0x80 | (val & 0x7f));
      val >>= 7;
    }
    out.push(...enc);
  }
  return derTlv(0x06, Buffer.from(out));
}

function derUtf8(s: string): Buffer {
  return derTlv(0x0c, Buffer.from(s, "utf8"));
}

function derBool(v: boolean): Buffer {
  return derTlv(0x01, Buffer.from([v ? 0xff : 0x00]));
}

function derInt(bytes: Buffer): Buffer {
  let b = bytes;
  while (b.length > 1 && b[0] === 0 && (b[1]! & 0x80) === 0) {
    b = b.subarray(1);
  }
  if ((b[0]! & 0x80) !== 0) {
    b = Buffer.concat([Buffer.from([0x00]), b]);
  }
  return derTlv(0x02, b);
}

function derBitString(bytes: Buffer, unusedBits = 0): Buffer {
  return derTlv(0x03, Buffer.concat([Buffer.from([unusedBits]), bytes]));
}

function derOctetString(bytes: Buffer): Buffer {
  return derTlv(0x04, bytes);
}

function derUtcTime(date: Date): Buffer {
  const yy = String(date.getUTCFullYear() % 100).padStart(2, "0");
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const hh = String(date.getUTCHours()).padStart(2, "0");
  const mi = String(date.getUTCMinutes()).padStart(2, "0");
  const ss = String(date.getUTCSeconds()).padStart(2, "0");
  return derTlv(0x17, Buffer.from(`${yy}${mm}${dd}${hh}${mi}${ss}Z`, "ascii"));
}

function toPem(label: string, der: Buffer): string {
  const b64 = der.toString("base64");
  const lines = b64.match(/.{1,64}/g) ?? [];
  return `-----BEGIN ${label}-----\n${lines.join("\n")}\n-----END ${label}-----\n`;
}

export interface SelfSignedCert {
  keyPem: string;
  certPem: string;
}

export function generateLocalhostTlsFixture(): SelfSignedCert {
  const { publicKey, privateKey } = generateKeyPairSync("ec", {
    namedCurve: "prime256v1",
  });
  const spkiDer = publicKey.export({ type: "spki", format: "der" }) as Buffer;
  const sigAlg = derSeq(derOid("1.2.840.10045.4.3.2")); // ecdsa-with-SHA256
  const serial = randomBytes(8);
  serial[0] = serial[0]! & 0x7f || 1;

  const subject = derSeq(
    derSet(derSeq(derOid("2.5.4.3"), derUtf8("localhost"))),
  );
  const now = Date.now();
  const validity = derSeq(
    derUtcTime(new Date(now - 24 * 60 * 60 * 1000)),
    derUtcTime(new Date(now + 365 * 24 * 60 * 60 * 1000)),
  );

  // Basic Constraints: critical, CA:TRUE
  const extBasicConstraints = derSeq(
    derOid("2.5.29.19"),
    derBool(true),
    derOctetString(derSeq(derBool(true))),
  );
  // Key Usage: critical, digitalSignature (0x80) | keyCertSign (0x04) | cRLSign (0x02) = 0x86
  const extKeyUsage = derSeq(
    derOid("2.5.29.15"),
    derBool(true),
    derOctetString(derBitString(Buffer.from([0x86]), 1)),
  );
  // SAN: DNS:localhost, IP:127.0.0.1
  const sanValue = derSeq(
    derTlv(0x82, Buffer.from("localhost", "ascii")),
    derTlv(0x87, Buffer.from([127, 0, 0, 1])),
  );
  const extSan = derSeq(derOid("2.5.29.17"), derOctetString(sanValue));

  const extensions = derCtx(3, derSeq(extBasicConstraints, extKeyUsage, extSan));

  const tbs = derSeq(
    derCtx(0, derInt(Buffer.from([2]))), // v3
    derInt(serial),
    sigAlg,
    subject,
    validity,
    subject,
    spkiDer,
    extensions,
  );

  const signature = cryptoSign("sha256", tbs, privateKey);
  const certDer = derSeq(tbs, sigAlg, derBitString(signature, 0));

  return {
    keyPem: privateKey.export({ type: "pkcs8", format: "pem" }).toString(),
    certPem: toPem("CERTIFICATE", certDer),
  };
}

export type MockMxMode =
  | "accept"
  | "defer-451"
  | "reputation-550"
  | "bounce-550-user-unknown"
  | "no-starttls";

export interface CapturedMessage {
  mailFrom: string;
  rcptTo: string[];
  rawData: string;
  tlsEncrypted: boolean;
}

export interface LoopbackMxHandle {
  host: string;
  port: number;
  getConnectionCount(): number;
  getMailFromCount(): number;
  getMessages(): CapturedMessage[];
  setMode(mode: MockMxMode): void;
  close(): Promise<void>;
}

export async function startLoopbackMxServer(
  tlsCert: SelfSignedCert,
  initialMode: MockMxMode = "accept",
): Promise<LoopbackMxHandle> {
  let mode: MockMxMode = initialMode;
  let connectionCount = 0;
  let mailFromCount = 0;
  const messages: CapturedMessage[] = [];

  const server = net.createServer((rawSocket) => {
    connectionCount++;
    let socket: net.Socket | tls.TLSSocket = rawSocket;
    let tlsEncrypted = false;
    let buffer = "";
    let inData = false;
    let dataLines: string[] = [];
    let mailFrom = "";
    let rcptTo: string[] = [];

    const write = (line: string): void => {
      if (!socket.destroyed) socket.write(line + "\r\n");
    };

    const handleLine = (line: string): void => {
      if (inData) {
        if (line === ".") {
          inData = false;
          const rawData = dataLines.join("\r\n") + "\r\n";
          dataLines = [];
          if (mode === "accept") {
            messages.push({ mailFrom, rcptTo: [...rcptTo], rawData, tlsEncrypted });
            write("250 2.0.0 OK queued as loopback-test");
          } else if (mode === "defer-451") {
            write("451 4.7.1 Greylisted, please try again later");
          } else if (mode === "reputation-550") {
            write("550 5.7.1 Service unavailable; poor reputation blocked");
          } else if (mode === "bounce-550-user-unknown") {
            write("550 5.1.1 User unknown");
          } else {
            messages.push({ mailFrom, rcptTo: [...rcptTo], rawData, tlsEncrypted });
            write("250 2.0.0 OK queued");
          }
          mailFrom = "";
          rcptTo = [];
          return;
        }
        // RFC 5321 dot-unstuffing
        dataLines.push(line.startsWith("..") ? line.slice(1) : line);
        return;
      }

      const upper = line.toUpperCase();
      if (upper.startsWith("EHLO ") || upper.startsWith("HELO ")) {
        write("250-localhost");
        write("250-8BITMIME");
        if (!tlsEncrypted && mode !== "no-starttls") {
          write("250-STARTTLS");
        }
        write("250 OK");
        return;
      }
      if (upper === "STARTTLS") {
        if (mode === "no-starttls" || tlsEncrypted) {
          write("454 4.7.0 TLS not available");
          return;
        }
        write("220 2.0.0 Ready to start TLS");
        rawSocket.off("data", onData);
        const tlsSocket = new tls.TLSSocket(rawSocket, {
          isServer: true,
          key: tlsCert.keyPem,
          cert: tlsCert.certPem,
        });
        socket = tlsSocket;
        tlsEncrypted = true;
        buffer = "";
        tlsSocket.on("data", onData);
        tlsSocket.on("error", () => {
          tlsSocket.destroy();
        });
        return;
      }
      if (upper.startsWith("MAIL FROM:")) {
        mailFromCount++;
        const match = /<([^>]*)>/.exec(line);
        mailFrom = match ? match[1]! : line.slice(10).trim();
        write("250 2.1.0 OK");
        return;
      }
      if (upper.startsWith("RCPT TO:")) {
        const match = /<([^>]*)>/.exec(line);
        rcptTo.push(match ? match[1]! : line.slice(8).trim());
        write("250 2.1.5 OK");
        return;
      }
      if (upper === "DATA") {
        inData = true;
        dataLines = [];
        write("354 End data with <CR><LF>.<CR><LF>");
        return;
      }
      if (upper === "QUIT") {
        write("221 2.0.0 Bye");
        socket.end();
        return;
      }
      write("500 5.5.1 Unrecognized command");
    };

    const onData = (chunk: Buffer): void => {
      buffer += chunk.toString("utf8");
      for (;;) {
        const idx = buffer.indexOf("\n");
        if (idx < 0) break;
        const line = buffer.slice(0, idx).replace(/\r$/, "");
        buffer = buffer.slice(idx + 1);
        handleLine(line);
      }
    };

    rawSocket.on("data", onData);
    rawSocket.on("error", () => {
      rawSocket.destroy();
    });
    write("220 localhost ESMTP Awai-Loopback-MX");
  });

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve());
  });
  const addr = server.address() as net.AddressInfo;

  return {
    host: "localhost",
    port: addr.port,
    getConnectionCount: () => connectionCount,
    getMailFromCount: () => mailFromCount,
    getMessages: () => messages.map((m) => ({ ...m, rcptTo: [...m.rcptTo] })),
    setMode: (next: MockMxMode) => {
      mode = next;
    },
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      }),
  };
}
