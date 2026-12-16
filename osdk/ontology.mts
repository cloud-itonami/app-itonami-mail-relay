import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMailboxInbox = defineObject({
  apiName: "MailboxInbox",
  displayName: "Mailbox Inbox",
  pluralDisplayName: "Mailbox Inboxs",
  description: "An agent-owned inbox on relay.itonami.cloud that receives, seals, and stores incoming mail.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inboxId: str(),
    status: str(),
    revision: int(),
    personaId: str(),
    openedAt: ts(),
    closedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRelayKey = defineObject({
  apiName: "RelayKey",
  displayName: "Relay Key",
  pluralDisplayName: "Relay Keys",
  description: "A cryptographic key pair generation bound to a mailbox inbox, used for sealing and key rotation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keyId: str(),
    keyGroup: str(),
    generation: int(),
    publicKeyFingerprint: str(),
    isCurrent: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSealedMessage = defineObject({
  apiName: "SealedMessage",
  displayName: "Sealed Message",
  pluralDisplayName: "Sealed Messages",
  description: "An incoming mail message that has been sealed at the edge and stored in R2 with a verifiable CID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    sourceChannel: str(),
    sealedAt: ts(),
    personaAddress: str(),
    isDecrypted: bool(),
    sizeBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboundMessage = defineObject({
  apiName: "OutboundMessage",
  displayName: "Outbound Message",
  pluralDisplayName: "Outbound Messages",
  description: "A message dispatched from an inbox via Resend, with persona-determined From address.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resendMessageId: str(),
    fromPersona: str(),
    toAddress: str(),
    dispatchedAt: ts(),
    admissionApproved: bool(),
    retryCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRelayPersona = defineObject({
  apiName: "RelayPersona",
  displayName: "Relay Persona",
  pluralDisplayName: "Relay Personas",
  description: "A persona identity that determines From-address selection and recipient-specific addressing for an agent mailbox.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaId: str(),
    displayName: str(),
    fromAddress: str(),
    authorityLevel: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdmissionPolicy = defineObject({
  apiName: "AdmissionPolicy",
  displayName: "Admission Policy",
  pluralDisplayName: "Admission Policys",
  description: "A policy governing whether an inbound message is accepted, which persona it maps to, and what is retained.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyId: str(),
    acceptRule: str(),
    personaMapping: str(),
    retentionDays: int(),
    isEnforced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInboxHasRelayKeys = defineLink({
  apiName: "inboxHasRelayKeys",
  one: {
    object: objMailboxInbox,
    metadata: {
      apiName: "relayKeys",
      displayName: "relayKeys",
      pluralDisplayName: "relayKeys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRelayKey,
    metadata: {
      apiName: "mailboxInbox",
      displayName: "mailboxInbox",
      pluralDisplayName: "mailboxInbox",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInboxReceivesMessages = defineLink({
  apiName: "inboxReceivesMessages",
  one: {
    object: objMailboxInbox,
    metadata: {
      apiName: "sealedMessages",
      displayName: "sealedMessages",
      pluralDisplayName: "sealedMessages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSealedMessage,
    metadata: {
      apiName: "mailboxInbox",
      displayName: "mailboxInbox",
      pluralDisplayName: "mailboxInbox",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInboxDispatchesOutbound = defineLink({
  apiName: "inboxDispatchesOutbound",
  one: {
    object: objMailboxInbox,
    metadata: {
      apiName: "outboundMessages",
      displayName: "outboundMessages",
      pluralDisplayName: "outboundMessages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutboundMessage,
    metadata: {
      apiName: "mailboxInbox",
      displayName: "mailboxInbox",
      pluralDisplayName: "mailboxInbox",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInboxUsesPersona = defineLink({
  apiName: "inboxUsesPersona",
  one: {
    object: objMailboxInbox,
    metadata: {
      apiName: "personas",
      displayName: "personas",
      pluralDisplayName: "personas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRelayPersona,
    metadata: {
      apiName: "mailboxInbox",
      displayName: "mailboxInbox",
      pluralDisplayName: "mailboxInbox",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPersonaGovernsAdmission = defineLink({
  apiName: "personaGovernsAdmission",
  one: {
    object: objRelayPersona,
    metadata: {
      apiName: "admissionPolicies",
      displayName: "admissionPolicies",
      pluralDisplayName: "admissionPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdmissionPolicy,
    metadata: {
      apiName: "relayPersona",
      displayName: "relayPersona",
      pluralDisplayName: "relayPersona",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiMailRelayToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMailRelayGovernedRecords",
      displayName: "itonamiMailRelayGovernedRecords",
      pluralDisplayName: "itonamiMailRelayGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailboxInbox,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiMailRelayToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMailRelayDomainItems",
      displayName: "itonamiMailRelayDomainItems",
      pluralDisplayName: "itonamiMailRelayDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailboxInbox,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOpenMailInbox = defineCreateObjectAction({
  objectType: objMailboxInbox,
  apiName: "open-mail-inbox",
  displayName: "Open Mail Inbox",
  description: "Opens a new agent mailbox inbox, initializing its state and generating the first relay key generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inboxId: reqStr(),
    status: reqStr(),
    revision: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseMailInbox = defineCreateObjectAction({
  objectType: objMailboxInbox,
  apiName: "close-mail-inbox",
  displayName: "Close Mail Inbox",
  description: "Closes an inbox, stopping acceptance of new mail and marking the inbox as inactive.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inboxId: reqStr(),
    status: reqStr(),
    revision: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateMailKey = defineCreateObjectAction({
  objectType: objRelayKey,
  apiName: "rotate-mail-key",
  displayName: "Rotate Mail Key",
  description: "Generates a new key generation for the inbox, incrementing the generation counter and deactivating the previous key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    keyId: reqStr(),
    keyGroup: reqStr(),
    generation: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealInboundMessage = defineCreateObjectAction({
  objectType: objSealedMessage,
  apiName: "seal-inbound-message",
  displayName: "Seal Inbound Message",
  description: "Seals an incoming message at the edge, computing its CID and storing the encrypted blob in R2.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cid: reqStr(),
    sourceChannel: reqStr(),
    sealedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchOutboundMessage = defineCreateObjectAction({
  objectType: objOutboundMessage,
  apiName: "dispatch-outbound-message",
  displayName: "Dispatch Outbound Message",
  description: "Dispatches an outbound message via Resend using the persona-determined From address.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resendMessageId: reqStr(),
    fromPersona: reqStr(),
    toAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
