import type { Metadata } from "next";
import Legal from "@/components/Legal";

export const metadata: Metadata = { title: "Cookies · Drop Update" };

export default function Page() {
  return (
    <Legal
      title="Cookies and storage"
      intro="Drop Update keeps a few small things on your phone or computer so that sign-in works. It does not use advertising or tracking."
    >
      <section>
        <h2>What is stored on your device</h2>
        <p>All of this is needed for the app to work, so there is no cookie banner to accept.</p>
        <div className="table" role="table" aria-label="Items stored on your device">
          <div className="tr head" role="row"><span role="columnheader">Name</span><span role="columnheader">What it does</span><span role="columnheader">How long</span></div>
          <div className="tr" role="row"><span role="cell"><code>sb-…-auth-token</code></span><span role="cell">Keeps you signed in. Stored in your browser&rsquo;s local storage, not as a cookie. Set by Supabase.</span><span role="cell">Until you sign out</span></div>
          <div className="tr" role="row"><span role="cell"><code>du-signing</code></span><span role="cell">Remembers that you were in the middle of signing in, so the app can ask for your name when you come back from Google or your email.</span><span role="cell">Until sign-in finishes</span></div>
          <div className="tr" role="row"><span role="cell"><code>du-state</code></span><span role="cell">Remembers the state you last looked at.</span><span role="cell">Until you clear site data</span></div>
        </div>
      </section>

      <section>
        <h2>What we do not use</h2>
        <ul>
          <li>No analytics.</li>
          <li>No advertising or tracking cookies.</li>
          <li>No social media buttons that follow you around.</li>
        </ul>
      </section>

      <section>
        <h2>Other websites</h2>
        <p>Some buttons open other sites in a new tab: Google Maps for directions, WhatsApp to share, and links people add to their posts. Those sites have their own cookies and rules. Signing in with Google also sends you to Google&rsquo;s own sign-in page.</p>
      </section>

      <section>
        <h2>Clearing it</h2>
        <p>Signing out removes your sign-in. You can also clear site data for this website in your browser settings. You will need to sign in again afterwards.</p>
      </section>

      <section>
        <h2>More</h2>
        <p>See the <a href="/privacy">privacy policy</a> for what we keep on our servers.</p>
      </section>
    </Legal>
  );
}
