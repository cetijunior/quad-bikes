# Changelog

## 2.0.1 — 2026-11-28 · Mobile scrolling performance

### Fixed
1. **Horizontal jerk on mobile.** The floating WhatsApp button's pulse ring scaled past the right edge of the screen on every pulse; iOS Safari counts that as scrollable width, so the page shifted sideways. The pulse is now a `box-shadow` (never adds width), and `html` clips horizontal overflow with `overscroll-behavior-x: none`.
2. **Judder / frame drops in "The route" section.** The cards were moved by JavaScript on scroll while the section was pinned; on iOS scrolling runs in a separate process, so the JS transform lagged behind the finger.
   1. Touch devices and screens under 1024 px: native swipe carousel with scroll-snap (no pinning, no scroll hijacking).
   2. Desktop: pinned horizontal scroll driven by a CSS scroll timeline (`animation-timeline`), which runs on the compositor in sync with scrolling. Browsers without support (e.g. Firefox) use a JS fallback.
3. **Text clipped on small phones.** "Adrenaline," (quote band) and "WhatsApp" (contact hero) now fit at 375 px.

### Performance
1. The headline shimmer (`background-clip: text`) repainted the hero every frame, forever. It now pauses when the hero is off-screen and runs twice then stops on touch devices.
2. Touch devices: static grain without blend mode, no animated background glow, scroll reveals without blur, and the cursor-spotlight copy of the hero photo is not loaded.
3. Background glow no longer uses `filter: blur()`.
4. One shared scroll loop (`onScrollFrame`) replaces six listeners; element positions are cached and only re-measured on resize, so no layout reads happen per frame.
5. Hero and quote-band parallax run on desktop pointer devices only.
6. The intro paragraph lights up once per word with a CSS fade instead of updating every frame.
7. The closed mobile menu is `visibility: hidden`, so it is no longer composited in the background.

Measured in Chrome iPhone emulation (4× CPU throttle, touch scroll gestures): idle repaints 365 → 37 per 3 s, repaints while scrolling ~1,040 → ~690, scroll-handler calls 7,025 → 3,268, page width stays at the viewport width on every page.

## 2.0.0 — 2026-11-28 · Redesign

1. Rebuilt on React 19, React Router 7, Vite and Tailwind v4 with build-time pre-rendering (per-page HTML, meta, Open Graph, JSON-LD, sitemap, robots).
2. New cinematic design; new Tours page with FAQ; Gallery with lightbox and click-to-load reels; rewritten About, Contact, legal and 404 pages.
3. All inquiries go to WhatsApp (+355 68 577 6981); email links and the broken email booking function removed.
4. Image pipeline: AVIF/WebP/JPEG at 480–1920 px with blur placeholders; originals kept in `assets/originals`.
5. Deployed on Cloudflare Workers static assets.
6. Footer credit: Site by cplusplusj.
