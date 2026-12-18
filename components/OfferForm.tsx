"use client";

import { useState } from "react";
import { STATES } from "@/lib/constants";
import type { NewOffer, OfferKind } from "@/lib/types";
import Choices from "./Choices";
import Sheet from "./Sheet";

const KINDS = { have: "I have food", need: "I need food" };
const HOURS = { "1": "1 hour", "3": "3 hours", "6": "6 hours" };

export default function OfferForm({ open, defaultState, onClose, onSubmit }: {
  open: boolean;
  defaultState: string;
  onClose: () => void;
  onSubmit: (offer: NewOffer) => Promise<void>;
}) {
  return (
    <Sheet open={open} onClose={onClose} aria-label="Drop food">
      {open && <Fields defaultState={defaultState} onClose={onClose} onSubmit={onSubmit} />}
    </Sheet>
  );
}

function Fields({ defaultState, onClose, onSubmit }: Omit<Parameters<typeof OfferForm>[0], "open">) {
  const [kind, setKind] = useState<OfferKind>("have");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    setBusy(true);
    setError("");
    try {
      await onSubmit({
        kind, what: value("what"), note: value("note"), state: value("state"), area: value("area"),
        place: kind === "have" ? value("place") : "", hours: Number(value("hours")) as NewOffer["hours"],
      });
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form className="sheet" onSubmit={submit}>
      <h2>Drop food</h2>
      <Choices legend="What do you want to do?" name="kind" options={KINDS} value={kind} onChange={(v) => setKind(v as OfferKind)} />
      <label>{kind === "have" ? "What you have" : "What you need"}
        <input name="what" required minLength={2} maxLength={60} placeholder={kind === "have" ? "Jollof rice, 10 plates" : "Kunu, suya, anything"} />
      </label>
      <div className="two">
        <label>State
          <select name="state" required defaultValue={defaultState}>
            <option value="">Choose</option>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>Area<input name="area" required minLength={2} maxLength={80} placeholder="Yaba, Wuse 2…" /></label>
      </div>
      {kind === "have" && (
        <label>Pickup spot
          <textarea name="place" maxLength={300} rows={2} placeholder="Address or Maps link. Only people you approve go see am." />
        </label>
      )}
      <label>Note<textarea name="note" maxLength={200} rows={2} placeholder="Bring your own container, come before 6pm" /></label>
      <Choices legend="Stay up for" name="hours" options={HOURS} initial="3" />
      <label className="check"><input type="checkbox" required />This food is free. No selling.</label>
      <p className="note small">Meet in a public place if you can. Nobody sees your exact spot until you approve them.</p>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button className="solid" disabled={busy}>{busy ? "Dropping…" : "Drop food"}</button>
        <button type="button" className="plain" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
}
