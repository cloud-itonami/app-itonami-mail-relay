<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mail-relay — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mail-relay-v1`
- **Display Name**: Itonami Mail Relay Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiMailRelayToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiMailRelayToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 42 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MailboxInbox` (PK: `entityId`) — An agent-owned inbox on relay.itonami.cloud that receives, seals, and stores incoming mail.
- `RelayKey` (PK: `entityId`) — A cryptographic key pair generation bound to a mailbox inbox, used for sealing and key rotation.
- `SealedMessage` (PK: `entityId`) — An incoming mail message that has been sealed at the edge and stored in R2 with a verifiable CID.
- `OutboundMessage` (PK: `entityId`) — A message dispatched from an inbox via Resend, with persona-determined From address.
- `RelayPersona` (PK: `entityId`) — A persona identity that determines From-address selection and recipient-specific addressing for an agent mailbox.
- `AdmissionPolicy` (PK: `entityId`) — A policy governing whether an inbound message is accepted, which persona it maps to, and what is retained.
