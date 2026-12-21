/**
 * dairi (代理) mail channel listing (Bot item 1233, codex:AWAI-1233).
 *
 * Canonical dairi presence ontology lives in cloud-itonami/itonami
 * (ontology/dairi-ontology.kotoba, Kimegoto ADR-0034, PR #177 merged
 * 2026-12-18). This repository is the mail channel backend: it lists the
 * existing mail-relay surfaces as the meeru channel without changing the
 * legacy /v1 routes, seals, or custody. Read-only and public; it reveals
 * no presence, peer, address directory, or secret.
 */

export const DAIRI_MAIL_CHANNEL_SCHEMA = "dairi.mail-channel.v1" as const;

export interface DairiMailCapability {
  readonly nouryoku: string;
  readonly jotai: "live" | "source" | "sekkei" | "gate";
  readonly michi: string | null;
  readonly requiresOwner: boolean;
}

export interface DairiMailChannelBody {
  readonly schema: typeof DAIRI_MAIL_CHANNEL_SCHEMA;
  readonly kimegoto: string;
  readonly scope: string;
  readonly channel: {
    readonly id: string;
    readonly namae: string;
    readonly yobinaJa: string;
    readonly kaikinJotai: string;
    readonly hakobi: string;
    readonly kizon: string;
    readonly mukashiMichi: string;
  };
  readonly capabilities: readonly DairiMailCapability[];
  readonly gates: readonly string[];
}

const CAPABILITIES: readonly DairiMailCapability[] = [
  { nouryoku: "hiraku", jotai: "live", michi: "/v1/inboxes", requiresOwner: false },
  { nouryoku: "tojiru", jotai: "live", michi: "/v1/inboxes/{id}/close", requiresOwner: false },
  { nouryoku: "kaeru", jotai: "live", michi: "/v1/inboxes/{id}/keys/rotate", requiresOwner: false },
  { nouryoku: "kao", jotai: "live", michi: "/v1/inboxes/{id}/personas", requiresOwner: false },
  { nouryoku: "ukeire", jotai: "live", michi: "/v1/inboxes/{id}/messages", requiresOwner: false },
  { nouryoku: "hikae", jotai: "source", michi: null, requiresOwner: false },
  { nouryoku: "makase", jotai: "sekkei", michi: null, requiresOwner: false },
  { nouryoku: "kiroku", jotai: "live", michi: "/v1/routes", requiresOwner: false },
  { nouryoku: "ichiran", jotai: "live", michi: "/v1/dairi/channels", requiresOwner: false },
] as const;

export function listDairiMailChannel(): DairiMailChannelBody {
  return {
    schema: DAIRI_MAIL_CHANNEL_SCHEMA,
    kimegoto: "kimegoto-dairi-0034",
    scope: "codex:AWAI-1233",
    channel: {
      id: "meeru",
      namae: "meeru",
      yobinaJa: "メール",
      kaikinJotai: "live",
      hakobi: "SMTP/P2P relay.itonami.cloud",
      kizon: "cloud-itonami/app-itonami-mail-relay",
      mukashiMichi: "/v1/inboxes",
    },
    capabilities: CAPABILITIES,
    gates: ["phone-channel", "payment-channel"],
  };
}

const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=60" } as const;

export function handleDairiMailRequest(request: Request): Response | null {
  const url = new URL(request.url);
  if (url.pathname !== "/v1/dairi/channels") return null;
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(JSON.stringify({ ok: false, error: "method-not-allowed" }), {
      status: 405,
      headers: { ...JSON_HEADERS, allow: "GET, HEAD" },
    });
  }
  const body = request.method === "HEAD" ? null : JSON.stringify({ ok: true, ...listDairiMailChannel() });
  return new Response(body, { status: 200, headers: JSON_HEADERS });
}
