import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Label from "@/components/Label";
import Photo from "@/components/Photo";
import { Arrow } from "@/components/About";
import { partnershipsPage as p } from "@/content/pages";

export const metadata: Metadata = { title: p.meta.title, description: p.meta.description };

function Facts({ items }: { items: { term: string; value: string }[] }) {
  return (
    <dl className="facts">
      {items.map((f) => (
        <div key={f.term}><dt>{f.term}</dt><dd>{f.value}</dd></div>
      ))}
    </dl>
  );
}

export default function PartnershipsPage() {
  const { artists, derby, dovegate, cityVision, offer } = p;
  return (
    <>
      <PageHero {...p.hero} position="right center" />

      {/* Artists & music collaborations */}
      <section className="section section-soft" id="artists">
        <div className="container">
          <div className="intro-grid">
            <Label text={artists.label} />
            <h2 className="h-display reveal">{artists.title}</h2>
          </div>
          <ul className="artist-grid">
            {artists.items.map((a, i) => {
              const body = (
                <>
                  <div className="artist-photo">
                    {a.image ? (
                      <Photo file={a.image} alt={`Portrait of ${a.name}`} />
                    ) : (
                      <div className="artist-initials" role="img" aria-label={a.name}><span>{a.initials}</span></div>
                    )}
                  </div>
                  <p className="artist-role">{a.role}{a.years && <span className="artist-years"> · {a.years}</span>}</p>
                  <h3>{a.name}{a.href && <span aria-hidden="true"> →</span>}</h3>
                  <p className="artist-text">{a.text}</p>
                </>
              );
              return (
                <li key={a.name} className="artist reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                  {a.href ? <a href={a.href} className="artist-link">{body}</a> : body}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Derby Theatre */}
      <section className="section case" id="derby-theatre">
        <div className="container">
          <h2 className="org-heading reveal">{p.organisationsLabel}</h2>
          <div className="intro-grid">
            <Label text={derby.label} />
            <div className="reveal stack">
              <p className="case-partner">{derby.partner}</p>
              <h2 className="h-display">{derby.title}</h2>
            </div>
          </div>
          <div className="case-grid">
            <Facts items={derby.facts} />
            <div className="stack reveal">
              {derby.summary.map((t, i) => <p key={t} className={i === 0 ? "p-lg" : "muted"}>{t}</p>)}
            </div>
          </div>
          <div className="gallery gallery-3">
            {derby.gallery.map((g) => (
              <figure key={g.file} className="gallery-item reveal"><Photo file={g.file} alt={g.alt} /></figure>
            ))}
          </div>

          <h3 className="sub-label">{derby.objectivesLabel}</h3>
          <ol className="mission-grid mission-grid-3">
            {derby.objectives.map((x, i) => (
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
            <Label text="Delivery" />
            <h2 className="h-lead reveal">{derby.stepsLabel}</h2>
          </div>
          <ol className="steps">
            {derby.steps.map((s, i) => (
              <li key={s.title} className="step reveal" style={{ transitionDelay: `${(i % 3) * 60}ms` }}>
                <span className="service-num">Step {String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="partner-note">{derby.aboutPartner}</p>
        </div>
      </section>

      {/* HMP Dovegate */}
      <section className="section case" id="hmp-dovegate">
        <div className="container">
          <div className="intro-grid">
            <Label text={dovegate.label} />
            <div className="reveal stack">
              <p className="case-partner">{dovegate.partner}</p>
              <h2 className="h-display">{dovegate.title}</h2>
            </div>
          </div>
          <div className="case-grid">
            <Facts items={dovegate.facts} />
            <div className="stack reveal">
              {dovegate.summary.map((t, i) => <p key={t} className={i === 0 ? "p-lg" : "muted"}>{t}</p>)}
              <ul className="tags" aria-label="Scope of engagement">
                {dovegate.scope.map((s) => <li key={s} className="tag">{s}</li>)}
              </ul>
            </div>
          </div>
          <div className="gallery gallery-2">
            {dovegate.gallery.map((g) => (
              <figure key={g.file} className="gallery-item reveal"><Photo file={g.file} alt={g.alt} /></figure>
            ))}
          </div>
        </div>
      </section>

      {/* Derby City Vision */}
      <section className="section case case-divided" id="derby-city-vision">
        <div className="container">
          <div className="intro-grid">
            <Label text={cityVision.label} />
            <div className="reveal stack">
              <p className="case-partner">{cityVision.partner}</p>
              <h2 className="h-display">{cityVision.title}</h2>
            </div>
          </div>
          <div className="case-grid">
            <Facts items={cityVision.facts} />
            <div className="stack reveal">
              {cityVision.summary.map((t, i) => <p key={t} className={i === 0 ? "p-lg" : "muted"}>{t}</p>)}
            </div>
          </div>
          <div className="gallery gallery-2">
            {cityVision.gallery.map((g) => (
              <figure key={g.file} className="gallery-item reveal"><Photo file={g.file} alt={g.alt} /></figure>
            ))}
          </div>
          <p className="p-lg closing-note reveal">{cityVision.closing}</p>
        </div>
      </section>

      {/* What we offer partners */}
      <section className="section section-soft">
        <div className="container">
          <div className="intro-grid">
            <Label text={offer.label} />
            <div className="reveal stack">
              <h2 className="h-display">{offer.title}</h2>
              <p className="p-lg muted-lg">{offer.intro}</p>
            </div>
          </div>
          <ol className="mission-grid">
            {offer.items.map((x, i) => (
              <li key={x.title} className="mission-card mission-card-white reveal" style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
                <span className="mission-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="card-copy"><h3>{x.title}</h3><p>{x.text}</p></div>
              </li>
            ))}
          </ol>
          <div className="offer-foot reveal">
            <p className="p-lg">{offer.approach}</p>
            <a href="/#contact" className="btn btn-dark">Discuss a partnership <Arrow /></a>
          </div>
        </div>
      </section>
    </>
  );
}
