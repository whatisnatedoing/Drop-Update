"use client";

import { useState } from "react";
import { useAuth } from "./Auth";
import Sheet from "./Sheet";

/** Sign in, choose a name, and the account menu. */
export default function AuthSheets() {
  const auth = useAuth();
  const close = () => auth.openSheet(null);
  return (
    <>
      <Sheet open={auth.sheet === "signin"} onClose={() => auth.sheet === "signin" && close()} aria-label="Sign in">
        {auth.sheet === "signin" && <SignIn />}
      </Sheet>
      <Sheet open={auth.sheet === "name"} onClose={() => auth.sheet === "name" && close()} aria-label="Your name">
        {auth.sheet === "name" && <Name />}
      </Sheet>
      <Sheet open={auth.sheet === "account"} onClose={() => auth.sheet === "account" && close()} aria-label="Your account">
        {auth.sheet === "account" && <Account />}
      </Sheet>
    </>
  );
}

function useAttempt() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function run(work: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
  }
  return { error, busy, run };
}

function SignIn() {
  const auth = useAuth();
  const { error, busy, run } = useAttempt();
  const [sent, setSent] = useState("");

  if (auth.mode === "off") {
    return (
      <div className="sheet">
        <h2>Sign-in is off</h2>
        <p className="note">The person running this site has not turned on sign-in yet. The README shows how.</p>
        <button type="button" className="plain" onClick={() => auth.openSheet(null)}>Close</button>
      </div>
    );
  }

  if (auth.mode === "practice") {
    return (
      <form className="sheet" onSubmit={(e) => { e.preventDefault(); void run(() => auth.signInPractice(String(new FormData(e.currentTarget).get("name")))); }}>
        <h2>Sign in</h2>
        <p className="note">Practice mode. Pick any name. Real sign-in with Google or email turns on when you connect Supabase.</p>
        <label>Your name<input name="name" required minLength={2} maxLength={30} autoComplete="given-name" placeholder="Ada" /></label>
        <Consent />
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button className="solid" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
          <button type="button" className="plain" onClick={() => auth.openSheet(null)}>Cancel</button>
        </div>
      </form>
    );
  }

  if (sent) {
    return (
      <div className="sheet">
        <h2>Check your email</h2>
        <p className="note">We sent a sign-in link to <b>{sent}</b>. Open it on this phone and you will be signed in. If you do not see it, check spam.</p>
        <div className="actions">
          <button type="button" className="plain" onClick={() => setSent("")}>Use another email</button>
          <button type="button" className="plain" onClick={() => auth.openSheet(null)}>Close</button>
        </div>
      </div>
    );
  }

  return (
    <form className="sheet" onSubmit={(e) => {
      e.preventDefault();
      const email = String(new FormData(e.currentTarget).get("email")).trim();
      void run(async () => { await auth.signInEmail(email); setSent(email); });
    }}>
      <h2>Sign in</h2>
      <p className="note">So people know who is asking. Your email stays private. Only your name shows.</p>
      <button type="button" className="solid" disabled={busy} onClick={() => void run(auth.signInGoogle)}>Continue with Google</button>
      <p className="or"><span>or</span></p>
      <label>Email<input name="email" type="email" required autoComplete="email" inputMode="email" placeholder="you@example.com" /></label>
      <Consent />
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button className="outline" disabled={busy}>Send me a sign-in link</button>
        <button type="button" className="plain" onClick={() => auth.openSheet(null)}>Cancel</button>
      </div>
    </form>
  );
}

function Consent() {
  return (
    <p className="fine">
      By signing in you confirm you are 18 or older and agree to the <a href="/privacy" target="_blank" rel="noopener">privacy policy</a> and{" "}
      <a href="/cookies" target="_blank" rel="noopener">cookies</a> page.
    </p>
  );
}

function Name() {
  const auth = useAuth();
  const { error, busy, run } = useAttempt();
  return (
    <form className="sheet" onSubmit={(e) => { e.preventDefault(); void run(() => auth.saveName(String(new FormData(e.currentTarget).get("name")))); }}>
      <h2>What should people call you?</h2>
      <p className="note">This is the name people see when you ask or post. Use your first name, not your email.</p>
      <label>Name<input name="name" required minLength={2} maxLength={30} autoComplete="given-name" defaultValue={auth.me?.name ?? auth.suggestion} placeholder="Ada" /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button className="solid" disabled={busy}>{busy ? "Saving…" : "Save name"}</button>
        <button type="button" className="plain" onClick={() => auth.openSheet(null)}>Later</button>
      </div>
    </form>
  );
}

function Account() {
  const auth = useAuth();
  const { error, busy, run } = useAttempt();
  const [sure, setSure] = useState(false);
  return (
    <div className="sheet">
      <h2>{auth.me?.name ?? "Your account"}</h2>
      <p className="note">You are signed in. People see this name when you ask or post.</p>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button type="button" className="outline" onClick={() => auth.openSheet("name")}>Change name</button>
        <button type="button" className="outline" disabled={busy} onClick={() => void run(auth.signOut)}>Sign out</button>
        <button type="button" className="plain" onClick={() => auth.openSheet(null)}>Close</button>
      </div>
      <div className="danger">
        <p className="fine">Delete my account removes your name, posts, photos, requests and notices for good. This cannot be undone.</p>
        <button type="button" className={sure ? "alert" : "plain"} disabled={busy} onClick={() => (sure ? void run(auth.deleteAccount) : setSure(true))}>
          {sure ? "Tap again to delete everything" : "Delete my account"}
        </button>
      </div>
    </div>
  );
}
