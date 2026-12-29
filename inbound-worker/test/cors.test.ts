import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { type Env, type UpstreamFetcher } from "../src/index.js";
import {
  ALLOWED_CORS_ORIGINS,
  CORS_ALLOW_HEADERS,
  CORS_ALLOW_METHODS,
  CORS_MAX_AGE_SECONDS,
} from "../src/cors.js";

class OkKV {
  async get(): Promise<string | null> { return null; }
}

class FailKV {
  async get(): Promise<string | null> { throw new Error("kv-internal-secret-detail"); }
}

class OkR2 {
  async head(): Promise<object | null> { return null; }
}

function makeEnv(opts?: { upstream?: UpstreamFetcher; kv?: OkKV | FailKV }): Env {
  return {
    RELAY_DIR: (opts?.kv ?? new OkKV()) as unknown as KVNamespace,
    MAIL_BUCKET: new OkR2() as unknown as R2Bucket,
    RELAY_UPSTREAM: opts?.upstream,
    ALLOWED_INBOUND_DOMAINS: "email.awai.network",
    CANONICAL_MAIL_DOMAIN: "mail.itonami.cloud",
    MAX_MESSAGE_BYTES: "26214400",
  };
}

function hasOriginVary(res: Response): boolean {
  const vary = res.headers.get("vary") ?? "";
  return vary.split(",").map((t) => t.trim().toLowerCase()).includes("origin");
}

test("OPTIONS preflight allows only exact allowlisted origins with 204 and exact headers", async () => {
  const paths = ["/v1/inboxes/test/messages", "/health", "/v1/dairi/channels"];
  for (const origin of ALLOWED_CORS_ORIGINS) {
    for (const path of paths) {
      let upstreamCalled = false;
      const upstream: UpstreamFetcher = {
        async fetch() {
          upstreamCalled = true;
          return new Response("unexpected", { status: 500 });
        },
      };
      const req = new Request("https://relay.itonami.cloud" + path, {
        method: "OPTIONS",
        headers: {
          Origin: origin,
          "Access-Control-Request-Method": "GET",
          "Access-Control-Request-Headers": "Authorization, Content-Type",
        },
      });
      const res = await worker.fetch(req, makeEnv({ upstream }));
      assert.equal(res.status, 204, `${origin} ${path}`);
      assert.equal(await res.text(), "", `${origin} ${path}`);
      assert.equal(res.headers.get("access-control-allow-origin"), origin, `${origin} ${path}`);
      assert.equal(res.headers.get("access-control-allow-methods"), CORS_ALLOW_METHODS);
      assert.equal(res.headers.get("access-control-allow-headers"), CORS_ALLOW_HEADERS);
      assert.equal(res.headers.get("access-control-max-age"), CORS_MAX_AGE_SECONDS);
      assert.equal(res.headers.get("access-control-allow-credentials"), null);
      assert.equal(hasOriginVary(res), true);
      assert.equal(upstreamCalled, false);
    }
  }
});

test("OPTIONS preflight rejects disallowed, spoofed, wildcard, null, and missing origins", async () => {
  const badOrigins: Array<string | null> = [
    "https://evil.example",
    "http://awai.network",
    "https://awai.network/",
    "https://sub.awai.network",
    "https://awai.network.evil.example",
    "null",
    "*",
    null,
  ];
  for (const origin of badOrigins) {
    const headers: Record<string, string> = { "Access-Control-Request-Method": "GET" };
    if (origin !== null) headers["Origin"] = origin;
    const req = new Request("https://relay.itonami.cloud/v1/inboxes/test/messages", {
      method: "OPTIONS",
      headers,
    });
    const res = await worker.fetch(req, makeEnv());
    assert.equal(res.status, 403, String(origin));
    assert.equal(res.headers.get("access-control-allow-origin"), null, String(origin));
    assert.equal(res.headers.get("access-control-allow-methods"), null, String(origin));
    assert.equal(res.headers.get("access-control-allow-headers"), null, String(origin));
    assert.equal(res.headers.get("access-control-allow-credentials"), null, String(origin));
    assert.equal(hasOriginVary(res), true, String(origin));
    const body = (await res.json()) as { ok: boolean; error: string };
    assert.equal(body.ok, false);
    assert.equal(body.error, "cors-origin-not-allowed");
  }
});

test("GET /health attaches allowlisted CORS on 200 and 503, omits for disallowed origins", async () => {
  for (const origin of ALLOWED_CORS_ORIGINS) {
    const res = await worker.fetch(
      new Request("https://relay.itonami.cloud/health", { headers: { Origin: origin } }),
      makeEnv(),
    );
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("access-control-allow-origin"), origin);
    assert.equal(hasOriginVary(res), true);
    const body = (await res.json()) as Record<string, unknown>;
    assert.deepEqual(body, {
      ok: true,
      service: "awai-email-inbound",
      checks: { directory: true, mailStore: true },
      allowedDomains: ["email.awai.network"],
      zeroAccess: true,
    });
  }

  const evil = await worker.fetch(
    new Request("https://relay.itonami.cloud/health", { headers: { Origin: "https://evil.example" } }),
    makeEnv(),
  );
  assert.equal(evil.status, 200);
  assert.equal(evil.headers.get("access-control-allow-origin"), null);
  assert.equal(hasOriginVary(evil), true);

  const degraded = await worker.fetch(
    new Request("https://relay.itonami.cloud/health", { headers: { Origin: "https://awai.network" } }),
    makeEnv({ kv: new FailKV() }),
  );
  assert.equal(degraded.status, 503);
  assert.equal(degraded.headers.get("access-control-allow-origin"), "https://awai.network");
  assert.equal(hasOriginVary(degraded), true);
  const text = await degraded.text();
  assert.ok(!text.includes("kv-internal-secret-detail"));
});

test("GET /v1/inboxes/test/messages without valid Bearer token fails closed with 401 and CORS", async () => {
  let upstreamCalled = false;
  const upstream: UpstreamFetcher = {
    async fetch() {
      upstreamCalled = true;
      return new Response(JSON.stringify({ ok: true, messages: [] }), { status: 200 });
    },
  };

  for (const [label, auth, origin, expectedAcao] of [
    ["missing auth allowlisted", null, "https://awai.network", "https://awai.network"],
    ["missing auth disallowed", null, "https://evil.example", null],
    ["blank bearer allowlisted", "Bearer   ", "https://mail.awai.network", "https://mail.awai.network"],
    ["non-bearer scheme", "Basic dXNlcjpwYXNz", "https://drive.awai.network", "https://drive.awai.network"],
  ] as const) {
    const headers: Record<string, string> = { Origin: origin };
    if (auth !== null) headers["Authorization"] = auth;
    const res = await worker.fetch(
      new Request("https://relay.itonami.cloud/v1/inboxes/test/messages", { headers }),
      makeEnv({ upstream }),
    );
    assert.equal(res.status, 401, label);
    assert.equal(res.headers.get("access-control-allow-origin"), expectedAcao, label);
    assert.equal(hasOriginVary(res), true, label);
    const body = (await res.json()) as { ok: boolean; error: string; basis: unknown };
    assert.deepEqual(body, { ok: false, error: "mail-relay.authz/missing-key", basis: null });
    assert.equal(upstreamCalled, false, label);
  }

  const postNoAuth = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/test/messages", {
      method: "POST",
      headers: { Origin: "https://awai.network", "Content-Type": "application/json" },
      body: "{}",
    }),
    makeEnv({ upstream }),
  );
  assert.equal(postNoAuth.status, 401);
  assert.equal(postNoAuth.headers.get("access-control-allow-origin"), "https://awai.network");
  assert.equal(upstreamCalled, false);

  const itemNoAuth = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/test/messages/msg_123", {
      headers: { Origin: "https://awai.network" },
    }),
    makeEnv({ upstream }),
  );
  assert.equal(itemNoAuth.status, 401);
  assert.equal(itemNoAuth.headers.get("access-control-allow-origin"), "https://awai.network");
  assert.equal(upstreamCalled, false);
});

test("authenticated /v1/inboxes/test/messages forwards verbatim, preserves Vary, and strips wildcard CORS", async () => {
  let seenAuth: string | null = null;
  let seenUrl: string | null = null;
  const upstream: UpstreamFetcher = {
    async fetch(req) {
      seenAuth = req.headers.get("Authorization");
      seenUrl = req.url;
      return new Response(JSON.stringify({ ok: false, error: "mail-relay.account/key-mismatch" }), {
        status: 403,
        headers: {
          "content-type": "application/json",
          vary: "Accept-Encoding",
          "access-control-allow-origin": "*",
          "access-control-allow-credentials": "true",
        },
      });
    },
  };

  const allowedRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/test/messages?limit=10", {
      headers: {
        Origin: "https://awai.network",
        Authorization: "Bearer rk_test_token",
      },
    }),
    makeEnv({ upstream }),
  );
  assert.equal(seenUrl, "https://relay.itonami.cloud/v1/inboxes/test/messages?limit=10");
  assert.equal(seenAuth, "Bearer rk_test_token");
  assert.equal(allowedRes.status, 403);
  assert.equal(allowedRes.headers.get("access-control-allow-origin"), "https://awai.network");
  assert.equal(allowedRes.headers.get("access-control-allow-credentials"), null);
  const varyTokens = (allowedRes.headers.get("vary") ?? "").split(",").map((t) => t.trim().toLowerCase());
  assert.ok(varyTokens.includes("accept-encoding"));
  assert.ok(varyTokens.includes("origin"));
  const body = (await allowedRes.json()) as { ok: boolean; error: string };
  assert.deepEqual(body, { ok: false, error: "mail-relay.account/key-mismatch" });

  const evilRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/test/messages", {
      headers: {
        Origin: "https://evil.example",
        Authorization: "Bearer rk_test_token",
      },
    }),
    makeEnv({ upstream }),
  );
  assert.equal(evilRes.status, 403);
  assert.equal(evilRes.headers.get("access-control-allow-origin"), null);
  assert.equal(evilRes.headers.get("access-control-allow-credentials"), null);
  assert.equal(hasOriginVary(evilRes), true);
});

test("/v1/routes, /v1/dairi/channels, and 404 carry allowlisted CORS only", async () => {
  const upstream: UpstreamFetcher = {
    async fetch() {
      return new Response(JSON.stringify({ ok: true, schema: "mail-relay.api.v1", routes: [] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    },
  };

  const routesOk = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/routes", { headers: { Origin: "https://mail.awai.network" } }),
    makeEnv({ upstream }),
  );
  assert.equal(routesOk.status, 200);
  assert.equal(routesOk.headers.get("access-control-allow-origin"), "https://mail.awai.network");
  assert.equal(hasOriginVary(routesOk), true);

  const routesEvil = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/routes", { headers: { Origin: "https://evil.example" } }),
    makeEnv({ upstream }),
  );
  assert.equal(routesEvil.status, 200);
  assert.equal(routesEvil.headers.get("access-control-allow-origin"), null);
  assert.equal(hasOriginVary(routesEvil), true);

  const dairiOk = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/dairi/channels", { headers: { Origin: "https://drive.awai.network" } }),
    makeEnv({ upstream }),
  );
  assert.equal(dairiOk.status, 200);
  assert.equal(dairiOk.headers.get("access-control-allow-origin"), "https://drive.awai.network");
  assert.equal(hasOriginVary(dairiOk), true);

  const dairiEvil = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/dairi/channels", { headers: { Origin: "https://evil.example" } }),
    makeEnv({ upstream }),
  );
  assert.equal(dairiEvil.status, 200);
  assert.equal(dairiEvil.headers.get("access-control-allow-origin"), null);
  assert.equal(hasOriginVary(dairiEvil), true);

  const notFoundOk = await worker.fetch(
    new Request("https://relay.itonami.cloud/nope", { headers: { Origin: "https://awai.network" } }),
    makeEnv({ upstream }),
  );
  assert.equal(notFoundOk.status, 404);
  assert.equal(notFoundOk.headers.get("access-control-allow-origin"), "https://awai.network");
  assert.equal(hasOriginVary(notFoundOk), true);

  const notFoundEvil = await worker.fetch(
    new Request("https://relay.itonami.cloud/nope", { headers: { Origin: "https://evil.example" } }),
    makeEnv({ upstream }),
  );
  assert.equal(notFoundEvil.status, 404);
  assert.equal(notFoundEvil.headers.get("access-control-allow-origin"), null);
  assert.equal(hasOriginVary(notFoundEvil), true);
});

test("missing or failing RELAY_UPSTREAM fails closed with 503/502, CORS, and zero secret leak", async () => {
  const missing = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/routes", { headers: { Origin: "https://awai.network" } }),
    makeEnv(),
  );
  assert.equal(missing.status, 503);
  assert.equal(missing.headers.get("access-control-allow-origin"), "https://awai.network");
  assert.equal(hasOriginVary(missing), true);
  assert.deepEqual(await missing.json(), { ok: false, error: "relay-upstream-unavailable" });

  const missingAuth = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/test/messages", {
      headers: { Origin: "https://awai.network", Authorization: "Bearer rk_secret_never_echo" },
    }),
    makeEnv(),
  );
  assert.equal(missingAuth.status, 503);
  const missingAuthText = await missingAuth.text();
  assert.ok(!missingAuthText.includes("rk_secret_never_echo"));

  const failingUpstream: UpstreamFetcher = {
    async fetch() { throw new Error("boom-rk_secret_never_echo"); },
  };
  const errRes = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/test/messages", {
      headers: { Origin: "https://awai.network", Authorization: "Bearer rk_secret_never_echo" },
    }),
    makeEnv({ upstream: failingUpstream }),
  );
  assert.equal(errRes.status, 502);
  assert.equal(errRes.headers.get("access-control-allow-origin"), "https://awai.network");
  assert.equal(hasOriginVary(errRes), true);
  const errText = await errRes.text();
  assert.ok(!errText.includes("rk_secret_never_echo"));
  assert.ok(!errText.includes("boom"));
});

test("security headers nosniff and no-store apply across responses while preserving dairi cache-control", async () => {
  let upstreamCalled = false;
  const upstream: UpstreamFetcher = {
    async fetch() {
      upstreamCalled = true;
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    },
  };
  const env = makeEnv({ upstream });

  const preOk = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/test/messages", {
      method: "OPTIONS",
      headers: { Origin: "https://awai.network" },
    }),
    env,
  );
  assert.equal(preOk.status, 204);
  assert.equal(preOk.headers.get("x-content-type-options"), "nosniff");

  const preBad = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/test/messages", {
      method: "OPTIONS",
      headers: { Origin: "https://evil.example" },
    }),
    env,
  );
  assert.equal(preBad.status, 403);
  assert.equal(preBad.headers.get("x-content-type-options"), "nosniff");

  const healthRes = await worker.fetch(new Request("https://relay.itonami.cloud/health"), env);
  assert.equal(healthRes.headers.get("x-content-type-options"), "nosniff");
  assert.equal(healthRes.headers.get("cache-control"), "no-store");

  const routesRes = await worker.fetch(new Request("https://relay.itonami.cloud/v1/routes"), env);
  assert.equal(routesRes.headers.get("x-content-type-options"), "nosniff");
  assert.equal(routesRes.headers.get("cache-control"), "no-store");

  const dairiRes = await worker.fetch(new Request("https://relay.itonami.cloud/v1/dairi/channels"), env);
  assert.equal(dairiRes.headers.get("x-content-type-options"), "nosniff");
  assert.equal(dairiRes.headers.get("cache-control"), "public, max-age=60");

  const notFoundRes = await worker.fetch(new Request("https://relay.itonami.cloud/missing"), env);
  assert.equal(notFoundRes.status, 404);
  assert.equal(notFoundRes.headers.get("x-content-type-options"), "nosniff");
  assert.equal(notFoundRes.headers.get("cache-control"), "no-store");

  upstreamCalled = false;
  for (const [method, path] of [
    ["GET", "/v1/inboxes/test/messages/"],
    ["GET", "/v1/inboxes/test//messages"],
    ["HEAD", "/v1/inboxes/test/messages/msg1"],
    ["HEAD", "/v1/inboxes/test/messages"],
  ] as const) {
    const res = await worker.fetch(
      new Request("https://relay.itonami.cloud" + path, { method }),
      env,
    );
    assert.equal(res.status, 401, `${method} ${path}`);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff", `${method} ${path}`);
    assert.equal(res.headers.get("cache-control"), "no-store", `${method} ${path}`);
  }
  assert.equal(upstreamCalled, false);

  const authed = await worker.fetch(
    new Request("https://relay.itonami.cloud/v1/inboxes/test/messages", {
      headers: { Authorization: "Bearer rk_test_token" },
    }),
    env,
  );
  assert.equal(authed.status, 200);
  assert.equal(authed.headers.get("x-content-type-options"), "nosniff");
  assert.equal(authed.headers.get("cache-control"), "no-store");
});
