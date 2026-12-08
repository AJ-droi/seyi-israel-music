import { site } from "@/content/site";

// Links out to the streaming/video platforms set in site.socials (no embeds, so no third-party cookies).
const LISTEN = ["Spotify", "YouTube", "Apple Music"];

export default function Listen({ dark = false }: { dark?: boolean }) {
  const links = site.socials.filter((s) => s.href && LISTEN.includes(s.label));
  if (!links.length) return null;
  return (
    <div className="listen-wrap">
      <p className={`listen-intro${dark ? " listen-intro-dark" : ""}`}>{site.listenIntro}</p>
      <div className="listen">
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={`btn ${dark ? "btn-light" : "btn-dark"}`}>
          {l.label === "YouTube" ? "Watch on" : "Listen on"} {l.label}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
        </a>
      ))}
      </div>
    </div>
  );
}
