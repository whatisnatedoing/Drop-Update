"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api, keep, load, shrink } from "@/lib/client";
import { addDays, dayMonth, partyDay, weekdayName, weekend } from "@/lib/date";
import type { EventItem, Feed, NewEvent } from "@/lib/types";
import AuthSheets from "./AuthSheets";
import Bell from "./Bell";
import EventCard, { type CardActions } from "./EventCard";
import EventForm from "./EventForm";
import FoodNow from "./FoodNow";
import PhotoConfirm from "./PhotoConfirm";
import PhotoViewer, { type Viewing } from "./PhotoViewer";
import { useAuth } from "./Auth";

const WHEN = [["", "All dates"], ["today", "Today"], ["weekend", "This weekend"]] as const;
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export default function DropUpdate({ initialEvents, practice, initialToday }: {
  initialEvents: EventItem[] | null;
  practice: boolean;
  initialToday: string;
}) {
  const [events, setEvents] = useState<EventItem[]>(initialEvents ?? []);
  const [failed, setFailed] = useState(initialEvents === null);
  const [today, setToday] = useState(initialToday);
  const [state, setState] = useState("");
  const [when, setWhen] = useState<(typeof WHEN)[number][0]>("");
  const [food, setFood] = useState(false);
  const [adding, setAdding] = useState(false);
  const [photo, setPhoto] = useState<Blob | null>(null);
  const [viewing, setViewing] = useState<Viewing | null>(null);
  const [message, setMessage] = useState("");
  const [tab, setTab] = useState<"events" | "food">("events");
  const [posting, setPosting] = useState(false);
  const [pulse, setPulse] = useState(0);
  const auth = useAuth();
  const camera = useRef<HTMLInputElement>(null);
  const snapFor = useRef("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const toast = useCallback((text: string) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 3000);
  }, []);

  const refresh = useCallback(async () => {
    try {
      const feed = await api<Feed>("/api/events");
      setEvents(feed.events);
      setFailed(false);
    } catch {
      setFailed(true);
    }
    setToday(partyDay());
  }, []);

  useEffect(() => {
    setState(load("du-state", ""));
    setTab(load<string>("du-tab", "events") === "food" ? "food" : "events");
    void refresh();
    const visible = () => { if (!document.hidden) void refresh(); };
    const poll = setInterval(visible, 30_000);
    document.addEventListener("visibilitychange", visible);
    return () => { clearInterval(poll); document.removeEventListener("visibilitychange", visible); };
  }, [refresh]);

  const switchTab = (next: "events" | "food") => { setTab(next); keep("du-tab", next); };
  const news = useCallback((text: string) => { toast(text); setPulse((n) => n + 1); }, [toast]);

  /** Sends one action, then reloads the list. */
  const act = async (work: () => Promise<unknown>, done?: string) => {
    try {
      await work();
      if (done) toast(done);
      await refresh();
    } catch (error) {
      toast((error as Error).message);
    }
  };

  const actions: CardActions = {
    vote: (e, kind) => void act(() => api(`/api/events/${e.id}`, "POST", { action: "vote", kind }), "Thanks for the gist"),
    go: (e) => void act(() => api(`/api/events/${e.id}`, "POST", { action: "react", kind: "go" })),
    remove: (e) => void act(() => api(`/api/events/${e.id}`, "DELETE"), "Deleted"),
    report: (e) => void act(() => api(`/api/events/${e.id}`, "POST", { action: "report" }), "Reported"),
    snap: (e) => { snapFor.current = e.id; camera.current?.click(); },
    view: (e, start) => setViewing({ title: e.title, photos: e.photos, start }),
  };

  async function chooseFile(input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    try {
      setPhoto(await shrink(file));
    } catch {
      toast("That file no open. Try another photo.");
    }
  }

  async function postPhoto() {
    await api(`/api/events/${snapFor.current}/photos`, "POST", photo);
    setPhoto(null);
    toast("Photo added");
    await refresh();
  }

  async function postEvent(event: NewEvent) {
    await api("/api/events", "POST", event);
    setAdding(false);
    toast("Update posted");
    await refresh();
  }

  const [from, to] = when === "today" ? [today, today] : when === "weekend" ? weekend(today) : [today, "9999"];
  const dayOf = (e: EventItem) => (e.starts > today ? e.starts : today);
  const shown = events
    .filter((e) => (!state || e.state === state) && (!food || e.food === "food") && e.starts <= to && e.ends >= from)
    .sort((a, b) => dayOf(a).localeCompare(dayOf(b)));
  const days = [...new Set(shown.map(dayOf))];
  const nothingYet = !events.length;

  // Numbers for the top block and the state chips come from what people have dropped.
  const live = events.filter((e) => e.starts <= today && e.ends >= today && e.don <= e.dey).length;
  const withFood = events.filter((e) => e.food === "food").length;
  const perState = new Map<string, number>();
  for (const e of events) perState.set(e.state, (perState.get(e.state) ?? 0) + 1);
  if (state && !perState.has(state)) perState.set(state, 0);
  const stateChips = [...perState].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  return (
    <>
      <div className="topbar">
        <div className="page">
          <h1 className="brand">Drop Update</h1>
          <button type="button" className="cta" onClick={() => (tab === "food" ? auth.ensure() && setPosting(true) : setAdding(true))}>
            {tab === "food" ? "Post food" : "Drop update"}
          </button>
        </div>
      </div>
      <div className="page">

        <div className="subbar">
          <div className="seg tabs" role="tablist" aria-label="Section">
            <button type="button" role="tab" aria-selected={tab === "events"} onClick={() => switchTab("events")}>Events</button>
            <button type="button" role="tab" aria-selected={tab === "food"} onClick={() => switchTab("food")}>Food now</button>
          </div>
          <div className="account">
            {auth.ready && (auth.me ? (
              <>
                {auth.me.name && <Bell onNew={news} onOpenFood={() => switchTab("food")} />}
                <button type="button" className="round avatar" aria-label="Your account" onClick={() => auth.openSheet(auth.me?.name ? "account" : "name")}>
                  {(auth.me.name ?? "?").slice(0, 1).toUpperCase()}
                </button>
              </>
            ) : (
              <button type="button" className="link" onClick={() => auth.openSheet("signin")}>Sign in</button>
            ))}
          </div>
        </div>
        {practice && <p className="notice">Practice mode. Posts disappear when the server restarts.</p>}
        {tab === "food" ? (
          <FoodNow state={state} onState={setState} toast={toast} posting={posting} onPosted={() => setPosting(false)} pulse={pulse} />
        ) : (
          <>
          <header className="hero">
            <h2>Where the update dey?</h2>
            <p>{nothingYet ? "Nothing dropped yet. Be the first to share a party, festival or food spot near you." : "Parties, festivals and food across Nigeria, dropped by people on the ground."}</p>
            {!nothingYet && (
              <div className="stats">
                <button type="button" className="stat" aria-pressed={when === "today"} onClick={() => setWhen(when === "today" ? "" : "today")}>
                  <b>{live}</b><span>on today</span>
                </button>
                <button type="button" className="stat" aria-pressed={food} onClick={() => setFood(!food)}>
                  <b>{withFood}</b><span>with food</span>
                </button>
                <div className="stat">
                  <b>{perState.size}</b><span>{perState.size === 1 ? "state" : "states"}</span>
                </div>
              </div>
            )}
          </header>
          <div className="filters">
            <div className="chips" role="group" aria-label="Date">
              {WHEN.map(([key, label]) => (
                <button type="button" className="chip" key={key} aria-pressed={when === key} onClick={() => setWhen(key)}>{label}</button>
              ))}
              <button type="button" className="chip" aria-pressed={food} onClick={() => setFood(!food)}>Food</button>
            </div>
            {!nothingYet && (
              <div className="chips" role="group" aria-label="State">
                <button type="button" className="chip" aria-pressed={state === ""} onClick={() => { setState(""); keep("du-state", ""); }}>All Nigeria</button>
                {stateChips.map(([name, count]) => (
                  <button type="button" className="chip" key={name} aria-pressed={state === name} onClick={() => { setState(name); keep("du-state", name); }}>
                    {name}<i>{count}</i>
                  </button>
                ))}
              </div>
            )}
          </div>

          <main className="list" aria-live="polite">
            {days.map((d) => (
              <section key={d}>
                <div className="day">
                  <h2>{d === today ? "Today" : d === addDays(today, 1) ? "Tomorrow" : weekdayName(d)}</h2>
                  <span>{d === today || d === addDays(today, 1) ? dayMonth(d) : `${dayMonth(d)} · ${plural(shown.filter((e) => dayOf(e) === d).length, "event", "events")}`}</span>
                </div>
                {shown.filter((e) => dayOf(e) === d).map((e) => <EventCard key={e.id} event={e} today={today} index={shown.indexOf(e)} actions={actions} />)}
              </section>
            ))}
            {!shown.length && (
              <div className="empty">
                <h2>{failed && nothingYet ? "Updates no load" : nothingYet ? "Nothing yet" : "Nothing matches"}</h2>
                <p>{failed && nothingYet ? "Check your network and try again." : nothingYet ? "Know where something dey happen? Drop it." : "Try another state or date."}</p>
              </div>
            )}
          </main>
          </>
        )}

        <footer>
          Built by <a href="https://natedanbury.com">Danbury</a>
        </footer>
      </div>

      <input ref={camera} type="file" accept="image/*" hidden onChange={(e) => void chooseFile(e.target)} />
      <EventForm open={adding} defaultState={state} onClose={() => setAdding(false)} onSubmit={postEvent} />
      <PhotoConfirm photo={photo} onClose={() => setPhoto(null)} onPost={postPhoto} />
      <PhotoViewer
        viewing={viewing}
        onClose={() => setViewing(null)}
        onRemove={(p) => {
          setViewing(null);
          void act(() => api(`/api/photos/${p.id}`, p.mine ? "DELETE" : "POST"), p.mine ? "Photo deleted" : "Photo reported");
        }}
      />
      <AuthSheets />
      {message && <div className="toast" role="status">{message}</div>}
    </>
  );
}
