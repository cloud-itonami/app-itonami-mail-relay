# relay-worker

What runs as `app-mail-relay` on relay.itonami.cloud.

- `live/worker.js` is the program as it has been running since 2026-09-05, unchanged
  (SHA-256 `efdae5108c1ace4bdce5ddb56dd5a0f7a6df02b4c141bdf5d9471875de2ff92d`). It was built from commit `e32d08f`; the libraries of that
  build are no longer published one by one, so the built file is kept here.
- `src/index.ts` stands in front of it and holds one rule: a mailbox is opened only by a root that
  stands on `RELAY_INVITER_ROOTS` and signs the request like `close` and `keys/rotate`.
  An empty list means nobody.

`pnpm test` builds and runs the whole table: the rule, and every other route with and without it.

Deploy with `wrangler versions upload --config relay-worker/wrangler.jsonc`, then
`wrangler versions deploy`. The sources under `src/mail_relay` have moved on and are not what runs here.
