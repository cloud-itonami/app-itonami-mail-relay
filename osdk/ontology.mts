import { defineAction, defineLink, defineObject } from "@osdk/maker";

export const mailboxInbox = defineObject({
  apiName: "MailboxInbox",
  displayName: "Mailbox Inbox",
  pluralDisplayName: "Mailbox Inboxes",
  primaryKeyPropertyApiName: "inboxId",
  titlePropertyApiName: "inboxId",
  properties: {
    inboxId: { type: "string" },
    status: { type: "string" },
    revision: { type: "integer" },
  },
});

export const relayKey = defineObject({
  apiName: "RelayKey",
  displayName: "Relay Key",
  pluralDisplayName: "Relay Keys",
  primaryKeyPropertyApiName: "keyId",
  titlePropertyApiName: "keyGroup",
  properties: {
    keyId: { type: "string" },
    inboxId: { type: "string" },
    keyGroup: { type: "string" },
    generation: { type: "integer" },
  },
});

export const inboxKeys = defineLink({
  apiName: "mail-inbox-keys",
  one: { object: mailboxInbox, metadata: { apiName: "relayKeys" } },
  toMany: { object: relayKey, metadata: { apiName: "mailboxInbox" } },
  manyForeignKeyProperty: "inboxId",
});

function text(id: string, displayName: string, required = true) {
  return { id, displayName, type: "string" as const,
    validation: { required, allowedValues: { type: "text" as const } } };
}

// These function references identify relay-owned handlers. No Foundry function
// is registered or granted permissions by generating the SDK.
function relayRule(name: string, inputs: string[]) {
  return [{ type: "functionRule" as const, functionRule: {
    functionRid: `ri.function-registry.main.function.itonami-mail-relay-${name}`,
    functionVersion: "1.0.0",
    functionInputValues: Object.fromEntries(inputs.map((id) => [id, { type: "parameterId" as const, parameterId: id }])),
  } }];
}

export const openMailInbox = defineAction({
  apiName: "open-mail-inbox",
  displayName: "受信箱を開く",
  status: "active",
  rules: relayRule("open", ["inboxId", "cursor"]),
  parameters: [text("inboxId", "受信箱"), text("cursor", "ページカーソル", false)],
  parameterOrdering: ["inboxId", "cursor"],
});

export const closeMailInbox = defineAction({
  apiName: "close-mail-inbox",
  displayName: "受信箱を閉鎖する",
  status: "active",
  rules: relayRule("close", ["inboxId", "reason"]),
  parameters: [text("inboxId", "受信箱"), text("reason", "閉鎖理由")],
  parameterOrdering: ["inboxId", "reason"],
});

export const rotateMailKey = defineAction({
  apiName: "rotate-mail-key",
  displayName: "リレーアクセス鍵を更新する",
  status: "active",
  rules: relayRule("rotate", ["inboxId", "keyGroup"]),
  parameters: [text("inboxId", "受信箱"), text("keyGroup", "鍵グループ")],
  parameterOrdering: ["inboxId", "keyGroup"],
});
