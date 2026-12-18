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
    if (body.action === "ping")
      return store.ping(id, who, parseMessage(body.message, "message", 200), parseMessage(body.place, "pickup spot", 300));
    if (body.action === "close") return store.closeOffer(id, who.id);
    if (body.action === "report") return store.reportOffer(id, who.id);
    throw new UserError("That action is not allowed.");
  });

export const DELETE = (_request: Request, { params }: Context) =>
  handle(async () => getStore().removeOffer(checkId((await params).id), (await requireUser()).id));
