import Photo from "./Photo";

// Dark, photo-backed header used by the inner pages (/services, /seyi-israel, /partnerships).
export default function PageHero({
  kicker, title, lead, image, imageAlt, roles, position,
}: { kicker: string; title: string; lead?: string; image: string; imageAlt: string; roles?: string[]; position?: string }) {
  return (
    <header className="page-hero" style={position ? ({ ["--pos" as string]: position } as React.CSSProperties) : undefined}>
      <Photo file={image} alt={imageAlt} className="page-hero-bg" priority />
      <div className="page-hero-shade" aria-hidden="true" />
      <div className="container page-hero-inner">
        <p className="vision-label">{kicker}</p>
        <h1 className="page-hero-title">{title}</h1>
        {roles && (
          <ul className="page-hero-roles">
            {roles.map((r) => <li key={r}>{r}</li>)}
          </ul>
        )}
        {lead && <p className="page-hero-lead">{lead}</p>}
      </div>
    </header>
  );
}
