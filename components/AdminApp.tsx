"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "@/lib/client";
import { ago, dayMonth } from "@/lib/date";
import type { AdminChatMessage, AdminKind, Overview } from "@/lib/types";
import { useAuth } from "./Auth";

type Tab = "overview" | "connections" | "reports" | "posts" | "people";

const STATUS: Record<string, string> = { pending: "Waiting", approved: "Approved", declined: "Declined", cancelled: "Cancelled" };

/** The admin screen. The server answers "not found" to everyone who is not an admin, and so does this page. */
export default function AdminApp() {
  const auth = useAuth();
  const [data, setData] = useState<Overview | null>(null);
  const [denied, setDenied] = useState(false);
  const [tab, setTab] = useState<Tab>("overview");
  const [armed, setArmed] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [updated, setUpdated] = useState(0);
  const [reading, setReading] = useState<{ id: string; messages: AdminChatMessage[] } | null>(null);

  const load = useCallback(async () => {
    try {
      setData(await api<Overview>("/api/admin"));
      setDenied(false);
      setUpdated(Date.now());
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) setDenied(true);
    }
  }, []);

  useEffect(() => {
    if (!auth.ready) return;
    if (!auth.me) { setDenied(true); return; }
    void load();
    const timer = setInterval(() => void load(), 30000);
    return () => clearInterval(timer);
  }, [auth.ready, auth.me, load]);

  async function act(action: "remove" | "clear", kind: AdminKind, id: string) {
    const key = `${action}:${id}`;
    if (armed !== key) { setArmed(key); return; }
    setArmed("");
    setBusy(true);
    setError("");
    try {
      await api("/api/admin", "POST", { action, kind, id });
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
  }

  async function read(id: string) {
    if (reading?.id === id) { setReading(null); return; }
    setError("");
    try {
      const r = await api<{ messages: AdminChatMessage[] }>(`/api/admin?chat=${encodeURIComponent(id)}`);
      setReading({ id, messages: r.messages });
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (denied) {
    return (
      <main className="nf">
        <h1>404</h1>
        <p>This page could not be found.</p>
      </main>
    );
  }
  if (!data) return null;

  const reports = data.reported_events.length + data.reported_offers.length + data.reported_photos.length + data.reported_chats.length;
  const tabs: [Tab, string, number?][] = [
    ["overview", "Overview"],
    ["connections", "Connections", data.connections.length],
    ["reports", "Reports", reports],
    ["posts", "Posts", data.events.length + data.offers.length],
    ["people", "People", data.people.length],
  ];
  const button = (action: "remove" | "clear", kind: AdminKind, id: string, label: string) => {
    const on = armed === `${action}:${id}`;
    return (
      <button type="button" className={`mini ${action === "remove" ? "danger" : ""} ${on ? "on" : ""}`} disabled={busy} onClick={() => void act(action, kind, id)} onBlur={() => setArmed("")}>
        {on ? "Tap again" : label}
      </button>
    );
  };

  const t = data.totals;
  return (
    <>
      <div className="topbar">
        <div className="page wide">
          <h1 className="brand">Drop Update <span className="badge-admin">Admin</span></h1>
          <div className="account">
            <span className="stamp" aria-live="polite">Updated {ago(new Date(updated).toISOString())}</span>
            <button type="button" className="link" onClick={() => void load()}>Refresh</button>
            <Link className="link" href="/">Open app</Link>
          </div>
        </div>
      </div>

      <div className="page wide admin">
        <div className="chips tabs" role="tablist" aria-label="Admin sections">
          {tabs.map(([key, label, count]) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} className="chip" onClick={() => setTab(key)}>
              {label}{count !== undefined && <i>{count}</i>}
            </button>
          ))}
        </div>
        {error && <p className="error" role="alert">{error}</p>}

        {tab === "overview" && (
          <>
            <div className="totals">
              {[
                [t.people, "people"], [t.events_live, "events on today"], [t.offers_open, "food posts open"], [t.pings, "requests"],
                [t.approved, "approved meetups"], [t.events, "events, all time"], [t.offers, "food posts, all time"], [t.photos, "photos"],
              ].map(([n, label]) => (
                <div className="total" key={label}><b>{n}</b><span>{label}</span></div>
              ))}
            </div>
            <h2 className="section">Latest connections</h2>
            <Connections items={data.connections.slice(0, 8)} onRead={read} reading={reading} />
            {reports > 0 && <p className="alert-line">{reports} {reports === 1 ? "item has" : "items have"} been reported. Open the Reports tab.</p>}
          </>
        )}

        {tab === "connections" && (
          <>
            <p className="note">Who asked whom for what. Pickup spots and emails are never shown here.</p>
            <Connections items={data.connections} onRead={read} reading={reading} />
          </>
        )}

        {tab === "reports" && (
          <>
            {reports === 0 && <p className="note">Nothing reported. Good.</p>}
            {data.reported_events.length > 0 && <h2 className="section">Events</h2>}
            {data.reported_events.map((r) => (
              <div className="arow" key={r.id}>
                <div className="main"><b>{r.title}</b><span>{r.owner} · {r.state}</span></div>
                <span className={`flag ${r.hidden ? "hot" : ""}`}>{r.reports} {r.reports === 1 ? "report" : "reports"}{r.hidden ? " · hidden" : ""}</span>
                <div className="acts">{button("clear", "event", r.id, "Clear reports")}{button("remove", "event", r.id, "Delete")}</div>
              </div>
            ))}
            {data.reported_offers.length > 0 && <h2 className="section">Food posts</h2>}
            {data.reported_offers.map((r) => (
              <div className="arow" key={r.id}>
                <div className="main"><b>{r.title}</b><span>{r.owner} · {r.state}</span></div>
                <span className={`flag ${r.hidden ? "hot" : ""}`}>{r.reports} {r.reports === 1 ? "report" : "reports"}{r.hidden ? " · hidden" : ""}</span>
                <div className="acts">{button("clear", "offer", r.id, "Clear reports")}{button("remove", "offer", r.id, "Delete")}</div>
              </div>
            ))}
            {data.reported_chats.length > 0 && <h2 className="section">Chats</h2>}
            {data.reported_chats.map((r) => (
              <div key={r.id}>
                <div className="arow">
                  <div className="main"><b>{r.what}</b><span>{r.requester} and {r.poster} · {r.messages} {r.messages === 1 ? "message" : "messages"}</span></div>
                  <span className="flag hot">Reported</span>
                  <div className="acts">
                    <button type="button" className="mini" onClick={() => void read(r.id)}>{reading?.id === r.id ? "Hide chat" : "Open chat"}</button>
                    {button("clear", "chat", r.id, "Clear report")}
                  </div>
                </div>
                {reading?.id === r.id && <Transcript messages={reading.messages} />}
              </div>
            ))}
            {data.reported_photos.length > 0 && <h2 className="section">Photos</h2>}
            {data.reported_photos.map((r) => (
              <div className="arow photo" key={r.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.url} alt="" loading="lazy" />
                <div className="main"><b>{r.title}</b><span>Photo on this event</span></div>
                <span className={`flag ${r.hidden ? "hot" : ""}`}>{r.reports} {r.reports === 1 ? "report" : "reports"}{r.hidden ? " · hidden" : ""}</span>
                <div className="acts">{button("clear", "photo", r.id, "Clear reports")}{button("remove", "photo", r.id, "Delete")}</div>
              </div>
            ))}
          </>
        )}

        {tab === "posts" && (
          <>
            <h2 className="section">Events <small>latest {data.events.length}</small></h2>
            {data.events.length === 0 && <p className="note">None yet.</p>}
            {data.events.map((e) => (
              <div className="arow" key={e.id}>
                <div className="main"><b>{e.title}</b><span>{e.owner} · {e.area ? `${e.area}, ` : ""}{e.state}</span></div>
                <span className="meta">{e.starts === e.ends ? dayMonth(e.starts) : `${dayMonth(e.starts)} to ${dayMonth(e.ends)}`} · {e.going} going · {e.photos} photos{e.reports ? ` · ${e.reports} reports` : ""}</span>
                <div className="acts">{button("remove", "event", e.id, "Delete")}</div>
              </div>
            ))}
            <h2 className="section">Food posts <small>latest {data.offers.length}</small></h2>
            {data.offers.length === 0 && <p className="note">None yet.</p>}
            {data.offers.map((o) => (
              <div className="arow" key={o.id}>
                <div className="main"><b>{o.what}</b><span>{o.owner} · {o.kind === "have" ? "has food" : "wants food"} · {o.area ? `${o.area}, ` : ""}{o.state}</span></div>
                <span className="meta">{o.status === "open" && Date.parse(o.expires_at) > Date.now() ? "Open" : "Finished"} · {o.pings} {o.pings === 1 ? "request" : "requests"} · {ago(o.created_at)}{o.reports ? ` · ${o.reports} reports` : ""}</span>
                <div className="acts">{button("remove", "offer", o.id, "Delete")}</div>
              </div>
            ))}
          </>
        )}

        {tab === "people" && (
          <>
            <p className="note">Display names only. Emails stay in Supabase, under Authentication.</p>
            {data.people.length === 0 && <p className="note">Nobody yet.</p>}
            {data.people.map((p, i) => (
              <div className="arow people" key={`${p.name}-${i}`}>
                <div className="main"><b>{p.name || "No name"}</b></div>
                <span className="meta">{p.posts} {p.posts === 1 ? "post" : "posts"} · {p.requests} {p.requests === 1 ? "request" : "requests"}</span>
                <span className="meta">Last active {ago(p.last)}</span>
              </div>
            ))}
          </>
        )}
      </div>
    </>
  );
}

function Transcript({ messages }: { messages: AdminChatMessage[] }) {
  return (
    <ul className="transcript">
      {messages.length === 0 && <li className="note">No messages.</li>}
      {messages.map((m) => (
        <li key={m.id}><b>{m.name}</b> <span>{ago(m.created_at)}</span><p>{m.body}</p></li>
      ))}
    </ul>
  );
}

function Connections({ items, onRead, reading }: { items: Overview["connections"]; onRead: (id: string) => void; reading: { id: string; messages: AdminChatMessage[] } | null }) {
  if (!items.length) return <p className="note">No requests yet. When someone asks for food, it shows here.</p>;
  return (
    <>
      {items.map((c) => (
        <div key={c.id}>
        <div className="arow conn">
          <div className="main">
            <b>{c.requester} <i aria-label="asked">→</i> {c.poster}</b>
            <span>{c.what} · {c.kind === "have" ? "food offered" : "food wanted"} · {c.area ? `${c.area}, ` : ""}{c.state}</span>
            {c.message && <q>{c.message}</q>}
          </div>
          <span className={`flag ${c.status}`}>{STATUS[c.status] ?? c.status}</span>
          <span className="meta">{ago(c.created_at)}{c.messages > 0 && <> · <button type="button" className="link small" onClick={() => onRead(c.id)}>{reading?.id === c.id ? "Hide" : `${c.messages} ${c.messages === 1 ? "message" : "messages"}`}</button></>}</span>
        </div>
        {reading?.id === c.id && <Transcript messages={reading.messages} />}
        </div>
      ))}
    </>
  );
}
