import { getDevice, handle } from "@/lib/server";
import { getStore, practice } from "@/lib/store";
import { parseNewEvent } from "@/lib/validate";

export const GET = () => handle(async () => ({ events: await getStore().feed(await getDevice()), practice }));

export const POST = (request: Request) =>
  handle(async () => {
    const event = parseNewEvent(await request.json().catch(() => null));
    await getStore().add(event, await getDevice());
  });
