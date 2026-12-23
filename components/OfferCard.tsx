"use client";

import { useState } from "react";
import { ago, left } from "@/lib/date";
import { mapsUrl, splitPlace } from "@/lib/place";
import type { Offer, PingItem } from "@/lib/types";
import Icon from "./Icon";

export interface OfferActions {
  /** Present when a signed-out person can be asked to sign in. */
  unlock?: () => void;
  ping: (offer: Offer) => void;
  chat: (pingId: string) => void;
  cancel: (offer: Offer) => void;
  answer: (offer: Offer, ping: PingItem, approve: boolean) => void;
  close: (offer: Offer) => void;
  remove: (offer: Offer) => void;
  report: (offer: Offer) => void;
}

/** A pickup spot, with a Maps button. Only ever shown to the owner and the person they approved. */
function Spot({ label, place, state }: { label: string; place: string; state: string }) {
  const { text } = splitPlace(place);
  return (
    <div className="spot">
      <div>
        <span>{label}</span>
        <p>{text || "Location link"}</p>
      </div>
      <a className="pill round" href={mapsUrl(place, state)} target="_blank" rel="noopener noreferrer" aria-label="Open in Maps" title="Open in Maps"><Icon name="map" /></a>
    </div>
  );
}

export default function OfferCard({ offer: o, index, actions }: { offer: Offer; index: number; actions: OfferActions }) {
  const [armed, setArmed] = useState(false);
  const have = o.kind === "have";
  const mine = o.my_ping;

  return (
    <article className="event offer" id={`o-${o.id}`} data-t={o.kind}>
      <div className="band">
        <div className="what">
          <b className="big">{have ? "Free food" : "Food wanted"}</b>
          {o.owner_name && <span>{have ? "Shared by" : "Asked for by"} {o.owner_name}</span>}
        </div>
        <span className="ends">{left(o.expires_at)}</span>
      </div>

      <div className="ticket">
      <h3>{o.what}</h3>
      <p className="where"><Icon name="pin" size={18} /><span>{o.area}, {o.state}</span></p>
      {o.note && <p className="note">{o.note}</p>}

      {o.locked ? (
        actions.unlock && (
          <div className="row">
            <button type="button" className="pill go" onClick={actions.unlock}>Sign in to {have ? "ask for this" : "help"}</button>
          </div>
        )
      ) : o.mine ? (
        <>
          {o.pings.length === 0 ? (
            <p className="note">{have ? "No requests yet. They will show here." : "Nobody has offered yet. Offers will show here."}</p>
          ) : (
            <ul className="pings">
              {o.pings.map((g) => (
                <li key={g.id}>
                  <div className="who">
                    <b>{g.from_name}</b>
                    <span>{ago(g.created_at)}</span>
                    {g.status !== "pending" && <span className={`state ${g.status}`}>{g.status === "approved" ? (have ? "Approved" : "Accepted") : "Declined"}</span>}
                  </div>
                  {g.message && <p className="quote">“{g.message}”</p>}
                  {!have && g.place && <Spot label={`Collect from ${g.from_name} here`} place={g.place} state={o.state} />}
                  {have && g.status === "approved" && <Spot label="Spot you shared" place={g.place} state={o.state} />}
                  {g.status === "approved" && (
                    <div className="row">
                      <button type="button" className="pill go" onClick={() => actions.chat(g.id)}>Chat with {g.from_name}</button>
                    </div>
                  )}
                  {g.status === "pending" && (
                    <div className="row">
                      <button type="button" className="pill go" onClick={() => actions.answer(o, g, true)}>{have ? "Approve" : "Accept"}</button>
                      <button type="button" className="pill" onClick={() => actions.answer(o, g, false)}>Decline</button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
          <div className="row">
            <button type="button" className="pill" onClick={() => actions.close(o)}>Finished</button>
            <button type="button" className="link small spread" onClick={() => (armed ? actions.remove(o) : setArmed(true))}>{armed ? "Tap again to delete" : "Delete"}</button>
          </div>
        </>
      ) : mine ? (
        <>
          {mine.status === "pending" && <p className="status wait">Waiting for {o.owner_name} to {have ? "answer" : "accept your offer"}.</p>}
          {mine.status === "approved" && (have
            ? <Spot label="Your pickup spot" place={mine.place} state={o.state} />
            : <p className="status ok">{o.owner_name} accepted. They will come to the spot you shared.</p>)}
          {mine.status === "declined" && <p className="status no">{have ? `${o.owner_name} cannot do this one. Try another post.` : `${o.owner_name} did not take this offer.`}</p>}
          {!have && mine.status !== "declined" && mine.place && <Spot label="Spot you shared" place={mine.place} state={o.state} />}
          <div className="row">
            {mine.status === "approved" && <button type="button" className="pill go" onClick={() => actions.chat(mine.id)}>Chat with {o.owner_name}</button>}
            {mine.status !== "declined" && <button type="button" className="pill" onClick={() => actions.cancel(o)}>{have ? "Cancel request" : "Withdraw offer"}</button>}
            <button type="button" className="link small spread" onClick={() => (armed ? actions.report(o) : setArmed(true))}>{armed ? "Tap again to report" : "Report"}</button>
          </div>
        </>
      ) : (
        <div className="row">
          <button type="button" className="pill go" onClick={() => actions.ping(o)}>{have ? "Ask for this" : "I have this"}</button>
          <button type="button" className="link small spread" onClick={() => (armed ? actions.report(o) : setArmed(true))}>{armed ? "Tap again to report" : "Report"}</button>
        </div>
      )}
      </div>
    </article>
  );
}
