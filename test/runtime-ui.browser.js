import assert from "node:assert/strict";
import { generateKeyPairSync, sign, verify } from "node:crypto";
import { existsSync } from "node:fs";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";

const builtModule = new URL("../out/mail-m3/src/mail_relay/mail-inbox.js", import.meta.url);
const origin = "http://localhost";
const actor = { kind: "human", id: "synthetic-user" };
const xssPayload = '<img src=x onerror="window.__xss=1; throw new Error(\'xss\')">';

function makeSeed() {
  return [
    {
      inboxId: "inbox-a",
      rootId: "fixture-root-a",
      status: "open",
      revision: 0,
      keys: [{ inboxId: "inbox-a", keyId: "key-a", keyGroup: "relay-access", generation: 1 }],
      ciphertextRefs: [xssPayload, ...Array.from({ length: 27 }, (_, i) => `synthetic-ref-${i}`)],
    },
    {
      inboxId: "inbox-b",
      rootId: "fixture-root-b",
      status: "open",
      revision: 0,
      keys: [{ inboxId: "inbox-b", keyId: "key-b", keyGroup: "relay-access", generation: 1 }],
      ciphertextRefs: [],
    },
  ];
}

const shellHtml = `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <title>Mail Relay Semantic UI</title>
</head>
<body>
  <main id="app"></main>
  <p id="audit-status" role="status"></p>
  <script type="module" src="/runtime.js"></script>
</body>
</html>
`;

const runtimeJs = `
const ALLOWED_TAGS = new Set(["section", "h1", "p", "ul", "li", "button", "label", "input"]);
const appRoot = document.getElementById("app");
const auditStatus = document.getElementById("audit-status");

let currentState = null;
let pendingRequest = null;

function mountNode(node) {
  if ("text" in node) return document.createTextNode(node.text);
  if (!ALLOWED_TAGS.has(node.tag)) {
    throw new Error(\`Unexpected view tag: \${node.tag}\`);
  }
  const el = document.createElement(node.tag);
  for (const [key, value] of Object.entries(node.attrs ?? {})) {
    if (key.toLowerCase().startsWith("on")) {
      throw new Error(\`Unexpected event handler attribute: \${key}\`);
    }
    el.setAttribute(key, value);
  }
  for (const child of node.children ?? []) {
    el.append(mountNode(child));
  }
  if (el.getAttribute("role") === "alertdialog") {
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.setAttribute("data-cancel-card", "true");
    cancel.textContent = "キャンセル";
    el.append(cancel);
  }
  return el;
}

function render(payload) {
  currentState = payload;
  appRoot.replaceChildren(mountNode(payload.tree));
  auditStatus.textContent = \`\${payload.audit.outcome}:\${payload.audit.code}\`;
  appRoot.dataset.revision = String(payload.screen?.data?.inbox?.revision ?? "");
  appRoot.dataset.keyGeneration = String(payload.screen?.data?.keys?.[0]?.generation ?? "");
}

async function dispatch(body) {
  const response = await fetch("/_mail-inbox", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(\`Local mail-inbox route failed: \${response.status}\`);
  }
  const payload = await response.json();
  if (payload.card) {
    pendingRequest = { input: body.input, cardId: payload.card.id };
  } else {
    pendingRequest = null;
  }
  render(payload);
}

appRoot.addEventListener("click", async (event) => {
  const button = event.target instanceof Element ? event.target.closest("button") : null;
  if (!button) return;

  if (button.hasAttribute("data-cancel-card")) {
    pendingRequest = null;
    const dialog = appRoot.querySelector('[role="alertdialog"]');
    dialog?.remove();
    auditStatus.textContent = "cancelled:USER_CANCELLED";
    return;
  }

  const confirmCardId = button.getAttribute("data-confirm-card");
  if (confirmCardId) {
    if (!pendingRequest || pendingRequest.cardId !== confirmCardId) return;
    await dispatch({ input: pendingRequest.input, confirmCardId });
    return;
  }

  const op = button.getAttribute("data-op");
  if (!op) return;
  const targetId = button.getAttribute("data-target-id");
  const targetObject = button.getAttribute("data-target-object") ?? "MailboxInbox";

  if (op === "mail.inbox.open") {
    const cursor = button.getAttribute("data-cursor") ?? undefined;
    await dispatch({
      input: {
        screen: "mail.inbox",
        op,
        target: { objectApiName: "MailboxInbox", id: targetId },
        params: cursor ? { inboxId: targetId, cursor } : { inboxId: targetId },
      },
    });
    return;
  }

  if (op === "mail.inbox.close") {
    const section = button.closest("section");
    const reasonInput = section?.querySelector('input[name="reason"]');
    const reason = reasonInput ? reasonInput.value : "";
    await dispatch({
      input: {
        screen: "mail.inbox",
        op,
        target: { objectApiName: targetObject, id: targetId },
        params: { inboxId: targetId, reason },
      },
    });
    return;
  }

  if (op === "mail.key.rotate") {
    const inboxId = currentState?.screen?.data?.inbox?.inboxId;
    const key = currentState?.screen?.data?.keys?.find((entry) => entry.keyId === targetId);
    await dispatch({
      input: {
        screen: "mail.inbox",
        op,
        target: { objectApiName: targetObject, id: targetId },
        params: { inboxId, keyGroup: key?.keyGroup ?? "" },
      },
    });
  }
});

const initialInbox = new URLSearchParams(window.location.search).get("inbox") ?? "inbox-a";
await dispatch({
  input: {
    screen: "mail.inbox",
    op: "mail.inbox.open",
    target: { objectApiName: "MailboxInbox", id: initialInbox },
    params: { inboxId: initialInbox },
  },
});
`;

let browser;
let createMailInbox;
let localDisclosure;
let renderMailInbox;
let rootConfirmationMessage;

before(async () => {
  assert.ok(existsSync(builtModule), "Run tsc -p osdk/tsconfig.json (or pnpm test) before the browser tests");
  ({
    createMailInbox,
    localDisclosure,
    renderMailInbox,
    rootConfirmationMessage,
  } = await import(builtModule.href));

  browser = await chromium.launch(process.env.CHROME_BIN
    ? { executablePath: process.env.CHROME_BIN }
    : { channel: "chrome" });
  console.log(`Headless Chrome ${browser.version()}`);
});

after(async () => {
  await browser?.close();
});

async function openApp(t, { inboxId = "inbox-a", reauth = "approve" } = {}) {
  const owner = generateKeyPairSync("ed25519");
  const stranger = generateKeyPairSync("ed25519");
  const pendingCards = new Map();
  const audits = [];
  let reauthMode = reauth;

  const service = createMailInbox(makeSeed(), {
    canRead: (who) => who.id === actor.id,
    async verifyRootConfirmation(card, proof) {
      return card.rootId === "fixture-root-a"
        && verify(null, Buffer.from(rootConfirmationMessage(card)), owner.publicKey, Buffer.from(proof, "base64url"));
    },
  });

  const page = await browser.newPage();
  t.after(() => page.close());

  const outsideRequests = [];
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) {
      outsideRequests.push(url.href);
      return route.abort();
    }

    if (request.method() === "GET" && url.pathname === "/") {
      return route.fulfill({
        status: 200,
        contentType: "text/html; charset=utf-8",
        body: shellHtml,
      });
    }

    if (request.method() === "GET" && url.pathname === "/runtime.js") {
      return route.fulfill({
        status: 200,
        contentType: "text/javascript; charset=utf-8",
        body: runtimeJs,
      });
    }

    if (request.method() === "GET" && url.pathname === "/favicon.ico") {
      return route.fulfill({ status: 204 });
    }

    if (request.method() === "POST" && url.pathname === "/_mail-inbox") {
      const { input, confirmCardId } = JSON.parse(request.postData() ?? "{}");
      let nextInput = input;
      if (confirmCardId) {
        const card = pendingCards.get(confirmCardId);
        const key = reauthMode === "wrong-root" ? stranger.privateKey : owner.privateKey;
        const proof = card
          ? sign(null, Buffer.from(rootConfirmationMessage(card)), key).toString("base64url")
          : "";
        nextInput = { ...input, confirmation: { cardId: confirmCardId, proof } };
      }
      const outcome = await service.run(nextInput, actor);
      audits.push(outcome.audit);
      if (outcome.card) pendingCards.set(outcome.card.id, outcome.card);
      const tree = renderMailInbox(outcome.screen, outcome.card);
      return route.fulfill({
        status: 200,
        contentType: "application/json; charset=utf-8",
        body: JSON.stringify({
          tree,
          audit: outcome.audit,
          screen: outcome.screen,
          card: outcome.card ?? null,
        }),
      });
    }

    return route.fulfill({ status: 404 });
  });

  await page.goto(`${origin}/?inbox=${encodeURIComponent(inboxId)}`);
  await page.locator('section[data-screen="mail.inbox"]').waitFor({ state: "visible" });

  return {
    page,
    outsideRequests,
    pageErrors,
    audits,
    setReauth(mode) { reauthMode = mode; },
  };
}

test("inbox renders literal untrusted ciphertext refs and paginates locally with zero outside requests", async (t) => {
  const { page, outsideRequests, pageErrors } = await openApp(t, { inboxId: "inbox-a" });

  const root = page.locator('section[data-screen="mail.inbox"]');
  assert.equal(await root.getAttribute("data-status"), "ready");
  assert.equal(await root.locator("h1").textContent(), "受信箱");
  assert.match(await root.innerText(), new RegExp(localDisclosure.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(await root.innerText(), /利用可能/);

  const items = root.locator("ul > li");
  assert.equal(await items.count(), 25);
  assert.equal(await items.first().textContent(), xssPayload);
  assert.equal(await page.locator("img").count(), 0);
  assert.equal(await page.evaluate(() => window.__xss), undefined);

  const nextButton = root.locator('button[data-op="mail.inbox.open"]');
  assert.equal(await nextButton.isVisible(), true);
  assert.equal(await nextButton.textContent(), "次のページ");
  await nextButton.click();

  await page.waitForFunction(() => document.querySelectorAll('section[data-screen="mail.inbox"] ul > li').length === 3);
  const pageTwoRefs = await items.allTextContents();
  assert.deepEqual(pageTwoRefs, ["synthetic-ref-24", "synthetic-ref-25", "synthetic-ref-26"]);
  assert.equal(await nextButton.count(), 0);
  assert.equal(await page.locator("#audit-status").textContent(), "applied:PAGE_READ");

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("empty inbox displays empty status without pagination while keeping write actions available", async (t) => {
  const { page, outsideRequests, pageErrors } = await openApp(t, { inboxId: "inbox-b" });

  const root = page.locator('section[data-screen="mail.inbox"]');
  assert.equal(await root.getAttribute("data-status"), "empty");
  assert.match(await root.innerText(), /利用可能/);
  assert.equal(await root.locator("ul > li").count(), 0);
  assert.equal(await root.locator('button[data-op="mail.inbox.open"]').count(), 0);
  assert.equal(await root.locator('button[data-op="mail.inbox.close"]').isVisible(), true);
  assert.equal(await root.locator('button[data-op="mail.key.rotate"]').isVisible(), true);

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("close inbox opens confirmation alertdialog and cancelling or failing root reauth leaves inbox open", async (t) => {
  const { page, outsideRequests, pageErrors, setReauth } = await openApp(t, { inboxId: "inbox-a" });

  // Blank closure reason is rejected before any confirmation dialog opens.
  await page.locator('input[name="reason"]').fill("   ");
  await page.locator('button[data-op="mail.inbox.close"]').click();
  await page.waitForFunction(() => document.querySelector("#audit-status")?.textContent === "denied:INVALID_PARAMETERS");
  assert.equal(await page.locator('[role="alertdialog"]').count(), 0);

  // Reopen inbox-a after error view and submit a valid closure reason.
  await page.goto(`${origin}/?inbox=inbox-a`);
  await page.locator('section[data-screen="mail.inbox"][data-status="ready"]').waitFor({ state: "visible" });

  await page.locator('input[name="reason"]').fill("fixture closure");
  await page.locator('button[data-op="mail.inbox.close"]').click();

  const dialog = page.locator('section[role="alertdialog"][aria-label="不可逆操作の確認"]');
  await dialog.waitFor({ state: "visible" });
  const dialogText = await dialog.innerText();
  assert.match(dialogText, /受信箱を閉鎖して利用枠を解放します。保存済みの暗号文は消去されません。/);
  assert.match(dialogText, /inbox-a/);
  assert.match(dialogText, /fixture closure/);
  assert.equal(await dialog.locator("button[data-confirm-card]").textContent(), "確認して root 認可へ進む");

  // User cancels the irreversible operation: dialog closes and inbox remains open at revision 0.
  await dialog.locator("button[data-cancel-card]").click();
  await dialog.waitFor({ state: "detached" });
  assert.equal(await page.locator("#audit-status").textContent(), "cancelled:USER_CANCELLED");
  assert.equal(await page.locator("#app").getAttribute("data-revision"), "0");
  assert.match(await page.locator('section[data-screen="mail.inbox"]').innerText(), /利用可能/);

  // Re-open the confirmation card and deny root reauth (wrong root key).
  setReauth("wrong-root");
  await page.locator('input[name="reason"]').fill("fixture closure");
  await page.locator('button[data-op="mail.inbox.close"]').click();
  await dialog.waitFor({ state: "visible" });
  await dialog.locator("button[data-confirm-card]").click();

  await page.waitForFunction(() => document.querySelector("#audit-status")?.textContent === "denied:ROOT_REAUTH_DENIED");
  assert.equal(await dialog.count(), 0);
  assert.equal(await page.locator("#app").getAttribute("data-revision"), "0");
  assert.match(await page.locator('section[data-screen="mail.inbox"]').innerText(), /利用可能/);

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});

test("root-confirmed key rotation and inbox closure update visible DOM and disable write actions", async (t) => {
  const { page, outsideRequests, pageErrors } = await openApp(t, { inboxId: "inbox-a", reauth: "approve" });
  const dialog = page.locator('section[role="alertdialog"][aria-label="不可逆操作の確認"]');

  // Rotate relay key with valid owner root signature.
  assert.equal(await page.locator("#app").getAttribute("data-key-generation"), "1");
  await page.locator('button[data-op="mail.key.rotate"]').click();
  await dialog.waitFor({ state: "visible" });
  const rotateDialogText = await dialog.innerText();
  assert.match(rotateDialogText, /旧リレーアクセス鍵が無効になります。保存済みの暗号文は再暗号化されません。/);
  assert.match(rotateDialogText, /relay-access/);
  await dialog.locator("button[data-confirm-card]").click();

  await page.waitForFunction(() => document.querySelector("#audit-status")?.textContent === "applied:KEY_GENERATION_ROTATED");
  assert.equal(await page.locator("#app").getAttribute("data-key-generation"), "2");
  assert.equal(await page.locator("#app").getAttribute("data-revision"), "1");
  assert.match(await page.locator('section[data-screen="mail.inbox"]').innerText(), /利用可能/);

  // Close inbox with valid owner root signature.
  await page.locator('input[name="reason"]').fill("retire fixture inbox");
  await page.locator('button[data-op="mail.inbox.close"]').click();
  await dialog.waitFor({ state: "visible" });
  await dialog.locator("button[data-confirm-card]").click();

  await page.waitForFunction(() => document.querySelector("#audit-status")?.textContent === "applied:INBOX_CLOSED");
  const root = page.locator('section[data-screen="mail.inbox"]');
  assert.equal(await page.locator("#app").getAttribute("data-revision"), "2");
  assert.equal(await root.locator('button[data-op="mail.inbox.close"]').count(), 0);
  assert.equal(await root.locator('button[data-op="mail.key.rotate"]').count(), 0);
  const closedText = await root.innerText();
  assert.match(closedText, /閉鎖済み/);
  assert.match(closedText, /受信箱を閉鎖する：受信箱は閉鎖済み/);
  assert.match(closedText, /リレーアクセス鍵を更新する：受信箱は閉鎖済み/);
  assert.equal(await root.locator("ul > li").first().textContent(), xssPayload);

  assert.deepEqual(pageErrors, []);
  assert.equal(outsideRequests.length, 0, `Unexpected outside requests: ${outsideRequests.join(", ")}`);
});
