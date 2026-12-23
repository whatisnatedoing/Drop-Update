import { requireAdmin } from "@/lib/auth";
import { UserError } from "@/lib/errors";
import { checkId, handle } from "@/lib/server";
import { getStore } from "@/lib/store";
import type { AdminKind } from "@/lib/types";

// Everything here answers "not found" unless the signed-in account is listed in ADMIN_EMAILS.
export const GET = (request: Request) =>
  handle(async () => {
    await requireAdmin();
    // ?chat=<request id> reads one chat, so a reported conversation can be checked.
    const chat = new URL(request.url).searchParams.get("chat");
    if (chat) return { messages: await getStore().adminChat(checkId(chat)) };
    return await getStore().overview();
  });

const kinds: AdminKind[] = ["event", "offer", "photo", "chat"];

export const POST = (request: Request) =>
  handle(async () => {
    await requireAdmin();
    const body = (await request.json().catch(() => null)) ?? {};
    const kind = kinds.find((k) => k === body.kind);
    if (!kind || (body.action !== "remove" && body.action !== "clear")) throw new UserError("That did not work.");
    if (kind === "chat" && body.action === "remove") throw new UserError("That did not work.");
    const id = checkId(String(body.id ?? ""));
    if (body.action === "remove") await getStore().adminRemove(kind, id);
    else await getStore().adminClear(kind, id);
  });
