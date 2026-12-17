import { currentUser, requireUser } from "@/lib/auth";
import { handle } from "@/lib/server";
import { getStore } from "@/lib/store";
import { parseNewOffer } from "@/lib/validate";

const NOBODY = "00000000-0000-0000-0000-000000000000";

export const GET = () =>
  handle(async () => ({ offers: await getStore().food((await currentUser())?.id ?? NOBODY) }));

export const POST = (request: Request) =>
  handle(async () => {
    const who = await requireUser(); // sign-in is checked before anything else
    const offer = parseNewOffer(await request.json().catch(() => null));
    await getStore().addOffer(offer, who);
  });
