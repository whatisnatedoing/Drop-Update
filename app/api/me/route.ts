import { authMode, currentUser, setName } from "@/lib/auth";
import { handle } from "@/lib/server";

export const GET = () => handle(async () => ({ user: await currentUser(), mode: authMode }));

export const PUT = (request: Request) =>
  handle(async () => {
    await setName(((await request.json().catch(() => null)) ?? {}).name);
  });
