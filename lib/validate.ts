import { ENTRY, FOOD, STATES, TYPES } from "./constants";
import { addDays, daysBetween, partyDay } from "./date";
import { UserError } from "./errors";
import type { Entry, Food, NewEvent, NewOffer, OfferKind } from "./types";

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isDate = (s: string) => DATE.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);

export const isUuid = (s: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);

/** Never trust what the browser sends. */
export function parseNewEvent(body: unknown): NewEvent {
  const o = (body ?? {}) as Record<string, unknown>;
  const text = (key: string, max: number, min = 0) => {
    const v = typeof o[key] === "string" ? (o[key] as string).trim() : "";
    if (v.length < min || v.length > max) throw new UserError(`Check the ${key.replace("_", " ")}.`);
    return v;
  };
  const e = {
    title: text("title", 80, 3),
    type: text("type", 30, 1),
    state: text("state", 30, 1),
    area: text("area", 80),
    place: text("place", 300, 3),
    link: text("link", 500),
    starts: text("starts", 10, 10),
    ends: text("ends", 10, 10),
    start_time: text("start_time", 5),
    food: text("food", 10, 1) as Food,
    entry: text("entry", 10, 1) as Entry,
    note: text("note", 280),
  };
  if (!TYPES.includes(e.type)) throw new UserError("Choose the kind of event.");
  if (!STATES.includes(e.state)) throw new UserError("Choose a state.");
  if (!Object.hasOwn(FOOD, e.food) || !Object.hasOwn(ENTRY, e.entry)) throw new UserError("Choose the food and entry.");
  if (e.link && !e.link.startsWith("https://")) throw new UserError("The link must start with https://");
  if (e.start_time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(e.start_time)) throw new UserError("Check the time.");
  if (!isDate(e.starts) || !isDate(e.ends)) throw new UserError("Check the date.");
  if (e.ends < e.starts) throw new UserError("The end date is before the start date.");
  if (daysBetween(e.starts, e.ends) > 31) throw new UserError("One update can cover 31 days at most.");
  if (e.ends < partyDay() || e.starts > addDays(partyDay(), 90)) throw new UserError("Check the date.");
  return e;
}

const clean = (value: unknown) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");

/** The name other people see. */
export function parseName(value: unknown) {
  const name = clean(value);
  if (name.length < 2 || name.length > 30) throw new UserError("Use a name between 2 and 30 letters.");
  return name;
}

export function parseNewOffer(body: unknown): NewOffer {
  const o = (body ?? {}) as Record<string, unknown>;
  const text = (key: string, label: string, max: number, min = 0) => {
    const v = typeof o[key] === "string" ? (o[key] as string).trim() : "";
    if (v.length < min || v.length > max) throw new UserError(`Check the ${label}.`);
    return v;
  };
  const kind = text("kind", "kind", 4, 1) as OfferKind;
  if (kind !== "have" && kind !== "need") throw new UserError("Choose what you want to do.");
  const state = text("state", "state", 30, 1);
  if (!STATES.includes(state)) throw new UserError("Choose a state.");
  const hours = Number(o.hours);
  if (![1, 3, 6, 12, 24].includes(hours)) throw new UserError("Choose how long it will last.");
  return {
    kind,
    what: text("what", "food", 60, 2),
    note: text("note", "note", 200),
    state,
    area: text("area", "area", 80, 2),
    place: text("place", "pickup spot", 300),
    hours: hours as NewOffer["hours"],
  };
}

/** Free text sent with a ping. */
export function parseMessage(value: unknown, label: string, max: number, min = 0) {
  const v = typeof value === "string" ? value.trim() : "";
  if (v.length < min || v.length > max) throw new UserError(`Check the ${label}.`);
  return v;
}
