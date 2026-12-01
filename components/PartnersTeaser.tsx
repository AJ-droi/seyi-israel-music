import Label from "./Label";
import Photo from "./Photo";
import { Arrow } from "./About";
import { partnershipsPage } from "@/content/pages";

// Home-page teaser for /partnerships.
export default function PartnersTeaser() {
  const { derby, dovegate } = partnershipsPage;
  const cards = [
    { ...derby, file: "derby-carol-rehearsal.jpg", alt: derby.gallery[0].alt, meta: "Derby Market Hall · 19 Dec 2025 · ~100 voices" },
    { ...dovegate, file: "hmp-dovegate-chaplaincy.jpg", alt: dovegate.gallery[0].alt, meta: "HMP Dovegate · 4 Aug 2024 · 150+ audience" },
  ];
  return (
    <section className="section" id="partnerships">
      <div className="container">
        <div className="intro-grid">
          <Label text="Our Partnerships" />
          <div className="intro-row">
            <h2 className="h-lead reveal">From theatres to chaplaincies, we deliver music with and for communities.</h2>
            <a href="/partnerships" className="btn btn-dark">See Partnerships <Arrow /></a>
          </div>
        </div>
        <div className="teaser-grid">
          {cards.map((c) => (
            <a key={c.partner} href={`/partnerships#${c.label.toLowerCase().replace(/\s+/g, "-")}`} className="teaser reveal">
              <div className="teaser-photo"><Photo file={c.file} alt={c.alt} /></div>
              <p className="teaser-partner">{c.partner}</p>
              <h3>{c.title}</h3>
              <p className="teaser-meta">{c.meta}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
