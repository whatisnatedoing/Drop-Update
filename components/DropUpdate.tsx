"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { api, keep, load, shrink } from "@/lib/client";
import { TYPES, TYPE_KEY } from "@/lib/constants";
import { addDays, dayMonth, partyDay, weekdayName, weekend } from "@/lib/date";
import type { EventItem, Feed, NewEvent, Notice, Offer, OfferKind } from "@/lib/types";
import { useAuth } from "./Auth";
import AuthSheets from "./AuthSheets";
import ChatSheet from "./ChatSheet";
import Bell from "./Bell";
import EventCard, { type CardActions } from "./EventCard";
import EventForm from "./EventForm";
import FoodSection from "./FoodSection";
import PhotoConfirm from "./PhotoConfirm";
import PhotoViewer, { type Viewing } from "./PhotoViewer";
import Sheet from "./Sheet";

type Kind = "" | "events" | "food";
type When = "" | "today" | "weekend";
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export default function DropUpdate({ initialEvents, practice, initialToday }: {
  initialEvents: EventItem[] | null;
  practice: boolean;
  initialToday: string;
}) {
  const auth = useAuth();
  const [events, setEvents] = useState<EventItem[]>(initialEvents ?? []);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [chat, setChat] = useState<string | null>(null);
  const [failed, setFailed] = useState(initialEvents === null);
  const [today, setToday] = useState(initialToday);
  const [state, setState] = useState("");
  const [kind, setKind] = useState<Kind>("");
  const [when, setWhen] = useState<When>("");
  const [type, setType] = useState("");
  const [freeFood, setFreeFood] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const [adding, setAdding] = useState(false);
  const [posting, setPosting] = useState(false);
  const [postingKind, setPostingKind] = useState<OfferKind>("have");
  const [photo, setPhoto] = useState<Blob | null>(null);
  const [viewing, setViewing] = useState<Viewing | null>(null);
  const [message, setMessage] = useState("");
  const [pulse, setPulse] = useState(0);
  const camera = useRef<HTMLInputElement>(null);
  const snapFor = useRef("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const meId = auth.me?.id;

  const toast = useCallback((text: string) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 3000);
  }, []);

  // Events and food load together, so the feed never shows one without the other.
  const refresh = useCallback(async () => {
    const [e, f] = await Promise.allSettled([api<Feed>("/api/events"), api<{ offers: Offer[] }>("/api/food")]);
    if (e.status === "fulfilled") setEvents(e.value.events);
    if (f.status === "fulfilled") setOffers(f.value.offers);
    setFailed(e.status === "rejected" && f.status === "rejected");
    setToday(partyDay());
  }, []);

  useEffect(() => setState(load("du-state", "")), []);

  // Wait until we know who is looking, so a signed-in person never sees the hidden version.
  // Reload on sign-in or sign-out, on new news, every 20 seconds, and when the tab comes back.
  useEffect(() => {
    if (!auth.ready) return;
    void refresh();
    const visible = () => { if (!document.hidden) void refresh(); };
    const poll = setInterval(visible, 20_000);
    document.addEventListener("visibilitychange", visible);
    return () => { clearInterval(poll); document.removeEventListener("visibilitychange", visible); };
  }, [refresh, auth.ready, meId, pulse]);

  const news = useCallback((text: string) => { toast(text); setPulse((n) => n + 1); }, [toast]);
  const chooseState = (name: string) => { setState(name); keep("du-state", name); };

  /** Sends one action, then reloads the feed. */
  const act = async (work: () => Promise<unknown>, done?: string) => {
    try {
      await work();
      if (done) toast(done);
      await refresh();
    } catch (error) {
      toast((error as Error).message);
    }
  };

  const unlock = auth.ready && !auth.me ? () => auth.openSheet("signin") : undefined;
  const actions: CardActions = {
    unlock,
    vote: (e, k) => auth.ensure() && void act(() => api(`/api/events/${e.id}`, "POST", { action: "vote", kind: k }), "Thanks"),
    go: (e) => auth.ensure() && void act(() => api(`/api/events/${e.id}`, "POST", { action: "react", kind: "go" })),
    remove: (e) => void act(() => api(`/api/events/${e.id}`, "DELETE"), "Deleted"),
    report: (e) => void act(() => api(`/api/events/${e.id}`, "POST", { action: "report" }), "Reported"),
    snap: (e) => { if (!auth.ensure()) return; snapFor.current = e.id; camera.current?.click(); },
    view: (e, start) => setViewing({ title: e.title, photos: e.photos, start }),
  };

  async function chooseFile(input: HTMLInputElement) {
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    try {
      setPhoto(await shrink(file));
    } catch {
      toast("That file would not open. Try another photo.");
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
    toast("Dropped");
    await refresh();
  }

  // One Drop button. It asks what you are dropping, unless a filter already says.
  function drop() {
    if (!auth.ensure()) return;
    if (kind === "events") setAdding(true);
    else setChoosing(true);
  }

  // Tapping news scrolls to the post it is about, whichever kind it is.
  function openNotice(n: Notice) {
    if (n.kind === "chat") return setChat(n.offer_id);
    setKind(""); setWhen(""); setFreeFood(false); chooseState("");
    setTimeout(() => {
      const el = document.getElementById(`${n.kind === "event" ? "e" : "o"}-${n.offer_id}`);
      if (!el) return toast("That one has finished.");
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      el.classList.add("flash");
      setTimeout(() => el.classList.remove("flash"), 2000);
    }, 80);
  }

  const [from, to] = when === "today" ? [today, today] : when === "weekend" ? weekend(today) : [today, "9999"];
  const dayOf = (e: EventItem) => (e.starts > today ? e.starts : today);
  const shownEvents = kind === "food" ? [] : events
    .filter((e) => (!state || e.state === state) && (!freeFood || e.food === "food") && (!type || e.type === type) && e.starts <= to && e.ends >= from)
    .sort((a, b) => dayOf(a).localeCompare(dayOf(b)));
  // Food posts are always for right now, so they show whenever today is in the chosen dates.
  const shownOffers = kind === "events" || type || from > today || to < today ? [] : offers
    .filter((o) => (!state || o.state === state) && (!freeFood || o.kind === "have"))
    .sort((a, b) => Number(b.mine) - Number(a.mine));
  const days = [...new Set(shownEvents.map(dayOf))];
  const nothingYet = !events.length && !offers.length;

  // Numbers for the top block and the chips come from what people have dropped.
  const perState = new Map<string, number>();
  for (const x of [...events, ...offers]) perState.set(x.state, (perState.get(x.state) ?? 0) + 1);
  if (state && !perState.has(state)) perState.set(state, 0);
  const stateChips = [...perState].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const onToday = events.filter((e) => e.starts <= today && e.ends >= today).length + offers.length;
  const perType = new Map<string, number>();
  for (const e of events) if (e.type) perType.set(e.type, (perType.get(e.type) ?? 0) + 1);
  const typeList = TYPES.filter((t) => perType.has(t));
  const kinds: [Kind, string, number][] = [["", "All", events.length + offers.length], ["events", "Events", events.length], ["food", "Food now", offers.length]];

  return (
    <>
      <div className="topbar">
        <div className="page">
          <h1 className="brand">Drop Update</h1>
          <div className="account">
            {auth.ready && (auth.me ? (
              <>
                {auth.me.name && <Bell onNew={news} onOpen={openNotice} />}
                <button type="button" className="round avatar" aria-label="Your account" onClick={() => auth.openSheet(auth.me?.name ? "account" : "name")}>
                  {(auth.me.name ?? "?").slice(0, 1).toUpperCase()}
                </button>
              </>
            ) : (
              <button type="button" className="link" onClick={() => auth.openSheet("signin")}>Sign in</button>
            ))}
            <button type="button" className="cta" onClick={drop}>Drop</button>
          </div>
        </div>
      </div>

      <div className="page layout">
        <aside className="side">
        {practice && <p className="notice">Practice mode. Posts disappear when the server restarts.</p>}
        <header className="hero">
          {onToday > 0 && <span className="sticker-live">{onToday} on today</span>}
          <h2>Where the update dey?</h2>
          <p>{nothingYet ? "Nothing dropped yet. Be the first to share a party, a festival or free food near you." : "Parties, festivals and free food across Nigeria, dropped by people on the ground."}</p>
        </header>

        {typeList.length > 1 && (
          <div className="stickers" role="group" aria-label="Kind of event">
            {typeList.map((t) => (
              <button type="button" className="sticker" key={t} data-t={TYPE_KEY[t] ?? "other"} aria-pressed={type === t} onClick={() => setType(type === t ? "" : t)}>
                {t}<i>{perType.get(t)}</i>
              </button>
            ))}
          </div>
        )}

        {unlock && (
          <div className="unlock">
            <p>Sign in to see exact locations, notes and photos, ask for food, and drop your own.</p>
            <button type="button" className="solid" onClick={unlock}>Sign in</button>
          </div>
        )}

        {!nothingYet && (
          <div className="filters">
            <div className="chips" role="group" aria-label="What to show">
              {kinds.map(([key, label, count]) => (
                <button type="button" className="chip" key={key} aria-pressed={kind === key} onClick={() => setKind(key)}>{label}<i>{count}</i></button>
              ))}
              <i className="sep" aria-hidden="true" />
              <button type="button" className="chip" aria-pressed={when === "today"} onClick={() => setWhen(when === "today" ? "" : "today")}>Today</button>
              <button type="button" className="chip" aria-pressed={when === "weekend"} onClick={() => setWhen(when === "weekend" ? "" : "weekend")}>This weekend</button>
              <button type="button" className="chip" aria-pressed={freeFood} onClick={() => setFreeFood(!freeFood)}>Free food</button>
            </div>
            <div className="chips" role="group" aria-label="State">
              <button type="button" className="chip" aria-pressed={state === ""} onClick={() => chooseState("")}>All Nigeria</button>
              {stateChips.map(([name, count]) => (
                <button type="button" className="chip" key={name} aria-pressed={state === name} onClick={() => chooseState(name)}>
                  {name}<i>{count}</i>
                </button>
              ))}
            </div>
          </div>
        )}
        </aside>

        <main className="list" aria-live="polite">
          <FoodSection
            offers={shownOffers}
            refresh={refresh}
            toast={toast}
            posting={posting}
            postingKind={postingKind}
            onPosted={() => setPosting(false)}
            defaultState={state}
            unlock={unlock}
            openChat={setChat}
          />
          {days.map((d) => (
            <section key={d}>
              <div className="day">
                <h2>{d === today ? "Today" : d === addDays(today, 1) ? "Tomorrow" : weekdayName(d)}</h2>
                <span>{d === today || d === addDays(today, 1) ? dayMonth(d) : `${dayMonth(d)} · ${plural(shownEvents.filter((e) => dayOf(e) === d).length, "event", "events")}`}</span>
              </div>
              {shownEvents.filter((e) => dayOf(e) === d).map((e) => <EventCard key={e.id} event={e} today={today} index={shownEvents.indexOf(e)} actions={actions} />)}
            </section>
          ))}
          {!shownEvents.length && !shownOffers.length && (
            <div className="empty">
              <h2>{failed && nothingYet ? "Updates did not load" : nothingYet ? "Nothing yet" : "Nothing matches"}</h2>
              <p>{failed && nothingYet ? "Check your network and try again." : nothingYet ? "Know where something is happening? Drop it." : "Try another state or date."}</p>
            </div>
          )}
        </main>
      </div>

      <div className="page">
        <footer>
          <span>Built by <a href="https://natedanbury.com">Danbury</a></span>
          <nav aria-label="Legal"><Link href="/privacy">Privacy</Link><Link href="/cookies">Cookies</Link></nav>
        </footer>
      </div>

      <input ref={camera} type="file" accept="image/*" hidden onChange={(e) => void chooseFile(e.target)} />
      <Sheet open={choosing} onClose={() => setChoosing(false)} aria-label="What to drop">
        {choosing && (
          <div className="sheet">
            <h2>What do you want to drop?</h2>
            <div className="choices">
              {kind !== "food" && (
                <button type="button" className="choice" data-t="festival" onClick={() => { setChoosing(false); setAdding(true); }}>
                  <b>An event</b><span>Party, festival, carol, owambe. Anything happening.</span>
                </button>
              )}
              <button type="button" className="choice" data-t="have" onClick={() => { setChoosing(false); setPostingKind("have"); setPosting(true); }}>
                <b>I have food</b><span>Free food you want to share.</span>
              </button>
              <button type="button" className="choice" data-t="need" onClick={() => { setChoosing(false); setPostingKind("need"); setPosting(true); }}>
                <b>I need food</b><span>Ask for something and let people with it come forward.</span>
              </button>
            </div>
            <button type="button" className="plain" onClick={() => setChoosing(false)}>Cancel</button>
          </div>
        )}
      </Sheet>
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
      <ChatSheet pingId={chat} onClose={() => setChat(null)} />
      {message && <div className="toast" role="status">{message}</div>}
    </>
  );
}
