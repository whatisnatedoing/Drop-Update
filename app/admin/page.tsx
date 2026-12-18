import type { Metadata } from "next";
import AdminApp from "@/components/AdminApp";
import { AuthProvider } from "@/components/Auth";
import { authConfig } from "@/lib/auth";

// Not linked from anywhere, hidden from search engines, and the data only loads for an admin account.
export const metadata: Metadata = { title: "Drop Update", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <AuthProvider config={authConfig()}>
      <AdminApp />
    </AuthProvider>
  );
}
