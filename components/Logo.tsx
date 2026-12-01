// Client logo mark (public/images/logo-mark.png, cropped from the supplied logo) + wordmark.
// The full logo is at public/images/logo.jpg.
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo${light ? " logo-light" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-mark" src="/images/logo-mark.png" alt="" width={36} height={36} />
      <span className="logo-text">
        Seyi Israel <span>Music</span>
      </span>
    </span>
  );
}
