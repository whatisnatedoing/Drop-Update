import "server-only";
import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { AuthError, UserError } from "./errors";
import { isUuid } from "./validate";

const COOKIE = "du_device";
const NOBODY = "00000000-0000-0000-0000-000000000000";

/** Who is asking, without creating an id. Safe in server components. */
export async function peekDevice() {
  const value = (await cookies()).get(COOKIE)?.value;
  return value && isUuid(value) ? value : NOBODY;
}

/** Who is asking. Route handlers only, because it may set a cookie. */
export async function getDevice() {
  const jar = await cookies();
  const value = jar.get(COOKIE)?.value;
  if (value && isUuid(value)) return value;
  const id = randomUUID();
  jar.set(COOKIE, id, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 24 * 365, path: "/" });
  return id;
}

export function checkId(id: string) {
  if (!isUuid(id)) throw new UserError("That update no dey.");
  return id;
}

/** Turns errors into JSON the app can show. */
export async function handle(work: () => Promise<unknown>) {
  try {
    return Response.json((await work()) ?? { ok: true });
  } catch (error) {
    if (error instanceof AuthError) return Response.json({ error: error.message, code: error.code }, { status: 401 });
    if (error instanceof UserError) return Response.json({ error: error.message }, { status: 400 });
    console.error(error);
    return Response.json({ error: "Server no respond well. Try again." }, { status: 500 });
  }
}
