import type { Env } from "./index.js";
declare const program: {
  email(message: unknown, env: Env, ctx: unknown): Promise<unknown>;
  fetch(request: Request, env: Env, ctx: unknown): Promise<Response>;
};
export default program;
