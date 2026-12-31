# DNS Authentication & Outbound Email Runbook (`AWAI-4008` / `AWAI-4009` / `AWAI-4011`)

This runbook governs DNS authentication, external outbound email bindings, rollback procedures, and security boundaries for the `awai.network` / `email.awai.network` / `mail.itonami.cloud` mail plane (`awai-email-inbound` + `app-mail-relay`).

> **Scope & Secrets Guardrail (`ADR-0093`)**
> Never commit, paste, or log API keys, SMTP passwords, Bearer tokens, or private keys (`X25519`, `Ed25519`, DKIM private keys). Vault secrets in Kagitaba (`fleet` compartment) and inject Worker secrets exclusively via `wrangler secret put` stdin.

> **E2E Boundary Notice (`AWAI-4011`)**
> - **Internal Awai-to-Awai (`Mode A`)**: client-sealed `X25519 + HKDF-SHA256 + AES-256-GCM` ciphertext only (`zeroAccess: true`). The relay and R2 never see subject, body, headers, or attachments in plaintext.
> - **External SMTP / provider outbound (`Mode B` — Cloudflare `send_email`, Resend, AWS SES) and inbound SMTP**: **NOT end-to-end encrypted.** Mail transits TLS in transit and may be processed in plaintext by SMTP servers and the outbound provider before/after relay sealing.

---

## 1. Three-Domain Protection Architecture

| Domain | Role | Authoritative DNS / Mail Plane | Do-Not-Touch Records |
|---|---|---|---|
| `awai.network` (apex) | Corporate / owner Google Workspace mail | Cloudflare DNS (`zone 2a66cffc76aec17a25057816481c8ee2`), Google Workspace MX | `MX 1 smtp.google.com.`, `google._domainkey.awai.network` TXT, `openai-domain-verification`, `google-site-verification`, `stripe-verification`. **Never enable Email Routing catch-all on apex.** |
| `email.awai.network` | Awai VM / Itonami sealed inbound (`Email Routing`) + native outbound (`Email Sending`) | Cloudflare Email Routing (`inbound@`, `j@` -> `awai-email-inbound`) + Cloudflare Email Sending (`cf-bounce.email.awai.network`) | Inbound `MX 4 route1 / 16 route3 / 57 route2.mx.cloudflare.net.`, `email.awai.network` SPF TXT, `cf-bounce.*` Email Sending records |
| `mail.itonami.cloud` | Canonical relay address domain (`app-mail-relay`) | AWS SES inbound (`us-east-1`) + Resend outbound | `MX 9 inbound-smtp.us-east-1.amazonaws.com.`, `MX 10 feedback-smtp.us-east-1.amazonses.com.`, `TXT "v=spf1 include:amazonses.com -all"`, `resend._domainkey.mail.itonami.cloud`, `send.mail.itonami.cloud` MX/SPF, **parent `_dmarc.itonami.cloud` (`p=reject`)** |

> **Important (`_dmarc.mail.itonami.cloud`)**
> Parent `_dmarc.itonami.cloud` already enforces `v=DMARC1; p=reject; rua=mailto:dmarc@itonami.cloud`, which `mail.itonami.cloud` inherits under RFC 7489. **Do NOT create a `p=none` record at `_dmarc.mail.itonami.cloud`** because that would downgrade enforcement from `reject` to `none`.

---

## 2. DNS Records Reference (SPF / DKIM / DMARC / MTA-STS / TLS-RPT / DNSSEC)

All agent-executed owned-zone DNS additions must satisfy `owner-gates-policy.mts` Rule 24 (`evaluateDnsRouteCutover`): owned zone only (zero `*.gftd.*`), `zoneInventorySha256`, `recordSnapshotSha256`, `TTL <= 300`, canary + old-route live probes, rollback restores snapshot, and audit record.

### 2.1 Apex `awai.network` (Google Workspace Protection)

| Type | Name | Content | TTL | Status / Notes |
|---|---|---|---|---|
| `TXT` | `@` (`awai.network`) | `v=spf1 include:_spf.google.com ~all` | `300` | Monitor-safe Google Workspace SPF (verify no existing SPF first; RFC 7208 allows only one SPF TXT per name) |
| `TXT` | `_dmarc` (`_dmarc.awai.network`) | `v=DMARC1; p=none; sp=none; adkim=r; aspf=r; pct=100; fo=1` | `300` | Phase 1 monitoring (add `rua=mailto:<verified-address>` only after verifying the destination accepts DMARC aggregate reports) |
| `TXT` | `google._domainkey` | *(existing Google RSA DKIM)* | existing | Do not modify unless rotating inside Google Admin Console |

### 2.2 Subdomain `email.awai.network` (Cloudflare Email Routing + Email Sending)

Auto-provisioned when running `wrangler email sending enable email.awai.network --zone-id 2a66cffc76aec17a25057816481c8ee2`:

| Type | Name | Content | TTL | Notes |
|---|---|---|---|---|
| `MX` | `email.awai.network` | `4 route1 / 16 route3 / 57 route2.mx.cloudflare.net.` | auto | Existing inbound Email Routing MX |
| `TXT` | `email.awai.network` | `v=spf1 include:_spf.mx.cloudflare.net ~all` | auto | Existing subdomain SPF |
| `MX` | `cf-bounce.email.awai.network` | `4 route1 / 16 route3 / 57 route2.mx.cloudflare.net.` | `300` | Provisioned by Cloudflare Email Sending |
| `TXT` | `cf-bounce.email.awai.network` | `v=spf1 include:_spf.mx.cloudflare.net ~all` | `300` | Return-path SPF for Email Sending |
| `TXT` | `cf-bounce._domainkey.email.awai.network` | `v=DKIM1; h=sha256; k=rsa; p=<cloudflare-generated-pubkey>` | `300` | DKIM selector `cf-bounce` (rotate via Cloudflare Email Sending) |
| `TXT` | `_dmarc.email.awai.network` | `v=DMARC1; p=none; adkim=r; aspf=r; pct=100; fo=1` | `300` | Recommended start (`p=none` for 14 days). Note: `wrangler email sending dns get` suggests `v=DMARC1; p=reject;`; upgrade only after `YUBIN-3.2` observation window! |

### 2.3 Subdomain `mail.itonami.cloud` (SES Inbound + Resend Outbound)

- Inherited DMARC: `_dmarc.itonami.cloud` -> `v=DMARC1; p=reject; rua=mailto:dmarc@itonami.cloud`
- DKIM: `resend._domainkey.mail.itonami.cloud` (keep old selector live for 7 days during any rotation)
- SPF: `v=spf1 include:amazonses.com -all` (and `send.mail.itonami.cloud` -> `v=spf1 include:amazonses.com ~all`)

### 2.4 DMARC Phased Rollout (`YUBIN-3.2`)

1. **Phase 1 (`p=none`, 14 days)**: Verify legitimate Google Workspace, Cloudflare Email Sending, Resend, and SES sources pass SPF/DKIM alignment via real `Authentication-Results` headers (`spf=pass`, `dkim=pass`, `dmarc=pass`).
2. **Phase 2 (`p=quarantine`, 30 days)**: Advance `_dmarc.awai.network` and `_dmarc.email.awai.network` to `p=quarantine; pct=100` once bounce/complaint rates and alignment stay clean.
3. **Phase 3 (`p=reject`)**: Advance to `p=reject` after 30 clean days under `quarantine`. (Do not downgrade `_dmarc.itonami.cloud` which is already `p=reject`.)

### 2.5 MTA-STS & TLS-RPT (Optional Follow-Up)

- **TLS-RPT (`_smtp._tls.<domain>`)**: `v=TLSRPTv1; rua=mailto:<verified-tlsrpt-mailbox>`. Do **not** publish a `rua=` address until that mailbox is provisioned and verified to receive RFC 8460 JSON reports.
- **MTA-STS (`_mta-sts.<domain>`)**: Requires hosting `https://mta-sts.<domain>/.well-known/mta-sts.txt` (`mode: testing` first, then `enforce`) with valid TLS cert before publishing `_mta-sts` TXT (`v=STSv1; id=<yyyymmddhhmm>`).

### 2.6 DNSSEC (`DS` Record — Owner / Registrar-Gated)

Per `owner-gates-policy.mts`, enabling DNSSEC / publishing registrar `DS` records stays **`requiresOwner: true`**:
1. In Cloudflare Dashboard (`awai.network` -> **DNS** -> **Settings** -> **DNSSEC**), click **Enable DNSSEC** and copy the generated `DS` record (`Key Tag`, `Algorithm`, `Digest Type`, `Digest`).
2. If the registrar is external, paste the `DS` record at the registrar; if on Cloudflare Registrar, Cloudflare updates `DS` automatically.
3. Verify with `dig @everton.ns.cloudflare.com awai.network DS +short` and `dig +dnssec awai.network SOA`.

---

## 3. External Outbound Provider Secrets & Bindings (`awai-email-inbound`)

`inbound-worker/wrangler.jsonc` binds Cloudflare Email Service (`send_email: [{ "name": "SEND_EMAIL" }]`) for `email.awai.network`. Note plan limits:
- **Workers Free**: `send_email` delivers only to **verified destination addresses** in the Cloudflare account (`wrangler email routing addresses list`).
- **Workers Paid** (or **Resend** / **AWS SES v2**): required for arbitrary external recipients.

To wire an additional provider without touching source code (never commit values):

```text
cd inbound-worker
export CLOUDFLARE_ACCOUNT_ID=4da88288dc30d9ee257f319d3c33ecf0

# Resend (preferred arbitrary-recipient rail if Cloudflare Free restricts destinations)
wrangler secret put RESEND_API_KEY

# AWS SES v2 SigV4 (alternative)
wrangler secret put SES_ACCESS_KEY_ID
wrangler secret put SES_SECRET_ACCESS_KEY
# Plus SES_REGION var in wrangler.jsonc or wrangler secret put SES_REGION

# Optional Ed25519 delivery-receipt signing key (PKCS#8 base64/base64url)
wrangler secret put RELAY_SIGNING_KEY
```

Verify readiness (booleans only, zero secrets):

```text
curl -sS https://relay.itonami.cloud/v1/outbound/status
```

---

> **Decentralized Self-Hosted Outbound SMTP (`AWAI-5040`)**
> Per the 2026-12-31 owner directive, the self-hosted outbound MTA design, anonymized host port-25/PTR probes (`gad` blocked by `AS2527` OP25B), canonical `DesignDecision` scores, multi-node DNS plan (`mta-N.email.awai.network`, `s-mta-N._domainkey.email.awai.network`, `_spf-mta.email.awai.network`), and low-reputation warm-up playbook live in [`docs/decentralized-smtp-design.md`](decentralized-smtp-design.md). The `decentralizedRelay` adapter hook in `inbound-worker/` defaults fail-closed `false` until port-25-open static-IP nodes are provisioned.

## 4. Rollback Procedures

### 4.1 Worker Rollback (`awai-email-inbound`)

Pre-change rollback version ID: `4d04dd50-fcbd-4bbf-aab6-255eef7aa655` (v7, 2026-12-29).

```text
cd inbound-worker
export CLOUDFLARE_ACCOUNT_ID=4da88288dc30d9ee257f319d3c33ecf0
wrangler versions deploy 4d04dd50-fcbd-4bbf-aab6-255eef7aa655@100
```

Then confirm `GET https://relay.itonami.cloud/health` returns `200` and `GET https://relay.itonami.cloud/v1/outbound/status` returns `200`.

### 4.2 Cloudflare Email Sending Disable (Subdomain Only)

```text
export CLOUDFLARE_ACCOUNT_ID=4da88288dc30d9ee257f319d3c33ecf0
wrangler email sending disable email.awai.network --zone-id 2a66cffc76aec17a25057816481c8ee2
```

Disabling Email Sending does **not** alter apex `awai.network` Google Workspace MX, `google._domainkey`, or the 3 verification TXTs.

### 4.3 DNS Snapshot Rollback

1. Compare live records via `dig @everton.ns.cloudflare.com <name> <type> +noall +answer` against the pre-change snapshot JSON (`dnsRecordSnapshotSha256` recorded in the execution receipt).
2. Remove or revert only the specific added/modified TTL `300` TXT record(s) in Cloudflare Dashboard.
3. Re-verify `awai.network` MX `1 smtp.google.com.`, `google._domainkey.awai.network`, 3 verification TXTs, `email.awai.network` MX `route1/2/3.mx.cloudflare.net.`, and `https://relay.itonami.cloud/health` `200`.

### 4.4 `origin:email.awai.network` KV Rollback

Only public roots/digests live in `RELAY_DIR`. To roll back `origin:email.awai.network`, restore the prior EDN from the operator's `0600` local rollback snapshot via `wrangler kv key put "origin:email.awai.network" --namespace-id 0294a631b99f49348beb5f407e2e2355 --remote --path <backup.edn>`, and retain existing Kagitaba `fleet` entries until the rollback window closes. Do **not** overwrite `inbox:inbox_awai_inbound` or `inbox:inbox_awai_j` so X25519 `:pub` keys remain decryptable.

---

## 5. Verification Checklist

1. `dig @everton.ns.cloudflare.com awai.network MX +short` -> `1 smtp.google.com.`
2. `dig @everton.ns.cloudflare.com awai.network TXT +short` -> 3 verification TXTs + SPF (once applied)
3. `dig @everton.ns.cloudflare.com _dmarc.awai.network TXT +short` -> `v=DMARC1; p=none; ...`
4. `dig @everton.ns.cloudflare.com email.awai.network MX +short` -> `4 route1 / 16 route3 / 57 route2.mx.cloudflare.net.`
5. `dig @everton.ns.cloudflare.com cf-bounce._domainkey.email.awai.network TXT +short` -> `v=DKIM1; h=sha256; k=rsa; p=...`
6. `dig @everton.ns.cloudflare.com _dmarc.itonami.cloud TXT +short` -> `v=DMARC1; p=reject; rua=mailto:dmarc@itonami.cloud`
7. `curl -sS https://relay.itonami.cloud/health` -> `HTTP 200`, `ok: true`
8. `curl -sS https://relay.itonami.cloud/v1/outbound/status` -> `HTTP 200`, `ok: true`
9. External test email sent from `email.awai.network` / `mail.itonami.cloud` to an external mailbox -> inspect raw headers for `Authentication-Results`: `spf=pass`, `dkim=pass`, `dmarc=pass`.
