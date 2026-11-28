import { BUSINESS, FAQ, SITE_URL } from "./site.js";
import media from "./data/media.json";

// Per-route <head> metadata. Used at build time (pre-rendering) and on client navigation.
export const ROUTES = {
  "/": {
    title: "Moto Rent Bovilla | Guided ATV & Quad Tours at Bovilla Lake, Albania",
    description:
      "Guided quad bike tours above the turquoise Bovilla Reservoir near Tirana. Solo, group and sunset rides from €50 per rider. Book on WhatsApp.",
  },
  "/tours": {
    title: "ATV Tours & Prices | Moto Rent Bovilla",
    description:
      "Solo, group and sunset ATV rides at Bovilla Lake. €50 per rider, helmet included, cash on arrival, no deposit. Ages, rules and booking info.",
  },
  "/gallery": {
    title: "Gallery | Moto Rent Bovilla ATV Tours",
    description:
      "Photos and reels from our quad tours around the Bovilla Reservoir: mountain ridges, dirt roads and turquoise water.",
  },
  "/about": {
    title: "About Us | Moto Rent Bovilla",
    description:
      "A local crew turning weekend rides at Bovilla into guided ATV adventures since 2023. Meet the trails, the quads and the way we ride.",
  },
  "/contact": {
    title: "Contact & Booking | Moto Rent Bovilla",
    description: `Book your ATV ride at Bovilla Lake on WhatsApp ${BUSINESS.phoneDisplay}. Open every day 09:00–18:00. Pickup point at Zall Herr.`,
  },
  "/privacy-policy": {
    title: "Privacy Policy | Moto Rent Bovilla",
    description: "How Moto Rent Bovilla handles the information you share when you contact us.",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions | Moto Rent Bovilla",
    description: "Booking, payment, cancellation and safety terms for Moto Rent Bovilla ATV tours.",
  },
};

export const NOT_FOUND = {
  title: "Page not found | Moto Rent Bovilla",
  description: "This trail doesn't exist. Head back to Moto Rent Bovilla.",
};

export function metaFor(pathname) {
  return ROUTES[pathname] ?? NOT_FOUND;
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TouristAttraction"],
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    description:
      "Guided ATV and quad bike tours around the Bovilla Reservoir near Tirana, Albania.",
    url: SITE_URL,
    telephone: BUSINESS.phoneE164,
    image: `${SITE_URL}/og-image.jpg`,
    logo: `${SITE_URL}/icon-512.png`,
    priceRange: "€50",
    currenciesAccepted: "EUR, ALL",
    paymentAccepted: "Cash",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Zall Herr",
      addressLocality: "Bovilla",
      addressRegion: "Tirana",
      addressCountry: "AL",
    },
    geo: { "@type": "GeoCoordinates", latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
    hasMap: BUSINESS.pickupMap,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: BUSINESS.hoursSpec.opens,
      closes: BUSINESS.hoursSpec.closes,
    },
    sameAs: [BUSINESS.instagram, BUSINESS.tiktok],
  };
}

/** Full <head> markup for a route, injected by the pre-renderer. */
export function headHtml(pathname) {
  const { title, description } = metaFor(pathname);
  const isKnown = pathname in ROUTES;
  const url = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    isKnown ? `<link rel="canonical" href="${url}" />` : `<meta name="robots" content="noindex" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${BUSINESS.name}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
  if (pathname === "/") {
    // Let the browser start fetching the hero photo before CSS/JS arrive.
    const hero = media["quads-flags-lake"];
    const set = hero.widths.map((w) => `/media/quads-flags-lake-${w}.avif ${w}w`).join(", ");
    tags.push(`<link rel="preload" as="image" type="image/avif" imagesrcset="${set}" imagesizes="100vw" fetchpriority="high" />`);
  }
  if (pathname === "/tours") {
    tags.push(
      ld({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }),
    );
  }
  if (pathname === "/" || pathname === "/contact") {
    tags.push(ld(localBusinessJsonLd()));
  }
  return tags.join("\n    ");
}
