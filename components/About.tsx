import Label from "./Label";
import Photo from "./Photo";
import Listen from "./Listen";
import { about } from "@/content/site";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="intro-grid">
          <Label text={about.label} />
          <h2 className="h-lead reveal">{about.lead}</h2>
        </div>
        <dl className="stats reveal">
          {about.stats.map((s) => (
            <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
          ))}
        </dl>
        <div className="about-grid about-grid-wide">
          <figure className="about-photo about-photo-wide reveal">
            <Photo file={about.image.file} alt={about.image.alt} />
            <figcaption>
              <strong>{about.image.caption}</strong>
            </figcaption>
          </figure>
          <div className="about-copy reveal">
            {about.body.map((t, i) => (
              <p key={t} className={i === 0 ? "p-lg" : undefined}>{t}</p>
            ))}
            <ul className="tags" aria-label="Areas of work">
              {about.tags.map((t) => (
                <li key={t} className="tag">{t}</li>
              ))}
            </ul>
            <Listen />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  );
}
