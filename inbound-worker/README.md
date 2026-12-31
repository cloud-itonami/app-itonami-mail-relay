# awai-email-inbound

Minimal inbound-only Cloudflare Email Worker for `email.awai.network`.
It does not replace or modify the live `app-mail-relay` worker at
`relay.itonami.cloud`. It reads the same `RELAY_DIR` KV namespace and
`MAIL_BUCKET` R2 bucket, maps `local@email.awai.network` to
`local@mail.itonami.cloud`, and seals accepted mail with X25519 plus
HKDF-SHA256 plus AES-256-GCM in the `envelope.seal` format used by
`mail-relay.seal` (raw and parsed objects, plaintext digest inside the
sealed parsed payload, CID over ciphertext only).

The apex `awai.network` zone stays on Google Workspace. This worker is
bound by Email Routing on the child zone `email.awai.network` once the
owner completes the Enterprise Subdomain Setup delegation. Until that
delegation exists, the worker accepts no live mail path; its only
public surface is `GET /health`.

`GET https://relay.itonami.cloud/health` answers 200 only when the
address directory (`RELAY_DIR`) and the mail store (`MAIL_BUCKET`)
both answer within 5 seconds, else 503 with the failing one in
`checks`. It does not test sending mail or the `/v1` routes of the
relay worker. The bot `tobari` reads it once a day.

## Allowlisted CORS and `/v1/*` Proxy (`AWAI-4778`)

This worker handles `OPTIONS` preflight and attaches strict allowlisted CORS
headers (`https://awai.network`, `https://mail.awai.network`, and
`https://drive.awai.network`, with `Vary: Origin`, never `*`, never echoing
arbitrary origins, never setting `Access-Control-Allow-Credentials`) for
`/health` and `/v1/*`. It enforces fail-closed Bearer auth presence on
`GET/POST /v1/inboxes/{inbox}/messages` and `GET /v1/inboxes/{inbox}/messages/{msg}`
before forwarding `/v1/*` traffic verbatim via the `RELAY_UPSTREAM` Service
Binding to `app-mail-relay`. Existing `app-mail-relay` secrets, `/webhooks/resend`,
`RELAY_DIR` KV values, R2 `MAIL_BUCKET`, and `email.awai.network` Email Routing
remain untouched.

## Outbound Send & Provider Status (`AWAI-4778` Phase 2)

- `GET /v1/outbound/status` (allowlisted CORS, `cache-control: no-store`):
  returns `{ ok: true, internalAwaiToAwai: true, externalProviders: { decentralizedRelay, resend, sendEmail, ses }, fromDomains }`
  with boolean flags only and zero secrets. (`decentralizedRelay` stays `false`
  fail-closed unless `DECENTRALIZED_MTA_URL` (`https://`), `DECENTRALIZED_MTA_SIGNING_KEY`,
  and `DECENTRALIZED_MTA_SIGNER_ID` are all configured.)
- `POST /v1/inboxes/{inbox}/send` (strict Bearer auth matched against
  `:mail-relay.account/key-digest` in `RELAY_DIR`):
  - **Mode A (internal Awai-to-Awai zero-access delivery)**: accepts only
    client-sealed `envelope` (`raw` + `parsed` descriptors) and ciphertext
    chunks (`raw`/`parsed`). Plaintext fields (`subject`, `body`, `html`,
    `text`, etc.) are rejected `400 fail-closed`. Verifies recipient X25519
    public key presence in the envelope, stores ciphertext-only objects in
    recipient R2 (`mail/<recipientInbox>/<shortId>/...` + `index/<recipientInbox>/<shortId>`),
    enforces `X-Idempotency-Key`, payload size cap (`MAX_MESSAGE_BYTES`),
    per-inbox hourly rate limit (`OUTBOUND_RATE_LIMIT_PER_HOUR`, default `60`),
    and returns a hashed (or Ed25519-signed when `RELAY_SIGNING_KEY` is bound)
    `mail-relay.delivery-receipt.v1` receipt.
  - **Mode B (external recipient outbound adapter)**: routes via
    `decentralizedRelay` (Ed25519-signed `awai.decentralized-mta.job.v1` HTTPS
    dispatch to self-hosted Awai MTA nodes, `AWAI-5040`), `RESEND_API_KEY`,
    Cloudflare Email Workers `SEND_EMAIL`, or AWS SES v2 SigV4 (`SES_ACCESS_KEY_ID`,
    `SES_SECRET_ACCESS_KEY`, `SES_REGION`). When unconfigured, fails closed with
    HTTP `503` `{ ok: false, error: "mail-relay.outbound/provider-not-configured", providers, requiresOwner: true }`
    with zero silent fallback between providers.

To enable external outbound sending later (owner action, never commit secrets):

```text
cd inbound-worker
wrangler secret put RESEND_API_KEY
# Or AWS SES v2:
wrangler secret put SES_ACCESS_KEY_ID
wrangler secret put SES_SECRET_ACCESS_KEY
# (plus SES_REGION var in wrangler.jsonc or secret)
# Optional Ed25519 delivery receipt signing key (PKCS#8 base64/base64url):
wrangler secret put RELAY_SIGNING_KEY
```

## Checks

```text
pnpm install
pnpm run typecheck
pnpm test
wrangler deploy --dry-run
```

## Mailbox key custody CLI

`src/mailbox-cli.ts` (`pnpm run mailbox-cli`) manages X25519 key generation into
Kagitaba (via a `0600` FIFO, zero plaintext on disk and zero secrets in argv),
canonical `RELAY_DIR` KV registration planning, fail-closed KV entry validation,
and zero-access decrypt verification (private key via `--key-stdin` or `--key-fd`).

```text
node out/src/mailbox-cli.js keygen --address inbound@email.awai.network --inbox inbox_awai_inbound --kagitaba-title "awai-email-inbound inbound@email.awai.network x25519 private" --kagitaba-compartment fleet
node out/src/mailbox-cli.js plan-registration --entry inbound@email.awai.network:inbox_awai_inbound:<pub>:<did> --entry j@email.awai.network:inbox_awai_j:<pub>:<did>
node out/src/mailbox-cli.js verify-kv-entry --key address:inbound@mail.itonami.cloud < entry.edn
node out/src/mailbox-cli.js decrypt --dir <fixture-dir> --index <index.edn> --key-stdin
```
