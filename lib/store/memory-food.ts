// Practice mode for food sharing. Same rules as the food section of supabase/setup.sql.
import "server-only";
import { randomUUID } from "node:crypto";
import { UserError } from "../errors";
import type { NewOffer, Notice, Notices, Offer, Person, PingStatus } from "../types";
import type { Store } from "./types";

interface Ping { id: string; offer: string; from: string; name: string; message: string; place: string; status: PingStatus; at: number }
export interface FoodRow extends Omit<NewOffer, "hours"> {
  id: string; owner: string; owner_name: string; status: "open" | "closed"; at: number; expires: number; reports: Set<string>;
}
interface Note extends Notice { user: string }
export interface World { offers: FoodRow[]; pings: Ping[]; notes: Note[]; users: Map<string, Person> }

const holder = globalThis as unknown as { dropFood?: World };
export const foodWorld = (): World => (holder.dropFood ??= { offers: [], pings: [], notes: [], users: new Map() });

export const practiceUsers = () => foodWorld().users;

const HOUR = 3600e3;
const live = (o: FoodRow) => o.status === "open" && o.expires > Date.now();
export const notify = (user: string, text: string, ref: string, kind: "offer" | "event" = "offer") =>
  foodWorld().notes.push({ id: randomUUID(), user, text, offer_id: ref, kind, read: false, created_at: new Date().toISOString() });
/** Same news twice inside the window is sent once. */
export const notifyOnce = (user: string, text: string, ref: string, kind: "offer" | "event", windowMs: number) => {
  const since = Date.now() - windowMs;
  if (!foodWorld().notes.some((n) => n.user === user && n.text === text && n.offer_id === ref && Date.parse(n.created_at) > since)) notify(user, text, ref, kind);
};
const offerOf = (id: string) => {
  const o = foodWorld().offers.find((x) => x.id === id);
  if (!o) throw new UserError("That one has finished.");
  return o;
};

/** Admin removal of a food post. The poster is told. */
export function adminRemoveOffer(id: string) {
  const w = foodWorld();
  const o = w.offers.find((x) => x.id === id);
  if (!o) return;
  notify(o.owner, `${o.what} was removed by the Drop Update team.`, id);
  w.offers = w.offers.filter((x) => x.id !== id);
  w.pings = w.pings.filter((x) => x.offer !== id);
}
export const clearOfferReports = (id: string) => foodWorld().offers.find((x) => x.id === id)?.reports.clear();

/** Everything a person did with food and notifications. */
export function eraseFood(user: string) {
  const w = foodWorld();
  const mine = new Set(w.offers.filter((o) => o.owner === user).map((o) => o.id));
  w.offers = w.offers.filter((o) => o.owner !== user);
  w.pings = w.pings.filter((g) => g.from !== user && !mine.has(g.offer));
  w.notes = w.notes.filter((n) => n.user !== user);
  for (const o of w.offers) o.reports.delete(user);
  w.users.delete(user);
}

/** Old food posts and notices go. */
export function purgeFood() {
  const w = foodWorld();
  w.offers = w.offers.filter((o) => o.expires > Date.now() - 24 * HOUR);
  const ids = new Set(w.offers.map((o) => o.id));
  w.pings = w.pings.filter((g) => ids.has(g.offer));
  w.notes = w.notes.filter((n) => Date.parse(n.created_at) > Date.now() - 14 * 24 * HOUR);
}

export const memoryFood: Pick<Store, "food" | "addOffer" | "ping" | "answer" | "cancelPing" | "closeOffer" | "removeOffer" | "reportOffer" | "notices" | "markRead"> = {
  async food(user) {
    const w = foodWorld();
    return w.offers
      .filter((o) => live(o) && o.reports.size < 3 && !o.reports.has(user))
      .sort((a, b) => b.at - a.at)
      .map((o): Offer => {
        const mine = o.owner === user;
        const mineP = w.pings.find((g) => g.offer === o.id && g.from === user && g.status !== "cancelled");
        return {
          id: o.id, kind: o.kind, what: o.what, note: o.note, state: o.state, area: o.area, owner_name: o.owner_name,
          created_at: new Date(o.at).toISOString(), expires_at: new Date(o.expires).toISOString(),
          mine, place: mine ? o.place : "",
          my_ping: mineP ? { id: mineP.id, status: mineP.status, place: mineP.place } : null,
          pings: mine
            ? w.pings.filter((g) => g.offer === o.id && g.status !== "cancelled").sort((a, b) => a.at - b.at)
                .map((g) => ({ id: g.id, from_name: g.name, message: g.message, place: g.place, status: g.status, created_at: new Date(g.at).toISOString() }))
            : [],
        };
      });
  },
  async addOffer({ hours, ...o }, who) {
    const w = foodWorld();
    w.offers = w.offers.filter((x) => x.expires > Date.now() - 24 * HOUR);
    const mine = w.offers.filter((x) => x.owner === who.id);
    if (mine.filter((x) => x.at > Date.now() - HOUR).length >= 5) throw new UserError("You have posted a lot. Try again in an hour.");
    if (mine.filter(live).length >= 3) throw new UserError("You get 3 posts running. Close one first.");
    w.offers.push({ ...o, id: randomUUID(), owner: who.id, owner_name: who.name, status: "open", at: Date.now(), expires: Date.now() + hours * HOUR, reports: new Set() });
  },
  async ping(offerId, who, message, place) {
    const w = foodWorld();
    const o = w.offers.find((x) => x.id === offerId && live(x));
    if (!o) throw new UserError("That one has finished.");
    if (o.owner === who.id) throw new UserError("This is your own post.");
    if (o.kind === "need" && place.trim().length < 3) throw new UserError("Add the pickup spot.");
    if (w.pings.filter((g) => g.from === who.id && g.at > Date.now() - HOUR).length >= 20) throw new UserError("You have asked a lot. Try again in an hour.");
    const spot = o.kind === "need" ? place.trim() : "";
    const g = w.pings.find((x) => x.offer === offerId && x.from === who.id);
    if (g) {
      if (g.status === "pending" || g.status === "approved") throw new UserError("You already asked for this one.");
      if (g.status === "declined") throw new UserError("This one no work out.");
      Object.assign(g, { status: "pending", name: who.name, message, place: spot, at: Date.now() });
    } else {
      w.pings.push({ id: randomUUID(), offer: offerId, from: who.id, name: who.name, message, place: spot, status: "pending", at: Date.now() });
    }
    notify(o.owner, o.kind === "have" ? `${who.name} wants to collect your ${o.what}` : `${who.name} has ${o.what} for you`, o.id);
  },
  async answer(pingId, user, approve, place) {
    const g = foodWorld().pings.find((x) => x.id === pingId);
    if (!g) throw new UserError("That request is gone.");
    const o = offerOf(g.offer);
    if (o.owner !== user) throw new UserError("Only the person who posted can answer.");
    if (g.status !== "pending") throw new UserError("You already answered this one.");
    if (o.status !== "open") throw new UserError("That one has finished.");
    if (approve) {
      const spot = o.kind === "have" ? place.trim() || o.place.trim() : g.place;
      if (spot.length < 3) throw new UserError("Add the pickup spot.");
      Object.assign(g, { status: "approved", place: spot });
      notify(g.from, o.kind === "have" ? `${o.owner_name} approved you for ${o.what}. Your pickup spot is ready.` : `${o.owner_name} accepted your ${o.what}.`, o.id);
    } else {
      g.status = "declined";
      notify(g.from, `${o.owner_name} cannot do ${o.what} this time.`, o.id);
    }
  },
  async cancelPing(pingId, user) {
    const g = foodWorld().pings.find((x) => x.id === pingId && x.from === user && (x.status === "pending" || x.status === "approved"));
    if (!g) return;
    g.status = "cancelled";
    const o = offerOf(g.offer);
    notify(o.owner, `${g.name} cancelled their request for ${o.what}.`, o.id);
  },
  async closeOffer(id, user) {
    const w = foodWorld();
    const o = w.offers.find((x) => x.id === id && x.owner === user && x.status === "open");
    if (!o) return;
    o.status = "closed";
    for (const g of w.pings.filter((x) => x.offer === id && (x.status === "pending" || x.status === "approved"))) notify(g.from, `${o.what} is finished.`, id);
  },
  async removeOffer(id, user) {
    const w = foodWorld();
    const o = w.offers.find((x) => x.id === id && x.owner === user);
    if (!o) return;
    if (o.status === "open") for (const g of w.pings.filter((x) => x.offer === id && (x.status === "pending" || x.status === "approved"))) notify(g.from, `${o.what} is finished.`, id);
    w.offers = w.offers.filter((x) => x.id !== id);
    w.pings = w.pings.filter((x) => x.offer !== id);
  },
  async reportOffer(id, user) {
    foodWorld().offers.find((x) => x.id === id)?.reports.add(user);
  },
  async notices(user): Promise<Notices> {
    const w = foodWorld();
    w.notes = w.notes.filter((n) => !(n.user === user && Date.parse(n.created_at) < Date.now() - 14 * 24 * HOUR));
    const mine = w.notes.filter((n) => n.user === user).sort((a, b) => b.created_at.localeCompare(a.created_at));
    return { unread: mine.filter((n) => !n.read).length, items: mine.slice(0, 30).map(({ user: _u, ...n }) => n) };
  },
  async markRead(user) {
    for (const n of foodWorld().notes) if (n.user === user) n.read = true;
  },
};
