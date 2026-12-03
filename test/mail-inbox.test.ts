import assert from "node:assert/strict";
import { generateKeyPairSync, sign, verify } from "node:crypto";
import { test } from "node:test";
import { createClient } from "@osdk/client";
import { createMailInbox, renderMailInbox, rootConfirmationMessage, type Actor, type ConfirmationCard,
  type LocalInbox } from "../src/mail_relay/mail-inbox.js";

const actor = { kind: "human", id: "synthetic-user" } as const;
const agent = { kind: "agent", id: "synthetic-agent" } as const;
const syntheticText = '<img src=x onerror="throw 1">';
const seed: LocalInbox[] = [
  { inboxId: "inbox-a", rootId: "fixture-root-a", status: "open", revision: 0,
    keys: [{ inboxId: "inbox-a", keyId: "key-a", keyGroup: "relay-access", generation: 1 }],
    ciphertextRefs: [syntheticText, ...Array.from({ length: 27 }, (_, i) => `synthetic-ref-${i}`)] },
  { inboxId: "inbox-b", rootId: "fixture-root-b", status: "open", revision: 0,
    keys: [{ inboxId: "inbox-b", keyId: "key-b", keyGroup: "relay-access", generation: 1 }], ciphertextRefs: [] },
];

const request = (op: string, objectApiName: string, id: string, params: Record<string, unknown>) =>
  ({ op, screen: "mail.inbox", target: { objectApiName, id }, params });
const open = (id = "inbox-a", cursor?: string) => request("mail.inbox.open", "MailboxInbox", id, { inboxId: id, cursor });
const close = request("mail.inbox.close", "MailboxInbox", "inbox-a", { inboxId: "inbox-a", reason: "fixture closure" });
const rotate = request("mail.key.rotate", "RelayKey", "key-a", { inboxId: "inbox-a", keyGroup: "relay-access" });

function fixture(options?: Parameters<typeof createMailInbox>[2]) {
  const owner = generateKeyPairSync("ed25519");
  const stranger = generateKeyPairSync("ed25519");
  const service = createMailInbox(seed, {
    canRead: (who) => who.id === actor.id || who.id === agent.id,
    async verifyRootConfirmation(card, proof) {
      return card.rootId === "fixture-root-a" && verify(null, Buffer.from(rootConfirmationMessage(card)),
        owner.publicKey, Buffer.from(proof, "base64url"));
    },
  }, options);
  function confirm(card: ConfirmationCard, wrongRoot = false) {
    return { cardId: card.id, proof: sign(null, Buffer.from(rootConfirmationMessage(card)),
      wrongRoot ? stranger.privateKey : owner.privateKey).toString("base64url") };
  }
  return { ...service, confirm };
}

test("mail.inbox opens stable cursor pages, rejects cross-inbox cursors and handles empty pages", async () => {
  const { run } = fixture();
  const first = await run(open(), actor);
  assert.equal(first.screen["screen/status"], "ready");
  assert.equal(first.screen.data?.inbox.status, "open");
  assert.equal(first.screen.data?.ciphertextRefs.length, 25);
  assert.ok(first.screen.nextCursor);
  const second = await run(open("inbox-a", first.screen.nextCursor), actor);
  assert.equal(second.screen.nextCursor, null);
  assert.deepEqual([...first.screen.data!.ciphertextRefs, ...second.screen.data!.ciphertextRefs], seed[0].ciphertextRefs);
  assert.equal((await run(open("inbox-b", first.screen.nextCursor), actor)).audit.code, "INVALID_CURSOR");
  assert.equal((await run(open("inbox-a", "garbled"), actor)).audit.code, "INVALID_CURSOR");
  assert.equal((await run(open("inbox-b"), actor)).screen["screen/status"], "empty");
});

test("actor, screen, ontology object and target ID guards deny without mutations", async () => {
  const { run } = fixture();
  assert.equal((await run(close, { ...actor, kind: "service" } as unknown as Actor)).audit.code, "INVALID_ACTOR_KIND_OR_ID");
  assert.equal((await run({ ...close, screen: "wrong-screen" }, actor)).audit.code, "SCREEN_OR_OPERATION_MISMATCH");
  assert.equal((await run({ ...rotate, target: close.target }, actor)).audit.code, "TARGET_OBJECT_MISMATCH");
  assert.equal((await run({ ...rotate, target: { ...rotate.target, id: "key-b" } }, actor)).audit.code, "TARGET_ID_MISMATCH");
  assert.equal((await run({ ...close, params: { inboxId: "inbox-a", reason: " " } }, actor)).audit.code, "INVALID_PARAMETERS");
  assert.equal((await run(open(), { ...actor, id: "unauthorized" })).screen.data, null);
  assert.equal((await run(open(), actor)).screen.data?.inbox.revision, 0);
});

test("close requires a card and fresh owner-root signature bound to the exact request", async () => {
  let now = 1_000;
  const { run, confirm } = fixture({ clock: () => now });
  const validation = await run({ ...close, validateOnly: true }, actor);
  assert.equal(validation.audit.outcome, "validated");
  assert.equal(validation.audit.validation, "local-contract");
  assert.equal(validation.card, undefined);
  const pending = await run(close, actor);
  assert.equal(pending.audit.outcome, "confirmation-required");
  assert.equal(pending.card?.confirmMode, "card+reauth");
  const card = pending.card!;
  assert.equal((await run({ ...close, confirmation: confirm(card, true) }, actor)).audit.code, "ROOT_REAUTH_DENIED");
  assert.equal((await run({ ...close, confirmation: confirm(card) }, agent)).audit.code, "CONFIRMATION_SCOPE_MISMATCH");
  assert.equal((await run({ ...close, params: { ...close.params, reason: "changed" }, confirmation: confirm(card) }, actor))
    .audit.code, "CONFIRMATION_SCOPE_MISMATCH");
  now = card.expiresAt;
  assert.equal((await run({ ...close, confirmation: confirm(card) }, actor)).audit.outcome, "denied");
  assert.equal((await run(open(), actor)).screen.data?.inbox.status, "open");

  const fresh = (await run(close, actor)).card!;
  const closed = await run({ ...close, confirmation: confirm(fresh) }, actor);
  assert.equal(closed.audit.outcome, "applied");
  assert.deepEqual(closed.audit.actor, actor);
  assert.equal(closed.audit.cardId, fresh.id);
  assert.equal(closed.screen.data?.inbox.status, "closed");
  assert.equal(closed.screen.data?.inbox.revision, 1);
  assert.equal(closed.screen["screen/status"], "ready");
  assert.equal(closed.screen.disabledOps.length, 2);
  assert.equal(closed.screen.data?.ciphertextRefs[0], syntheticText);
  assert.equal((await run({ ...close, confirmation: confirm(fresh) }, actor)).audit.outcome, "denied");
});

test("rotate advances only the bound key generation and concurrent confirmation applies once", async () => {
  const { run, confirm } = fixture();
  const card = (await run(rotate, agent)).card!;
  assert.equal((await run({ ...close, confirmation: confirm(card) }, agent)).audit.code, "CONFIRMATION_SCOPE_MISMATCH");
  const approved = { ...rotate, confirmation: confirm(card) };
  const runs = await Promise.all([run(approved, agent), run(approved, agent)]);
  assert.deepEqual(runs.map(({ audit }) => audit.outcome).sort(), ["applied", "denied"]);
  const after = await run(open(), agent);
  assert.equal(after.screen.data?.keys[0].generation, 2);
  assert.equal(after.screen.data?.inbox.status, "open");
  assert.equal(after.screen.data?.ciphertextRefs[0], syntheticText);
  assert.equal((await run(open("inbox-b"), agent)).screen.data?.keys[0].generation, 1);
});

test("generated OSDK actions send only VALIDATE_ONLY and invalid responses fail closed", async () => {
  const sent: { path: string; body: { options: { mode: string } } }[] = [];
  let validation = "INVALID";
  const client = createClient("https://mail-fixture.invalid", "ri.ontology.fixture", async () => "fixture-token", undefined,
    async (input, init) => {
      const req = new Request(input, init);
      const path = new URL(req.url).pathname;
      assert.equal(new URL(req.url).hostname, "mail-fixture.invalid");
      const apiName = path.includes("close-mail-inbox") ? "close-mail-inbox" : "rotate-mail-key";
      if (req.method === "GET") {
        const parameter = { dataType: { type: "string" }, required: true };
        return Response.json({ apiName, rid: `ri.action.${apiName}`, operations: [],
          parameters: { inboxId: parameter, reason: parameter, keyGroup: parameter } });
      }
      sent.push({ path, body: await req.json() });
      return Response.json({ validation: { result: validation, parameters: {}, submissionCriteria: [] } });
    });
  const { run, confirm } = fixture({ validationClient: client });
  assert.equal((await run(close, actor)).audit.code, "VALIDATION_REJECTED");
  assert.equal((await run(open(), actor)).screen.data?.inbox.revision, 0);
  validation = "VALID";
  const dry = await run({ ...rotate, validateOnly: true }, actor);
  assert.equal(dry.audit.outcome, "validated");
  assert.equal(dry.audit.validation, "osdk-validate-only");
  const card = (await run(rotate, actor)).card!;
  validation = "INVALID";
  assert.equal((await run({ ...rotate, confirmation: confirm(card) }, actor)).audit.code, "VALIDATION_REJECTED");
  assert.equal((await run(open(), actor)).screen.data?.keys[0].generation, 1);
  assert.deepEqual(sent.map(({ body }) => body.options.mode), Array(4).fill("VALIDATE_ONLY"));
  assert.match(sent[0].path, /close-mail-inbox\/apply$/);
  assert.match(sent[1].path, /rotate-mail-key\/apply$/);
});

test("pure Semantic UI nodes render literal untrusted text, disclosures and bound actions", async () => {
  const { run } = fixture();
  const pending = await run(close, actor);
  const tree = renderMailInbox(pending.screen, pending.card);
  const serialized = JSON.stringify(tree);
  assert.ok(serialized.includes(JSON.stringify({ text: syntheticText })));
  assert.doesNotMatch(serialized, /"tag":"img"|"innerHTML"|"onerror":/);
  assert.match(serialized, /保存済みの暗号文は消去されません/);
  assert.match(serialized, /保存済みの暗号文は再暗号化されません/);
  assert.match(serialized, /ローカル検証モード/);
  assert.match(serialized, /"data-target-id":"key-a"/);
  assert.match(serialized, /"role":"alertdialog"/);
});
