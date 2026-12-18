import { currentUser, requireUser } from "@/lib/auth";
import { lockEvent } from "@/lib/redact";
import { handle, housekeeping, NOBODY } from "@/lib/server";
import { getStore, practice } from "@/lib/store";
import { parseNewEvent } from "@/lib/validate";

// Anyone can see that an event exists. The exact place, note, photos and name need a sign-in.
export const GET = () =>
  handle(async () => {
    const me = await currentUser();
    const events = await getStore().feed(me?.id ?? NOBODY);
    return { events: me ? events : events.map(lockEvent), practice };
  });

export const POST = (request: Request) =>
  handle(async () => {
    const who = await requireUser(); // sign-in is checked before anything else
    void housekeeping();
    await getStore().add(parseNewEvent(await request.json().catch(() => null)), who);
  });
