import "server-only";
import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { cookies, headers } from "next/headers";
import { AuthError, NotFound, UserError } from "./errors";
import { getStore, practice } from "./store";
import { practiceUsers } from "./store/memory-food";
import type { Me, Person } from "./types";
import { isUuid, parseName } from "./validate";

const url = process.env.SUPABASE_URL;
const secret = process.env.SUPABASE_SECRET_KEY;
/** Safe to show in the browser. It can only sign people in, nothing else. */
export const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

/** practice: pretend sign-in. supabase: Google and email links. off: database set up but sign-in keys missing. */
export const authMode = (practice ? "practice" : publishableKey ? "supabase" : "off") as "practice" | "supabase" | "off";

const COOKIE = "du_user";

let admin: ReturnType<typeof createClient> | undefined;
const supabase = () => (admin ??= createClient(url!, secret!, { auth: { persistSession: false, autoRefreshToken: false } }));

async function bearer() {
  const value = (await headers()).get("authorization");
  return value?.startsWith("Bearer ") ? value.slice(7).trim() : null;
}

const nameOf = (metadata: Record<string, unknown> | undefined) => {
  const n = metadata?.display_name;
  return typeof n === "string" && n.trim() ? n.trim().slice(0, 30) : null;
};

interface Identity extends Me { email: string; verified: boolean }

/** Who is signed in, or null. The browser's word is never trusted: the token is checked with Supabase. */
async function identify(): Promise<Identity | null> {
  if (practice) {
    const id = (await cookies()).get(COOKIE)?.value;
    const user = id && isUuid(id) ? practiceUsers().get(id) : undefined;
    return user ? { id: user.id, name: user.name, email: "", verified: true } : null;
  }
  const token = await bearer();
  if (!token) return null;
  const { data, error } = await supabase().auth.getUser(token);
  if (error || !data.user) return null;
  return { id: data.user.id, name: nameOf(data.user.user_metadata), email: (data.user.email ?? "").toLowerCase(), verified: !!data.user.email_confirmed_at };
}

export async function currentUser(): Promise<Me | null> {
  const who = await identify();
  return who && { id: who.id, name: who.name };
}

const adminEmails = (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);

/** Admin means: signed in with an email you listed in ADMIN_EMAILS, and Supabase has confirmed that email. */
export async function isAdmin() {
  const who = await identify();
  if (!who) return false;
  if (practice) return process.env.NODE_ENV !== "production" || process.env.PRACTICE_ADMIN === "1";
  return who.verified && !!who.email && adminEmails.includes(who.email);
}

/** Anyone who is not an admin gets a plain "not found", the same as a page that does not exist. */
export async function requireAdmin() {
  if (!(await isAdmin())) throw new NotFound();
}

/** Deletes everything this person made, then the account itself. */
export async function deleteAccount() {
  const me = await currentUser();
  if (!me) throw new AuthError("Sign in first.", "signin");
  await getStore().eraseUser(me.id);
  if (practice) {
    practiceUsers().delete(me.id);
    (await cookies()).delete(COOKIE);
    return;
  }
  const { error } = await supabase().auth.admin.deleteUser(me.id);
  if (error) throw new Error(`deleteUser: ${error.message}`);
}

/** What the browser needs to start a sign-in. The publishable key is meant for browsers. */
export const authConfig = () => ({ mode: authMode, url: authMode === "supabase" ? process.env.SUPABASE_URL! : "", key: publishableKey ?? "" });

/** For actions that need a person with a name. */
export async function requireUser(): Promise<Person> {
  const me = await currentUser();
  if (!me) throw new AuthError("Sign in first.", "signin");
  if (!me.name) throw new AuthError("Choose the name people will see.", "name");
  return { id: me.id, name: me.name };
}

export async function setName(value: unknown) {
  const name = parseName(value);
  if (practice) {
    const me = await currentUser();
    if (!me) throw new AuthError("Sign in first.", "signin");
    practiceUsers().set(me.id, { id: me.id, name });
    return;
  }
  const token = await bearer();
  const { data } = token ? await supabase().auth.getUser(token) : { data: { user: null } };
  if (!data.user) throw new AuthError("Sign in first.", "signin");
  const { error } = await supabase().auth.admin.updateUserById(data.user.id, {
    user_metadata: { ...data.user.user_metadata, display_name: name },
  });
  if (error) throw new Error(`setName: ${error.message}`);
}

/** Practice mode only: a pretend sign-in so you can try everything without Google. */
export async function practiceSignIn(value: unknown) {
  if (!practice) throw new UserError("Practice sign-in is off.");
  const name = parseName(value);
  const jar = await cookies();
  const existing = jar.get(COOKIE)?.value;
  const id = existing && isUuid(existing) && practiceUsers().has(existing) ? existing : randomUUID();
  practiceUsers().set(id, { id, name });
  jar.set(COOKIE, id, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 24 * 30, path: "/" });
}

export async function practiceSignOut() {
  (await cookies()).delete(COOKIE);
}
