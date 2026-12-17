"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "@/lib/client";
import { ago } from "@/lib/date";
import type { Notices } from "@/lib/types";
import { useAuth } from "./Auth";
import Icon from "./Icon";
import Sheet from "./Sheet";

/** The notification bell. Checks for news every 20 seconds while the app is open. */
export default function Bell({ onNew, onOpenFood }: { onNew: (latest: string) => void; onOpenFood: () => void }) {
  const auth = useAuth();
  const [data, setData] = useState<Notices>({ items: [], unread: 0 });
  const [open, setOpen] = useState(false);
  const seen = useRef<string | null>(null);
  const meId = auth.me?.id;

  const check = useCallback(async () => {
    try {
      const next = await api<Notices>("/api/notifications");
      setData(next);
      const top = next.items[0];
      // The first check only sets the baseline, so old news does not pop up on load.
      if (seen.current !== null && top && top.id !== seen.current && !top.read) onNew(top.text);
      seen.current = top?.id ?? "";
    } catch {
      // Offline or signed out: try again at the next check.
    }
  }, [onNew]);

  useEffect(() => {
    seen.current = null;
    void check();
    const visible = () => { if (!document.hidden) void check(); };
    const poll = setInterval(visible, 20_000);
    document.addEventListener("visibilitychange", visible);
    return () => { clearInterval(poll); document.removeEventListener("visibilitychange", visible); };
  }, [check, meId]);

  async function show() {
    setOpen(true);
    try {
      // Fetch fresh news first, so the list is never older than the tap.
      const next = await api<Notices>("/api/notifications");
      seen.current = next.items[0]?.id ?? "";
      setData(next);
      if (next.unread) {
        await api("/api/notifications", "POST");
        // Keep the unread highlights on screen for this visit, but clear the count.
        setData({ ...next, unread: 0 });
      }
    } catch {
      // The list shows what we already had.
    }
  }

  return (
    <>
      <button type="button" className="round bell" onClick={() => void show()} aria-label={data.unread ? `Notifications, ${data.unread} new` : "Notifications"}>
        <Icon name="bell" size={20} />
        {data.unread > 0 && <i className="badge">{data.unread > 9 ? "9+" : data.unread}</i>}
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} aria-label="Notifications">
        {open && (
          <div className="sheet">
            <h2>Notifications</h2>
            {data.items.length === 0 ? (
              <p className="note">Nothing yet. When person pings you or answers your ping, e go show here.</p>
            ) : (
              <ul className="notices">
                {data.items.map((n) => (
                  <li key={n.id} className={n.read ? "" : "new"}>
                    <p>{n.text}</p>
                    <span>{ago(n.created_at)}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="actions">
              {data.items.length > 0 && <button type="button" className="solid" onClick={() => { setOpen(false); onOpenFood(); }}>Open Food now</button>}
              <button type="button" className="plain" onClick={() => setOpen(false)}>Close</button>
            </div>
          </div>
        )}
      </Sheet>
    </>
  );
}
