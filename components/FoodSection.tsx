"use client";

import { useState } from "react";
import { api } from "@/lib/client";
import type { NewOffer, Offer, OfferKind, PingItem } from "@/lib/types";
import { useAuth } from "./Auth";
import OfferCard, { type OfferActions } from "./OfferCard";
import OfferForm from "./OfferForm";
import { ApproveSheet, PingSheet } from "./OfferSheets";

/** The food posts in the feed, and the sheets for posting, pinging and approving. */
export default function FoodSection({ offers, refresh, toast, posting, postingKind, onPosted, defaultState, unlock, openChat }: {
  offers: Offer[];
  refresh: () => Promise<void>;
  toast: (text: string) => void;
  posting: boolean;
  postingKind: OfferKind;
  onPosted: () => void;
  defaultState: string;
  unlock?: () => void;
  openChat: (pingId: string) => void;
}) {
  const auth = useAuth();
  const [pinging, setPinging] = useState<Offer | null>(null);
  const [approving, setApproving] = useState<{ offer: Offer; ping: PingItem } | null>(null);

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
    unlock,
    ping: (o) => { if (auth.ensure()) setPinging(o); },
    chat: openChat,
    cancel: (o) => void act(() => api(`/api/pings/${o.my_ping!.id}`, "POST", { action: "cancel" }), o.kind === "have" ? "Request cancelled" : "Offer withdrawn"),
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
    toast(offer.kind === "have" ? "Dropped" : "Request posted");
    await refresh();
  }

  return (
    <>
      {offers.length > 0 && (
        <section aria-label="Food now">
          <div className="day">
            <h2>Food now</h2>
            <span>{offers.length} open</span>
          </div>
          {offers.map((o, i) => <OfferCard key={o.id} offer={o} index={i} actions={actions} />)}
        </section>
      )}
      <OfferForm open={posting} kind={postingKind} defaultState={defaultState} onClose={onPosted} onSubmit={postOffer} />
      <PingSheet
        offer={pinging}
        onClose={() => setPinging(null)}
        onSend={async (message, place) => {
          await api(`/api/food/${pinging!.id}`, "POST", { action: "ping", message, place });
          setPinging(null);
          toast(pinging!.kind === "have" ? "Request sent" : "Offer sent");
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
