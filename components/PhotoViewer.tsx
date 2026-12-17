"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/types";
import Sheet from "./Sheet";

export interface Viewing {
  title: string;
  photos: Photo[];
  start: number;
}

export default function PhotoViewer({ viewing, onClose, onRemove }: {
  viewing: Viewing | null;
  onClose: () => void;
  onRemove: (photo: Photo) => void;
}) {
  const slides = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [armed, setArmed] = useState(false);
  const photo = viewing?.photos[index];

  useEffect(() => {
    if (!viewing) return;
    setIndex(viewing.start);
    setArmed(false);
    // Wait for the dialog to open before measuring it.
    const frame = requestAnimationFrame(() => {
      const el = slides.current;
      if (el) el.scrollLeft = viewing.start * el.clientWidth;
    });
    return () => cancelAnimationFrame(frame);
  }, [viewing]);

  const go = (n: number) => {
    const el = slides.current;
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  return (
    <Sheet open={viewing !== null} onClose={onClose} aria-label="Event photos">
      <div className="slides" ref={slides} onScroll={(e) => {
        const el = e.currentTarget;
        const now = Math.round(el.scrollLeft / (el.clientWidth || 1));
        if (now !== index) { setIndex(now); setArmed(false); }
      }}>
        {viewing?.photos.map((p, i) => <img key={p.id} src={p.url} alt={`Photo ${i + 1} of ${viewing.photos.length} from ${viewing.title}`} />)}
      </div>
      <div className="row viewer">
        <button type="button" className="link" onClick={() => go(index - 1)} disabled={index === 0}>Previous</button>
        <button type="button" className="link" onClick={() => go(index + 1)} disabled={!viewing || index >= viewing.photos.length - 1}>Next</button>
        <button type="button" className="link small" onClick={() => (armed && photo ? onRemove(photo) : setArmed(true))}>
          {photo?.mine ? (armed ? "Tap again to delete" : "Delete") : armed ? "Tap again to report" : "Report"}
        </button>
        <button type="button" className="pill spread" onClick={onClose}>Close</button>
      </div>
    </Sheet>
  );
}
