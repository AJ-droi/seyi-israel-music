# Seyi Israel Music Ltd website (Next.js)

## Run it locally
You need Node.js 20 or newer (https://nodejs.org).

```bash
npm install      # first time only
npm run dev      # open http://localhost:3000
```

`npm run build` makes a production build. Deploy by importing this folder into Vercel or Netlify.

## Pages
- `/` landing page, built from the company profile in `copy.md`: Hero, Who We Are (with 2020 / 10M+ / 2026 stats and
  Spotify/YouTube buttons), What We Do (5 areas), Vision, Our Mission, Our Values, Partnerships teaser, Governance,
  Work With Us (contact form), Footer.
- `/services` ("Core Services"): the six core services, each with a photo (from "About Seyi Israel Music" PDF).
- `/seyi-israel`: founder biography, releases, education (from "About Seyi Israel" PDF).
- `/partnerships`: Derby Theatre Christmas 2025 choir and HMP Dovegate case studies, plus partnership services
  (from the two partnership PDFs).
Copy for the three inner pages lives in `content/pages.ts`.
Plus a Privacy Notice page at `/privacy`, linked from the footer and under the contact form.
The layout and style follow the Echoa Webflow template (Inter Tight, black/white, one accent colour,
oversized display type, live city clock in the nav, "Work With Us" marquee card).

Only the public company-profile content is used. The registration pages in the PDF (IN01, Articles,
Memorandum, PSC, the director's date of birth/nationality, share details) are deliberately left off the site.

## Where things live
```
app/
  layout.tsx        Site shell: metadata, font (Inter Tight), nav, footer
  page.tsx          Home page: lists the sections in order
  globals.css       All styling. Brand colours/fonts are the tokens at the top (:root)
  icon.svg          Favicon (placeholder mark)
  api/contact/      Contact form endpoint (emails the message via Resend)
components/         Hero, About, Services, Vision, Mission, Values, Governance, Contact
                    Shared: Nav, Clock, Footer, Logo, Label, Photo, ContactForm, RevealObserver
lib/                contact.ts (form validation), images.ts (photo auto-swap)
content/site.ts     ALL the copy and links. Edit text here, not in the components
copy.md             The client's copy as supplied
```

## Still to do before launch (search the code for `TODO`)
- **Logo:** supplied as a JPEG on a navy background. `public/images/logo-mark.png` (emblem crop) is used in the nav,
  favicon (`app/icon.svg`, `app/apple-icon.png`) and `public/og.png`. Ask the client for a transparent PNG/SVG version.
- **Brand colour:** gold accent (`--accent` #E8A93A) matches the gold in the logo.
- **HMP Dovegate:** the chaplain is named and pictured on `/partnerships`. Confirm he's happy with that (TODO in content/pages.ts).
- **Email & phone:** empty in `content/site.ts` (`site.email`, `site.phone`); they appear automatically once filled.
- **Social/streaming links:** YouTube and Spotify are set in `site.socials`. Apple Music, Instagram and Facebook still empty.
- **Contact form:** set the Resend variables below.
- **Open Graph image:** `public/og.png` is ready; add it with `metadataBase` in `app/layout.tsx` once the domain is live.
- **Privacy Notice** (`/privacy`, text in `content/privacy.ts`): fill the `[square-bracket]` items (website host, email provider, how long enquiries are kept) and have the client check it. The client should also
  check whether they must pay the ICO data protection fee (ico.org.uk/fee). If analytics, a newsletter or payments
  are added later, update the notice (and add a cookie banner if the analytics need consent).
- Not in the copy, so not on the page: releases/streaming player, upcoming events, testimonials. Add them when the client supplies them.

## Contact form — turn on email delivery
The form posts to `/api/contact`, which sends through Resend (https://resend.com), the same setup as the
other client sites. Copy `.env.example` to `.env.local` for local testing and set the same variables on Vercel/Netlify:
- `RESEND_API_KEY` (required)
- `CONTACT_TO`: inbox for messages (required until `contact.form.to` is set in `content/site.ts`)
- `CONTACT_FROM`: sender on a domain verified in Resend

Until these are set, submitting shows a friendly error. Spam protection: hidden honeypot field and max 5 messages per visitor per 10 minutes.

## Photos
Drop each photo into `public/images/` with the file name below and rebuild. It replaces its placeholder automatically.

| File name | Where it shows | Size |
| --- | --- | --- |
| `hero.jpg` | Hero background (Seyi Israel leading worship) | 1920×1080 |
| `seyi-israel.jpg` | Who We Are · founder portrait | 800×1000 |
| `service-production.jpg` | What We Do 01 · Music Production & Distribution | 800×800 |
| `service-live.jpg` | What We Do 02 · Project Management & Live Events | 800×800 |
| `service-talent.jpg` | What We Do 03 · Talent Discovery & Development | 800×800 |
| `service-workshops.jpg` | What We Do 04 · Workshops & Skills Training | 800×800 |
| `service-media.jpg` | What We Do 05 · Media & Creative Engagement | 800×800 |
| `vision.jpg` | Vision band (worship night / audience) | 1920×1000 |

Filled from the client's photos (1 Dec 2026): hero, seyi-israel, vision, service-production, service-live, plus the
inner-page photos (derby-*, hmp-dovegate*, seyi-israel-stage, seyi-israel-worship).
`service-talent.jpg`, `service-workshops.jpg` and `service-media.jpg` are free Unsplash stock photos (Unsplash licence,
no attribution required): unsplash.com/photos/YQ6yIvN5eHY (microphone), _ItXCcGbKeM (piano), s6gcQAAafXc (camera). Swap them for the client's own photos when available.

## Dependencies
Next.js is pinned to 16.4.6 (16.4.2, used on earlier client sites, has known advisories that `npm audit` flags).

## Client changes, 2 Dec 2026
- "Worship" wording changed to "gospel music" (founder line: "professional gospel artist and worship leader").
- No mention of the company starting in Nigeria in 2020 or expanding to the UK in 2026 (client request).
- Photos from the client's "Seyi-Must" folder: home hero, vision band, all five What We Do cards, Core Services hero
  (concert-2) and core-*.jpg, founder career pair (seyi-establish-1/2), Derby Theatre sign.
- `partnerships-hero.jpg` is the Derby Market Hall photo on a blurred backdrop so the keyboard stays in view.
- Releases order: For You Are Glorious, No More Veil, The Steadfast Love, Your Way, Miracle Worker.
