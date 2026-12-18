import { AuthProvider } from "@/components/Auth";
import DropUpdate from "@/components/DropUpdate";
import { authConfig } from "@/lib/auth";
import { partyDay } from "@/lib/date";
import { lockEvent } from "@/lib/redact";
import { NOBODY } from "@/lib/server";
import { getStore, practice } from "@/lib/store";

export const dynamic = "force-dynamic"; // the list changes all the time, so never bake it in at build

// The first list is rendered on the server for everyone, with details hidden.
// The server cannot see a Supabase sign-in, so the browser asks again once it knows who you are.
export default async function Page() {
  const events = await getStore().feed(NOBODY).then((list) => list.map(lockEvent)).catch((error) => {
    console.error(error);
    return null;
  });
  return (
    <AuthProvider config={authConfig()}>
      <DropUpdate initialEvents={events} practice={practice} initialToday={partyDay()} />
    </AuthProvider>
  );
}
