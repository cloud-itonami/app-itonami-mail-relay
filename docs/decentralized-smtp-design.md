# Decentralized Self-Hosted Outbound SMTP Design (`AWAI-5040` / `item:1761`)

> **Owner Directive (2026-12-31 23:45 JST, `item:1698` #1 / `item:1761`)**
> 「1 は信頼度が低くても自前のメールサーバーを分散型で用意する」

This document specifies Awai's decentralized, self-hosted outbound SMTP relay (`decentralized-mta/`) independent of third-party SMTP SaaS (`Resend`, `SES`). Low initial IP reputation and cold-start spam-folder placement are explicitly accepted by the owner in exchange for sovereignty, multi-node resilience, honest reputation telemetry, and strict security.

> **E2E Boundary Notice (`AWAI-4011`)**
> - **Internal Awai-to-Awai (`Mode A`)**: client-sealed `X25519 + HKDF-SHA256 + AES-256-GCM` ciphertext only (`zeroAccess: true`).
> - **External outbound SMTP (`Mode B` — including this decentralized self-hosted pool)**: **NOT end-to-end encrypted.** Mail transits `STARTTLS` in transit when supported by the receiving MX and is processed in plaintext by SMTP servers.

> **Alignment**
> - `AWAI-328`: Tayori (`app-itonami-tayori`) SMTP/P2P boundary — this package implements the external SMTP protocol transport only (`app-itonami-mail-relay` scope).
> - `AWAI-4008`: Zero open relay, strict authentication, mandatory `STARTTLS` (`tlsMode: "require-starttls"` default).
> - `AWAI-4009`: Per-node SPF/DKIM/DMARC, forward-confirmed reverse DNS (`FCrDNS`), live port-25 measurement, warm-up schedule.
> - `ADR-0093` / `ADR-2608130100`: Zero secret leakage, no private keys or residential IPs in git, no silent unreviewed fallback between providers.

---

## 1. Read-Only Infrastructure Probe Findings (2026-12-31)

Strictly read-only TCP banner checks (`connect` -> read `220` -> `QUIT`; zero `EHLO`, zero `MAIL FROM`, zero `RCPT TO`, zero email submitted). Exact residential IPv4 addresses and host-specific ISP PTR labels are intentionally redacted per `ADR-0093`.

| Host | Network / ASN Class | IPv6 | PTR / FCrDNS | TCP/25 (`smtp.google.com`, `route1.mx.cloudflare.net`) | TCP/587 (`smtp.gmail.com`) | Installed MTA | Direct-MX Outbound Verdict |
|---|---|---|---|---|---|---|---|
| `gad` (bare-metal KVM, JP) | Residential fiber (`AS2527`, Sony Network Communications) | None | Generic ISP pool (`*.ap.nuro.jp`), ISP-controlled (non-customizable) | **Blocked (OP25B)** — `TIMEOUT` (4.5s) to both | Open (`220 smtp.gmail.com ESMTP`) | None (`postfix`, `stalwart`, `exim4`, `sendmail` absent; no 25/465/587 listeners) | **Not eligible** (`port25Status: "blocked-op25b"`) |
| Lab LAN Mac minis (`jacob`, `dan`, `benjamin`, `issachar`, `judah`, `levi`) | Shares `AS2527` residential fiber uplink (`192.168.1.x`) | None | Same generic ISP pool (`*.ap.nuro.jp`) | Same ISP OP25B boundary | N/A | N/A | **Not eligible** |
| `21mbp` (local thin-controller, AU) | Static SOHO ISP (`AS45780`, Broadband Solutions) | None | Generic ISP PTR (`*.static.broadbandsolutions.com.au`), FCrDNS mismatch | **Open** (`220 mx.google.com ESMTP` 847ms; `220 mx.cloudflare.net` 542ms) | Open (`220 smtp.gmail.com ESMTP`) | None | **Not suitable for 24/7 production** (`AWAI-4571` thin-controller only; generic non-customizable PTR) |

### What Unlocks Live Direct Port-25 Egress (`Node #1`, `Node #2`)

1. Provision **at least 2 independent static-IPv4 (+ optional IPv6) VPS or colocation hosts** in distinct ASNs/regions with:
   - Outbound TCP port `25` explicitly unblocked by provider support.
   - Operator-configurable `PTR` matching forward `A`/`AAAA` (`mta-1.email.awai.network.` -> `FCrDNS` matched).
   - Minimum `512 MiB - 1 GiB` RAM (Node 22+ only; no container runtime or Postfix daemon required).
   - Alternatively, use those VPS hosts as WireGuard exit endpoints fronting `gad` (preserving compute on `gad` while routing port-25 egress cleanly through the dedicated static IP + custom PTR).
2. Procuring paid VPS hosts involves real money / external contracts and is therefore isolated as **`requiresOwner: true`**.

---

## 2. Canonical `DesignDecision` (`awai-5040.decentralized-outbound-smtp`)

Scored using canonical policy `design-default@2026-12-18.2` (`west-manifest/docs/process-cycle/ontology/design-decision-policy.mts`, assessment-only, zero agent-modified weights).

| Option | Verified Goal Throughput (w=4) | Reversibility (w=3) | Canonical Source Alignment (w=3) | Impact Containment (w=2) | Operational Simplicity (w=1) | Cost Performance (w=3) | Weighted Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| **A. `a-pure-ts-decentralized-mta`** — Pure TypeScript decentralized outbound MTA (`decentralized-mta/`) with Ed25519 job auth, direct-MX SMTP+`STARTTLS`, per-node RFC 6376/8463 DKIM, multi-node failover/quarantine | **9** (36) | **9** (27) | **9** (27) | **9** (18) | **9** (9) | **8** (24) | **141** |
| **B. `b-containerized-stalwart-postfix-fleet`** — Containerized Stalwart/Postfix fleet orchestrated via OSDK/`AgentSandboxContainer` + custom signed bridge | 6 (24) | 7 (21) | 6 (18) | 7 (14) | 4 (4) | 7 (21) | 102 |
| **C. `c-single-gad-postfix-node`** — Single `gad` host Postfix node (non-decentralized baseline) | 2 (8) | 5 (15) | 3 (9) | 4 (8) | 6 (6) | 5 (15) | 61 |

- **Winner**: `a-pure-ts-decentralized-mta` (**141** vs 102 vs 61)
- **Outcome**: `agent-executes` (`requiresOwner: false` for MVP code/tests/PR; `requiresOwner: true` remains isolated for paid VPS procurement)
- **`inputsDigest`**: `243180240dda402e320530314f21f48be618e241f9b3c8c8f0a078e69b2d7dc8`
- **Evaluated at**: `2026-12-31T13:50:00.000Z`

Key rationale:
- Option A has zero daemon/container dependencies, executes full loopback ESMTP+`STARTTLS`+DKIM+failover+quarantine E2E in CI in under 2 seconds, stays 100% inside typed `.ts` (`zero .sh/.mjs`), and runs cleanly on minimal VPS nodes (`$0` SaaS fees).
- Option B adds TOML/Postfix daemon config drift, stateful spool volumes, and a wider open-relay misconfiguration surface.
- Option C is empirically blocked by `AS2527` OP25B on `gad` and violates the owner's decentralization directive.

---

## 3. Architecture & Typed Ontology Contract (`decentralized-mta/src/ontology.ts`)

```text
inbound-worker (relay.itonami.cloud)
  └─ Mode A (internal): X25519 sealed R2 (zeroAccess: true, unchanged)
  └─ Mode B (external, explicit provider="decentralizedRelay" or default once configured):
       Ed25519-signed awai.decentralized-mta.job.v1 over HTTPS (fail-closed if unset)
         └─ DecentralizedMtaRouter (replay ledger + zero-open-relay admission + node scorer)
              ├─ Node mta-1 (jp-tok, s-mta-1 DKIM, maxPerMinute cap, STARTTLS required)
              ├─ Node mta-2 (au-syd, s-mta-2 DKIM, failover target on 4xx / conn error)
              └─ Node mta-N ... (auto-quarantined on repeated 550 5.7.1 reputation blocks)
                   └─ Direct MX TCP/25 + STARTTLS (dot-stuffed RFC 5322, signed DeliveryReceipt)
```

### Core Ontology Types

| Object | Key Fields | Fail-Closed Invariants |
|---|---|---|
| `MailRelayNode` | `nodeId`, `region`, `asnClass`, `ptrStatus`, `port25Status`, `reputationTier` (`cold \| warming \| trusted \| blocked`), `dkimSelector`, `dkimAlg` (`rsa-sha256 \| ed25519-sha256`), `ed25519PubKey`, `maxPerMinute`, `state` (`active \| draining \| paused \| quarantined`), `heloHost`, `endpointUrl?`, `consecutiveReputationBlocks?` | Tier rate caps enforced (`cold <= 5`, `warming <= 20`, `trusted <= 120`, `blocked === 0`). Only `active` + `open` port-25 + non-`blocked` + headroom > 0 nodes are dispatch-eligible. `endpointUrl` must be `https://`. Zero private keys in node metadata. |
| `OutboundRelayJob` | `schema: "awai.decentralized-mta.job.v1"`, `jobId`, `signerId`, `senderFrom`, `allowedDomain`, `recipients`, `rawRfc5322`, `createdAt`, `expiresAt`, `maxAttempts`, `targetPolicy`, `signature: { alg: "ed25519", keyId, sig }` | Authorized signer key verified via Ed25519; TTL `<= 15 min`; clock skew `<= 60 s`; replay `jobId` rejected; `allowedDomain` and `senderFrom` domain must match owned domain; RFC 5322 `From:` must match envelope `senderFrom`; CRLF/control chars rejected; `<= 10` recipients; `1..5` maxAttempts. |
| `DeliveryReceipt` | `schema: "awai.decentralized-mta.receipt.v1"`, `nodeId`, `jobId`, `recipient`, `recipientDomain`, `mxHost`, `tlsNegotiated`, `tlsVersion`, `smtpCode`, `enhancedCode`, `outcome` (`delivered \| deferred \| bounced \| blocked-reputation \| rejected-policy`), `nextRetryAt`, `dsnSummary`, `attempt`, `recordedAt`, `receiptDigest`, `nodeSignature` | Canonical SHA-256 `receiptDigest` plus optional node Ed25519 signature. `dsnSummary` sanitized and capped at 200 chars (never logs bodies/secrets). |

### Fail-Closed Provider Hook (`inbound-worker/`)

`inbound-worker` adds `decentralizedRelay` to `GET /v1/outbound/status` and `POST /v1/inboxes/{inbox}/send`:
- Stays **`false` (fail-closed)** unless `DECENTRALIZED_MTA_URL` (`https://`, no embedded credentials), `DECENTRALIZED_MTA_SIGNING_KEY` (PKCS#8 Ed25519), and `DECENTRALIZED_MTA_SIGNER_ID` are ALL configured.
- Requesting `provider: "decentralizedRelay"` while unconfigured returns HTTP `503` (`requiresOwner: true`) even when `SEND_EMAIL` is bound — **zero silent fallback** (`ADR-2608130100`).
- Live `awai-email-inbound` deployment (`SEND_EMAIL` from PR #34) is left untouched until real port-25-open nodes are live.

---

## 4. Multi-Node DNS Plan (`email.awai.network`)

Apex `awai.network` records (`MX 1 smtp.google.com.`, `google._domainkey.awai.network`, and the 3 verification TXTs) are **strictly untouched**.

| Record Type | Name | Value / Pattern | TTL | Notes |
|---|---|---|---|---|
| `A` / `AAAA` | `mta-1.email.awai.network` | `<node-1 static IPv4/IPv6>` | `300` | Node #1 hostname (matches `HELO`/`EHLO`) |
| `PTR` | `<node-1 reverse zone>` | `mta-1.email.awai.network.` | provider | Forward-confirmed reverse DNS (`FCrDNS`) |
| `TXT` | `s-mta-1._domainkey.email.awai.network` | `v=DKIM1; k=rsa; h=sha256; p=<2048-bit-spki>` | `300` | Per-node selector (`rsa-sha256` for universal MX compat; optional secondary `ed25519-sha256` selector) |
| `A` / `AAAA` + `PTR` | `mta-2.email.awai.network` | `<node-2 static IPv4/IPv6>` / `mta-2.email.awai.network.` | `300` | Second ASN/region for failover |
| `TXT` | `s-mta-2._domainkey.email.awai.network` | `v=DKIM1; k=rsa; h=sha256; p=<2048-bit-spki>` | `300` | Rotate independently without affecting Node #1 |
| `TXT` | `_spf-mta.email.awai.network` | `v=spf1 ip4:<ip1> ip4:<ip2> [ip6:...] ~all` | `300` | Referenced from `email.awai.network` SPF (`include:_spf-mta.email.awai.network`) alongside existing `_spf.mx.cloudflare.net` |
| `TXT` | `_dmarc.email.awai.network` | `v=DMARC1; p=none; adkim=r; aspf=r; pct=100; fo=1` | `300` | 14d observation -> `quarantine` (30d) -> `reject` (`YUBIN-3.2`) |
| `TXT` (roadmap) | `_smtp._tls.email.awai.network` | `v=TLSRPTv1; rua=mailto:<verified-mailbox>` | `300` | Add only after report mailbox is verified |
| `TXT` (roadmap) | `_mta-sts.email.awai.network` | `v=STSv1; id=<yyyymmddhhmm>` | `300` | Requires HTTPS policy host `mta-sts.email.awai.network/.well-known/mta-sts.txt` |
| `TLSA` (roadmap) | `_25._tcp.mta-N.email.awai.network` | DANE TLSA `3 1 1 <spki-sha256>` | `300` | Requires DNSSEC (`DS` record, `requiresOwner: true`) |

---

## 5. Honest Low-Reputation Operational Expectations

1. **Cold-IP delivery expectations**: Fresh dedicated VPS IPs frequently land in Gmail/Outlook spam folders or receive temporary `421`/`451` deferrals. Do not treat SMTP `250 OK` as inbox placement.
2. **Warm-up schedule**:
   - **Days 1–14 (`cold`)**: `maxPerMinute <= 5`, low daily volume (< 50–100 messages/day/node), high-engagement consensual recipients only.
   - **Days 15–45 (`warming`)**: `maxPerMinute <= 20` once bounces remain `< 2%` and `550 5.7.1` reputation blocks remain near zero.
   - **Day 45+ (`trusted`)**: `maxPerMinute <= 120`, maintain continuous FCrDNS/DKIM/DMARC alignment monitoring.
3. **Greylisting & transient failures (`4xx` / connect timeout / TLS failure)**: Router records `deferred` receipt with exponential backoff (`60s * 2^(attempt-1)`) and automatically fails over to the next healthy eligible node.
4. **Reputation blocks (`550 5.7.1` / `5.7.25`–`5.7.27` / RBL messages)**: Router stops immediately by default (never sprays blocked traffic across backup IPs to amplify complaints), records an honest `blocked-reputation` receipt, and automatically transitions the node to `state: "quarantined"` / `reputationTier: "blocked"` after `reputationQuarantineThreshold` (default `2`) consecutive reputation blocks.
5. **Fallback policy (`targetPolicy`)**:
   - `"decentralized-pool-only"` (default): never routes to third-party SaaS (`Resend`/`SES`/`SEND_EMAIL`).
   - `"decentralized-preferred-explicit-cf-fallback"`: reserved for callers that explicitly opt into a fallback policy (never silently enabled).

---

## 6. Bring-Up Procedure for Node #1 & Node #2

Once the owner provisions 2 port-25-open static-IP hosts:

```text
# 1. Verify read-only port-25 egress on the new host (zero mail sent)
pnpm --dir decentralized-mta run cli -- probe --host smtp.google.com --port 25 --timeout 4500
pnpm --dir decentralized-mta run cli -- probe --host route1.mx.cloudflare.net --port 25 --timeout 4500

# 2. Generate 0600 DKIM private key and emit public DNS plan (private key never printed)
pnpm --dir decentralized-mta run cli -- plan-dns \
  --domain email.awai.network --node mta-1 --ip4 <NODE1_IPV4> --selector s-mta-1 \
  --alg rsa-sha256 --generate-dkim-out /etc/awai-mta/s-mta-1-dkim.pem

# 3. Configure provider PTR -> mta-1.email.awai.network. and apply DNS plan (TTL 300)
# 4. Validate pool manifest and dispatch ranking before live traffic
pnpm --dir decentralized-mta run cli -- validate-pool --config /etc/awai-mta/nodes.json
```
