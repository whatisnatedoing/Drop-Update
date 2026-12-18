"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "@/lib/client";
import type { Chat } from "@/lib/types";
import Sheet from "./Sheet";

const QUICK = ["I am here", "On my way", "Where exactly?"];
const clock = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

/** The chat for one meetup. Only the poster and the person they approved can open it. */
export default function ChatSheet({ pingId, onClose }: { pingId: string | null; onClose: () => void }) {
  return (
    <Sheet open={!!pingId} onClose={onClose} aria-label="Chat">
      {pingId && <Room key={pingId} id={pingId} onClose={onClose} />}
    </Sheet>
  );
}

function Room({ id, onClose }: { id: string; onClose: () => void }) {
  const [chat, setChat] = useState<Chat | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const [armed, setArmed] = useState(false);
  const [reported, setReported] = useState(false);
  const list = useRef<HTMLUListElement>(null);

  const load = useCallback(async () => {
    try {
      setChat(await api<Chat>(`/api/pings/${id}/chat`));
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }, [id]);

  // New messages arrive by asking every few seconds while the chat is open and visible.
  useEffect(() => {
    void load();
    const timer = setInterval(() => { if (!document.hidden) void load(); }, 4000);
    return () => clearInterval(timer);
  }, [load]);

  const count = chat?.messages.length ?? 0;
  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [count]);

  async function send(body: string) {
    const clean = body.trim();
    if (!clean || busy) return;
    setBusy(true);
    try {
      await api(`/api/pings/${id}/chat`, "POST", { body: clean });
      setText("");
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
  }

  async function report() {
    if (!armed) return setArmed(true);
    try {
      await api(`/api/pings/${id}/chat`, "POST", { action: "report" });
      setReported(true);
    } catch (e) {
      setError((e as Error).message);
    }
    setArmed(false);
  }

  return (
    <div className="sheet chat">
      <div className="chat-head">
        <div>
          <h2>{chat ? chat.other : "Chat"}</h2>
          {chat && <p className="note">{chat.what}. Only you two can see this chat.</p>}
        </div>
        <button type="button" className="plain" onClick={onClose}>Close</button>
      </div>

      <ul className="msgs" ref={list} aria-live="polite" aria-label="Messages">
        {chat && chat.messages.length === 0 && <li className="empty">Say where you are so you can find each other.</li>}
        {chat?.messages.map((m) => (
          <li key={m.id} className={m.mine ? "me" : "them"}>
            <p>{m.body}</p>
            <time dateTime={m.created_at}>{clock(m.created_at)}</time>
          </li>
        ))}
      </ul>

      {error && <p className="error" role="alert">{error}</p>}
      {chat && !chat.open && <p className="note">This chat has closed.</p>}

      {chat?.open && (
        <>
          <div className="quick">
            {QUICK.map((q) => <button key={q} type="button" className="chip" disabled={busy} onClick={() => void send(q)}>{q}</button>)}
          </div>
          <form className="compose" onSubmit={(e) => { e.preventDefault(); void send(text); }}>
            <textarea
              aria-label="Message"
              value={text}
              rows={1}
              maxLength={500}
              placeholder="Write a message"
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(text); } }}
            />
            <button className="solid" disabled={busy || !text.trim()}>Send</button>
          </form>
        </>
      )}

      <p className="fine">
        Meet in a public place. {reported
          ? "Reported. The team can read this chat."
          : <button type="button" className="link small" onClick={() => void report()}>{armed ? "Tap again to report this chat" : "Report this chat"}</button>}
      </p>
    </div>
  );
}
