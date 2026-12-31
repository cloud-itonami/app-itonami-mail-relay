# `@cloud-itonami/decentralized-mta`

Decentralized, self-hosted outbound SMTP MTA MVP for Awai / Tayori (`AWAI-5040` / `item:1761`).

See [`../docs/decentralized-smtp-design.md`](../docs/decentralized-smtp-design.md) for the full architecture, anonymized host probe findings (`gad` OP25B), canonical `DesignDecision` scores, multi-node DNS plan, and low-reputation operational playbook.

## Commands (Node 22+, pnpm 10)

```text
pnpm install
pnpm run typecheck
pnpm test
pnpm run cli -- design-decision
pnpm run cli -- probe --host smtp.google.com --port 25 --timeout 4500
pnpm run cli -- plan-dns --domain email.awai.network --node mta-1 --ip4 <static-ipv4> --selector s-mta-1 --generate-dkim-out ./mta-1-dkim.pem
pnpm run cli -- validate-pool --config ./nodes.json
```

## Security Notice

- Outbound-only Ed25519-signed dispatch: never expose an unauthenticated SMTP listener.
- External SMTP is **not** end-to-end encrypted (`AWAI-4011`).
- Never commit generated `*.pem` / `*.key` private keys (`ADR-0093`).
