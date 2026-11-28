# Moto Rent Bovilla

Website for Moto Rent Bovilla: guided ATV / quad tours at the Bovilla Reservoir, Albania.
Every booking and question goes to WhatsApp (+355 68 577 6981). There is no backend.

**Live:** https://motorent-bovilla.la-pergola-tirana.workers.dev
Designed and built by **cplusplusj**.

![Home hero](docs/screenshots/home-hero.jpg)

| Tours & prices | Booking via WhatsApp |
|---|---|
| ![Rides](docs/screenshots/home-rides.jpg) | ![Booking form](docs/screenshots/booking-form.jpg) |
| ![Tour detail](docs/screenshots/tours.jpg) | <img src="docs/screenshots/mobile-home.jpg" alt="Mobile" width="260" /> |

## Stack

1. React 19 + React Router 7, built with Vite.
2. Tailwind CSS v4 (design tokens in `src/index.css` under `@theme`).
3. Static pre-rendering: each route is rendered to its own HTML file at build time (real content, title, description, canonical, Open Graph, JSON-LD), then hydrated.
4. Hosting: Cloudflare Workers static assets (`wrangler.jsonc`).

## Commands

```bash
npm install
npm run dev       # local dev server (client-rendered)
npm run build     # build + pre-render to dist/
npm run preview   # serve dist/ exactly as Cloudflare will (wrangler dev)
npm run deploy    # build + deploy to Cloudflare (first time: npx wrangler login)
npm run images    # regenerate optimized images from assets/originals (about 3 minutes)
npm run lint
```

## Where things live

| Path | Purpose |
|---|---|
| `src/site.js` | Business facts: phone, hours, location, rides, prices, FAQ, nav. Edit here first. |
| `src/seo.js` | Per-page titles/descriptions, LocalBusiness + FAQ structured data. |
| `src/pages/` | Home, Tours, Gallery, About, Contact, Legal, 404. |
| `src/components/` | Header, Footer, WhatsApp form/button, Picture, reveal/motion primitives. |
| `assets/originals/` | Full-resolution source photos (not deployed). |
| `public/media/` | Generated AVIF/WebP/JPEG files at 480–1920 px + logo cut-outs. |
| `src/data/media.json` | Generated: dimensions, widths, alt text and blur placeholders per image. |
| `scripts/optimize-images.mjs` | Image pipeline (sharp). |
| `scripts/prerender.mjs` | Writes `dist/<route>.html`, `404.html`, `sitemap.xml`, `robots.txt`. |
| `public/_headers` | Cache and security headers for Cloudflare. |

## Motion & performance rules

1. Scroll-linked effects subscribe to the single loop in `src/components/useScrollProgress.js` (`useScrollProgress` / `onScrollFrame`). Do not add `scroll` listeners or call `getBoundingClientRect` per frame.
2. Pinned and parallax effects only run on desktop pointer devices: the `pin:` Tailwind variant in CSS and `useRichMotion()` in JS share the same media query. Touch devices get native scrolling.
3. Prefer CSS scroll timelines (`animation-timeline`) for scroll-driven motion, with a JS fallback.
4. Avoid continuous animations that repaint (`background-position`, `filter: blur()`, blend modes); pause them off-screen and keep them off on touch devices.
5. Nothing fixed-position may extend past the viewport (iOS turns it into sideways scrolling).

See [CHANGELOG.md](CHANGELOG.md) for history.

## Adding or replacing a photo

1. Put the original in `assets/originals/rides/`.
2. Add an entry (slug, file, alt text) to `PHOTOS` in `scripts/optimize-images.mjs`.
3. Run `npm run images`, then use `<Picture name="your-slug" />`.

## Before going live

1. Set `SITE_URL` in `src/site.js` to the real domain (currently `https://motorentbovilla.com`).
2. Attach the domain to the Worker in the Cloudflare dashboard (Workers & Pages > motorent-bovilla > Settings > Domains & Routes).
