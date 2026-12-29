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
