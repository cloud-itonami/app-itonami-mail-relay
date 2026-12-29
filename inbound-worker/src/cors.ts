/**
 * Strict allowlisted CORS helper for awai-email-inbound (relay.itonami.cloud).
 *
 * Security invariants:
 *   - NEVER emits wildcard `*`.
 *   - NEVER echoes arbitrary Origin values.
 *   - NEVER enables Access-Control-Allow-Credentials.
 *   - Always sets Vary: Origin so caches never mix origin-scoped responses.
 *   - Strips any upstream CORS headers before applying the canonical policy.
 */

export const ALLOWED_CORS_ORIGINS: ReadonlySet<string> = new Set([
  "https://awai.network",
  "https://mail.awai.network",
  "https://drive.awai.network",
]);

export const CORS_ALLOW_METHODS = "GET, POST, OPTIONS";
export const CORS_ALLOW_HEADERS = "Authorization, Content-Type, X-Idempotency-Key";
export const CORS_MAX_AGE_SECONDS = "600";

const STRIPPED_CORS_HEADERS = [
  "access-control-allow-origin",
  "access-control-allow-credentials",
  "access-control-allow-methods",
  "access-control-allow-headers",
  "access-control-max-age",
] as const;

export function resolveAllowedOrigin(request: Request): string | null {
  const origin = request.headers.get("Origin");
  if (origin === null) return null;
  return ALLOWED_CORS_ORIGINS.has(origin) ? origin : null;
}

export function ensureVaryOrigin(headers: Headers): void {
  const existing = headers.get("Vary");
  if (!existing || existing.trim() === "") {
    headers.set("Vary", "Origin");
    return;
  }
  const tokens = existing
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t.length > 0);
  if (!tokens.some((t) => t.toLowerCase() === "origin")) {
    tokens.push("Origin");
  }
  headers.set("Vary", tokens.join(", "));
}

export function handleCorsPreflight(request: Request): Response {
  const allowedOrigin = resolveAllowedOrigin(request);
  if (allowedOrigin === null) {
    return new Response(
      JSON.stringify({ ok: false, error: "cors-origin-not-allowed" }),
      {
        status: 403,
        headers: {
          "content-type": "application/json",
          "cache-control": "no-store",
          "x-content-type-options": "nosniff",
          vary: "Origin",
        },
      },
    );
  }
  return new Response(null, {
    status: 204,
    headers: {
      "access-control-allow-origin": allowedOrigin,
      "access-control-allow-methods": CORS_ALLOW_METHODS,
      "access-control-allow-headers": CORS_ALLOW_HEADERS,
      "access-control-max-age": CORS_MAX_AGE_SECONDS,
      "x-content-type-options": "nosniff",
      vary: "Origin",
    },
  });
}

export function withCors(request: Request, response: Response): Response {
  const headers = new Headers(response.headers);
  for (const name of STRIPPED_CORS_HEADERS) {
    headers.delete(name);
  }
  ensureVaryOrigin(headers);
  headers.set("x-content-type-options", "nosniff");
  if (!headers.has("cache-control")) {
    headers.set("cache-control", "no-store");
  }
  const allowedOrigin = resolveAllowedOrigin(request);
  if (allowedOrigin !== null) {
    headers.set("access-control-allow-origin", allowedOrigin);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
