// Practice mode: everything lives in the server's memory and is lost on restart.
// It follows the same rules as supabase/setup.sql, so you can develop without a database.
import "server-only";
import { randomUUID } from "node:crypto";
import { partyDay } from "../date";
import { UserError } from "../errors";
import type { NewEvent, ReactionKind, VoteKind } from "../types";
import { memoryFood } from "./memory-food";
import type { Store } from "./types";

interface Picture { id: string; device: string; at: number; bytes: Uint8Array; reports: Set<string> }
interface Saved extends NewEvent {
  id: string;
  device: string;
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
  if (!e) throw new UserError("That update no dey again.");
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
  async add(event, device) {
    if (lastHour(events(), device) >= 5) throw new UserError("You don post plenty. Try again in one hour.");
    events().push({ ...event, id: randomUUID(), device, at: Date.now(), votes: new Map(), reactions: new Map(), reports: new Set(), photos: [] });
  },
  async vote(id, device, kind) {
    mustBeOn(id).votes.set(device, { kind, day: partyDay() });
  },
  async react(id, device, kind) {
    const e = kind === "go" ? find(id) : mustBeOn(id);
    const set = e.reactions.get(device) ?? new Set<ReactionKind>();
    if (!set.delete(kind)) set.add(kind);
    e.reactions.set(device, set);
  },
  async report(id, device) {
    find(id).reports.add(device);
  },
  async remove(id, device) {
    holder.dropUpdate = events().filter((e) => !(e.id === id && e.device === device));
  },
  async addPhoto(id, device, bytes) {
    const e = mustBeOn(id);
    const all = events().flatMap((x) => x.photos);
    if (lastHour(all, device) >= 10) throw new UserError("You don post plenty photos. Try again in one hour.");
    if (all.length >= 100) throw new UserError("Practice mode don full. Delete some photos.");
    e.photos.unshift({ id: randomUUID(), device, at: Date.now(), bytes, reports: new Set() });
  },
  async reportPhoto(photoId, device) {
    events().flatMap((e) => e.photos).find((p) => p.id === photoId)?.reports.add(device);
  },
  async removePhoto(photoId, device) {
    for (const e of events()) e.photos = e.photos.filter((p) => !(p.id === photoId && p.device === device));
  },
};
