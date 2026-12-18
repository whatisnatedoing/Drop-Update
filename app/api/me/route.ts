import { authMode, currentUser, deleteAccount, isAdmin, setName } from "@/lib/auth";
import { handle } from "@/lib/server";

export const GET = () => handle(async () => ({ user: await currentUser(), mode: authMode, admin: await isAdmin() }));

export const PUT = (request: Request) =>
  handle(async () => {
    await setName(((await request.json().catch(() => null)) ?? {}).name);
  });

/** "Delete my account": everything this person made or did, then the account. */
export const DELETE = () => handle(deleteAccount);
