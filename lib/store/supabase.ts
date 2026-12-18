import "server-only";
import { randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { UserError } from "../errors";
import type { AdminChatMessage, Chat, EventItem, Notices, Offer, Overview } from "../types";
import type { Store } from "./types";

type Row = Omit<EventItem, "photos"> & { photos: { id: string; file: string; mine: boolean }[] };

export function supabaseStore(url: string, secretKey: string): Store {
  const db = createClient(url, secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const bucket = db.storage.from("photos");

  async function rpc<T = null>(name: string, args: Record<string, unknown>): Promise<T> {
    const { data, error } = await db.rpc(name, args);
    // P0001 is "raise exception" in setup.sql, written for people to read.
    if (error) throw error.code === "P0001" ? new UserError(error.message) : new Error(`${name}: ${error.message}`);
    return data as T;
  }

  async function erase(files: string[] | null) {
    if (!files?.length) return;
    const { error } = await bucket.remove(files);
    if (error) console.error("Could not erase photo files", files, error.message);
  }

  return {
    async feed(device) {
      const rows = (await rpc<Row[] | null>("feed", { p_device: device })) ?? [];
      return rows.map((row) => ({
        ...row,
        photos: row.photos.map((p) => ({ id: p.id, mine: p.mine, url: bucket.getPublicUrl(p.file).data.publicUrl })),
      }));
    },
    add: async (event, who) => void (await rpc("add_update", { p: event, p_device: who.id, p_name: who.name })),
    vote: async (id, device, kind) => void (await rpc("vote", { p_id: id, p_device: device, p_kind: kind })),
    react: async (id, who, kind) => void (await rpc("react", { p_id: id, p_device: who.id, p_kind: kind, p_name: who.name })),
    report: async (id, device) => void (await rpc("report", { p_id: id, p_device: device })),
    remove: async (id, device) => erase(await rpc<string[]>("remove_update", { p_id: id, p_device: device })),
    async addPhoto(id, who, bytes) {
      const file = `${randomUUID()}.jpg`;
      const { error } = await bucket.upload(file, bytes, { contentType: "image/jpeg" });
      if (error) throw new Error(`upload: ${error.message}`);
      try {
        await rpc("add_photo", { p_id: id, p_device: who.id, p_file: file, p_name: who.name });
      } catch (e) {
        await erase([file]); // do not leave a picture nobody can see
        throw e;
      }
    },
    reportPhoto: async (photoId, device) => void (await rpc("report_photo", { p_photo: photoId, p_device: device })),
    removePhoto: async (photoId, device) => erase(await rpc<string[]>("remove_photo", { p_photo: photoId, p_device: device })),

    food: async (user) => (await rpc<Offer[] | null>("food_feed", { p_user: user })) ?? [],
    addOffer: async (offer, who) => void (await rpc("add_offer", { p: offer, p_user: who.id, p_name: who.name })),
    ping: async (offerId, who, message, place) =>
      void (await rpc("ping_offer", { p_offer: offerId, p_user: who.id, p_name: who.name, p_message: message, p_place: place })),
    answer: async (pingId, user, approve, place) =>
      void (await rpc("answer_ping", { p_ping: pingId, p_user: user, p_approve: approve, p_place: place })),
    cancelPing: async (pingId, user) => void (await rpc("cancel_ping", { p_ping: pingId, p_user: user })),
    closeOffer: async (id, user) => void (await rpc("close_offer", { p_id: id, p_user: user })),
    removeOffer: async (id, user) => void (await rpc("remove_offer", { p_id: id, p_user: user })),
    reportOffer: async (id, user) => void (await rpc("report_offer", { p_id: id, p_user: user })),
    notices: async (user) => await rpc<Notices>("notices", { p_user: user }),
    markRead: async (user) => void (await rpc("mark_notices_read", { p_user: user })),

    chat: (user, pingId) => rpc<Chat>("chat_get", { p_user: user, p_ping: pingId }),
    sendChat: async (who, pingId, body) => void (await rpc("chat_send", { p_user: who.id, p_ping: pingId, p_name: who.name, p_body: body })),
    reportChat: async (user, pingId) => void (await rpc("chat_report", { p_user: user, p_ping: pingId })),
    adminChat: async (pingId) => (await rpc<{ messages: AdminChatMessage[] }>("admin_chat", { p_ping: pingId })).messages,

    async overview() {
      const o = await rpc<Omit<Overview, "reported_photos"> & { reported_photos: (Omit<Overview["reported_photos"][number], "url"> & { file: string })[] }>("admin_overview", {});
      return { ...o, reported_photos: o.reported_photos.map(({ file, ...p }) => ({ ...p, url: bucket.getPublicUrl(file).data.publicUrl })) };
    },
    async adminRemove(kind, id) {
      if (kind === "event") await erase(await rpc<string[]>("admin_remove_update", { p_id: id }));
      else if (kind === "photo") await erase(await rpc<string[]>("admin_remove_photo", { p_id: id }));
      else await rpc("admin_remove_offer", { p_id: id });
    },
    adminClear: async (kind, id) => void (await rpc("admin_clear_reports", { p_kind: kind, p_id: id })),
    eraseUser: async (user) => erase(await rpc<string[]>("erase_user", { p_user: user })),
    purge: async () => erase(await rpc<string[]>("purge_old", {})),
  };
}
