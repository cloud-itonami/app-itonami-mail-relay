export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mail-relay" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mail-relay-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimailrelay" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMailRelay" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Mail Relay Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Tayori SMTP/P2P mail relay service covering agent mailbox lifecycle, sealed message storage, persona routing, and cryptographic key management." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiMailRelayToRepositoryAnchor",
    "fromObject": "MailboxInbox",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiMailRelayToCanonicalParent",
    "fromObject": "MailboxInbox",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 42 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-mail-relay-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MailboxInbox": "entityId",
  "RelayKey": "entityId",
  "SealedMessage": "entityId",
  "OutboundMessage": "entityId",
  "RelayPersona": "entityId",
  "AdmissionPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-mail-inbox": {
    "objectType": "MailboxInbox",
    "primaryKey": "entityId"
  },
  "close-mail-inbox": {
    "objectType": "MailboxInbox",
    "primaryKey": "entityId"
  },
  "rotate-mail-key": {
    "objectType": "RelayKey",
    "primaryKey": "entityId"
  },
  "seal-inbound-message": {
    "objectType": "SealedMessage",
    "primaryKey": "entityId"
  },
  "dispatch-outbound-message": {
    "objectType": "OutboundMessage",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
