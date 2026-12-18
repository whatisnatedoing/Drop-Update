import Link from "next/link";

export const UPDATED = "17 December 2026";

/** Shared page for the privacy and cookies text. Plain, readable, no scripts. */
export default function Legal({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <>
      <div className="topbar">
        <div className="page">
          <Link className="brand" href="/">Drop Update</Link>
          <Link className="link" href="/">Back to the app</Link>
        </div>
      </div>
      <div className="page">
        <article className="legal">
          <p className="eyebrow">Last updated {UPDATED}</p>
          <h1>{title}</h1>
          <p className="lede">{intro}</p>
          {children}
        </article>
        <footer>
          <span>Built by <a href="https://natedanbury.com">Danbury</a></span>
          <nav aria-label="Legal"><Link href="/privacy">Privacy</Link><Link href="/cookies">Cookies</Link></nav>
        </footer>
      </div>
    </>
  );
}
