import { useState } from "react";
import { ArrowUpRight, Clock, MapPin, Navigation } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import SplitWords from "../components/SplitWords.jsx";
import InquiryForm from "../components/InquiryForm.jsx";
import WaButton from "../components/WaButton.jsx";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "../components/Icons.jsx";
import { BUSINESS, whatsappLink } from "../site.js";

/** Google Maps iframe that only loads on request (speed + no third-party cookies up front). */
function MapFacade() {
  const [live, setLive] = useState(false);
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-cream/10 bg-ink-2 lg:aspect-auto lg:h-full lg:min-h-[420px]">
      {live ? (
        <iframe
          title="Moto Rent Bovilla pickup point on Google Maps"
          src={BUSINESS.mapEmbed}
          className="absolute inset-0 h-full w-full [filter:grayscale(0.4)_contrast(1.05)]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setLive(true)} className="group absolute inset-0 flex flex-col items-center justify-center gap-5 text-center">
          {/* stylised topography backdrop */}
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-cream/[0.07]" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300">
            {Array.from({ length: 14 }).map((_, i) => (
              <ellipse key={i} cx="210" cy="150" rx={20 + i * 18} ry={12 + i * 12} fill="none" stroke="currentColor" strokeWidth="1" transform={`rotate(${-12 + i * 2} 210 150)`} />
            ))}
          </svg>
          <span className="relative grid size-16 place-items-center rounded-full bg-accent text-ink shadow-[0_0_0_10px_rgb(31_176_238/0.15)] transition-transform duration-500 group-hover:scale-110">
            <MapPin className="size-7" />
          </span>
          <span className="relative">
            <span className="block text-xl font-semibold wide">{BUSINESS.area}</span>
            <span className="mt-1 block text-sm text-cream/55">Tap to load the interactive map</span>
          </span>
        </button>
      )}
    </div>
  );
}

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact & booking"
        parts={["Say", { text: "hi", serif: true }, "on", "\n", "WhatsApp"]}
        intro="Every booking and question goes through WhatsApp. It's the fastest way to reach us, and we reply quickly."
        image="quads-viewpoint-lake"
        position="50% 65%"
      >
        <Reveal delay={650} className="mt-10 flex flex-wrap items-center gap-4">
          <WaButton>Open WhatsApp chat</WaButton>
          <span className="text-cream/60">{BUSINESS.phoneDisplay}</span>
        </Reveal>
      </PageHero>

      <section className="bg-ink">
        <div className="mx-auto grid max-w-[1400px] gap-5 px-5 py-20 md:grid-cols-3 md:px-10">
          {[
            { Icon: WhatsAppIcon, t: "WhatsApp", v: BUSINESS.phoneDisplay, s: "Bookings & questions", href: whatsappLink(), cta: "Start chat" },
            { Icon: Clock, t: "Hours", v: "09:00 – 18:00", s: "Open 7 days a week", href: null },
            { Icon: Navigation, t: "Pickup point", v: BUSINESS.area, s: BUSINESS.region, href: BUSINESS.pickupMap, cta: "Directions" },
          ].map(({ Icon, t, v, s, href, cta }, i) => (
            <Reveal key={t} delay={i * 100} className="group relative flex flex-col justify-between gap-10 rounded-[24px] border border-cream/10 bg-ink-2 p-7 transition-colors duration-500 hover:border-cream/25">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-full border border-cream/15 text-cream transition-colors duration-500 group-hover:border-accent group-hover:text-accent">
                  <Icon className="size-5" />
                </span>
                <span className="eyebrow text-cream/40">{t}</span>
              </div>
              <div>
                <p className="text-2xl font-semibold wide">{v}</p>
                <p className="mt-1 text-cream/55">{s}</p>
                {href && (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold after:absolute after:inset-0 link-draw">
                    {cta} <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10 md:pb-32">
          <div className="mb-12 mt-8">
            <SplitWords parts={["Booking", { text: "request", serif: true }]} className="display text-[clamp(2.4rem,6vw,5rem)]" />
          </div>
          <Reveal><InquiryForm /></Reveal>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-ink">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col justify-between gap-10">
            <div>
              <SplitWords parts={["Find", { text: "us", serif: true }]} className="display text-[clamp(2.4rem,6vw,5rem)]" />
              <Reveal delay={150} as="p" className="mt-6 max-w-md leading-relaxed text-cream/60">
                Our pickup point is at {BUSINESS.area}. Please message before you set off: booking ahead is required, and we'll send you the exact pin.
              </Reveal>
            </div>
            <Reveal delay={200} className="flex flex-wrap gap-3">
              <a href={BUSINESS.pickupMap} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-cream px-5 text-sm font-semibold text-ink wide hover:bg-accent">
                Pickup point <ArrowUpRight className="size-4" />
              </a>
              <a href={BUSINESS.areaMap} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-cream/25 px-5 text-sm font-semibold wide hover:border-cream hover:bg-cream hover:text-ink">
                Bovilla area <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
            <Reveal delay={250} className="flex gap-3">
              <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-12 place-items-center rounded-full border border-cream/15 hover:border-accent hover:text-accent"><InstagramIcon /></a>
              <a href={BUSINESS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="grid size-12 place-items-center rounded-full border border-cream/15 hover:border-accent hover:text-accent"><TikTokIcon /></a>
            </Reveal>
          </div>
          <Reveal delay={100}><MapFacade /></Reveal>
        </div>
      </section>
    </>
  );
}
