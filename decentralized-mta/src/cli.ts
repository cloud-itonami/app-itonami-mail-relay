/**
 * Operator dry-run and node-readiness CLI for `@cloud-itonami/decentralized-mta`.
 *
 * Subcommands:
 *   probe [--host smtp.google.com --port 25 --timeout 4500]
 *   plan-dns --domain email.awai.network --node mta-1 --ip4 <ip> [--ip6 <ip6>]
 *            [--selector s-mta-1] [--alg rsa-sha256|ed25519-sha256]
 *            [--generate-dkim-out <path>]
 *   validate-pool --config <path.json>
 *   design-decision
 *
 * Security invariant (`ADR-0093`): private keys are NEVER printed to stdout or stderr.
 * When `--generate-dkim-out` is passed, the PEM private key is written strictly with
 * mode `0600` and only the public DNS TXT record is emitted.
 */

import { readFileSync, writeFileSync } from "node:fs";
import {
  formatDkimDnsRecord,
  generateEd25519DkimKeypair,
  generateRsaDkimKeypair,
} from "./dkim.js";
import {
  DESIGN_DECISION_AWAI_5040,
  isNodeDispatchEligible,
  scoreNodeForDispatch,
  validateMailRelayNode,
  type DkimAlgorithm,
  type MailRelayNode,
} from "./ontology.js";
import { probeSmtpBanner } from "./smtp-client.js";

function parseFlags(args: string[]): Map<string, string> {
  const map = new Map<string, string>();
  for (let i = 0; i < args.length; i++) {
    const token = args[i]!;
    if (!token.startsWith("--")) continue;
    const next = args[i + 1];
    if (next !== undefined && !next.startsWith("--")) {
      map.set(token.slice(2), next);
      i++;
    } else {
      map.set(token.slice(2), "true");
    }
  }
  return map;
}

async function runProbe(flags: Map<string, string>): Promise<void> {
  const host = flags.get("host") ?? "smtp.google.com";
  const port = Number(flags.get("port") ?? "25");
  const timeoutMs = Number(flags.get("timeout") ?? "4500");
  if (!Number.isSafeInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid --port");
  }
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 100 || timeoutMs > 30000) {
    throw new Error("Invalid --timeout");
  }
  const result = await probeSmtpBanner(host, port, timeoutMs);
  console.log(JSON.stringify(result, null, 2));
}

function runPlanDns(flags: Map<string, string>): void {
  const domain = (flags.get("domain") ?? "email.awai.network").trim().toLowerCase();
  const nodeId = (flags.get("node") ?? "mta-1").trim().toLowerCase();
  const ip4 = flags.get("ip4");
  const ip6 = flags.get("ip6");
  const selector = (flags.get("selector") ?? `s-${nodeId}`).trim().toLowerCase();
  const algRaw = flags.get("alg") ?? "rsa-sha256";
  const outPath = flags.get("generate-dkim-out");

  if (!ip4 && !ip6) {
    throw new Error("plan-dns requires --ip4 and/or --ip6");
  }
  if (algRaw !== "rsa-sha256" && algRaw !== "ed25519-sha256") {
    throw new Error("--alg must be rsa-sha256 or ed25519-sha256");
  }
  const alg: DkimAlgorithm = algRaw;
  const host = `${nodeId}.${domain}`;

  let dkimTxt = "v=DKIM1; k=rsa; h=sha256; p=<generate-with---generate-dkim-out>";
  let dkimKeyFileWritten: string | null = null;
  if (outPath) {
    const kp = alg === "rsa-sha256" ? generateRsaDkimKeypair(2048) : generateEd25519DkimKeypair();
    const privatePem = kp.privateKey.export({ type: "pkcs8", format: "pem" }).toString();
    writeFileSync(outPath, privatePem, { mode: 0o600, encoding: "utf8" });
    dkimTxt = formatDkimDnsRecord(alg, kp.publicKey);
    dkimKeyFileWritten = outPath;
  }

  const spfParts = ["v=spf1"];
  if (ip4) spfParts.push(`ip4:${ip4}`);
  if (ip6) spfParts.push(`ip6:${ip6}`);
  spfParts.push("~all");

  const records = [
    ...(ip4 ? [{ type: "A", name: host, content: ip4, ttl: 300 }] : []),
    ...(ip6 ? [{ type: "AAAA", name: host, content: ip6, ttl: 300 }] : []),
    { type: "PTR", name: ip4 ?? ip6 ?? "", content: `${host}.`, note: "Configure at VPS/ISP provider for FCrDNS" },
    { type: "TXT", name: `${selector}._domainkey.${domain}`, content: dkimTxt, ttl: 300 },
    { type: "TXT", name: `_spf-mta.${domain}`, content: spfParts.join(" "), ttl: 300 },
    {
      type: "TXT",
      name: `_dmarc.${domain}`,
      content: "v=DMARC1; p=none; adkim=r; aspf=r; pct=100; fo=1",
      ttl: 300,
      note: "Start p=none for 14d observation before quarantine/reject",
    },
  ];

  console.log(
    JSON.stringify(
      {
        schema: "awai.decentralized-mta.dns-plan.v1",
        nodeId,
        domain,
        heloHost: host,
        selector,
        alg,
        privateKeyWrittenTo: dkimKeyFileWritten,
        privateKeyMode: dkimKeyFileWritten ? "0600" : null,
        doNotTouch: [
          "awai.network MX 1 smtp.google.com.",
          "google._domainkey.awai.network",
          "openai-domain-verification / google-site-verification / stripe-verification",
        ],
        records,
      },
      null,
      2,
    ),
  );
}

function runValidatePool(flags: Map<string, string>): void {
  const configPath = flags.get("config");
  if (!configPath) throw new Error("validate-pool requires --config <path.json>");
  const parsed = JSON.parse(readFileSync(configPath, "utf8")) as unknown;
  const nodes = Array.isArray(parsed)
    ? (parsed as MailRelayNode[])
    : ((parsed as { nodes?: MailRelayNode[] }).nodes ?? []);

  const report = nodes.map((node) => {
    const validation = validateMailRelayNode(node);
    const eligible = validation.ok && isNodeDispatchEligible(node, node.maxPerMinute);
    const score = validation.ok ? scoreNodeForDispatch(node, node.maxPerMinute) : null;
    const blockers: string[] = [...validation.reasons];
    if (node.port25Status !== "open") blockers.push(`port25:${node.port25Status}`);
    if (node.ptrStatus !== "fcrdns-matched") blockers.push(`ptr:${node.ptrStatus}`);
    if (node.state !== "active") blockers.push(`state:${node.state}`);
    if (node.reputationTier === "blocked") blockers.push("reputation:blocked");
    return { nodeId: node.nodeId, valid: validation.ok, eligible, score, blockers };
  });
  report.sort((a, b) => (b.score ?? -9999) - (a.score ?? -9999) || a.nodeId.localeCompare(b.nodeId));
  console.log(
    JSON.stringify(
      {
        schema: "awai.decentralized-mta.pool-validation.v1",
        totalNodes: report.length,
        eligibleCount: report.filter((r) => r.eligible).length,
        nodes: report,
      },
      null,
      2,
    ),
  );
}

async function main(): Promise<void> {
  const rawArgs = process.argv.slice(2);
  const args = rawArgs[0] === "--" ? rawArgs.slice(1) : rawArgs;
  const [command, ...rest] = args;
  const flags = parseFlags(rest);
  if (command === "probe") {
    await runProbe(flags);
    return;
  }
  if (command === "plan-dns") {
    runPlanDns(flags);
    return;
  }
  if (command === "validate-pool") {
    runValidatePool(flags);
    return;
  }
  if (command === "design-decision") {
    console.log(JSON.stringify(DESIGN_DECISION_AWAI_5040, null, 2));
    return;
  }
  throw new Error(
    "Usage: cli <probe|plan-dns|validate-pool|design-decision> [flags]",
  );
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
});
