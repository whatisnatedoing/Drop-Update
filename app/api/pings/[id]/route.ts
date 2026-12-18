import { requireUser } from "@/lib/auth";
import { UserError } from "@/lib/errors";
import { checkId, handle } from "@/lib/server";
import { getStore } from "@/lib/store";
import { parseMessage } from "@/lib/validate";

type Context = { params: Promise<{ id: string }> };

export const POST = (request: Request, { params }: Context) =>
  handle(async () => {
    const id = checkId((await params).id);
    const body = (await request.json().catch(() => null)) ?? {};
    const who = await requireUser();
    const store = getStore();
    if (body.action === "approve") return store.answer(id, who.id, true, parseMessage(body.place, "pickup spot", 300));
    if (body.action === "decline") return store.answer(id, who.id, false, "");
    if (body.action === "cancel") return store.cancelPing(id, who.id);
    throw new UserError("That action is not allowed.");
  });
