// Practice mode: everything lives in the server's memory and is lost on restart.
// It follows the same rules as supabase/setup.sql, so you can develop without a database.
import "server-only";
import { randomUUID } from "node:crypto";
import { addDays, partyDay } from "../date";
import { UserError } from "../errors";
import type { AdminKind, NewEvent, Overview, Person, ReactionKind, VoteKind } from "../types";
import { adminRemoveOffer, chatAdmin, clearOfferReports, eraseFood, foodWorld, memoryFood, notify, notifyOnce, purgeFood } from "./memory-food";
import type { Store } from "./types";

interface Picture { id: string; device: string; at: number; bytes: Uint8Array; reports: Set<string> }
interface Saved extends NewEvent {
  id: string;
  device: string;
  owner_name: string;
  at: number;
  votes: Map<string, { kind: VoteKind; day: string }>;
  reactions: Map<string, Set<ReactionKind>>;
  reports: Set<string>;
  photos: Picture[];
}

// Kept on globalThis so editing code in `next dev` does not wipe it.
const holder = globalThis as unknown as { dropUpdate?: Saved[] };
const events = () => (holder.dropUpdate ??= []);

const onToday = (e: Saved) => e.starts <= partyDay() && e.ends >= partyDay();
const find = (id: string) => {
  const e = events().find((x) => x.id === id);
  if (!e) throw new UserError("That update is gone.");
  return e;
};
const mustBeOn = (id: string) => {
  const e = find(id);
  if (!onToday(e)) throw new UserError("This one is not on today.");
  return e;
};
const lastHour = (items: { device: string; at: number }[], device: string) =>
  items.filter((x) => x.device === device && x.at > Date.now() - 3600e3).length;

export const readPracticePhoto = (photoId: string) =>
  events().flatMap((e) => e.photos).find((p) => p.id === photoId)?.bytes;

export const memoryStore: Store = {
  ...memoryFood,
  async feed(device) {
    return events()
      .filter((e) => e.ends >= partyDay() && e.reports.size < 3 && !e.reports.has(device))
      .sort((a, b) => a.starts.localeCompare(b.starts) || b.at - a.at)
      .map(({ device: owner, at: _at, votes, reactions, reports: _reports, photos, ...e }) => {
        const todays = [...votes.values()].filter((v) => v.day === partyDay());
        const mine = votes.get(device);
        const r: Partial<Record<ReactionKind, number>> = {};
        for (const set of reactions.values()) for (const k of set) r[k] = (r[k] ?? 0) + 1;
        return {
          ...e,
          mine: owner === device,
          dey: todays.filter((v) => v.kind === "dey").length,
          don: todays.filter((v) => v.kind === "don").length,
          my_vote: mine?.day === partyDay() ? mine.kind : null,
          r,
          my_r: [...(reactions.get(device) ?? [])],
          photos: photos
            .filter((p) => p.reports.size < 2 && !p.reports.has(device))
            .map((p) => ({ id: p.id, url: `/api/photos/${p.id}`, mine: p.device === device })),
        };
      });
  },
  async add(event, who) {
    if (lastHour(events(), who.id) >= 5) throw new UserError("You have posted a lot. Try again in an hour.");
    events().push({ ...event, id: randomUUID(), device: who.id, owner_name: who.name, at: Date.now(), votes: new Map(), reactions: new Map(), reports: new Set(), photos: [] });
  },
  async vote(id, device, kind) {
    mustBeOn(id).votes.set(device, { kind, day: partyDay() });
  },
  async react(id, who, kind) {
    const e = kind === "go" ? find(id) : mustBeOn(id);
    const set = e.reactions.get(who.id) ?? new Set<ReactionKind>();
    if (!set.delete(kind)) {
      set.add(kind);
      if (kind === "go" && e.device !== who.id) notifyOnce(e.device, `${who.name} is going to ${e.title}`, e.id, "event", 24 * 3600e3);
    }
    e.reactions.set(who.id, set);
  },
  async report(id, device) {
    find(id).reports.add(device);
  },
  async remove(id, device) {
    holder.dropUpdate = events().filter((e) => !(e.id === id && e.device === device));
  },
  async addPhoto(id, who, bytes) {
    const e = mustBeOn(id);
    const all = events().flatMap((x) => x.photos);
    if (lastHour(all, who.id) >= 10) throw new UserError("You have posted a lot of photos. Try again in an hour.");
    if (all.length >= 100) throw new UserError("Practice mode is full. Delete some photos.");
    e.photos.unshift({ id: randomUUID(), device: who.id, at: Date.now(), bytes, reports: new Set() });
    if (e.device !== who.id) notifyOnce(e.device, `${who.name} added a photo to ${e.title}`, e.id, "event", 3600e3);
  },
  async reportPhoto(photoId, device) {
    events().flatMap((e) => e.photos).find((p) => p.id === photoId)?.reports.add(device);
  },
  async removePhoto(photoId, device) {
    for (const e of events()) e.photos = e.photos.filter((p) => !(p.id === photoId && p.device === device));
  },

  async overview(): Promise<Overview> {
    const w = foodWorld();
    const all = events();
    const iso = (t: number) => new Date(t).toISOString();
    const people = new Map<string, { name: string; posts: number; requests: number; last: number }>();
    const touch = (id: string, name: string, kind: "posts" | "requests", at: number) => {
      const p = people.get(id) ?? { name, posts: 0, requests: 0, last: 0 };
      p[kind]++;
      if (at >= p.last) { p.last = at; p.name = name; }
      people.set(id, p);
    };
    for (const e of all) touch(e.device, e.owner_name, "posts", e.at);
    for (const o of w.offers) touch(o.owner, o.owner_name, "posts", o.at);
    for (const g of w.pings) touch(g.from, g.name, "requests", g.at);
    const everyone = new Set([...all.map((e) => e.device), ...all.flatMap((e) => [...e.votes.keys(), ...e.reactions.keys(), ...e.photos.map((p) => p.device)]), ...w.offers.map((o) => o.owner), ...w.pings.map((g) => g.from)]);
    const pings = w.pings.filter((g) => g.status !== "cancelled");
    const going = (e: Saved) => [...e.reactions.values()].filter((r) => r.has("go")).length;
    return {
      totals: {
        events: all.length, events_live: all.filter(onToday).length, offers: w.offers.length,
        offers_open: w.offers.filter((o) => o.status === "open" && o.expires > Date.now()).length,
        pings: pings.length, approved: w.pings.filter((g) => g.status === "approved").length,
        photos: all.reduce((n, e) => n + e.photos.length, 0), people: everyone.size,
      },
      connections: w.pings.slice().sort((a, b) => b.at - a.at).slice(0, 100).flatMap((g) => {
        const o = w.offers.find((x) => x.id === g.offer);
        return o ? [{ id: g.id, what: o.what, kind: o.kind, state: o.state, area: o.area, poster: o.owner_name, requester: g.name, status: g.status, message: g.message, messages: chatAdmin.count(g.id), created_at: iso(g.at) }] : [];
      }),
      reported_chats: chatAdmin.reported().map(({ g, o }) => ({ id: g.id, what: o.what, poster: o.owner_name, requester: g.name, messages: chatAdmin.count(g.id) })),
      reported_events: all.filter((e) => e.reports.size).map((e) => ({ id: e.id, title: e.title, owner: e.owner_name, state: e.state, reports: e.reports.size, hidden: e.reports.size >= 3 })).sort((a, b) => b.reports - a.reports),
      reported_offers: w.offers.filter((o) => o.reports.size).map((o) => ({ id: o.id, title: o.what, owner: o.owner_name, state: o.state, reports: o.reports.size, hidden: o.reports.size >= 3 })).sort((a, b) => b.reports - a.reports),
      reported_photos: all.flatMap((e) => e.photos.filter((p) => p.reports.size).map((p) => ({ id: p.id, url: `/api/photos/${p.id}`, title: e.title, reports: p.reports.size, hidden: p.reports.size >= 2 }))).sort((a, b) => b.reports - a.reports),
      events: all.slice().sort((a, b) => b.at - a.at).slice(0, 50).map((e) => ({
        id: e.id, title: e.title, owner: e.owner_name, state: e.state, area: e.area, starts: e.starts, ends: e.ends,
        going: going(e), photos: e.photos.length, reports: e.reports.size, created_at: iso(e.at),
      })),
      offers: w.offers.slice().sort((a, b) => b.at - a.at).slice(0, 50).map((o) => ({
        id: o.id, kind: o.kind, what: o.what, owner: o.owner_name, state: o.state, area: o.area, status: o.status,
        expires_at: iso(o.expires), pings: w.pings.filter((g) => g.offer === o.id && g.status !== "cancelled").length,
        reports: o.reports.size, created_at: iso(o.at),
      })),
      people: [...people.values()].sort((a, b) => b.last - a.last).slice(0, 100).map((p) => ({ name: p.name, posts: p.posts, requests: p.requests, last: iso(p.last) })),
    };
  },
  async adminRemove(kind, id) {
    if (kind === "event") {
      const e = events().find((x) => x.id === id);
      if (e) notify(e.device, `${e.title} was removed by the Drop Update team.`, id, "event");
      holder.dropUpdate = events().filter((x) => x.id !== id);
    } else if (kind === "photo") {
      for (const e of events()) e.photos = e.photos.filter((p) => p.id !== id);
    } else adminRemoveOffer(id);
  },
  async adminChat(pingId) {
    return chatAdmin.read(pingId);
  },
  async adminClear(kind: AdminKind, id) {
    if (kind === "event") find(id).reports.clear();
    else if (kind === "chat") chatAdmin.clear(id);
    else if (kind === "photo") events().flatMap((e) => e.photos).find((p) => p.id === id)?.reports.clear();
    else clearOfferReports(id);
  },
  async eraseUser(user) {
    holder.dropUpdate = events().filter((e) => e.device !== user);
    for (const e of events()) {
      e.votes.delete(user);
      e.reactions.delete(user);
      e.reports.delete(user);
      e.photos = e.photos.filter((p) => p.device !== user);
      for (const p of e.photos) p.reports.delete(user);
    }
    eraseFood(user);
  },
  async purge() {
    holder.dropUpdate = events().filter((e) => e.ends >= addDays(partyDay(), -30));
    purgeFood();
  },
};
