import { currentUser } from "@/lib/auth";
import { handle } from "@/lib/server";
import { getStore } from "@/lib/store";

export const GET = () =>
  handle(async () => {
    const me = await currentUser();
    return me ? getStore().notices(me.id) : { items: [], unread: 0 };
  });

export const POST = () =>
  handle(async () => {
    const me = await currentUser();
    if (me) await getStore().markRead(me.id);
  });
