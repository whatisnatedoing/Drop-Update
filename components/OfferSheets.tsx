"use client";

import { useState } from "react";
import type { Offer, PingItem } from "@/lib/types";
import Sheet from "./Sheet";

/** The person asking for food, or offering food someone is looking for. */
export function PingSheet({ offer, onClose, onSend }: {
  offer: Offer | null;
  onClose: () => void;
  onSend: (message: string, place: string) => Promise<void>;
}) {
  return (
    <Sheet open={!!offer} onClose={onClose} aria-label={offer?.kind === "need" ? "Offer food" : "Ask for food"}>
      {offer && <PingFields key={offer.id} offer={offer} onClose={onClose} onSend={onSend} />}
    </Sheet>
  );
}

function PingFields({ offer, onClose, onSend }: { offer: Offer; onClose: () => void; onSend: (message: string, place: string) => Promise<void> }) {
  const have = offer.kind === "have";
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await onSend(String(data.get("message") ?? "").trim(), String(data.get("place") ?? "").trim());
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }
  return (
    <form className="sheet" onSubmit={submit}>
      <h2>{have ? `Ask for ${offer.what}` : `Do you have ${offer.what}?`}</h2>
      <p className="note">
        {have
          ? `${offer.owner_name} will see your name and message. If they approve, you will see the pickup spot and can chat.`
          : `${offer.owner_name} is looking for this. Send a spot where they can collect it. Only ${offer.owner_name} will see it.`}
      </p>
      {!have && (
        <label>Where they can collect it from you
          <textarea name="place" required minLength={3} maxLength={300} rows={2} placeholder="Address or Maps link" />
        </label>
      )}
      <label>Message<textarea name="message" maxLength={200} rows={2} placeholder={have ? "I can reach in 20 minutes" : "I have 2 cups, still cold"} /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button className="solid" disabled={busy}>{busy ? "Sending…" : have ? "Send request" : "Send offer"}</button>
        <button type="button" className="plain" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
}

/** The owner approves a request and shares the pickup spot with that one person. */
export function ApproveSheet({ target, onClose, onSend }: {
  target: { offer: Offer; ping: PingItem } | null;
  onClose: () => void;
  onSend: (place: string) => Promise<void>;
}) {
  return (
    <Sheet open={!!target} onClose={onClose} aria-label="Approve request">
      {target && <ApproveFields key={target.ping.id} {...target} onClose={onClose} onSend={onSend} />}
    </Sheet>
  );
}

function ApproveFields({ offer, ping, onClose, onSend }: { offer: Offer; ping: PingItem; onClose: () => void; onSend: (place: string) => Promise<void> }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSend(String(new FormData(e.currentTarget).get("place") ?? "").trim());
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }
  return (
    <form className="sheet" onSubmit={submit}>
      <h2>Approve {ping.from_name}</h2>
      {ping.message && <p className="quote">“{ping.message}”</p>}
      <label>Pickup spot
        <textarea name="place" required minLength={3} maxLength={300} rows={3} defaultValue={offer.place} placeholder="Address or Maps link" />
      </label>
      <p className="note small">Only {ping.from_name} will see this spot. Nobody else can.</p>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button className="solid" disabled={busy}>{busy ? "Sending…" : "Approve and share spot"}</button>
        <button type="button" className="plain" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
}
