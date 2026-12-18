import { currentUser, requireUser } from "@/lib/auth";
import { lockOffer } from "@/lib/redact";
import { handle, housekeeping, NOBODY } from "@/lib/server";
import { getStore } from "@/lib/store";
import { parseNewOffer } from "@/lib/validate";

// Anyone can see what food is around. The note, the name and everything else need a sign-in.
export const GET = () =>
  handle(async () => {
    const me = await currentUser();
    const offers = await getStore().food(me?.id ?? NOBODY);
    return { offers: me ? offers : offers.map(lockOffer) };
  });

export const POST = (request: Request) =>
  handle(async () => {
    const who = await requireUser(); // sign-in is checked before anything else
    void housekeeping();
    await getStore().addOffer(parseNewOffer(await request.json().catch(() => null)), who);
  });
