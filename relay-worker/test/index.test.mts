// The binding objects are stand-ins in memory; the program and the cryptography are the real ones.
// Each request is asked twice: of the program alone and of the worker with the rule in front.
import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
// @ts-ignore built by `pnpm run build`
import worker from "../out/index.js";
// @ts-ignore
import program from "../out/live.js";

const HOST = "https://relay.itonami.cloud";
const ctx = { waitUntil() {}, passThroughOnException() {} };

function kv() {
  const m = new Map<string, string>();
  return { m, get: async (k: string) => m.get(k) ?? null, put: async (k: string, v: string) => void m.set(k, v) };
}
function r2() {
  const m = new Map<string, { v: any; etag: string }>();
  let n = 0;
  return {
    m,
    async put(k: string, v: any, o?: any) {
      const old = m.get(k);
      if (o?.onlyIf?.etagDoesNotMatch === "*" && old) return null;
      if (o?.onlyIf?.etagMatches && o.onlyIf.etagMatches !== old?.etag) return null;
      const etag = `e${++n}`;
      m.set(k, { v, etag });
      return { etag };
    },
    async get(k: string) {
      const hit = m.get(k);
      if (!hit) return null;
      const text = typeof hit.v === "string" ? hit.v : Buffer.from(hit.v).toString("latin1");
      return { etag: hit.etag, text: async () => text, json: async () => JSON.parse(text), arrayBuffer: async () => Uint8Array.from(hit.v).buffer };
    },
    list: async (o: any) => ({ objects: [...m.keys()].filter((k) => k.startsWith(o.prefix)).sort().map((key) => ({ key })) }),
  };
}
const RAW = (to: string) => `From: Offers <offers@example.com>\r\nTo: ${to}\r\nSubject: hello\r\nContent-Type: text/plain\r\n\r\nhello\r\n`;
const WEBHOOK_KEY = Buffer.from("a test key, nowhere else in use").toString("base64");
function makeEnv(roots?: string) {
  const state = { to: "" };
  const env: any = {
    RELAY_DIR: kv(), MAIL_BUCKET: r2(), RESEND_API_KEY: "test", RESEND_WEBHOOK_SECRET: `whsec_${WEBHOOK_KEY}`,
    RESEND_RECEIVING_DOMAINS: "mail.itonami.cloud",
    RESEND_FETCH: async (u: string) => {
      if (u.includes("/emails/receiving/")) return Response.json({ id: "m1", from: "offers@example.com", to: [state.to], created_at: "2026-08-28T00:00:00Z", raw: { download_url: "https://raw.test/m" } });
      if (u.startsWith("https://raw.test/")) return new Response(RAW(state.to).replace("hello", "second"));
      return Response.json({ id: "sent_1" });
    },
    state,
  };
  if (roots !== undefined) env.RELAY_INVITER_ROOTS = roots;
  return env;
}

const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function b58(bytes: Uint8Array): string {
  let n = BigInt(`0x${Buffer.from(bytes).toString("hex")}`), s = "";
  for (; n > 0n; n /= 58n) s = B58[Number(n % 58n)] + s;
  return s;
}
async function makeRoot() {
  const pair = (await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"])) as CryptoKeyPair;
  const pub = new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey));
  const did = `did:key:z${b58(Uint8Array.from([0xed, 1, ...pub]))}`;
  const sign = async (method: string, path: string, at = Math.floor(Date.now() / 1000), nonce = "n-1") => ({
    "x-relay-root": did, "x-relay-timestamp": String(at), "x-relay-nonce": nonce,
    "x-relay-signature": Buffer.from(await crypto.subtle.sign({ name: "Ed25519" }, pair.privateKey,
      new TextEncoder().encode(["mail-relay.authz.v1", method, path, at, nonce].join("\n")))).toString("base64url"),
  });
  return { did, sign };
}
const PUB = Buffer.from(new Uint8Array(32).fill(9)).toString("base64url");
const ask = (w: any, env: any, method: string, path: string, headers: Record<string, string> = {}, body?: unknown) =>
  w.fetch(new Request(HOST + path, { method, headers, body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body) }), env, ctx) as Promise<Response>;
/** A box that exists already, made with the program alone. */
async function withBox(env: any, root: string) {
  const r = await ask(program, env, "POST", "/v1/inboxes", {}, { root, pub: PUB, origin: "test" });
  assert.equal(r.status, 201);
  return (await r.json()) as { inbox: string; key: string; address: string };
}
const names = (env: any) => [...env.RELAY_DIR.m.keys()];
async function refused(env: any, method: string, path: string, headers: Record<string, string>, body: unknown, why: string) {
  const before = names(env);
  const r = await ask(worker, env, method, path, headers, body);
  assert.equal(r.status, 403, why);
  assert.deepEqual(await r.json(), { ok: false, error: "mail-relay/root-not-listed" }, why);
  assert.deepEqual(names(env), before, why);
}

test("the program in this folder is the one that runs", () => {
  const sum = (f: string) => createHash("sha256").update(readFileSync(new URL(f, import.meta.url))).digest("hex");
  assert.equal(sum("../live/worker.js"), "efdae5108c1ace4bdce5ddb56dd5a0f7a6df02b4c141bdf5d9471875de2ff92d");
  assert.equal(sum("../out/live.js"), sum("../live/worker.js"));
});

test("nobody opens a mailbox while the list is empty", async () => {
  const root = await makeRoot();
  const open = { root: root.did, pub: PUB, origin: "x" };
  for (const list of [undefined, "", " , "]) {
    const env = makeEnv(list);
    const box = await withBox(env, root.did);
    await refused(env, "POST", "/v1/inboxes", {}, undefined, "no body");
    await refused(env, "POST", "/v1/inboxes", {}, open, "no key");
    await refused(env, "POST", "/v1/inboxes", { authorization: "Bearer rk_wrong" }, open, "wrong key");
    await refused(env, "POST", "/v1/inboxes", { authorization: `Bearer ${box.key}` }, open, "key of a box");
    await refused(env, "POST", "/v1/inboxes", await root.sign("POST", "/v1/inboxes"), open, "signed, not listed");
  }
});

test("with a list, only a listed root that signed this request opens a mailbox", async () => {
  const listed = await makeRoot(), other = await makeRoot();
  const env = makeEnv(`did:key:z6MkOther, ${listed.did}`);
  const P = "/v1/inboxes", open = { root: listed.did, pub: PUB, origin: "x" };
  const good = await listed.sign("POST", P), now = Math.floor(Date.now() / 1000);
  await refused(env, "POST", P, {}, open, "no signature");
  await refused(env, "POST", P, { "x-relay-root": listed.did }, open, "the name alone");
  await refused(env, "POST", P, await other.sign("POST", P), { ...open, root: other.did }, "another root");
  await refused(env, "POST", P, { ...(await other.sign("POST", P)), "x-relay-root": listed.did }, open, "signed by another root");
  await refused(env, "POST", P, await listed.sign("DELETE", P), open, "signed for another method");
  await refused(env, "POST", P, await listed.sign("POST", `${P}/inbox_a/keys/rotate`), open, "signed for another path");
  await refused(env, "POST", P, await listed.sign("POST", P, now - 400), open, "too old");
  await refused(env, "POST", P, await listed.sign("POST", P, now + 400), open, "too new");
  await refused(env, "POST", P, { ...good, "x-relay-nonce": "n-2" }, open, "other nonce");
  await refused(env, "POST", P, { ...good, "x-relay-nonce": "" }, open, "no nonce");
  await refused(env, "POST", P, { ...good, "x-relay-signature": "%%%" }, open, "broken signature");
  await refused(env, "POST", P, good, { ...open, root: other.did }, "a box for somebody else");
  await refused(env, "POST", P, good, "{", "broken body");
  const r = await ask(worker, env, "POST", P, good, open);
  assert.equal(r.status, 201);
  assert.match(((await r.json()) as any).address, /@mail\.itonami\.cloud$/);
});

test("the rule holds for every spelling", async () => {
  const env = makeEnv();
  const open = { root: "did:key:z6MkOwner", pub: PUB, origin: "x" };
  for (const p of ["/v1/inboxes", "//v1/inboxes", "/v1/inboxes/", "/v1//inboxes", "///v1///inboxes///", "/v1/inboxes?x=1", "/v1/./inboxes", "/v1/x/../inboxes", "/V1/INBOXES", "/v1/Inboxes",
    "/v1/%69nboxes", "/v1/%2569nboxes", "/v1%2Finboxes", "/v1/inboxes%2F", "/v1/inboxes/%20", "/v1\\inboxes", "/v1/inboxes#x"]) {
    await refused(env, "POST", p, {}, open, p);
  }
  for (const m of ["post", "Post", "PoSt"]) await refused(env, m, "/v1/inboxes", {}, open, m);
  // Nothing that is refused now would have been a different route of the program.
  for (const [m, p] of [["GET", "/v1/inboxes"], ["PUT", "/v1/inboxes"], ["POST", "/v1/inboxes/x"], ["POST", "/v2/inboxes"], ["POST", "/inboxes"]] as const) {
    const [a, b] = [await ask(program, env, m, p), await ask(worker, env, m, p)];
    assert.equal(a.status, 404);
    assert.deepEqual([b.status, await b.text()], [a.status, await a.text()]);
  }
});

test("the route table says it", async () => {
  const a = (await (await ask(program, makeEnv(), "GET", "/v1/routes")).json()) as any;
  const b = (await (await ask(worker, makeEnv(), "GET", "/v1/routes")).json()) as any;
  assert.equal(b.routes[0].path, "/v1/inboxes");
  assert.equal(b.routes[0].auth, "root");
  assert.deepEqual(b.routes.filter((r: any) => r.auth === "none"), []);
  assert.deepEqual({ ...b, routes: b.routes.slice(1) }, { ...a, routes: a.routes.slice(1) });
});

// Two equal worlds, one behind each worker; answers are compared without what is random in them.
const plain = (s: string) => s.replace(/rk_[\w-]{20,}/g, "KEY").replace(/sha256:[0-9a-f]{64}/g, "DIGEST").replace(/inbox_[\w-]{12}/g, "BOX")
  .replace(/[a-z]+(-[a-z]+){3}@/g, "WORDS@").replace(/"(opened_at)":\d+/g, '"$1":0').replace(/msg_[\w-]+/g, "MSG").replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, "TIME");

test("every other route answers as before", async () => {
  const root = await makeRoot(), stranger = await makeRoot();
  const world = async (w: any) => {
    const env = makeEnv(), box = await withBox(env, root.did), out: string[] = [];
    const key = { authorization: `Bearer ${box.key}` }, B = `/v1/inboxes/${box.inbox}`;
    const go = async (m: string, p: string, h: any = {}, b?: unknown) => {
      const r = await ask(w, env, m, p, h, b), t = await r.text();
      out.push(plain(`${m} ${p} ${r.status} ${r.headers.get("content-type")} ${t}`));
      return t;
    };
    await go("GET", B); await go("GET", B, { authorization: "Bearer rk_wrong" }); await go("GET", B, key);
    const face = JSON.parse(await go("POST", `${B}/personas`, key, { party: "example.com" })).address as string;
    await go("POST", `${B}/webhooks`, key, { url: "http://example.com" });
    await go("GET", `${B}/messages`, key); await go("GET", `${B}/messages/none`, key); await go("GET", `${B}/threads`, key);
    await go("POST", `${B}/messages`, key, { address: face, to: ["a@example.com"], subject: "s", text: "t" });
    await go("POST", `${B}/messages`, {}, { address: face, to: ["a@example.com"] });
    await go("POST", `${B}/messages`, key, "{");
    await go("GET", `/v1/personas/${face}/senders`, key); await go("DELETE", `/v1/personas/${face}`, key);
    await go("POST", `${B}/keys/rotate`, { "x-relay-root": root.did });
    await go("POST", `${B}/keys/rotate`, await stranger.sign("POST", `${B}/keys/rotate`));
    await go("POST", `${B}/keys/rotate`, await root.sign("POST", `${B}/keys/rotate`));
    await go("DELETE", B, await root.sign("DELETE", B));
    for (const p of ["/", "/health", "/v1/dairi/channels", "/v1/nope", "/v1/inboxes/none"]) await go("GET", p);
    return out;
  };
  const [a, b] = [await world(program), await world(worker)];
  assert.deepEqual(b, a);
  for (const want of [/^GET \S+ 200/, /^POST \S+personas 201/, /^POST \S+messages 202/, /^GET \S+threads 501/, /^POST \S+rotate 200/, /^POST \S+rotate 409/, /^POST \S+rotate 401/, /^DELETE \S+BOX 200/]) assert.ok(a.some((x) => want.test(x)), String(want));
});

test("incoming mail arrives as before, by both ways", async () => {
  const run = async (w: any) => {
    const env = makeEnv(), box = await withBox(env, "did:key:z6MkOwner"), rejected: string[] = [];
    const mail = (to: string) => ({ from: "offers@example.com", to, rawSize: RAW(to).length, raw: new Response(RAW(to)).body, setReject: (s: string) => rejected.push(s) });
    await w.email(mail(box.address), env, ctx);
    await w.email(mail("nobody@mail.itonami.cloud"), env, ctx);
    const one = env.MAIL_BUCKET.m.size;
    env.state.to = box.address;
    const body = JSON.stringify({ type: "email.received", data: { email_id: "m1", to: [box.address] } });
    const at = String(Math.floor(Date.now() / 1000));
    const sig = createHmac("sha256", Buffer.from(WEBHOOK_KEY, "base64")).update(`e1.${at}.${body}`).digest("base64");
    const h = { "svix-id": "e1", "svix-timestamp": at, "svix-signature": `v1,${sig}` };
    const answers = [];
    for (const headers of [h, h, { ...h, "svix-signature": "v1,AAAA" }]) {
      const r = await ask(w, env, "POST", "/webhooks/resend", headers, body);
      answers.push(`${r.status} ${plain(await r.text())}`);
    }
    const r = await ask(w, env, "GET", `/v1/inboxes/${box.inbox}/messages`, { authorization: `Bearer ${box.key}` });
    return { rejected, one, all: env.MAIL_BUCKET.m.size, answers, messages: ((await r.json()) as any).messages.length };
  };
  const [a, b] = [await run(program), await run(worker)];
  assert.deepEqual(b, a);
  assert.equal(a.rejected.length, 1);
  assert.equal(a.messages, 2, JSON.stringify(a));
});
