"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { api, setAuthHandler, setTokenProvider } from "@/lib/client";
import { keep, load } from "@/lib/client";
import type { Me } from "@/lib/types";

export interface AuthConfig {
  mode: "practice" | "supabase" | "off";
  url: string;
  key: string;
}

export type Sheet = "signin" | "name" | "account" | null;

interface AuthState {
  mode: AuthConfig["mode"];
  ready: boolean;
  me: Me | null;
  suggestion: string;
  sheet: Sheet;
  openSheet: (sheet: Sheet) => void;
  /** True when the person is signed in with a name. Otherwise opens the right sheet and returns false. */
  ensure: () => boolean;
  signInGoogle: () => Promise<void>;
  signInEmail: (email: string) => Promise<void>;
  signInPractice: (name: string) => Promise<void>;
  saveName: (name: string) => Promise<void>;
  signOut: () => Promise<void>;
  /** Deletes everything this person made, then the account. */
  deleteAccount: () => Promise<void>;
}

const Context = createContext<AuthState | null>(null);
export const useAuth = () => {
  const value = useContext(Context);
  if (!value) throw new Error("useAuth needs <AuthProvider>");
  return value;
};

const firstName = (full: unknown) => (typeof full === "string" ? full.trim().split(/\s+/)[0]?.slice(0, 30) ?? "" : "");

export function AuthProvider({ config, children }: { config: AuthConfig; children: React.ReactNode }) {
  const [me, setMe] = useState<Me | null>(null);
  const [ready, setReady] = useState(false);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [suggestion, setSuggestion] = useState("");
  const client = useRef<SupabaseClient | null>(null);

  const supabase = useCallback(() => {
    if (config.mode !== "supabase") throw new Error("Sign-in is not set up yet.");
    // Implicit flow: the email link also works when it opens in a different browser than the one that asked for it.
    return (client.current ??= createClient(config.url, config.key, { auth: { flowType: "implicit", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }));
  }, [config]);

  const refresh = useCallback(async () => {
    try {
      const { user } = await api<{ user: Me | null }>("/api/me");
      setMe(user);
      if (user && !user.name) {
        if (config.mode === "supabase") {
          const { data } = await supabase().auth.getSession();
          const meta = data.session?.user.user_metadata;
          setSuggestion(firstName(meta?.full_name ?? meta?.name));
        }
        // They just signed in and still need a name, so ask for it now.
        if (load("du-signing", false)) setSheet("name");
      }
      if (user?.name) keep("du-signing", false);
    } catch {
      setMe(null);
    }
    setReady(true);
  }, [config.mode, supabase]);

  useEffect(() => {
    setAuthHandler((code) => {
      if (code === "signin") setMe(null); // the session ran out
      setSheet(code);
    });
    if (config.mode === "supabase") {
      const auth = supabase().auth;
      setTokenProvider(async () => (await auth.getSession()).data.session?.access_token ?? null);
      // Never call Supabase from inside this callback directly: it would wait on itself.
      const { data } = auth.onAuthStateChange(() => setTimeout(() => void refresh(), 0));
      void refresh();
      return () => data.subscription.unsubscribe();
    }
    setTokenProvider(null);
    void refresh();
    return () => setAuthHandler(null);
  }, [config.mode, supabase, refresh]);

  const value = useMemo<AuthState>(() => ({
    mode: config.mode,
    ready,
    me,
    suggestion,
    sheet,
    openSheet: setSheet,
    ensure() {
      if (!ready) return false;
      if (!me) setSheet("signin");
      else if (!me.name) setSheet("name");
      else return true;
      return false;
    },
    async signInGoogle() {
      keep("du-signing", true);
      const { error } = await supabase().auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/` } });
      if (error) throw new Error("Google sign-in did not work. Try the email link.");
    },
    async signInEmail(email) {
      keep("du-signing", true);
      const { error } = await supabase().auth.signInWithOtp({ email, options: { emailRedirectTo: `${location.origin}/` } });
      if (error) throw new Error(error.status === 429 ? "Too many emails. Wait a few minutes and try again." : "We could not send the link. Check the email and try again.");
    },
    async signInPractice(name) {
      keep("du-signing", true);
      await api("/api/auth/practice", "POST", { name });
      await refresh();
      setSheet(null);
    },
    async saveName(name) {
      await api("/api/me", "PUT", { name });
      await refresh();
      setSheet(null);
    },
    async signOut() {
      if (config.mode === "supabase") await supabase().auth.signOut();
      else await api("/api/auth/practice", "DELETE");
      setMe(null);
      setSheet(null);
    },
    async deleteAccount() {
      await api("/api/me", "DELETE");
      // The account is gone on the server, so only clear this browser's copy of the session.
      if (config.mode === "supabase") await supabase().auth.signOut({ scope: "local" }).catch(() => undefined);
      keep("du-signing", false);
      setMe(null);
      setSheet(null);
    },
  }), [config.mode, ready, me, suggestion, sheet, supabase, refresh]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}
