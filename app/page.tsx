import { AuthProvider } from "@/components/Auth";
import DropUpdate from "@/components/DropUpdate";
import { authMode, publishableKey } from "@/lib/auth";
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
  // The publishable key is meant for browsers. It can only start a sign-in, nothing else.
  const config = { mode: authMode, url: authMode === "supabase" ? process.env.SUPABASE_URL! : "", key: publishableKey ?? "" };
  return (
    <AuthProvider config={config}>
      <DropUpdate initialEvents={events} practice={practice} initialToday={partyDay()} />
    </AuthProvider>
  );
}
