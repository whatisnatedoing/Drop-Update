"use client";

import { useState } from "react";
import { STATES } from "@/lib/constants";
import type { NewOffer, OfferKind } from "@/lib/types";
import Choices from "./Choices";
import Sheet from "./Sheet";

const HOURS = { "1": "1 hour", "3": "3 hours", "6": "6 hours", "12": "12 hours", "24": "1 day" };

export default function OfferForm({ open, kind, defaultState, onClose, onSubmit }: {
  open: boolean;
  kind: OfferKind;
  defaultState: string;
  onClose: () => void;
  onSubmit: (offer: NewOffer) => Promise<void>;
}) {
  return (
    <Sheet open={open} onClose={onClose} aria-label={kind === "have" ? "Drop food" : "Ask for food"}>
      {open && <Fields kind={kind} defaultState={defaultState} onClose={onClose} onSubmit={onSubmit} />}
    </Sheet>
  );
}

function Fields({ kind, defaultState, onClose, onSubmit }: Omit<Parameters<typeof OfferForm>[0], "open">) {
  const have = kind === "have";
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
        place: have ? value("place") : "", hours: Number(value("hours")) as NewOffer["hours"],
      });
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form className="sheet" onSubmit={submit}>
      <h2>{have ? "Drop food" : "Ask for food"}</h2>
      <p className="note">{have
        ? "Tell people what you are sharing. They ask, and you pick who gets it."
        : "Say what you are looking for. People who have it will offer, and you pick one."}</p>
      <label>{have ? "What you have" : "What you are looking for"}
        <input name="what" required minLength={2} maxLength={60} placeholder={have ? "Jollof rice, 10 plates" : "Kunu, suya, anything"} />
      </label>
      <div className="two">
        <label>State
          <select name="state" required defaultValue={defaultState}>
            <option value="">Choose</option>
            {STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>{have ? "Area" : "Area you can reach"}<input name="area" required minLength={2} maxLength={80} placeholder="Yaba, Wuse 2…" /></label>
      </div>
      {have && (
        <label>Pickup spot
          <textarea name="place" maxLength={300} rows={2} placeholder="Address or Maps link. Only people you approve will see it." />
        </label>
      )}
      <label>Note<textarea name="note" maxLength={200} rows={2} placeholder={have ? "Bring your own container, come before 6pm" : "Anywhere near Ikeja is fine. No pork."} /></label>
      <Choices legend={have ? "Stay up for" : "Keep this open for"} name="hours" options={HOURS} initial="3" />
      <label className="check"><input type="checkbox" required />{have ? "This food is free. No selling." : "I am asking for free food only."}</label>
      <p className="note small">{have
        ? "Meet in a public place if you can. Nobody sees your exact spot until you approve them."
        : "Meet in a public place if you can. People who offer send you a spot to collect from. Only you see it."}</p>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button className="solid" disabled={busy}>{busy ? (have ? "Dropping…" : "Posting…") : have ? "Drop food" : "Ask for food"}</button>
        <button type="button" className="plain" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
}
