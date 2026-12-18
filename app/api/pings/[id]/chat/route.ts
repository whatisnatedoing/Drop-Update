import { requireUser } from "@/lib/auth";
import { UserError } from "@/lib/errors";
import { checkId, handle } from "@/lib/server";
import { getStore } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };

/** The messages of one meetup. Only the poster and the approved person get anything back. */
export const GET = (_: Request, { params }: Ctx) =>
  handle(async () => {
    const me = await requireUser();
    return await getStore().chat(me.id, checkId((await params).id));
  });

export const POST = (request: Request, { params }: Ctx) =>
  handle(async () => {
    const me = await requireUser();
    const id = checkId((await params).id);
    const body = (await request.json().catch(() => null)) ?? {};
    if (body.action === "report") return void (await getStore().reportChat(me.id, id));
    if (typeof body.body !== "string") throw new UserError("Write a message first.");
    await getStore().sendChat(me, id, body.body);
  });
