import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { type Env } from "../src/index.js";

const ROOT = "did:key:z6MkListed";

async function ask(method: string, path: string, headers: Record<string, string> = {}, roots?: string) {
  const passed: Request[] = [];
  const env = {
    RELAY_INVITER_ROOTS: roots,
    RELAY_UPSTREAM: { fetch: async (r: Request) => { passed.push(r); return new Response("{}", { status: 201 }); } },
  } as unknown as Env;
  const r = await worker.fetch(new Request(`https://relay.itonami.cloud${path}`, { method, headers, body: method.toUpperCase() === "GET" ? undefined : "{}" }), env);
  return { status: r.status, passed };
}

test("opening a mailbox is refused here in every spelling", async () => {
  for (const p of ["/v1/inboxes", "//v1/inboxes", "/v1/inboxes/", "/v1//inboxes", "/v1/inboxes?x=1", "/V1/INBOXES", "/v1/%69nboxes", "/v1%2Finboxes", "/v1/inboxes%2F"]) {
    for (const m of ["POST", "PoSt"]) {
      for (const headers of [{}, { authorization: "Bearer rk_any" }, { "x-relay-root": ROOT }] as Record<string, string>[]) {
        const { status, passed } = await ask(m, p, headers);
        assert.equal(status, 403, `${m} ${p}`);
        assert.equal(passed.length, 0);
      }
    }
  }
});

test("a listed root goes on to the program, which checks the signature", async () => {
  const yes = await ask("POST", "/v1/inboxes", { "x-relay-root": ROOT, "x-relay-signature": "s" }, `did:key:z6MkA, ${ROOT}`);
  assert.equal(yes.status, 201);
  assert.equal(yes.passed[0]!.headers.get("x-relay-signature"), "s");
  assert.equal((await ask("POST", "/v1/inboxes", { "x-relay-root": "did:key:z6MkB" }, ROOT)).status, 403);
  assert.equal((await ask("POST", "/v1/inboxes", {}, ROOT)).status, 403);
});

test("the other routes pass as before", async () => {
  for (const [m, p] of [["GET", "/v1/routes"], ["GET", "/v1/inboxes/a"], ["DELETE", "/v1/inboxes/a"], ["POST", "/v1/inboxes/a/keys/rotate"], ["POST", "/v1/inboxes/a/personas"]] as const) {
    const { status, passed } = await ask(m, p);
    assert.equal(status, 201, p);
    assert.equal(passed.length, 1);
  }
});
