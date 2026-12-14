"use client";

import { useState } from "react";
import { ENTRY, FOOD, REACTIONS, TYPES } from "@/lib/constants";
import { clock, dayMonth, weekdayName } from "@/lib/date";
import type { EventItem, ReactionKind, VoteKind } from "@/lib/types";
import Icon from "./Icon";

export interface CardActions {
  vote: (event: EventItem, kind: VoteKind) => void;
  react: (event: EventItem, kind: ReactionKind) => void;
  remove: (event: EventItem) => void;
  report: (event: EventItem) => void;
  snap: (event: EventItem) => void;
  view: (event: EventItem, index: number) => void;
}

const mapUrl = (e: EventItem) =>
  e.link || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([e.place, e.area, e.state, "Nigeria"].filter(Boolean).join(", "));

export default function EventCard({ event: e, today, picked, actions }: {
  event: EventItem;
  today: string;
  picked: boolean;
  actions: CardActions;
}) {
  const [armed, setArmed] = useState(false);
  const onNow = e.starts <= today && e.ends >= today;
  const over = onNow && e.don > e.dey;
  const going = e.my_r.includes("go");
  const when = [clock(e.start_time), e.ends !== e.starts ? `till ${dayMonth(e.ends)}` : ""].filter(Boolean).join(", ");
  const message = [e.title, [e.place, e.area, e.state].filter(Boolean).join(", "), `${weekdayName(e.starts)}, ${dayMonth(e.starts)} ${clock(e.start_time)}`, mapUrl(e)].join("\n");

  const shot = (index: number, className: string) => (
    <button type="button" key={e.photos[index].id} className={`${className} shot`} onClick={() => actions.view(e, index)}>
      {/* Plain img: the photos are already small, and their host is only known at run time. */}
      <img src={e.photos[index].url} alt={`Photo ${index + 1} from ${e.title}`} loading="lazy" />
    </button>
  );

  return (
    <article id={`event-${e.id}`} className={`card${e.photos.length ? " photo" : ""}${picked ? " picked" : ""}`}>
      {e.photos.length > 0 && shot(0, "cover")}
      <div className={`poster t${Math.max(0, TYPES.indexOf(e.type))}`}>
        <p className="kind"><span>{e.type}</span><span>{when}</span></p>
        <h3>{e.title}</h3>
      </div>
      <div className="body">
        <p className="where">
          <Icon name="pin" />
          <span>{e.place}<small>{[e.area, e.state].filter(Boolean).join(", ")}</small></span>
        </p>
        <div className="tags">
          {onNow && <span className={`tag ${over ? "off" : "on"}`}>{over ? "E don finish" : "On today"}</span>}
          <span className={`tag${e.food === "food" ? " food" : ""}`}>{FOOD[e.food]}</span>
          <span className="tag">{ENTRY[e.entry]}</span>
        </div>
        {e.note && <p className="extra">{e.note}</p>}

        {(onNow || e.photos.length > 1) && (
          <div className="photos">
            {onNow && (
              <button type="button" className="snap" onClick={() => actions.snap(e)}>
                <Icon name="camera" />Add photo
              </button>
            )}
            {e.photos.slice(1).map((_, i) => shot(i + 1, "thumb"))}
          </div>
        )}

        {onNow && (
          <>
            <div>
              <h4>How e dey?</h4>
              <div className="scores">
                {REACTIONS.map(([key, label]) => (
                  <button type="button" key={key} aria-pressed={e.my_r.includes(key)} aria-label={`${label}: ${e.r[key] ?? 0}`} onClick={() => actions.react(e, key)}>
                    <b>{e.r[key] ?? 0}</b>{label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4>Still on?</h4>
              <div className="pair">
                <button type="button" className="dey" aria-pressed={e.my_vote === "dey"} onClick={() => actions.vote(e, "dey")}>E still dey ({e.dey})</button>
                <button type="button" className="don" aria-pressed={e.my_vote === "don"} onClick={() => actions.vote(e, "don")}>E don finish ({e.don})</button>
              </div>
            </div>
          </>
        )}

        <div className="actions">
          <button type="button" className="solid go" aria-pressed={going} onClick={() => actions.react(e, "go")}>I dey go ({e.r.go ?? 0})</button>
          <a className="btn icon" href={mapUrl(e)} target="_blank" rel="noopener noreferrer" aria-label="Open in Maps" title="Open in Maps"><Icon name="map" /></a>
          <a className="btn icon" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" aria-label="Send on WhatsApp" title="Send on WhatsApp"><Icon name="send" /></a>
        </div>
        <button
          type="button"
          className="quiet"
          onClick={() => (!armed ? setArmed(true) : e.mine ? actions.remove(e) : actions.report(e))}
        >
          {e.mine ? (armed ? "Tap again to delete" : "Delete") : armed ? "Tap again to report fake" : "Report"}
        </button>
      </div>
    </article>
  );
}
