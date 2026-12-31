import { test } from "node:test";
import assert from "node:assert/strict";
import {
  generateEd25519Keypair,
  signOutboundJob,
  verifyOutboundJob,
} from "../src/auth.js";
import {
  DESIGN_DECISION_AWAI_5040,
  classifySmtpReply,
  isNodeDispatchEligible,
  scoreNodeForDispatch,
  validateMailRelayNode,
  type MailRelayNode,
  type UnsignedOutboundRelayJob,
} from "../src/ontology.js";

const NOW_MS = Date.parse("2026-12-31T13:55:00.000Z");
const OWNED_DOMAINS = new Set(["email.awai.network", "mail.itonami.cloud"]);

function makeRaw(from = "j@email.awai.network", to = "alice@example.com", extraHdr = ""): string {
  return [
    `From: ${from}`,
    `To: ${to}`,
    "Subject: Awai Decentralized SMTP Test",
    ...(extraHdr ? [extraHdr] : []),
    "Date: Thu, 31 Dec 2026 13:55:00 +0000",
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "",
    "Test message body.",
    "",
  ].join("\r\n");
}

function makeUnsigned(overrides: Partial<UnsignedOutboundRelayJob> = {}): UnsignedOutboundRelayJob {
  return {
    schema: "awai.decentralized-mta.job.v1",
    jobId: "job-awai-5040-001",
    signerId: "worker-primary",
    senderFrom: "j@email.awai.network",
    allowedDomain: "email.awai.network",
    recipients: ["alice@example.com"],
    rawRfc5322: makeRaw(),
    createdAt: new Date(NOW_MS).toISOString(),
    expiresAt: new Date(NOW_MS + 300_000).toISOString(),
    maxAttempts: 2,
    targetPolicy: "decentralized-pool-only",
    ...overrides,
  };
}

test("DESIGN_DECISION_AWAI_5040 records exact canonical policy scores and digest", () => {
  assert.equal(DESIGN_DECISION_AWAI_5040.criteriaSetId, "design-default@2026-12-18.2");
  assert.equal(DESIGN_DECISION_AWAI_5040.winner, "a-pure-ts-decentralized-mta");
  assert.equal(DESIGN_DECISION_AWAI_5040.totals["a-pure-ts-decentralized-mta"], 141);
  assert.equal(DESIGN_DECISION_AWAI_5040.totals["b-containerized-stalwart-postfix-fleet"], 102);
  assert.equal(DESIGN_DECISION_AWAI_5040.totals["c-single-gad-postfix-node"], 61);
  assert.equal(DESIGN_DECISION_AWAI_5040.requiresOwner, false);
  assert.equal(DESIGN_DECISION_AWAI_5040.grantsAuthority, false);
  assert.equal(
    DESIGN_DECISION_AWAI_5040.inputsDigest,
    "243180240dda402e320530314f21f48be618e241f9b3c8c8f0a078e69b2d7dc8",
  );
});

test("MailRelayNode validation, tier caps, OP25B exclusion, and deterministic scoring", () => {
  const kp1 = generateEd25519Keypair();
  const coldNode: MailRelayNode = {
    nodeId: "mta-1",
    region: "jp-tok",
    asnClass: "vps-static",
    ptrStatus: "fcrdns-matched",
    port25Status: "open",
    reputationTier: "cold",
    dkimSelector: "s-mta-1",
    dkimAlg: "rsa-sha256",
    ed25519PubKey: kp1.publicKeyB64url,
    maxPerMinute: 5,
    state: "active",
    heloHost: "mta-1.email.awai.network",
  };
  assert.deepEqual(validateMailRelayNode(coldNode), { ok: true, reasons: [] });
  assert.equal(isNodeDispatchEligible(coldNode, 5), true);
  assert.equal(isNodeDispatchEligible(coldNode, 0), false);

  const warmingNode: MailRelayNode = {
    ...coldNode,
    nodeId: "mta-2",
    reputationTier: "warming",
    maxPerMinute: 20,
  };
  assert.ok(scoreNodeForDispatch(warmingNode, 20) > scoreNodeForDispatch(coldNode, 5));

  // Exceeding cold-tier cap fails validation.
  assert.equal(validateMailRelayNode({ ...coldNode, maxPerMinute: 6 }).ok, false);
  // Blocked OP25B node is ineligible.
  assert.equal(
    isNodeDispatchEligible({ ...coldNode, port25Status: "blocked-op25b" }, 5),
    false,
  );
  // Quarantined node is ineligible.
  assert.equal(isNodeDispatchEligible({ ...coldNode, state: "quarantined" }, 5), false);
  // Insecure endpointUrl rejected.
  assert.equal(
    validateMailRelayNode({ ...coldNode, endpointUrl: "http://mta-1.example.com" }).ok,
    false,
  );
});

test("SMTP reply classification accurately detects delivered, deferred, reputation block, and bounce", () => {
  assert.equal(classifySmtpReply(250, "2.0.0", ["250 2.0.0 OK"]), "delivered");
  assert.equal(classifySmtpReply(451, "4.7.1", ["451 4.7.1 Greylisted"]), "deferred");
  assert.equal(classifySmtpReply(null, null, ["timeout"]), "deferred");
  assert.equal(
    classifySmtpReply(550, "5.7.1", ["550 5.7.1 Poor reputation"]),
    "blocked-reputation",
  );
  assert.equal(
    classifySmtpReply(550, null, ["550 Blocked by Spamhaus PBL"]),
    "blocked-reputation",
  );
  assert.equal(classifySmtpReply(550, "5.1.1", ["550 5.1.1 User unknown"]), "bounced");
});

test("verifyOutboundJob negative controls all fail closed", () => {
  const signer = generateEd25519Keypair();
  const attacker = generateEd25519Keypair();
  const authorizedSigners = new Map([["worker-primary", signer.publicKeyB64url]]);
  const replayLedger = new Set(["job-already-sent"]);
  const baseOpts = {
    authorizedSigners,
    ownedDomains: OWNED_DOMAINS,
    replayLedger,
    nowMs: NOW_MS,
  };

  const assertRejected = (candidate: unknown, expectedReason: string): void => {
    const res = verifyOutboundJob(candidate, baseOpts);
    assert.equal(res.ok, false, `expected ${expectedReason}`);
    assert.equal(res.reason, expectedReason);
  };

  // Valid baseline passes.
  const valid = signOutboundJob(makeUnsigned(), signer.privateKey);
  assert.equal(verifyOutboundJob(valid, baseOpts).ok, true);

  // 1. Unsigned job.
  assertRejected(makeUnsigned(), "missing-job-signature");

  // 2. Bad signature (signed by wrong key).
  const badSig = signOutboundJob(makeUnsigned(), attacker.privateKey);
  assertRejected(badSig, "invalid-job-signature");

  // 3. Unknown signerId.
  const unknownSigner = signOutboundJob(
    makeUnsigned({ signerId: "rogue-worker" }),
    attacker.privateKey,
  );
  assertRejected(unknownSigner, "unknown-signer");

  // 4. Expired job.
  const expired = signOutboundJob(
    makeUnsigned({
      createdAt: new Date(NOW_MS - 600_000).toISOString(),
      expiresAt: new Date(NOW_MS - 1_000).toISOString(),
    }),
    signer.privateKey,
  );
  assertRejected(expired, "job-expired");

  // 5. Excessive TTL (> 15 min).
  const longTtl = signOutboundJob(
    makeUnsigned({
      createdAt: new Date(NOW_MS).toISOString(),
      expiresAt: new Date(NOW_MS + 3_600_000).toISOString(),
    }),
    signer.privateKey,
  );
  assertRejected(longTtl, "invalid-job-ttl");

  // 6. Replayed jobId.
  const replayed = signOutboundJob(
    makeUnsigned({ jobId: "job-already-sent" }),
    signer.privateKey,
  );
  assertRejected(replayed, "replayed-job-id");

  // 7. Spoofed external MAIL FROM (open-relay attempt).
  const spoofSender = signOutboundJob(
    makeUnsigned({
      senderFrom: "ceo@gmail.com",
      rawRfc5322: makeRaw("ceo@gmail.com"),
    }),
    signer.privateKey,
  );
  assertRejected(spoofSender, "open-relay-sender-mismatch");

  // 8. Non-owned allowedDomain.
  const nonOwned = signOutboundJob(
    makeUnsigned({
      allowedDomain: "external.example",
      senderFrom: "a@external.example",
      rawRfc5322: makeRaw("a@external.example"),
    }),
    signer.privateKey,
  );
  assertRejected(nonOwned, "disallowed-sender-domain");

  // 9. From: header mismatch vs envelope senderFrom.
  const headerMismatch = signOutboundJob(
    makeUnsigned({
      senderFrom: "j@email.awai.network",
      rawRfc5322: makeRaw("other@email.awai.network"),
    }),
    signer.privateKey,
  );
  assertRejected(headerMismatch, "header-from-envelope-mismatch");

  // 10. CRLF header injection in recipient.
  const crlfRcpt = signOutboundJob(
    makeUnsigned({ recipients: ["alice@example.com\r\nBcc: evil@example.com"] }),
    signer.privateKey,
  );
  assertRejected(crlfRcpt, "invalid-recipient-address");

  // 11. Recipient overflow (> 10).
  const overflow = signOutboundJob(
    makeUnsigned({
      recipients: Array.from({ length: 11 }, (_, i) => `u${i}@example.com`),
    }),
    signer.privateKey,
  );
  assertRejected(overflow, "invalid-recipient-count");
});
