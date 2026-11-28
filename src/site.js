// Single source of truth for business facts. Everything here comes from the
// previous version of the site; update it here and every page follows.

export const SITE_URL = "https://motorentbovilla.com"; // change if the production domain differs

export const BUSINESS = {
  name: "Moto Rent Bovilla",
  phoneDisplay: "+355 68 577 6981",
  phoneE164: "+355685776981",
  whatsapp: "355685776981",
  hours: "Every day, 09:00 – 18:00",
  hoursSpec: { days: "Mo-Su", opens: "09:00", closes: "18:00" },
  area: "Zall Herr, Bovilla Reservoir",
  region: "Tirana, Albania",
  geo: { lat: 41.4005344, lng: 19.8341558 },
  pickupMap: "https://maps.app.goo.gl/r3G6PzzQrbDwQZu36",
  areaMap: "https://maps.app.goo.gl/SrZmTMuN5Ro39DUW9",
  mapEmbed:
    "https://www.google.com/maps?q=41.4005344,19.8341558&z=15&output=embed",
  instagram: "https://www.instagram.com/motorent_bovilla/",
  instagramHandle: "@motorent_bovilla",
  tiktok: "https://www.tiktok.com/@motorent_bovilla",
  tiktokHandle: "@motorent_bovilla",
  founded: 2023,
};

/** Build a wa.me link with a prefilled message. All inquiries go through here. */
export function whatsappLink(message = "Hi Moto Rent Bovilla! I'd like to book an ATV ride.") {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const RIDES = [
  {
    id: "solo",
    name: "Solo Ride",
    tagline: "One rider, one quad, the whole ridge to yourself.",
    meta: ["1 ATV", "1 hour"],
    price: 50,
    features: ["Helmet included", "Great for beginners", "Guided route to the lake viewpoints"],
    image: "quad-gorge-blue-sky",
  },
  {
    id: "group",
    name: "Group Ride",
    tagline: "Bring the crew. Convoy along the dirt roads above the water.",
    meta: ["Up to 4 ATVs", "1.5 hours"],
    price: 50,
    features: ["Fun with friends", "Group discount", "Longer loop with photo stops"],
    image: "convoy-mountain",
    featured: true,
  },
  {
    id: "sunset",
    name: "Sunset Ride",
    tagline: "Golden hour over the reservoir, quieter trails, long shadows.",
    meta: ["1 ATV", "Evening tour"],
    price: 50,
    features: ["Golden-hour views", "Peaceful trails", "Best light for photos"],
    image: "quad-lake-overlook",
  },
];

export const ESSENTIALS = [
  {
    title: "Book ahead",
    body: "Booking in advance is required. Quads can be fully booked, so please message before you drive out.",
  },
  {
    title: "Pay on arrival",
    body: "No deposit needed. Cash payment at the pickup point on the day of your ride.",
  },
  {
    title: "Who can ride",
    body: "Kids 7–14 ride with an adult. Teens 15–17 need a guardian's signature. Adults 18+ can ride solo.",
  },
  {
    title: "Weather",
    body: "In extreme weather we reschedule for your safety and let you know in advance.",
  },
];

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/tours", label: "Tours" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export const FAQ = [
  ["How much does a ride cost?", "€50 per rider. The helmet is included. Groups get a discount, so ask when you message us."],
  ["Do I need to pay a deposit?", "No. There is no deposit. You pay in cash at the pickup point on the day of your ride."],
  ["Do I need experience?", "No. The Solo Ride is great for beginners, and every ride starts with a short briefing."],
  ["Can kids come along?", "Yes. Kids aged 7–14 ride with an adult. Teens 15–17 can ride with a guardian's signature. Adults 18+ can ride solo."],
  ["Can I just turn up?", "Please don't. Booking in advance is required, and the quads may be fully booked. A WhatsApp message is all it takes."],
  ["What if the weather is bad?", "In extreme weather we reschedule or cancel for your safety, and we let you know in advance."],
  ["How do I cancel?", "Let us know at least 24 hours before your tour. Late cancellations may incur fees."],
  ["Where do we meet?", `At our pickup point in ${BUSINESS.area}. You'll find it on Google Maps, and we send you the pin when you book.`],
];
