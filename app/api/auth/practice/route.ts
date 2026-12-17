import { practiceSignIn, practiceSignOut } from "@/lib/auth";
import { handle } from "@/lib/server";

export const POST = (request: Request) =>
  handle(async () => {
    await practiceSignIn(((await request.json().catch(() => null)) ?? {}).name);
  });

export const DELETE = () => handle(practiceSignOut);
