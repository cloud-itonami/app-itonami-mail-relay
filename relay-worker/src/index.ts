/**
 * relay.itonami.cloud: the running program (./live.js, unchanged) with one rule in front of it.
 * A mailbox is opened only by a root that stands on RELAY_INVITER_ROOTS and signs the request the
 * way close and keys/rotate are signed (mail-relay.authz.v1). An empty list means nobody.
 * Everything else goes to the program as it came.
 */
import program from "./live.js";

export interface Env {
  /** did:key roots, separated by commas. */
  RELAY_INVITER_ROOTS?: string;
  [binding: string]: unknown;
}

const MAX_SKEW_SECONDS = 300;
const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

/** Every spelling the program takes as `POST /v1/inboxes`, and the ones close to it. */
export function opensInbox(method: string, pathname: string): boolean {
  if (method.toLowerCase() !== "post") return false;
  let path = pathname;
  for (let i = 0; i < 4; i++) {
    let next: string;
    try {
      next = decodeURIComponent(path);
    } catch {
      break;
    }
    if (next === path) break;
    path = next;
  }
  const parts = path.toLowerCase().split(/[/\\]/).map((s) => s.trim()).filter((s) => s !== "");
  return parts.length === 2 && parts[0] === "v1" && parts[1] === "inboxes";
}

export function listedRoots(value: unknown): ReadonlySet<string> {
  return new Set(typeof value === "string" ? value.split(",").map((s) => s.trim()).filter((s) => s !== "") : []);
}

/** The Ed25519 key inside did:key:z6Mk…, or null for anything else. */
function ed25519KeyOf(did: string): Uint8Array<ArrayBuffer> | null {
  if (!did.startsWith("did:key:z")) return null;
  const digits: number[] = [];
  let zeros = 0;
  let leading = true;
  for (const c of did.slice("did:key:z".length)) {
    let carry = B58.indexOf(c);
    if (carry < 0) return null;
    if (leading && carry === 0) zeros++;
    else leading = false;
    for (let i = 0; i < digits.length; i++) {
      carry += digits[i]! * 58;
      digits[i] = carry & 0xff;
      carry >>= 8;
    }
    for (; carry > 0; carry >>= 8) digits.push(carry & 0xff);
  }
  const bytes = Uint8Array.from([...new Array<number>(zeros).fill(0), ...digits.reverse()]);
  return bytes.length === 34 && bytes[0] === 0xed && bytes[1] === 0x01 ? bytes.slice(2) : null;
}

function base64Bytes(s: string): Uint8Array<ArrayBuffer> | null {
  try {
    return Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}

async function signedByListedRoot(request: Request, env: Env): Promise<boolean> {
  const header = (name: string) => request.headers.get(name)?.trim() ?? "";
  const did = header("x-relay-root");
  const timestamp = header("x-relay-timestamp");
  const nonce = header("x-relay-nonce");
  if (!listedRoots(env.RELAY_INVITER_ROOTS).has(did)) return false;
  if (!nonce || !/^\d{1,12}$/.test(timestamp)) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > MAX_SKEW_SECONDS) return false;
  const publicKey = ed25519KeyOf(did);
  const signature = base64Bytes(header("x-relay-signature"));
  if (!publicKey || signature?.length !== 64) return false;
  const message = ["mail-relay.authz.v1", request.method.toUpperCase(), new URL(request.url).pathname, timestamp, nonce].join("\n");
  try {
    const key = await crypto.subtle.importKey("raw", publicKey, { name: "Ed25519" }, false, ["verify"]);
    if (!(await crypto.subtle.verify({ name: "Ed25519" }, key, signature, new TextEncoder().encode(message)))) return false;
    // The box belongs to the root that signed, not to a root named by somebody else.
    const body = (await request.clone().json()) as { root?: unknown } | null;
    return body?.root === did;
  } catch {
    return false;
  }
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

interface RouteRow { method: string; path: string; auth: string; basis?: string }

/** The route table of the program, with the rule above written into the row it concerns. */
async function routes(response: Response): Promise<Response> {
  const table = (await response.json()) as { routes: RouteRow[] };
  for (const row of table.routes) {
    if (!opensInbox(row.method, row.path)) continue;
    row.auth = "root";
    row.basis = "名簿（RELAY_INVITER_ROOTS）に載った root の署名が要る。名簿が空なら誰も開けない";
  }
  return json(response.status, table);
}

export default {
  email: (message: unknown, env: Env, ctx: unknown) => program.email(message, env, ctx),
  async fetch(request: Request, env: Env, ctx: unknown): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (opensInbox(request.method, pathname) && !(await signedByListedRoot(request, env))) {
      return json(403, { ok: false, error: "mail-relay/root-not-listed" });
    }
    const response = await program.fetch(request, env, ctx);
    return request.method === "GET" && pathname === "/v1/routes" && response.ok ? routes(response) : response;
  },
};
