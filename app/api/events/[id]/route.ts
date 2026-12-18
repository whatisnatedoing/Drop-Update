import { requireUser } from "@/lib/auth";
import { UserError } from "@/lib/errors";
import { checkId, handle } from "@/lib/server";
import { getStore } from "@/lib/store";

type Context = { params: Promise<{ id: string }> };

export const POST = (request: Request, { params }: Context) =>
  handle(async () => {
    const id = checkId((await params).id);
    const { action, kind } = (await request.json().catch(() => null)) ?? {};
    const who = await requireUser();
    const store = getStore();
    if (action === "vote" && (kind === "dey" || kind === "don")) return store.vote(id, who.id, kind);
    if (action === "react" && ["go", "fire", "food", "dance", "queue"].includes(kind)) return store.react(id, who, kind);
    if (action === "report") return store.report(id, who.id);
    throw new UserError("That action is not allowed.");
  });

export const DELETE = (_request: Request, { params }: Context) =>
  handle(async () => getStore().remove(checkId((await params).id), (await requireUser()).id));
