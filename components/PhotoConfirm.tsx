"use client";

import { useEffect, useState } from "react";
import Sheet from "./Sheet";

export default function PhotoConfirm({ photo, onClose, onPost }: {
  photo: Blob | null;
  onClose: () => void;
  onPost: () => Promise<void>;
}) {
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setError("");
    setBusy(false);
    if (!photo) return;
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  async function post() {
    setBusy(true);
    setError("");
    try {
      await onPost();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <Sheet open={photo !== null} onClose={onClose} aria-label="Post this photo?">
      <form className="sheet" onSubmit={(e) => { e.preventDefault(); void post(); }}>
        <h2>Post this photo?</h2>
        {preview && <img className="preview" src={preview} alt="The photo you picked" />}
        <p className="note">Everyone can see it. Ask before you photograph people, and no nudity.</p>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button className="solid" disabled={busy}>{busy ? "Posting…" : "Post photo"}</button>
          <button type="button" className="plain" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </Sheet>
  );
}
