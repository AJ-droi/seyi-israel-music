import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Label from "@/components/Label";
import Photo from "@/components/Photo";
import { Arrow } from "@/components/About";
import { servicesPage as p } from "@/content/pages";
import { about } from "@/content/site";

export const metadata: Metadata = { title: p.meta.title, description: p.meta.description };

export default function ServicesPage() {
  return (
    <>
      <PageHero {...p.hero} position="center 30%" />

      <section className="section">
        <div className="container">
          <dl className="stats stats-flush reveal">
            {about.stats.map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
            ))}
          </dl>
          <div className="intro-grid page-block">
            <Label text={p.uk.label} />
            <div className="reveal stack">
              <h2 className="h-display">{p.uk.title}</h2>
              <p className="p-lg muted-lg">{p.uk.text}</p>
            </div>
          </div>
          <ol className="mission-grid mission-grid-3">
            {p.uk.pillars.map((x, i) => (
              <li key={x.title} className="mission-card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="mission-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="card-copy"><h3>{x.title}</h3><p>{x.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="intro-grid">
            <Label text={p.core.label} />
            <div className="intro-row">
              <h2 className="h-lead reveal">{p.core.title}</h2>
              <a href="/#contact" className="btn btn-light">Work With Us <Arrow /></a>
            </div>
          </div>
          <ol className="service-list">
            {p.core.items.map((s, i) => (
              <li key={s.title} className="service service-wide reveal">
                <div className="service-head">
                  <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                </div>
                <div className="service-body">
                  <p className="service-intro">{s.intro}</p>
                  <ul className="service-points service-points-rich">
                    {s.points.map((pt) => (
                      <li key={pt.title}><strong>{pt.title}</strong> {pt.text}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="vision" aria-labelledby="commitment-title">
        <Photo file={p.commitment.image} alt={p.commitment.imageAlt} className="vision-bg" />
        <div className="vision-shade" aria-hidden="true" />
        <div className="container vision-inner">
          <p className="vision-label">{p.commitment.label}</p>
          <h2 id="commitment-title" className="vision-text reveal">{p.commitment.text}</h2>
          <a href="/#contact" className="btn btn-accent page-cta">Start a project <Arrow /></a>
        </div>
      </section>
    </>
  );
}
