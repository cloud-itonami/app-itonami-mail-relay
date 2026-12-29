/**
 * CLI for awai-email-inbound X25519 key custody, KV registration planning,
 * fail-closed KV entry verification, and zero-access decrypt verification.
 *
 * Commands:
 *   keygen --address <addr> [--inbox <id>] [--origin email.awai.network]
 *     [--canonical-domain mail.itonami.cloud]
 *     (--kagitaba-title <T> [--kagitaba-compartment fleet] [--kagitaba-field F]
 *      [--kagitaba-bin PATH] [--vault PATH] [--update-if-exists]
 *      | --dry-run-ephemeral)
 *
 *   plan-registration --entry <address>:<inboxId>:<pubB64url>[:<recipientId>] ...
 *     [--origin email.awai.network] [--canonical-domain mail.itonami.cloud]
 *
 *   verify-kv-entry --key <kvKey> [--file <path>]
 *
 *   decrypt (--dir <dir> | --r2-bucket <bucket> --inbox <id> --id <shortId> [--remote])
 *     [--index <path>] [--recipient-id <did>] [--key-fd <n> | --key-stdin]
 *     [--write-raw <path>]
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import {
  DEFAULT_CANONICAL_DOMAIN,
  DEFAULT_KAGITABA_BIN,
  DEFAULT_KAGITABA_FIELD,
  DEFAULT_ORIGIN,
  canonicalizeAddress,
  decryptSealedMail,
  generateX25519Keypair,
  loadFromFixtureDir,
  loadFromR2ViaWrangler,
  planRegistration,
  storeKeyInKagitabaAndVerify,
  verifyKvEntry,
  zeroBytes,
  type RegistrationSpec,
} from "./mailbox-ops.js";

export interface CliIo {
  stdout(text: string): void;
  stderr(text: string): void;
  readStdin(): Buffer;
  isStdinTty(): boolean;
}

const DEFAULT_IO: CliIo = {
  stdout: (t) => {
    process.stdout.write(t);
  },
  stderr: (t) => {
    process.stderr.write(t);
  },
  readStdin: () => readFileSync(0),
  isStdinTty: () => Boolean(process.stdin.isTTY),
};

const FORBIDDEN_SECRET_ARG_RE = /^--(private-key|priv|secret|seed)(=|$)/i;
const FORBIDDEN_KEY_ARG_RE = /^--key(=|$)/i;

function getFlag(args: string[], name: string): string | undefined {
  for (let i = 0; i < args.length; i++) {
    if (args[i] === name) {
      const next = args[i + 1];
      if (next === undefined || next.startsWith("--")) {
        throw new Error(`Missing value for ${name}`);
      }
      return next;
    }
    if (args[i].startsWith(name + "=")) {
      return args[i].slice(name.length + 1);
    }
  }
  return undefined;
}

function getAllFlags(args: string[], name: string): string[] {
  const out: string[] = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === name) {
      const next = args[i + 1];
      if (next === undefined || next.startsWith("--")) {
        throw new Error(`Missing value for ${name}`);
      }
      out.push(next);
      i++;
    } else if (args[i].startsWith(name + "=")) {
      out.push(args[i].slice(name.length + 1));
    }
  }
  return out;
}

function hasFlag(args: string[], name: string): boolean {
  return args.includes(name);
}

function assertNoSecretArgv(args: string[], forbidBareKey: boolean): void {
  for (const arg of args) {
    if (FORBIDDEN_SECRET_ARG_RE.test(arg) || (forbidBareKey && FORBIDDEN_KEY_ARG_RE.test(arg))) {
      throw new Error("Refusing private key or secret on CLI argv; pass via --key-stdin or --key-fd");
    }
  }
}

function defaultInboxIdForLocal(local: string): string {
  const cleaned = local.toLowerCase().replace(/[^a-z0-9_-]/g, "_");
  return `inbox_awai_${cleaned}`;
}

function parseEntryFlag(raw: string): RegistrationSpec {
  const parts = raw.split(":");
  if (parts.length < 3) {
    throw new Error("Invalid --entry (expected <address>:<inboxId>:<pubB64url>[:<recipientId>])");
  }
  const address = parts[0];
  const inboxId = parts[1];
  const recipientPubB64url = parts[2];
  const recipientId = parts.length > 3 ? parts.slice(3).join(":") : undefined;
  return { address, inboxId, recipientPubB64url, recipientId, kind: "base" };
}

function writeJson(io: CliIo, obj: unknown): void {
  io.stdout(JSON.stringify(obj, null, 2) + "\n");
}

function readPrivateKeyFromStream(args: string[], io: CliIo): Buffer {
  const keyFdStr = getFlag(args, "--key-fd");
  const keyStdin = hasFlag(args, "--key-stdin");
  if (keyFdStr !== undefined && keyStdin) {
    throw new Error("Specify only one of --key-fd or --key-stdin");
  }
  if (keyFdStr !== undefined) {
    if (!/^\d+$/.test(keyFdStr)) throw new Error("Invalid --key-fd (expected non-negative integer)");
    const fd = Number(keyFdStr);
    if (!Number.isSafeInteger(fd) || fd < 0) throw new Error("Invalid --key-fd");
    return readFileSync(fd);
  }
  if (!keyStdin && io.isStdinTty()) {
    throw new Error("Refusing interactive TTY private key read; pipe key via --key-stdin or --key-fd");
  }
  return io.readStdin();
}

export async function runCli(argv: string[], io: CliIo = DEFAULT_IO): Promise<number> {
  try {
    const cmd = argv[0];
    const args = argv.slice(1);
    if (!cmd || cmd === "--help" || cmd === "-h" || cmd === "help") {
      io.stdout(
        "usage: mailbox-cli <keygen|plan-registration|verify-kv-entry|decrypt> [options]\n",
      );
      return 0;
    }

    if (cmd === "keygen") {
      assertNoSecretArgv(args, true);
      const address = getFlag(args, "--address");
      if (!address) throw new Error("--address is required");
      const origin = getFlag(args, "--origin") ?? DEFAULT_ORIGIN;
      const canonicalDomain = getFlag(args, "--canonical-domain") ?? DEFAULT_CANONICAL_DOMAIN;
      const parsedAddr = canonicalizeAddress(address, canonicalDomain);
      const inboxId = getFlag(args, "--inbox") ?? defaultInboxIdForLocal(parsedAddr.local);
      const kagitabaTitle = getFlag(args, "--kagitaba-title");
      const dryRunEphemeral = hasFlag(args, "--dry-run-ephemeral");

      if (!kagitabaTitle && !dryRunEphemeral) {
        throw new Error("Pass --kagitaba-title to store private key in Kagitaba vault, or --dry-run-ephemeral");
      }
      if (kagitabaTitle && dryRunEphemeral) {
        throw new Error("Cannot combine --kagitaba-title and --dry-run-ephemeral");
      }

      const kp = await generateX25519Keypair();
      try {
        const plan = await planRegistration(
          [
            {
              address: parsedAddr.normalized,
              inboxId,
              recipientPubB64url: kp.pubB64url,
              recipientId: kp.didKey,
              kind: "base",
            },
          ],
          { origin, canonicalDomain },
        );

        let kagitaba: Awaited<ReturnType<typeof storeKeyInKagitabaAndVerify>> | null = null;
        if (kagitabaTitle) {
          kagitaba = await storeKeyInKagitabaAndVerify({
            pkcs8: kp.pkcs8,
            expectedPubB64url: kp.pubB64url,
            title: kagitabaTitle,
            compartment: getFlag(args, "--kagitaba-compartment") ?? "fleet",
            field: getFlag(args, "--kagitaba-field") ?? DEFAULT_KAGITABA_FIELD,
            kagitabaBin: getFlag(args, "--kagitaba-bin") ?? DEFAULT_KAGITABA_BIN,
            vaultPath: getFlag(args, "--vault"),
            updateIfExists: hasFlag(args, "--update-if-exists"),
          });
        }

        writeJson(io, {
          ok: true,
          ephemeral: dryRunEphemeral,
          kagitabaStored: Boolean(kagitaba),
          ...(kagitaba ? { kagitaba } : {}),
          mailbox: plan.mailboxes[0],
          origin: plan.origin,
          canonicalDomain: plan.canonicalDomain,
          entries: plan.entries,
        });
        return 0;
      } finally {
        zeroBytes(kp.pkcs8);
      }
    }

    if (cmd === "plan-registration") {
      assertNoSecretArgv(args, true);
      const rawEntries = getAllFlags(args, "--entry");
      if (rawEntries.length === 0) throw new Error("At least one --entry is required");
      const specs = rawEntries.map(parseEntryFlag);
      const origin = getFlag(args, "--origin") ?? DEFAULT_ORIGIN;
      const canonicalDomain = getFlag(args, "--canonical-domain") ?? DEFAULT_CANONICAL_DOMAIN;
      const openedAtStr = getFlag(args, "--opened-at");
      const openedAt = openedAtStr !== undefined ? Number(openedAtStr) : undefined;
      if (openedAt !== undefined && (!Number.isSafeInteger(openedAt) || openedAt < 0)) {
        throw new Error("Invalid --opened-at");
      }
      const plan = await planRegistration(specs, { origin, canonicalDomain, openedAt });
      writeJson(io, { ok: true, ...plan });
      return 0;
    }

    if (cmd === "verify-kv-entry") {
      assertNoSecretArgv(args, false);
      const kvKey = getFlag(args, "--key");
      if (!kvKey) throw new Error("--key is required");
      const filePath = getFlag(args, "--file");
      const ednText = filePath ? readFileSync(filePath, "utf8") : io.readStdin().toString("utf8");
      const result = await verifyKvEntry(kvKey, ednText);
      writeJson(io, result);
      return result.ok ? 0 : 1;
    }

    if (cmd === "decrypt") {
      assertNoSecretArgv(args, true);
      const dir = getFlag(args, "--dir");
      const r2Bucket = getFlag(args, "--r2-bucket");
      if (dir && r2Bucket) throw new Error("Specify only one of --dir or --r2-bucket");
      if (!dir && !r2Bucket) throw new Error("Specify --dir or --r2-bucket");

      const indexPath = getFlag(args, "--index");
      const recipientId = getFlag(args, "--recipient-id");
      const writeRawPath = getFlag(args, "--write-raw");
      const bundle = dir
        ? loadFromFixtureDir(dir, indexPath)
        : loadFromR2ViaWrangler({
            bucket: r2Bucket!,
            inbox: getFlag(args, "--inbox") ?? "",
            id: getFlag(args, "--id") ?? "",
            remote: hasFlag(args, "--remote"),
          });

      const keyBuf = readPrivateKeyFromStream(args, io);
      try {
        const result = await decryptSealedMail(bundle, {
          privateKeyInput: keyBuf,
          recipientId,
          includeRawPlaintext: Boolean(writeRawPath),
        });
        if (writeRawPath && result.rawPlaintext) {
          writeFileSync(writeRawPath, result.rawPlaintext, { mode: 0o600 });
        }
        const { rawPlaintext: _omitted, ...safeReceipt } = result;
        void _omitted;
        writeJson(io, safeReceipt);
        return 0;
      } finally {
        zeroBytes(keyBuf);
      }
    }

    throw new Error(`Unknown command: ${cmd}`);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected error";
    writeJson(io, { ok: false, error: message });
    return 1;
  }
}

const isMain =
  typeof process.argv[1] === "string" &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1]);

if (isMain) {
  runCli(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}
