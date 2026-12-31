/**
 * Multi-node decentralized outbound SMTP router, DKIM signing dispatcher,
 * exponential-backoff failover engine, and reputation quarantine controller.
 *
 * Private DKIM / Ed25519 keys live in a dedicated in-memory key store separate
 * from public `MailRelayNode` metadata (`ADR-0093`).
 */

import type { KeyObject } from "node:crypto";
import { buildSignedReceipt, verifyOutboundJob } from "./auth.js";
import { signDkim } from "./dkim.js";
import {
  DEFAULT_MAX_MESSAGE_BYTES,
  classifySmtpReply,
  isNodeDispatchEligible,
  sanitizeDsnSummary,
  scoreNodeForDispatch,
  validateMailRelayNode,
  type DeliveryOutcome,
  type DeliveryReceipt,
  type MailRelayNode,
} from "./ontology.js";
import {
  resolveMxHosts,
  sendViaSmtp,
  type SmtpSendOptions,
  type SmtpSendResult,
  type TlsMode,
} from "./smtp-client.js";

export interface NodeSecretKeys {
  dkimPrivateKey: KeyObject;
  nodeEd25519PrivateKey?: KeyObject;
}

export interface MxTarget {
  mxHost: string;
  port: number;
}

export interface DecentralizedMtaRouterOptions {
  nodes: readonly MailRelayNode[];
  nodeKeys: ReadonlyMap<string, NodeSecretKeys>;
  authorizedSigners: ReadonlyMap<string, string>;
  ownedDomains: ReadonlySet<string>;
  maxMessageBytes?: number;
  reputationQuarantineThreshold?: number;
  tlsMode?: TlsMode;
  tlsRejectUnauthorized?: boolean;
  tlsCa?: string | Buffer;
  connectTimeoutMs?: number;
  commandTimeoutMs?: number;
  mxResolver?: (domain: string, node: MailRelayNode) => Promise<MxTarget[]>;
  smtpTransport?: (opts: SmtpSendOptions, node: MailRelayNode) => Promise<SmtpSendResult>;
  now?: () => number;
}

export interface DispatchOptions {
  /** Override MX resolution (e.g., loopback E2E test servers per nodeId). */
  mxOverride?: (domain: string, node: MailRelayNode) => Promise<MxTarget[]>;
  /**
   * Default `false`: reputation blocks stop immediately so blocks surface
   * honestly and never spread spam complaints across additional IPs.
   */
  failoverOnReputationBlock?: boolean;
}

export interface DispatchResult {
  ok: boolean;
  finalOutcome: DeliveryOutcome;
  reason?: string;
  selectedNodeId: string | null;
  receipts: DeliveryReceipt[];
}

const RATE_WINDOW_MS = 60_000;
const BASE_RETRY_BACKOFF_MS = 60_000;

export class DecentralizedMtaRouter {
  private readonly nodes = new Map<string, MailRelayNode>();
  private readonly nodeKeys: ReadonlyMap<string, NodeSecretKeys>;
  private readonly authorizedSigners: ReadonlyMap<string, string>;
  private readonly ownedDomains: ReadonlySet<string>;
  private readonly maxMessageBytes: number;
  private readonly reputationQuarantineThreshold: number;
  private readonly tlsMode: TlsMode;
  private readonly tlsRejectUnauthorized: boolean;
  private readonly tlsCa: string | Buffer | undefined;
  private readonly connectTimeoutMs: number;
  private readonly commandTimeoutMs: number;
  private readonly mxResolver: (domain: string, node: MailRelayNode) => Promise<MxTarget[]>;
  private readonly smtpTransport: (
    opts: SmtpSendOptions,
    node: MailRelayNode,
  ) => Promise<SmtpSendResult>;
  private readonly now: () => number;

  private readonly replayLedger = new Set<string>();
  private readonly sendTimestamps = new Map<string, number[]>();

  constructor(opts: DecentralizedMtaRouterOptions) {
    this.nodeKeys = opts.nodeKeys;
    this.authorizedSigners = opts.authorizedSigners;
    this.ownedDomains = new Set(
      [...opts.ownedDomains].map((d) => d.trim().toLowerCase()).filter((d) => d.length > 0),
    );
    this.maxMessageBytes = opts.maxMessageBytes ?? DEFAULT_MAX_MESSAGE_BYTES;
    this.reputationQuarantineThreshold = opts.reputationQuarantineThreshold ?? 2;
    this.tlsMode = opts.tlsMode ?? "require-starttls";
    this.tlsRejectUnauthorized = opts.tlsRejectUnauthorized ?? true;
    this.tlsCa = opts.tlsCa;
    this.connectTimeoutMs = opts.connectTimeoutMs ?? 5000;
    this.commandTimeoutMs = opts.commandTimeoutMs ?? 8000;
    this.mxResolver =
      opts.mxResolver ??
      (async (domain: string) => {
        const hosts = await resolveMxHosts(domain);
        return hosts.map((mxHost) => ({ mxHost, port: 25 }));
      });
    this.smtpTransport = opts.smtpTransport ?? ((sendOpts) => sendViaSmtp(sendOpts));
    this.now = opts.now ?? (() => Date.now());

    for (const node of opts.nodes) {
      const valid = validateMailRelayNode(node);
      if (!valid.ok) {
        throw new Error(
          `decentralized-mta: invalid node '${node.nodeId}': ${valid.reasons.join(",")}`,
        );
      }
      if (this.nodes.has(node.nodeId)) {
        throw new Error(`decentralized-mta: duplicate nodeId '${node.nodeId}'`);
      }
      if (!this.nodeKeys.has(node.nodeId)) {
        throw new Error(`decentralized-mta: missing secret keys for node '${node.nodeId}'`);
      }
      this.nodes.set(node.nodeId, {
        ...node,
        consecutiveReputationBlocks: node.consecutiveReputationBlocks ?? 0,
      });
    }
  }

  private remainingInWindow(node: MailRelayNode, nowMs: number): number {
    const existing = this.sendTimestamps.get(node.nodeId) ?? [];
    const fresh = existing.filter((ts) => nowMs - ts < RATE_WINDOW_MS);
    this.sendTimestamps.set(node.nodeId, fresh);
    return Math.max(0, node.maxPerMinute - fresh.length);
  }

  private recordAttemptTimestamp(nodeId: string, nowMs: number): void {
    const existing = this.sendTimestamps.get(nodeId) ?? [];
    const fresh = existing.filter((ts) => nowMs - ts < RATE_WINDOW_MS);
    fresh.push(nowMs);
    this.sendTimestamps.set(nodeId, fresh);
  }

  private selectNextEligibleNode(
    excluded: ReadonlySet<string>,
    nowMs: number,
  ): { node: MailRelayNode; remaining: number } | null {
    const candidates: Array<{ node: MailRelayNode; remaining: number; score: number }> = [];
    for (const node of this.nodes.values()) {
      if (excluded.has(node.nodeId)) continue;
      const remaining = this.remainingInWindow(node, nowMs);
      if (!isNodeDispatchEligible(node, remaining)) continue;
      candidates.push({
        node,
        remaining,
        score: scoreNodeForDispatch(node, remaining),
      });
    }
    if (candidates.length === 0) return null;
    candidates.sort(
      (a, b) => b.score - a.score || a.node.nodeId.localeCompare(b.node.nodeId),
    );
    return { node: candidates[0]!.node, remaining: candidates[0]!.remaining };
  }

  private hasActiveOpenNodeIgnoringRate(excluded: ReadonlySet<string>): boolean {
    for (const node of this.nodes.values()) {
      if (excluded.has(node.nodeId)) continue;
      if (
        node.state === "active" &&
        node.port25Status === "open" &&
        node.reputationTier !== "blocked" &&
        node.maxPerMinute > 0
      ) {
        return true;
      }
    }
    return false;
  }

  listNodes(): MailRelayNode[] {
    return [...this.nodes.values()].map((n) => ({ ...n }));
  }

  getNode(nodeId: string): MailRelayNode | null {
    const found = this.nodes.get(nodeId);
    return found ? { ...found } : null;
  }

  getReplayLedgerSize(): number {
    return this.replayLedger.size;
  }

  async dispatchSignedJob(
    rawJob: unknown,
    dispatchOpts?: DispatchOptions,
  ): Promise<DispatchResult> {
    const nowMs = this.now();
    const verified = verifyOutboundJob(rawJob, {
      authorizedSigners: this.authorizedSigners,
      ownedDomains: this.ownedDomains,
      replayLedger: this.replayLedger,
      nowMs,
      maxMessageBytes: this.maxMessageBytes,
    });

    if (!verified.ok) {
      const maybeJob =
        rawJob && typeof rawJob === "object" && !Array.isArray(rawJob)
          ? (rawJob as { jobId?: unknown; recipients?: unknown })
          : {};
      const jobId =
        typeof maybeJob.jobId === "string" ? maybeJob.jobId.slice(0, 128) : "unknown";
      const firstRcpt =
        Array.isArray(maybeJob.recipients) && typeof maybeJob.recipients[0] === "string"
          ? sanitizeDsnSummary(maybeJob.recipients[0])
          : "unknown";
      const atIdx = firstRcpt.lastIndexOf("@");
      const recipientDomain = atIdx >= 0 ? firstRcpt.slice(atIdx + 1) : "unknown";
      const receipt = buildSignedReceipt(
        {
          schema: "awai.decentralized-mta.receipt.v1",
          nodeId: "router-policy-gate",
          jobId,
          recipient: firstRcpt,
          recipientDomain,
          mxHost: null,
          tlsNegotiated: false,
          tlsVersion: null,
          smtpCode: null,
          enhancedCode: "5.7.1",
          outcome: "rejected-policy",
          nextRetryAt: null,
          dsnSummary: sanitizeDsnSummary(`rejected-policy: ${verified.reason}`),
          attempt: 0,
          recordedAt: new Date(nowMs).toISOString(),
        },
        null,
      );
      return {
        ok: false,
        finalOutcome: "rejected-policy",
        reason: verified.reason,
        selectedNodeId: null,
        receipts: [receipt],
      };
    }

    const { job, sender, recipients } = verified;
    // Record jobId in replay ledger immediately upon admission to prevent duplicate sends.
    this.replayLedger.add(job.jobId);

    const primaryDomain = recipients[0]!.domain;
    const allSameDomain = recipients.every((r) => r.domain === primaryDomain);
    if (!allSameDomain) {
      const receipt = buildSignedReceipt(
        {
          schema: "awai.decentralized-mta.receipt.v1",
          nodeId: "router-policy-gate",
          jobId: job.jobId,
          recipient: recipients[0]!.normalized,
          recipientDomain: primaryDomain,
          mxHost: null,
          tlsNegotiated: false,
          tlsVersion: null,
          smtpCode: null,
          enhancedCode: "5.1.2",
          outcome: "rejected-policy",
          nextRetryAt: null,
          dsnSummary: "multi-domain-batch-must-be-split-per-mx",
          attempt: 0,
          recordedAt: new Date(nowMs).toISOString(),
        },
        null,
      );
      return {
        ok: false,
        finalOutcome: "rejected-policy",
        reason: "multi-domain-batch-must-be-split-per-mx",
        selectedNodeId: null,
        receipts: [receipt],
      };
    }

    const triedNodes = new Set<string>();
    const receipts: DeliveryReceipt[] = [];
    const resolveMxFn = dispatchOpts?.mxOverride ?? this.mxResolver;
    const failoverOnRep = dispatchOpts?.failoverOnReputationBlock === true;

    for (let attempt = 1; attempt <= job.maxAttempts; attempt++) {
      const attemptNowMs = this.now();
      const picked = this.selectNextEligibleNode(triedNodes, attemptNowMs);
      if (!picked) {
        const rateLimited = this.hasActiveOpenNodeIgnoringRate(triedNodes);
        const reason = rateLimited ? "rate-limit-exceeded" : "no-eligible-mta-node";
        const outcome: DeliveryOutcome =
          receipts.length > 0 ? receipts[receipts.length - 1]!.outcome : "deferred";
        if (receipts.length === 0) {
          receipts.push(
            buildSignedReceipt(
              {
                schema: "awai.decentralized-mta.receipt.v1",
                nodeId: "router-pool",
                jobId: job.jobId,
                recipient: recipients[0]!.normalized,
                recipientDomain: primaryDomain,
                mxHost: null,
                tlsNegotiated: false,
                tlsVersion: null,
                smtpCode: null,
                enhancedCode: rateLimited ? "4.7.0" : "4.4.1",
                outcome: "deferred",
                nextRetryAt: new Date(attemptNowMs + BASE_RETRY_BACKOFF_MS).toISOString(),
                dsnSummary: reason,
                attempt,
                recordedAt: new Date(attemptNowMs).toISOString(),
              },
              null,
            ),
          );
        }
        return {
          ok: false,
          finalOutcome: outcome,
          reason,
          selectedNodeId: null,
          receipts,
        };
      }

      const node = picked.node;
      const keys = this.nodeKeys.get(node.nodeId)!;
      triedNodes.add(node.nodeId);
      this.recordAttemptTimestamp(node.nodeId, attemptNowMs);

      let mxTargets: MxTarget[];
      try {
        mxTargets = await resolveMxFn(primaryDomain, { ...node });
      } catch (err) {
        receipts.push(
          buildSignedReceipt(
            {
              schema: "awai.decentralized-mta.receipt.v1",
              nodeId: node.nodeId,
              jobId: job.jobId,
              recipient: recipients[0]!.normalized,
              recipientDomain: primaryDomain,
              mxHost: null,
              tlsNegotiated: false,
              tlsVersion: null,
              smtpCode: null,
              enhancedCode: "4.4.4",
              outcome: "deferred",
              nextRetryAt: new Date(
                attemptNowMs + BASE_RETRY_BACKOFF_MS * 2 ** (attempt - 1),
              ).toISOString(),
              dsnSummary: sanitizeDsnSummary(
                `mx-lookup-failed: ${err instanceof Error ? err.message : "unknown"}`,
              ),
              attempt,
              recordedAt: new Date(attemptNowMs).toISOString(),
            },
            keys.nodeEd25519PrivateKey ?? null,
          ),
        );
        continue;
      }

      if (mxTargets.length === 0) {
        receipts.push(
          buildSignedReceipt(
            {
              schema: "awai.decentralized-mta.receipt.v1",
              nodeId: node.nodeId,
              jobId: job.jobId,
              recipient: recipients[0]!.normalized,
              recipientDomain: primaryDomain,
              mxHost: null,
              tlsNegotiated: false,
              tlsVersion: null,
              smtpCode: null,
              enhancedCode: "4.4.4",
              outcome: "deferred",
              nextRetryAt: new Date(
                attemptNowMs + BASE_RETRY_BACKOFF_MS * 2 ** (attempt - 1),
              ).toISOString(),
              dsnSummary: "no-mx-records-found",
              attempt,
              recordedAt: new Date(attemptNowMs).toISOString(),
            },
            keys.nodeEd25519PrivateKey ?? null,
          ),
        );
        continue;
      }

      const dkimSigned = signDkim({
        rawRfc5322: job.rawRfc5322,
        domain: sender.domain,
        selector: node.dkimSelector,
        alg: node.dkimAlg,
        privateKey: keys.dkimPrivateKey,
        timestampSec: Math.floor(attemptNowMs / 1000),
      });

      const target = mxTargets[0]!;
      const smtpResult = await this.smtpTransport(
        {
          mxHost: target.mxHost,
          port: target.port,
          heloHost: node.heloHost,
          senderFrom: sender.normalized,
          recipients: recipients.map((r) => r.normalized),
          rawRfc5322: dkimSigned,
          tlsMode: this.tlsMode,
          tlsRejectUnauthorized: this.tlsRejectUnauthorized,
          tlsCa: this.tlsCa,
          connectTimeoutMs: this.connectTimeoutMs,
          commandTimeoutMs: this.commandTimeoutMs,
        },
        { ...node },
      );

      const outcome = classifySmtpReply(
        smtpResult.smtpCode,
        smtpResult.enhancedCode,
        smtpResult.lines,
      );
      const nextRetryAt =
        outcome === "deferred"
          ? new Date(attemptNowMs + BASE_RETRY_BACKOFF_MS * 2 ** (attempt - 1)).toISOString()
          : null;

      receipts.push(
        buildSignedReceipt(
          {
            schema: "awai.decentralized-mta.receipt.v1",
            nodeId: node.nodeId,
            jobId: job.jobId,
            recipient: recipients[0]!.normalized,
            recipientDomain: primaryDomain,
            mxHost: target.mxHost,
            tlsNegotiated: smtpResult.tlsNegotiated,
            tlsVersion: smtpResult.tlsVersion,
            smtpCode: smtpResult.smtpCode,
            enhancedCode: smtpResult.enhancedCode,
            outcome,
            nextRetryAt,
            dsnSummary: smtpResult.dsnSummary,
            attempt,
            recordedAt: new Date(attemptNowMs).toISOString(),
          },
          keys.nodeEd25519PrivateKey ?? null,
        ),
      );

      if (outcome === "delivered") {
        node.consecutiveReputationBlocks = 0;
        return {
          ok: true,
          finalOutcome: "delivered",
          selectedNodeId: node.nodeId,
          receipts,
        };
      }

      if (outcome === "blocked-reputation") {
        node.consecutiveReputationBlocks = (node.consecutiveReputationBlocks ?? 0) + 1;
        if (node.consecutiveReputationBlocks >= this.reputationQuarantineThreshold) {
          node.state = "quarantined";
          node.reputationTier = "blocked";
        }
        if (!failoverOnRep) {
          return {
            ok: false,
            finalOutcome: "blocked-reputation",
            reason: smtpResult.dsnSummary,
            selectedNodeId: node.nodeId,
            receipts,
          };
        }
        continue;
      }

      if (outcome === "bounced") {
        return {
          ok: false,
          finalOutcome: "bounced",
          reason: smtpResult.dsnSummary,
          selectedNodeId: node.nodeId,
          receipts,
        };
      }
      // outcome === "deferred": automatically fail over to next eligible node.
    }

    const lastOutcome =
      receipts.length > 0 ? receipts[receipts.length - 1]!.outcome : "deferred";
    return {
      ok: false,
      finalOutcome: lastOutcome,
      reason: "max-attempts-exhausted",
      selectedNodeId: null,
      receipts,
    };
  }
}
