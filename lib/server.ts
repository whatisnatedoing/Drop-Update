import "server-only";
import { AuthError, NotFound, UserError } from "./errors";
import { isUuid } from "./validate";

/** Stands in for "nobody is signed in" when asking the database for a list. */
export const NOBODY = "00000000-0000-0000-0000-000000000000";

export function checkId(id: string) {
  if (!isUuid(id)) throw new UserError("That update does not exist.");
  return id;
}

/** Turns errors into JSON the app can show. */
export async function handle(work: () => Promise<unknown>) {
  try {
    return Response.json((await work()) ?? { ok: true });
  } catch (error) {
    if (error instanceof NotFound) return Response.json({ error: "Not found" }, { status: 404 });
    if (error instanceof AuthError) return Response.json({ error: error.message, code: error.code }, { status: 401 });
    if (error instanceof UserError) return Response.json({ error: error.message }, { status: 400 });
    console.error(error);
    return Response.json({ error: "Server no respond well. Try again." }, { status: 500 });
  }
}

let lastPurge = 0;
/** Deletes old events, food posts and notices. Runs at most every 10 minutes and never blocks or breaks a request. */
export async function housekeeping() {
  if (Date.now() - lastPurge < 600e3) return;
  lastPurge = Date.now();
  const { getStore } = await import("./store");
  await getStore().purge().catch((e) => console.error("purge failed", e));
}
