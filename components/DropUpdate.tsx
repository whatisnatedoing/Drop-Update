"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api, confetti, keep, load, shrink } from "@/lib/client";
import { STATES, TYPES } from "@/lib/constants";
import { addDays, dayMonth, partyDay, weekdayName, weekend } from "@/lib/date";
import { level, NO_ACTIVITY, type Activity } from "@/lib/level";
import type { EventItem, Feed, NewEvent } from "@/lib/types";
import EventCard, { type CardActions } from "./EventCard";
import EventForm from "./EventForm";
import PhotoConfirm from "./PhotoConfirm";
import PhotoViewer, { type Viewing } from "./PhotoViewer";

const WHEN = [["", "All dates"], ["today", "Today"], ["weekend", "This weekend"]] as const;

export default function DropUpdate({ initialEvents, practice, initialToday }: {
  initialEvents: EventItem[] | null;
  practice: boolean;
  initialToday: string;
}) {
  const [events, setEvents] = useState<EventItem[]>(initialEvents ?? []);
  const [failed, setFailed] = useState(initialEvents === null);
  const [today, setToday] = useState(initialToday);
  const [search, setSearch] = useState("");
  const [state, setState] = useState("");
  const [type, setType] = useState("");
  const [when, setWhen] = useState<(typeof WHEN)[number][0]>("");
  const [food, setFood] = useState(false);
  const [adding, setAdding] = useState(false);
  const [photo, setPhoto] = useState<Blob | null>(null);
  const [viewing, setViewing] = useState<Viewing | null>(null);
  const [picked, setPicked] = useState("");
  const [message, setMessage] = useState("");
  const [me, setMe] = useState<Activity>(NO_ACTIVITY);
  const camera = useRef<HTMLInputElement>(null);
  const snapFor = useRef("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const toast = useCallback((text: string) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 3500);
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
    setMe(load("du-me", NO_ACTIVITY));
    void refresh();
    const visible = () => { if (!document.hidden) void refresh(); };
    const poll = setInterval(visible, 30_000);
    document.addEventListener("visibilitychange", visible);
    return () => { clearInterval(poll); document.removeEventListener("visibilitychange", visible); };
  }, [refresh]);

  /** Records points and celebrates a new level. */
  const score = (change: (a: Activity) => Activity) => {
    const next = change(me);
    setMe(next);
    keep("du-me", next);
    if (level(next).name !== level(me).name) {
      confetti();
      toast(`New level! ${level(next).name}`);
    }
  };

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
    react: (e, kind) => void act(async () => {
      await api(`/api/events/${e.id}`, "POST", { action: "react", kind });
      if (kind !== "go") return;
      const joining = !e.my_r.includes("go");
      if (joining) confetti();
      score((a) => ({ ...a, go: [...a.go.filter((id) => id !== e.id), ...(joining ? [e.id] : [])] }));
    }),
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
    confetti();
    toast("Photo don land");
    score((a) => ({ ...a, snaps: a.snaps + 1 }));
    await refresh();
  }

  async function postEvent(event: NewEvent) {
    await api("/api/events", "POST", event);
    setAdding(false);
    confetti();
    toast("Update don drop");
    score((a) => ({ ...a, drops: a.drops + 1 }));
    await refresh();
  }

  const query = search.trim().toLowerCase();
  const [from, to] = when === "today" ? [today, today] : when === "weekend" ? weekend(today) : [today, "9999"];
  const dayOf = (e: EventItem) => (e.starts > today ? e.starts : today);
  const shown = events
    .filter((e) => (!state || e.state === state) && (!type || e.type === type) && (!food || e.food === "food") && e.starts <= to && e.ends >= from
      && (!query || [e.title, e.area, e.place, e.state].join(" ").toLowerCase().includes(query)))
    .sort((a, b) => dayOf(a).localeCompare(dayOf(b)));
  const days = [...new Set(shown.map(dayOf))];
  const rank = level(me);

  function carryMeGo() {
    const live = shown.filter((e) => e.starts <= today && e.don <= e.dey);
    const pool = live.length ? live : shown;
    if (!pool.length) return toast("No event to pick yet.");
    const e = pool[Math.floor(Math.random() * pool.length)];
    setPicked("");
    requestAnimationFrame(() => {
      setPicked(e.id);
      document.getElementById(`event-${e.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    toast(`Oya, go: ${e.title}`);
  }

  return (
    <>
      <header>
        <div className="wrap">
          <div className="dateline"><span>{weekdayName(today)}, {dayMonth(today)}</span><span>Nigeria</span></div>
          <h1 aria-label="Drop Update">
            <svg viewBox="0 0 1000 184" aria-hidden="true">
              <text x="0" y="180" textLength="1000" lengthAdjust="spacingAndGlyphs">DROP UPDATE</text>
            </svg>
          </h1>
          <p>Where the update dey?</p>
        </div>
        <div className="stripes" />
      </header>

      <div className="wrap">
        <div className="level">
          <b>Your level: {rank.name}</b><span>{rank.hint}</span>
          <progress max={rank.size} value={rank.progress} aria-label="Progress to next level" />
        </div>
        {practice && <div className="note">Practice mode: no database yet, so posts disappear when the server restarts.</div>}
      </div>

      <div className="filters">
        <div className="wrap">
          <div className="finder">
            <input id="search" type="search" placeholder="Search event, area or street" aria-label="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select aria-label="State" value={state} onChange={(e) => { setState(e.target.value); keep("du-state", e.target.value); }}>
              <option value="">All states</option>
              {STATES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select aria-label="Kind of event" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">All kinds</option>
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="tabs">
            {WHEN.map(([key, label]) => (
              <button type="button" key={key} aria-pressed={when === key} onClick={() => setWhen(key)}>{label}</button>
            ))}
            <button type="button" aria-pressed={food} onClick={() => setFood(!food)}>Food dey</button>
          </div>
        </div>
      </div>

      <main className="wrap" aria-live="polite">
        {days.map((d) => (
          <section key={d}>
            <div className="dayhead">
              <h2>{d === today ? "Today" : d === addDays(today, 1) ? "Tomorrow" : weekdayName(d)}</h2>
              <span>{dayMonth(d)}</span>
            </div>
            <div className="grid">
              {shown.filter((e) => dayOf(e) === d).map((e) => (
                <EventCard key={e.id} event={e} today={today} picked={picked === e.id} actions={actions} />
              ))}
            </div>
          </section>
        ))}
        {!shown.length && (
          <div className="empty">
            <h2>{failed && !events.length ? "Updates no load" : events.length ? "Nothing match" : "No update yet"}</h2>
            <p>{failed && !events.length ? "Check your network. We will keep trying." : events.length ? "Try another state, date or word." : "Know where something dey happen? Be the first to drop it."}</p>
            {!failed && !events.length && <button type="button" className="primary" onClick={() => setAdding(true)}>Drop update</button>}
          </div>
        )}
      </main>

      <footer className="wrap">
        <p>Built by <a href="https://natedanbury.vercel.app">Danbury</a></p>
      </footer>

      <nav className="dock">
        <div>
          <button type="button" id="surprise" onClick={carryMeGo}>Carry me go</button>
          <button type="button" className="primary" onClick={() => setAdding(true)}>Drop update</button>
        </div>
      </nav>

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
      {message && <div id="toast" role="status">{message}</div>}
    </>
  );
}
