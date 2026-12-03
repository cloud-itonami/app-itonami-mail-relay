import { randomUUID } from "node:crypto";
import type { Client, Osdk } from "@osdk/client";
import { MailboxInbox, RelayKey, closeMailInbox, openMailInbox, rotateMailKey } from "../../osdk/sdk/index.js";
import { actions } from "../../osdk/sdk/semantic-actions.js";

export const screenId = "mail.inbox";
const operations = {
  "mail.inbox.open": {
    action: openMailInbox,
    target: MailboxInbox.apiName,
    confirm: "none",
    disclosure: "暗号文の参照をページ単位で表示します。",
  },
  "mail.inbox.close": {
    action: closeMailInbox,
    target: MailboxInbox.apiName,
    confirm: "card+reauth",
    disclosure: "受信箱を閉鎖して利用枠を解放します。保存済みの暗号文は消去されません。",
  },
  "mail.key.rotate": {
    action: rotateMailKey,
    target: RelayKey.apiName,
    confirm: "card+reauth",
    disclosure: "旧リレーアクセス鍵が無効になります。保存済みの暗号文は再暗号化されません。",
  },
} as const;

type Operation = keyof typeof operations;
type WriteOperation = Exclude<Operation, "mail.inbox.open">;
type PresentProperties<T, K extends keyof T> = { [P in K]-?: NonNullable<T[P]> };
type Inbox = PresentProperties<Osdk.Instance<MailboxInbox>, "inboxId" | "revision"> & { status: "open" | "closed" };
type Key = PresentProperties<Osdk.Instance<RelayKey>, "inboxId" | "keyId" | "keyGroup" | "generation">;
export type Actor = Readonly<{ id: string; kind: "human" | "agent" }>;
export type LocalInbox = Inbox & { rootId: string; keys: Key[]; ciphertextRefs: string[] };
type Target = Readonly<{ objectApiName: string; id: string }>;
type Request = Readonly<{
  screen: string;
  op: string;
  target: Target;
  params: Readonly<Record<string, unknown>>;
  validateOnly?: boolean;
  confirmation?: Readonly<{ cardId: string; proof: string }>;
}>;

export type ConfirmationCard = Readonly<{
  id: string;
  confirmMode: "card+reauth";
  screen: typeof screenId;
  op: WriteOperation;
  target: Target;
  actor: Actor;
  inboxId: string;
  rootId: string;
  revision: number;
  argument: string;
  expiresAt: number;
  disclosure: string;
}>;

export type MailInboxAuthority = {
  // The host supplies the authenticated actor and verifies proof with the
  // inbox owner's root authority over the entire server-issued card.
  canRead(actor: Actor, inboxId: string): boolean | Promise<boolean>;
  verifyRootConfirmation(card: ConfirmationCard, proof: string): boolean | Promise<boolean>;
};

export function rootConfirmationMessage(card: ConfirmationCard): string {
  return JSON.stringify(["itonami.mail/confirmation/v1", card.id, card.screen, card.op,
    card.target.objectApiName, card.target.id, card.actor.kind, card.actor.id, card.inboxId,
    card.rootId, card.revision, card.argument, card.expiresAt]);
}

export type MailScreen = {
  "screen/id": typeof screenId;
  "screen/status": "ready" | "empty" | "error";
  data: { inbox: Inbox; keys: Key[]; ciphertextRefs: string[] } | null;
  nextCursor: string | null;
  ops: Operation[];
  disabledOps: { op: WriteOperation; reason: "INBOX_CLOSED" | "NO_RELAY_KEY" }[];
};

type Audit = Readonly<{
  op: Operation | null;
  actor: Actor | null;
  target: Target | null;
  outcome: "applied" | "denied" | "validated" | "confirmation-required";
  code: string;
  validation: "none" | "local-contract" | "osdk-validate-only";
  cardId: string | null;
  timestamp: string;
}>;
type Result = { audit: Audit; screen: MailScreen; card?: ConfirmationCard };

export const localDisclosure = "ローカル検証モード。リレーに接続せず、鍵の世代と受信箱の状態を検証します。";
const cardTtlMs = 120_000;
const pageSize = 25;

function screen(inbox?: LocalInbox, offset = 0): MailScreen {
  const refs = inbox?.ciphertextRefs.slice(offset, offset + pageSize) ?? [];
  const next = offset + refs.length;
  const state: MailScreen = {
    "screen/id": screenId,
    "screen/status": inbox ? (refs.length ? "ready" : "empty") : "error",
    data: inbox ? {
      inbox: { inboxId: inbox.inboxId, status: inbox.status, revision: inbox.revision },
      keys: inbox.keys.map(({ keyId, keyGroup, generation }) => ({ inboxId: inbox.inboxId, keyId, keyGroup, generation })),
      ciphertextRefs: refs,
    } : null,
    nextCursor: inbox && next < inbox.ciphertextRefs.length
      ? Buffer.from(JSON.stringify([inbox.inboxId, next])).toString("base64url") : null,
    ops: inbox ? ["mail.inbox.open"] : [],
    disabledOps: [],
  };
  if (!inbox) return state;
  if (inbox.status === "closed") {
    state.disabledOps = ["mail.inbox.close", "mail.key.rotate"].map((op) => ({ op: op as WriteOperation, reason: "INBOX_CLOSED" }));
  } else {
    state.ops.push("mail.inbox.close");
    if (inbox.keys.length) state.ops.push("mail.key.rotate");
    else state.disabledOps.push({ op: "mail.key.rotate", reason: "NO_RELAY_KEY" });
  }
  return state;
}

function pageOffset(inbox: LocalInbox, cursor: unknown): number | null {
  if (cursor === undefined) return 0;
  if (typeof cursor !== "string" || cursor.length > 1024) return null;
  try {
    const [inboxId, offset] = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8"));
    if (inboxId !== inbox.inboxId || !Number.isSafeInteger(offset) || offset <= 0 || offset >= inbox.ciphertextRefs.length ||
        offset % pageSize !== 0 || Buffer.from(JSON.stringify([inboxId, offset])).toString("base64url") !== cursor) return null;
    return offset;
  } catch {
    return null;
  }
}

export function createMailInbox(seed: LocalInbox[], authority: MailInboxAuthority, options: {
  clock?: () => number;
  validationClient?: Client;
} = {}) {
  const inboxes = new Map(seed.map((inbox) => [inbox.inboxId, structuredClone(inbox)]));
  const cards = new Map<string, ConfirmationCard>();
  const clock = options.clock ?? Date.now;

  async function run(input: Request, principal: Actor): Promise<Result> {
    const { screen: suppliedScreen, op: requestedOp, target, params, validateOnly, confirmation } = structuredClone(input);
    const op = Object.hasOwn(operations, requestedOp) ? requestedOp as Operation : null;
    const kind = principal?.kind;
    const actor = (kind === "human" || kind === "agent") && typeof principal.id === "string" && principal.id.trim()
      ? Object.freeze({ kind, id: principal.id }) : null;
    let auditTarget: Target | null = null;
    let validation: Audit["validation"] = "none";
    let cardId: string | null = null;
    function result(outcome: Audit["outcome"], code: string, view = screen(), card?: ConfirmationCard): Result {
      return { screen: view, audit: { op, actor, target: auditTarget, outcome, code, validation, cardId,
        timestamp: new Date(clock()).toISOString() }, ...(card ? { card } : {}) };
    }

    if (!actor) return result("denied", "INVALID_ACTOR_KIND_OR_ID");
    if (suppliedScreen !== screenId || !op) return result("denied", "SCREEN_OR_OPERATION_MISMATCH");
    const contract = operations[op];
    if (target?.objectApiName !== contract.target || typeof target.id !== "string" || !target.id.trim()) {
      return result("denied", "TARGET_OBJECT_MISMATCH");
    }

    const fields = actions[contract.action.unsanitizedApiName].parameters;
    if (!params || Object.keys(params).some((name) => !fields.some((field) => field.name === name)) ||
        fields.some(({ name, required }) => {
          const value = params[name];
          return value === undefined ? required : typeof value !== "string" || !value.trim() || value.length > 1024;
        })) return result("denied", "INVALID_PARAMETERS");

    const inboxId = params.inboxId as string;
    const inbox = inboxes.get(inboxId);
    try {
      if (!inbox || await authority.canRead(actor, inboxId) !== true) return result("denied", "INBOX_UNAVAILABLE");
    } catch {
      return result("denied", "READ_AUTHORITY_UNAVAILABLE");
    }

    const key = op === "mail.key.rotate" ? inbox.keys.find((entry) => entry.keyId === target.id && entry.keyGroup === params.keyGroup) : undefined;
    if (op === "mail.key.rotate" ? !key : target.id !== inboxId) return result("denied", "TARGET_ID_MISMATCH");
    auditTarget = { objectApiName: contract.target, id: target.id };
    if (op === "mail.inbox.open") {
      const offset = pageOffset(inbox, params.cursor);
      return offset === null ? result("denied", "INVALID_CURSOR") : result("applied", "PAGE_READ", screen(inbox, offset));
    }
    if (inbox.status !== "open") return result("denied", "INBOX_CLOSED", screen(inbox));

    const argument = (op === "mail.inbox.close" ? params.reason : params.keyGroup) as string;
    validation = "local-contract";
    const client = options.validationClient;
    if (client) {
      validation = "osdk-validate-only";
      try {
        const response = op === "mail.inbox.close"
          ? await client(closeMailInbox).applyAction({ inboxId, reason: argument }, { $validateOnly: true })
          : await client(rotateMailKey).applyAction({ inboxId, keyGroup: argument }, { $validateOnly: true });
        if (response?.result !== "VALID") return result("denied", "VALIDATION_REJECTED", screen(inbox));
      } catch {
        return result("denied", "VALIDATION_UNAVAILABLE", screen(inbox));
      }
    }
    if (validateOnly === true) return result("validated", "VALIDATE_ONLY", screen(inbox));

    const now = clock();
    for (const [id, card] of cards) {
      if (card.expiresAt <= now) cards.delete(id);
    }
    if (!confirmation) {
      if (cards.size >= 256) return result("denied", "CONFIRMATION_CAPACITY", screen(inbox));
      const card = Object.freeze({ id: randomUUID(), confirmMode: "card+reauth", screen: screenId, op,
        target: Object.freeze(auditTarget), actor, inboxId, rootId: inbox.rootId, revision: inbox.revision,
        argument, expiresAt: now + cardTtlMs, disclosure: contract.disclosure } satisfies ConfirmationCard);
      cards.set(card.id, card);
      cardId = card.id;
      return result("confirmation-required", "ROOT_CONFIRMATION_REQUIRED", screen(inbox), card);
    }

    const card = cards.get(confirmation.cardId);
    if (!card || card.op !== op || card.inboxId !== inboxId || card.target.id !== target.id ||
        card.actor.id !== actor.id || card.actor.kind !== actor.kind || card.argument !== argument ||
        card.revision !== inbox.revision || card.rootId !== inbox.rootId) {
      return result("denied", "CONFIRMATION_SCOPE_MISMATCH", screen(inbox));
    }
    cardId = card.id;
    try {
      if (typeof confirmation.proof !== "string" || !confirmation.proof ||
          await authority.verifyRootConfirmation(card, confirmation.proof) !== true) {
        return result("denied", "ROOT_REAUTH_DENIED", screen(inbox));
      }
    } catch {
      return result("denied", "ROOT_REAUTH_UNAVAILABLE", screen(inbox));
    }

    // Commit synchronously after the last await, so retries and competing
    // approvals cannot both apply against the same revision.
    const current = inboxes.get(inboxId);
    if (current !== inbox || cards.get(card.id) !== card || clock() >= card.expiresAt) {
      return result("denied", "STALE_CONFIRMATION", screen(current));
    }
    const updated: LocalInbox = key ? {
      ...inbox, revision: inbox.revision + 1,
      keys: inbox.keys.map((entry) => entry === key ? { ...entry, generation: entry.generation + 1 } : entry),
    } : { ...inbox, revision: inbox.revision + 1, status: "closed" };
    cards.delete(card.id);
    inboxes.set(inboxId, updated);
    return result("applied", key ? "KEY_GENERATION_ROTATED" : "INBOX_CLOSED", screen(updated));
  }
  return { run };
}

type ViewNode = { text: string } | {
  tag: "section" | "h1" | "p" | "ul" | "li" | "button" | "label" | "input";
  attrs: Record<string, string>;
  children: ViewNode[];
};

export function renderMailInbox(view: MailScreen, card?: ConfirmationCard): ViewNode {
  const node = (tag: Exclude<ViewNode, { text: string }>["tag"], children: ViewNode[] = [], attrs = {}): ViewNode => ({ tag, attrs, children });
  const paragraph = (value: string) => node("p", [{ text: value }]);
  const children = [node("h1", [{ text: "受信箱" }]), paragraph(localDisclosure)];
  if (view.data) {
    children.push(paragraph(view.data.inbox.status === "open" ? "利用可能" : "閉鎖済み"));
    children.push(node("ul", view.data.ciphertextRefs.map((ref) => node("li", [{ text: ref }]))));
  }
  for (const op of view.ops) {
    const contract = operations[op];
    const metadata = actions[contract.action.unsanitizedApiName];
    if (op === "mail.inbox.open") {
      if (view.nextCursor && view.data) children.push(node("button", [{ text: "次のページ" }], {
        "data-op": op, "data-target-id": view.data.inbox.inboxId, "data-cursor": view.nextCursor,
      }));
      continue;
    }
    if (!view.data) continue;
    const fields = metadata.parameters.filter((field) => field.name === "reason").map((field) =>
      node("label", [{ text: field.displayName }, node("input", [], { name: field.name, ...(field.required ? { required: "" } : {}) })]));
    const targets = op === "mail.inbox.close" ? [{ id: view.data.inbox.inboxId, label: metadata.displayName }] :
      view.data.keys.map((key) => ({ id: key.keyId, label: `${metadata.displayName}（${key.keyGroup}）` }));
    children.push(node("section", [...fields, paragraph(contract.disclosure), ...targets.map(({ id, label }) =>
      node("button", [{ text: label }], { "data-op": op, "data-target-object": contract.target, "data-target-id": id }))]));
  }
  for (const { op, reason } of view.disabledOps) {
    const metadata = actions[operations[op].action.unsanitizedApiName];
    children.push(paragraph(`${metadata.displayName}：${reason === "INBOX_CLOSED" ? "受信箱は閉鎖済み" : "対象の鍵がありません"}`));
  }
  if (card) children.push(node("section", [paragraph(card.disclosure), paragraph(card.inboxId),
    paragraph(card.argument), node("button", [{ text: "確認して root 認可へ進む" }], { "data-confirm-card": card.id })],
  { role: "alertdialog", "aria-label": "不可逆操作の確認" }));
  return node("section", children, { "data-screen": screenId, "data-status": view["screen/status"] });
}
