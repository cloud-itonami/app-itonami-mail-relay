import { test } from "node:test";
import assert from "node:assert/strict";
import net from "node:net";
import {
  generateEd25519Keypair,
  signOutboundJob,
  verifyDeliveryReceipt,
} from "../src/auth.js";
import { formatDkimDnsRecord, generateRsaDkimKeypair, verifyDkimSignature } from "../src/dkim.js";
import type { MailRelayNode, UnsignedOutboundRelayJob } from "../src/ontology.js";
import { DecentralizedMtaRouter, type NodeSecretKeys } from "../src/router.js";
import {
  generateLocalhostTlsFixture,
  startLoopbackMxServer,
} from "./tls-fixture.js";

const OWNED_DOMAINS = new Set(["email.awai.network", "mail.itonami.cloud"]);

function buildRaw(bodyExtra = "Hello over STARTTLS!"): string {
  return [
    "From: j@email.awai.network",
    "To: dest@loopback.test",
    "Subject: Loopback E2E Decentralized SMTP",
    "Date: Thu, 31 Dec 2026 13:55:00 +0000",
    "Message-ID: <e2e-1@email.awai.network>",
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "",
    bodyExtra,
    ".LeadingDotMustSurviveSmtp",
    "",
  ].join("\r\n");
}

function buildUnsignedJob(
  nowMs: number,
  jobId: string,
  overrides: Partial<UnsignedOutboundRelayJob> = {},
): UnsignedOutboundRelayJob {
  return {
    schema: "awai.decentralized-mta.job.v1",
    jobId,
    signerId: "worker-primary",
    senderFrom: "j@email.awai.network",
    allowedDomain: "email.awai.network",
    recipients: ["dest@loopback.test"],
    rawRfc5322: buildRaw(),
    createdAt: new Date(nowMs).toISOString(),
    expiresAt: new Date(nowMs + 300_000).toISOString(),
    maxAttempts: 2,
    targetPolicy: "decentralized-pool-only",
    ...overrides,
  };
}

function setupTwoNodePool() {
  const signer = generateEd25519Keypair();
  const node1Auth = generateEd25519Keypair();
  const node2Auth = generateEd25519Keypair();
  const node1Dkim = generateRsaDkimKeypair(2048);
  const node2Dkim = generateRsaDkimKeypair(2048);

  const node1: MailRelayNode = {
    nodeId: "mta-1",
    region: "jp-tok",
    asnClass: "vps-static",
    ptrStatus: "fcrdns-matched",
    port25Status: "open",
    reputationTier: "warming",
    dkimSelector: "s-mta-1",
    dkimAlg: "rsa-sha256",
    ed25519PubKey: node1Auth.publicKeyB64url,
    maxPerMinute: 20,
    state: "active",
    heloHost: "mta-1.email.awai.network",
  };
  const node2: MailRelayNode = {
    nodeId: "mta-2",
    region: "au-syd",
    asnClass: "vps-static",
    ptrStatus: "fcrdns-matched",
    port25Status: "open",
    reputationTier: "cold",
    dkimSelector: "s-mta-2",
    dkimAlg: "rsa-sha256",
    ed25519PubKey: node2Auth.publicKeyB64url,
    maxPerMinute: 2,
    state: "active",
    heloHost: "mta-2.email.awai.network",
  };

  const nodeKeys = new Map<string, NodeSecretKeys>([
    ["mta-1", { dkimPrivateKey: node1Dkim.privateKey, nodeEd25519PrivateKey: node1Auth.privateKey }],
    ["mta-2", { dkimPrivateKey: node2Dkim.privateKey, nodeEd25519PrivateKey: node2Auth.privateKey }],
  ]);

  return {
    signer,
    node1,
    node2,
    node1Auth,
    node2Auth,
    node1DnsTxt: formatDkimDnsRecord("rsa-sha256", node1Dkim.publicKey),
    node2DnsTxt: formatDkimDnsRecord("rsa-sha256", node2Dkim.publicKey),
    nodeKeys,
    authorizedSigners: new Map([["worker-primary", signer.publicKeyB64url]]),
  };
}

async function getUnusedLocalPort(): Promise<number> {
  const srv = net.createServer();
  await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", () => resolve()));
  const port = (srv.address() as net.AddressInfo).port;
  await new Promise<void>((resolve) => srv.close(() => resolve()));
  return port;
}

test("E2E 1: signed job -> DKIM -> real STARTTLS SMTP -> dot-unstuffed body verified + signed receipt", async () => {
  const tlsCert = generateLocalhostTlsFixture();
  const mx = await startLoopbackMxServer(tlsCert, "accept");
  const pool = setupTwoNodePool();
  const nowMs = Date.now();
  const router = new DecentralizedMtaRouter({
    nodes: [pool.node1, pool.node2],
    nodeKeys: pool.nodeKeys,
    authorizedSigners: pool.authorizedSigners,
    ownedDomains: OWNED_DOMAINS,
    tlsMode: "require-starttls",
    tlsRejectUnauthorized: true,
    tlsCa: tlsCert.certPem,
    now: () => nowMs,
  });

  try {
    const job = signOutboundJob(buildUnsignedJob(nowMs, "e2e-happy-001"), pool.signer.privateKey);
    const result = await router.dispatchSignedJob(job, {
      mxOverride: async () => [{ mxHost: mx.host, port: mx.port }],
    });

    assert.equal(result.ok, true);
    assert.equal(result.finalOutcome, "delivered");
    assert.equal(result.selectedNodeId, "mta-1");
    assert.equal(result.receipts.length, 1);

    const receipt = result.receipts[0]!;
    assert.equal(receipt.tlsNegotiated, true);
    assert.ok(receipt.tlsVersion && receipt.tlsVersion.startsWith("TLSv"));
    assert.equal(receipt.smtpCode, 250);
    assert.equal(receipt.outcome, "delivered");
    assert.equal(verifyDeliveryReceipt(receipt, pool.node1Auth.publicKeyB64url), true);

    const msgs = mx.getMessages();
    assert.equal(msgs.length, 1);
    assert.equal(msgs[0]!.tlsEncrypted, true);
    assert.ok(msgs[0]!.rawData.includes("\r\n.LeadingDotMustSurviveSmtp\r\n"));
    const dkimCheck = verifyDkimSignature(msgs[0]!.rawData, pool.node1DnsTxt);
    assert.deepEqual(dkimCheck, {
      ok: true,
      alg: "rsa-sha256",
      domain: "email.awai.network",
      selector: "s-mta-1",
    });
  } finally {
    await mx.close();
  }
});

test("E2E 2: Node 1 returns 451 greylisted (and ECONNREFUSED) -> automatic failover to Node 2", async () => {
  const tlsCert = generateLocalhostTlsFixture();
  const mx1 = await startLoopbackMxServer(tlsCert, "defer-451");
  const mx2 = await startLoopbackMxServer(tlsCert, "accept");
  const closedPort = await getUnusedLocalPort();
  const pool = setupTwoNodePool();
  const nowMs = Date.now();
  const router = new DecentralizedMtaRouter({
    nodes: [pool.node1, pool.node2],
    nodeKeys: pool.nodeKeys,
    authorizedSigners: pool.authorizedSigners,
    ownedDomains: OWNED_DOMAINS,
    tlsMode: "require-starttls",
    tlsRejectUnauthorized: true,
    tlsCa: tlsCert.certPem,
    now: () => nowMs,
  });

  try {
    // Sub-test A: 451 greylisted on Node 1 -> Node 2 delivers.
    const jobA = signOutboundJob(buildUnsignedJob(nowMs, "e2e-failover-451"), pool.signer.privateKey);
    const resA = await router.dispatchSignedJob(jobA, {
      mxOverride: async (_domain, node) =>
        node.nodeId === "mta-1"
          ? [{ mxHost: mx1.host, port: mx1.port }]
          : [{ mxHost: mx2.host, port: mx2.port }],
    });
    assert.equal(resA.ok, true);
    assert.equal(resA.selectedNodeId, "mta-2");
    assert.equal(resA.receipts.length, 2);
    assert.equal(resA.receipts[0]!.outcome, "deferred");
    assert.equal(resA.receipts[0]!.smtpCode, 451);
    assert.ok(resA.receipts[0]!.nextRetryAt !== null);
    assert.equal(resA.receipts[1]!.outcome, "delivered");
    const dkimA = verifyDkimSignature(mx2.getMessages()[0]!.rawData, pool.node2DnsTxt);
    assert.equal(dkimA.ok, true);
    assert.equal(dkimA.selector, "s-mta-2");

    // Sub-test B: connection refused on Node 1 -> Node 2 delivers.
    const jobB = signOutboundJob(buildUnsignedJob(nowMs, "e2e-failover-connref"), pool.signer.privateKey);
    const resB = await router.dispatchSignedJob(jobB, {
      mxOverride: async (_domain, node) =>
        node.nodeId === "mta-1"
          ? [{ mxHost: "localhost", port: closedPort }]
          : [{ mxHost: mx2.host, port: mx2.port }],
    });
    assert.equal(resB.ok, true);
    assert.equal(resB.selectedNodeId, "mta-2");
    assert.equal(resB.receipts[0]!.outcome, "deferred");
    assert.equal(resB.receipts[0]!.smtpCode, null);
    assert.equal(mx2.getMessages().length, 2);
  } finally {
    await mx1.close();
    await mx2.close();
  }
});

test("E2E 3: 550 5.7.1 reputation block quarantines Node 1 after threshold; next job routes to Node 2", async () => {
  const tlsCert = generateLocalhostTlsFixture();
  const mx1 = await startLoopbackMxServer(tlsCert, "reputation-550");
  const mx2 = await startLoopbackMxServer(tlsCert, "accept");
  const pool = setupTwoNodePool();
  const nowMs = Date.now();
  const router = new DecentralizedMtaRouter({
    nodes: [pool.node1, pool.node2],
    nodeKeys: pool.nodeKeys,
    authorizedSigners: pool.authorizedSigners,
    ownedDomains: OWNED_DOMAINS,
    reputationQuarantineThreshold: 2,
    tlsMode: "require-starttls",
    tlsRejectUnauthorized: true,
    tlsCa: tlsCert.certPem,
    now: () => nowMs,
  });

  try {
    const mxOverride = async (_domain: string, node: MailRelayNode) =>
      node.nodeId === "mta-1"
        ? [{ mxHost: mx1.host, port: mx1.port }]
        : [{ mxHost: mx2.host, port: mx2.port }];

    // Block #1 -> consecutiveReputationBlocks = 1, still active.
    const r1 = await router.dispatchSignedJob(
      signOutboundJob(buildUnsignedJob(nowMs, "e2e-rep-001"), pool.signer.privateKey),
      { mxOverride },
    );
    assert.equal(r1.ok, false);
    assert.equal(r1.finalOutcome, "blocked-reputation");
    assert.equal(r1.receipts[0]!.smtpCode, 550);
    assert.equal(r1.receipts[0]!.enhancedCode, "5.7.1");
    assert.equal(router.getNode("mta-1")?.consecutiveReputationBlocks, 1);
    assert.equal(router.getNode("mta-1")?.state, "active");

    // Block #2 -> consecutiveReputationBlocks = 2 -> quarantined & blocked!
    const r2 = await router.dispatchSignedJob(
      signOutboundJob(buildUnsignedJob(nowMs, "e2e-rep-002"), pool.signer.privateKey),
      { mxOverride },
    );
    assert.equal(r2.ok, false);
    assert.equal(r2.finalOutcome, "blocked-reputation");
    assert.equal(router.getNode("mta-1")?.state, "quarantined");
    assert.equal(router.getNode("mta-1")?.reputationTier, "blocked");

    // Job #3 skips quarantined Node 1 and delivers cleanly via Node 2.
    const r3 = await router.dispatchSignedJob(
      signOutboundJob(buildUnsignedJob(nowMs, "e2e-rep-003"), pool.signer.privateKey),
      { mxOverride },
    );
    assert.equal(r3.ok, true);
    assert.equal(r3.selectedNodeId, "mta-2");
    assert.equal(mx2.getMessages().length, 1);
  } finally {
    await mx1.close();
    await mx2.close();
  }
});

test("E2E 4: missing STARTTLS fails closed, negative controls never touch SMTP, and rate limit enforced", async () => {
  const tlsCert = generateLocalhostTlsFixture();
  const mx = await startLoopbackMxServer(tlsCert, "no-starttls");
  const pool = setupTwoNodePool();
  const attacker = generateEd25519Keypair();
  const nowMs = Date.now();
  const router = new DecentralizedMtaRouter({
    nodes: [{ ...pool.node1, maxPerMinute: 1 }],
    nodeKeys: pool.nodeKeys,
    authorizedSigners: pool.authorizedSigners,
    ownedDomains: OWNED_DOMAINS,
    tlsMode: "require-starttls",
    tlsRejectUnauthorized: true,
    tlsCa: tlsCert.certPem,
    now: () => nowMs,
  });

  try {
    const mxOverride = async () => [{ mxHost: mx.host, port: mx.port }];

    // Zero-SMTP negative controls before any valid job runs.
    const invalidJobs: unknown[] = [
      buildUnsignedJob(nowMs, "neg-unsigned"),
      signOutboundJob(buildUnsignedJob(nowMs, "neg-bad-sig"), attacker.privateKey),
      signOutboundJob(
        buildUnsignedJob(nowMs, "neg-expired", {
          createdAt: new Date(nowMs - 600_000).toISOString(),
          expiresAt: new Date(nowMs - 1_000).toISOString(),
        }),
        pool.signer.privateKey,
      ),
      signOutboundJob(
        buildUnsignedJob(nowMs, "neg-open-relay", {
          senderFrom: "spoof@external.example",
          rawRfc5322: buildRaw().replace("j@email.awai.network", "spoof@external.example"),
        }),
        pool.signer.privateKey,
      ),
      signOutboundJob(
        buildUnsignedJob(nowMs, "neg-crlf", {
          recipients: ["dest@loopback.test\r\nRCPT TO:<evil@example.com>"],
        }),
        pool.signer.privateKey,
      ),
    ];
    for (const badJob of invalidJobs) {
      const res = await router.dispatchSignedJob(badJob, { mxOverride });
      assert.equal(res.ok, false);
      assert.equal(res.finalOutcome, "rejected-policy");
    }
    assert.equal(mx.getConnectionCount(), 0);

    // Valid job against no-STARTTLS server fails closed with ZERO MAIL FROM sent.
    const tlsFailJob = signOutboundJob(
      buildUnsignedJob(nowMs, "neg-no-starttls", { maxAttempts: 1 }),
      pool.signer.privateKey,
    );
    const tlsRes = await router.dispatchSignedJob(tlsFailJob, { mxOverride });
    assert.equal(tlsRes.ok, false);
    assert.equal(tlsRes.receipts[0]!.tlsNegotiated, false);
    assert.equal(mx.getConnectionCount(), 1);
    assert.equal(mx.getMailFromCount(), 0);

    // Replay of admitted jobId rejected with zero new SMTP connections.
    const replayRes = await router.dispatchSignedJob(tlsFailJob, { mxOverride });
    assert.equal(replayRes.ok, false);
    assert.equal(replayRes.finalOutcome, "rejected-policy");
    assert.equal(replayRes.reason, "replayed-job-id");
    assert.equal(mx.getConnectionCount(), 1);

    // Rate limit exceeded (maxPerMinute: 1 already consumed) -> zero new SMTP connections.
    const rateRes = await router.dispatchSignedJob(
      signOutboundJob(buildUnsignedJob(nowMs, "neg-rate-limit"), pool.signer.privateKey),
      { mxOverride },
    );
    assert.equal(rateRes.ok, false);
    assert.equal(rateRes.reason, "rate-limit-exceeded");
    assert.equal(mx.getConnectionCount(), 1);
  } finally {
    await mx.close();
  }
});
