import assert from "node:assert/strict";
import { test } from "node:test";
import { handleDairiMailRequest, listDairiMailChannel } from "../src/dairi-channels.js";

test("dairi mail channel lists existing mail-relay surfaces as meeru channel", async () => {
  const body = listDairiMailChannel();
  assert.equal(body.schema, "dairi.mail-channel.v1");
  assert.equal(body.kimegoto, "kimegoto-dairi-0034");
  assert.equal(body.channel.id, "meeru");
  assert.equal(body.channel.kizon, "cloud-itonami/app-itonami-mail-relay");
  assert.equal(body.channel.mukashiMichi, "/v1/inboxes");
  assert.ok(body.capabilities.some((c) => c.nouryoku === "hiraku" && c.jotai === "gate" && c.requiresOwner));
  assert.ok(body.capabilities.some((c) => c.nouryoku === "ichiran" && c.michi === "/v1/dairi/channels"));
  assert.deepEqual(body.gates, ["phone-channel", "payment-channel"]);
});

test("GET /v1/dairi/channels is read-only and other paths fall through", async () => {
  const ok = handleDairiMailRequest(new Request("https://example.invalid/v1/dairi/channels"))!;
  assert.equal(ok.status, 200);
  const json = (await ok.json()) as { ok: boolean; channel: { id: string } };
  assert.equal(json.ok, true);
  assert.equal(json.channel.id, "meeru");
  const head = handleDairiMailRequest(new Request("https://example.invalid/v1/dairi/channels", { method: "HEAD" }))!;
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  const post = handleDairiMailRequest(new Request("https://example.invalid/v1/dairi/channels", { method: "POST" }))!;
  assert.equal(post.status, 405);
  assert.equal(handleDairiMailRequest(new Request("https://example.invalid/health")), null);
});
