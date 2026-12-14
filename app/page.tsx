import DropUpdate from "@/components/DropUpdate";
import { partyDay } from "@/lib/date";
import { peekDevice } from "@/lib/server";
import { getStore, practice } from "@/lib/store";

// The first list is rendered on the server, so it shows up fast on slow networks.
export default async function Page() {
  const device = await peekDevice();
  const events = await getStore().feed(device).catch((error) => {
    console.error(error);
    return null;
  });
  return <DropUpdate initialEvents={events} practice={practice} initialToday={partyDay()} />;
}
