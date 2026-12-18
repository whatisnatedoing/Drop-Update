"use client";

import { useState } from "react";
import { ENTRY, FOOD, TYPE_KEY } from "@/lib/constants";
import { clock, dayMonth, dayNumber, monthShort, weekdayName } from "@/lib/date";
import type { EventItem, VoteKind } from "@/lib/types";
import Icon from "./Icon";

export interface CardActions {
  /** Present when a signed-out person can be asked to sign in. */
  unlock?: () => void;
  vote: (event: EventItem, kind: VoteKind) => void;
  go: (event: EventItem) => void;
  remove: (event: EventItem) => void;
  report: (event: EventItem) => void;
  snap: (event: EventItem) => void;
  view: (event: EventItem, index: number) => void;
}

const mapUrl = (e: EventItem) =>
  e.link || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent([e.place, e.area, e.state, "Nigeria"].filter(Boolean).join(", "));

export default function EventCard({ event: e, today, index, actions }: {
  event: EventItem;
  today: string;
  index: number;
  actions: CardActions;
}) {
  const [armed, setArmed] = useState(false);
  const onNow = e.starts <= today && e.ends >= today;
  const over = onNow && e.don > e.dey;
  const going = e.my_r.includes("go");
  const sub = [clock(e.start_time), e.ends !== e.starts ? `till ${dayMonth(e.ends)}` : ""].filter(Boolean).join(" · ");
  const share = [e.title, [e.place, e.area, e.state].filter(Boolean).join(", "), `${weekdayName(e.starts)}, ${dayMonth(e.starts)} ${clock(e.start_time)}`.trim(), mapUrl(e)].join("\n");
  const shown = e.photos.slice(0, 3);

  return (
    <article className="event" id={`e-${e.id}`} data-t={TYPE_KEY[e.type] ?? "other"}>
      <div className="band">
        <div className="date">
          <b>{dayNumber(e.starts)}</b>
          <span>{monthShort(e.starts)}</span>
        </div>
        <div className="what">
          <b>{e.type || "Event"}</b>
          {sub && <span>{sub}</span>}
        </div>
        {onNow && <span className={`live${over ? " over" : ""}`}>{over ? "Finished" : "On today"}</span>}
      </div>

      <div className="ticket">
      {shown.length > 0 && (
        <div className={`mosaic n${shown.length}`}>
          {shown.map((p, i) => (
            <button type="button" key={p.id} className="tile" aria-label={`Open photo ${i + 1} of ${e.photos.length}`} onClick={() => actions.view(e, i)}>
              {/* Plain img: photos are already small and their host is only known at run time. */}
              <img src={p.url} alt={`Photo ${i + 1} from ${e.title}`} loading="lazy" />
              {i === 2 && e.photos.length > 3 && <span className="more">+{e.photos.length - 3}</span>}
            </button>
          ))}
        </div>
      )}

      <h3>{e.title}</h3>
      <p className="where"><Icon name="pin" size={18} /><span>{[e.place, e.area, e.state].filter(Boolean).join(", ")}</span></p>
      <div className="tags">
        <span className="tag">{weekdayName(e.starts)}</span>
        <span className={`tag${e.food === "food" ? " food" : ""}`}>{FOOD[e.food]}</span>
        <span className="tag">{ENTRY[e.entry]}</span>
      </div>
      {e.note && <p className="note">{e.note}</p>}

      {e.locked ? (
        actions.unlock && (
          <div className="row">
            <button type="button" className="pill go" onClick={actions.unlock}>Sign in to see details</button>
          </div>
        )
      ) : (
        <>
        {onNow && (
          <div className="vote">
            <span>Still on?</span>
            <div className="seg">
              <button type="button" className="yes" aria-pressed={e.my_vote === "dey"} onClick={() => actions.vote(e, "dey")}>Yes · {e.dey}</button>
              <button type="button" className="no" aria-pressed={e.my_vote === "don"} onClick={() => actions.vote(e, "don")}>No · {e.don}</button>
            </div>
          </div>
        )}

        <div className="row">
          <button type="button" className="pill go" aria-pressed={going} onClick={() => actions.go(e)}>
            {going ? "You dey go" : "I dey go"}{(e.r.go ?? 0) > 0 && ` · ${e.r.go}`}
          </button>
          {onNow && (
            <button type="button" className="pill" onClick={() => actions.snap(e)}><Icon name="camera" size={18} />Photo</button>
          )}
          <a className="pill round spread" href={mapUrl(e)} target="_blank" rel="noopener noreferrer" aria-label="Open in Maps" title="Open in Maps"><Icon name="map" /></a>
          <a className="pill round" href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp" title="Share on WhatsApp"><Icon name="share" /></a>
        </div>
        <div className="foot">
          <span>{e.owner_name && `Dropped by ${e.owner_name}`}</span>
          <button type="button" className="link small" onClick={() => (!armed ? setArmed(true) : e.mine ? actions.remove(e) : actions.report(e))}>
            {e.mine ? (armed ? "Tap again to delete" : "Delete") : armed ? "Tap again to report" : "Report"}
          </button>
        </div>
        </>
      )}
      </div>
    </article>
  );
}
