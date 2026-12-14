import "server-only";
import { memoryStore } from "./memory";
import { supabaseStore } from "./supabase";
import type { Store } from "./types";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

export const practice = !(url && key);

let store: Store | undefined;
export const getStore = (): Store => (store ??= url && key ? supabaseStore(url, key) : memoryStore);
