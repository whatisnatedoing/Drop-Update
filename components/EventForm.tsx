"use client";

import { useState } from "react";
import { ENTRY, FOOD, STATES, TYPES } from "@/lib/constants";
import { addDays, calendarDay, partyDay } from "@/lib/date";
import type { NewEvent } from "@/lib/types";
import Sheet from "./Sheet";

/** People paste an address, a Maps link, or both together. */
function splitLocation(raw: string) {
  const link = raw.match(/https:\/\/[^\s<>"]+/)?.[0] ?? "";
  const place = raw.replace(link, "").trim();
  return { link, place: place.length >= 3 ? place : link ? "Location link" : place };
}

export default function EventForm({ open, defaultState, onClose, onSubmit }: {
  open: boolean;
  defaultState: string;
  onClose: () => void;
  onSubmit: (event: NewEvent) => Promise<void>;
}) {
  return (
    <Sheet open={open} onClose={onClose} aria-label="Drop update">
      {/* Mounted only while open, so every visit starts with fresh dates. */}
      {open && <Fields defaultState={defaultState} onClose={onClose} onSubmit={onSubmit} />}
    </Sheet>
  );
}

function Fields({ defaultState, onClose, onSubmit }: Omit<Parameters<typeof EventForm>[0], "open">) {
  const [starts, setStarts] = useState(() => calendarDay());
  const [ends, setEnds] = useState(() => calendarDay());
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const min = partyDay();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const { link, place } = splitLocation(value("location"));
    if (!link && place.length < 3) return setError("Paste the address or a Maps link.");
    setBusy(true);
    setError("");
    try {
      await onSubmit({
        title: value("title"), type: value("type"), state: value("state"), area: value("area"), place, link,
        starts, ends, start_time: value("time"),
        food: value("food") as NewEvent["food"], entry: value("entry") as NewEvent["entry"], note: value("note"),
      });
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>Drop update</h2>
      <label>What is happening?<input name="title" required minLength={3} maxLength={80} placeholder="Name of the party or event" /></label>
      <label>Paste the location<textarea name="location" required maxLength={700} rows={3} placeholder="Address or Google Maps link" /></label>
      <div className="two">
        <label>State
          <select name="state" required defaultValue={defaultState}>
            <option value="">Choose state</option>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>Area or landmark<input name="area" maxLength={80} placeholder="Optional" /></label>
        <label>Starts
          <input type="date" required min={min} max={addDays(min, 90)} value={starts}
            onChange={(e) => { setStarts(e.target.value); if (ends < e.target.value) setEnds(e.target.value); }} />
        </label>
        <label>Ends<input type="date" required min={starts} value={ends} onChange={(e) => setEnds(e.target.value)} /></label>
        <label>Kind<select name="type">{TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Time<input name="time" type="time" /></label>
      </div>
      <Choices legend="Food" name="food" options={FOOD} />
      <Choices legend="Entry" name="entry" options={{ ...ENTRY, free: "Free" }} />
      <label>Extra gist<textarea name="note" maxLength={280} rows={2} placeholder="Dress code, which gate, what to expect" /></label>
      <label className="check"><input type="checkbox" required />This event is open to the public, or the organiser says I can share it.</label>
      {error && <p id="err" role="alert">{error}</p>}
      <div className="row">
        <button className="primary" disabled={busy}>{busy ? "Posting…" : "Post update"}</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
}

function Choices({ legend, name, options }: { legend: string; name: string; options: Record<string, string> }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="opts">
        {Object.entries(options).map(([value, label], i) => (
          <label key={value}>
            <input type="radio" name={name} value={value} defaultChecked={i === 0} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
