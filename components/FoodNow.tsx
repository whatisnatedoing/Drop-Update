"use client";

import { useCallback, useEffect, useState } from "react";
import { api, keep } from "@/lib/client";
import type { NewOffer, Offer, PingItem } from "@/lib/types";
import { useAuth } from "./Auth";
import OfferCard, { type OfferActions } from "./OfferCard";
import OfferForm from "./OfferForm";
import { ApproveSheet, PingSheet } from "./OfferSheets";

type Filter = "" | "have" | "need";

/** The "Food now" tab: free food people have, and food people are looking for. */
export default function FoodNow({ state, onState, toast, posting, onPosted, pulse }: {
  state: string;
  onState: (state: string) => void;
  toast: (text: string) => void;
  posting: boolean;
  onPosted: () => void;
  pulse: number;
}) {
  const auth = useAuth();
  const [offers, setOffers] = useState<Offer[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [kind, setKind] = useState<Filter>("");
  const [pinging, setPinging] = useState<Offer | null>(null);
  const [approving, setApproving] = useState<{ offer: Offer; ping: PingItem } | null>(null);
  const meId = auth.me?.id;

  const refresh = useCallback(async () => {
    try {
      setOffers((await api<{ offers: Offer[] }>("/api/food")).offers);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);

  // Reload when the person signs in or out, when a new notification arrives, and every 20 seconds.
  useEffect(() => {
    void refresh();
    const visible = () => { if (!document.hidden) void refresh(); };
    const poll = setInterval(visible, 20_000);
    document.addEventListener("visibilitychange", visible);
    return () => { clearInterval(poll); document.removeEventListener("visibilitychange", visible); };
  }, [refresh, meId, pulse]);

  const act = async (work: () => Promise<unknown>, done?: string) => {
    try {
      await work();
      if (done) toast(done);
      await refresh();
    } catch (error) {
      toast((error as Error).message);
    }
  };

  const actions: OfferActions = {
    ping: (o) => { if (auth.ensure()) setPinging(o); },
    cancel: (o) => void act(() => api(`/api/pings/${o.my_ping!.id}`, "POST", { action: "cancel" }), "Ping cancelled"),
    answer: (o, g, approve) => {
      if (!approve) return void act(() => api(`/api/pings/${g.id}`, "POST", { action: "decline" }), "Declined");
      // Accepting someone who is offering food needs no spot. Approving someone who wants your food does.
      if (o.kind === "need") return void act(() => api(`/api/pings/${g.id}`, "POST", { action: "approve", place: "" }), "Accepted");
      setApproving({ offer: o, ping: g });
    },
    close: (o) => void act(() => api(`/api/food/${o.id}`, "POST", { action: "close" }), "Marked as finished"),
    remove: (o) => void act(() => api(`/api/food/${o.id}`, "DELETE"), "Deleted"),
    report: (o) => void act(() => api(`/api/food/${o.id}`, "POST", { action: "report" }), "Reported"),
  };

  async function postOffer(offer: NewOffer) {
    await api("/api/food", "POST", offer);
    onPosted();
    toast("Posted");
    await refresh();
  }

  const all = offers ?? [];
  const have = all.filter((o) => o.kind === "have").length;
  const need = all.length - have;
  const perState = new Map<string, number>();
  for (const o of all) perState.set(o.state, (perState.get(o.state) ?? 0) + 1);
  if (state && !perState.has(state)) perState.set(state, 0);
  const chips = [...perState].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  // Your own posts come first, so new requests are easy to find.
  const shown = all
    .filter((o) => (!state || o.state === state) && (!kind || o.kind === kind))
    .sort((a, b) => Number(b.mine) - Number(a.mine));
  const empty = offers !== null && !all.length;

  return (
    <>
      <header className="hero">
        <h2>Who get food?</h2>
        <p>{empty ? "Nobody don post yet. Got rice, kunu or anything extra? Share am." : "Free food, shared by people around you. Ping, collect, enjoy."}</p>
        {!empty && (
          <div className="stats">
            <button type="button" className="stat" aria-pressed={kind === "have"} onClick={() => setKind(kind === "have" ? "" : "have")}>
              <b>{have}</b><span>get food</span>
            </button>
            <button type="button" className="stat" aria-pressed={kind === "need"} onClick={() => setKind(kind === "need" ? "" : "need")}>
              <b>{need}</b><span>dey find</span>
            </button>
            <div className="stat"><b>{perState.size}</b><span>{perState.size === 1 ? "state" : "states"}</span></div>
          </div>
        )}
      </header>

      {!empty && offers !== null && (
        <div className="filters">
          <div className="chips" role="group" aria-label="State">
            <button type="button" className="chip" aria-pressed={state === ""} onClick={() => { onState(""); keep("du-state", ""); }}>All Nigeria</button>
            {chips.map(([name, count]) => (
              <button type="button" className="chip" key={name} aria-pressed={state === name} onClick={() => { onState(name); keep("du-state", name); }}>
                {name}<i>{count}</i>
              </button>
            ))}
          </div>
        </div>
      )}

      <main className="list" aria-live="polite">
        {shown.map((o, i) => <OfferCard key={o.id} offer={o} index={i} actions={actions} />)}
        {offers === null && !failed && <div className="empty"><p>Loading…</p></div>}
        {(failed && offers === null) && <div className="empty"><h2>Food no load</h2><p>Check your network and try again.</p></div>}
        {offers !== null && !shown.length && (
          <div className="empty">
            <h2>{empty ? "Nothing yet" : "Nothing matches"}</h2>
            <p>{empty ? "Be the first to share." : "Try another state."}</p>
          </div>
        )}
      </main>

      <OfferForm open={posting} defaultState={state} onClose={onPosted} onSubmit={postOffer} />
      <PingSheet
        offer={pinging}
        onClose={() => setPinging(null)}
        onSend={async (message, place) => {
          await api(`/api/food/${pinging!.id}`, "POST", { action: "ping", message, place });
          setPinging(null);
          toast("Ping sent");
          await refresh();
        }}
      />
      <ApproveSheet
        target={approving}
        onClose={() => setApproving(null)}
        onSend={async (place) => {
          await api(`/api/pings/${approving!.ping.id}`, "POST", { action: "approve", place });
          setApproving(null);
          toast("Approved");
          await refresh();
        }}
      />
    </>
  );
}
