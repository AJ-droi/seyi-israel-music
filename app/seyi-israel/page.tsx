import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Label from "@/components/Label";
import Photo from "@/components/Photo";
import Listen from "@/components/Listen";
import { Arrow } from "@/components/About";
import { founderPage as p } from "@/content/pages";

export const metadata: Metadata = { title: p.meta.title, description: p.meta.description };

export default function FounderPage() {
  return (
    <>
      <PageHero kicker={p.hero.kicker} title={p.hero.title} roles={p.hero.roles} image={p.hero.image} imageAlt={p.hero.imageAlt} position="center 12%">
        <Listen dark />
      </PageHero>

      <section className="section">
        <div className="container intro-grid">
          <Label text="Biography" />
          <div className="reveal stack">
            <p className="h-lead h-lead-wide">{p.intro[0]}</p>
            <p className="muted">{p.intro[1]}</p>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="intro-grid">
            <Label text={p.career.label} />
            <h2 className="h-lead reveal">{p.career.title}</h2>
          </div>
          <div className="about-grid">
            <div className="photo-pair reveal">
              {p.career.images.map((im) => (
                <figure key={im.file} className="photo-pair-item"><Photo file={im.file} alt={im.alt} /></figure>
              ))}
            </div>
            <div className="about-copy about-copy-dark reveal">
              {p.career.text.map((t) => <p key={t}>{t}</p>)}
              <Listen dark />
            </div>
          </div>
          <h3 className="sub-label">{p.career.discographyLabel}</h3>
          <ol className="values-list releases">
            {p.career.discography.map((r, i) => (
              <li key={r.title} className="value reveal">
                <span className="value-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="value-title">{r.title}</span>
                <span className="value-text">{r.note ?? ""}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="intro-grid">
            <Label text={p.entrepreneur.label} />
            <div className="reveal stack">
              <h2 className="h-display">{p.entrepreneur.title}</h2>
              <p className="p-lg muted-lg">{p.entrepreneur.text}</p>
            </div>
          </div>
          <ol className="mission-grid">
            {p.entrepreneur.disciplines.map((x, i) => (
              <li key={x.title} className="mission-card reveal" style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
                <span className="mission-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="card-copy"><h3>{x.title}</h3><p>{x.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container intro-grid">
          <Label text={p.executive.label} />
          <div className="reveal stack">
            {p.executive.text.map((t, i) => <p key={t} className={i === 0 ? "p-lg" : "muted"}>{t}</p>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container intro-grid">
          <Label text={p.education.label} />
          <div className="reveal stack">
            <ul className="degrees">
              {p.education.degrees.map((d) => (
                <li key={d.award}><strong>{d.award}</strong><span>{d.school}</span></li>
              ))}
            </ul>
            <p className="muted">{p.education.text}</p>
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="container stack-lg">
          <Label text={p.future.label} />
          <p className="p-lg muted-dark">{p.future.text}</p>
          <h2 className="h-display h-display-wide reveal">{p.future.tagline}</h2>
          <a href="/#contact" className="btn btn-accent">Work with Seyi Israel <Arrow /></a>
        </div>
      </section>
    </>
  );
}
