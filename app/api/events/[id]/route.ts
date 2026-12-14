import { UserError } from "@/lib/errors";
import { checkId, getDevice, handle } from "@/lib/server";
import { getStore } from "@/lib/store";

type Context = { params: Promise<{ id: string }> };

export const POST = (request: Request, { params }: Context) =>
  handle(async () => {
    const id = checkId((await params).id);
    const { action, kind } = (await request.json().catch(() => null)) ?? {};
    const device = await getDevice();
    const store = getStore();
    if (action === "vote" && (kind === "dey" || kind === "don")) return store.vote(id, device, kind);
    if (action === "react" && ["go", "fire", "food", "dance", "queue"].includes(kind)) return store.react(id, device, kind);
    if (action === "report") return store.report(id, device);
    throw new UserError("That action no dey.");
  });

export const DELETE = (_request: Request, { params }: Context) =>
  handle(async () => getStore().remove(checkId((await params).id), await getDevice()));
