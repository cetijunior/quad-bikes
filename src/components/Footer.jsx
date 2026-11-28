import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS, NAV, whatsappLink } from "../site.js";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./Icons.jsx";
import SplitWords from "./SplitWords.jsx";
import WaButton from "./WaButton.jsx";
import Reveal from "./Reveal.jsx";

export default function Footer() {
  return (
    <footer className="grain relative isolate overflow-hidden border-t border-cream/10 bg-ink">
      <div className="aurora -bottom-1/2 left-1/4 -z-10" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 pt-24 md:px-10 md:pt-32">
        {/* Closing CTA */}
        <div className="flex flex-col items-start justify-between gap-10 border-b border-cream/10 pb-20 md:flex-row md:items-end">
          <div>
            <Reveal as="p" className="eyebrow mb-6 text-cream/50">Bovilla Reservoir · Albania</Reveal>
            <SplitWords
              parts={["Your", { text: "quad", serif: true }, "\n", "is waiting."]}
              className="display text-[clamp(2.8rem,8vw,7.5rem)]"
            />
          </div>
          <Reveal delay={200} className="flex flex-col items-start gap-4">
            <WaButton>Message us on WhatsApp</WaButton>
            <span className="pl-2 text-sm text-cream/50">{BUSINESS.phoneDisplay} · replies fast</span>
          </Reveal>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="eyebrow mb-5 text-cream/40">Visit</h3>
            <p className="text-cream/80">{BUSINESS.area}</p>
            <p className="text-cream/50">{BUSINESS.region}</p>
            <a href={BUSINESS.pickupMap} target="_blank" rel="noopener noreferrer" className="link-draw mt-4 inline-flex items-center gap-1 text-sm text-cream">
              Pickup point on Google Maps <ArrowUpRight className="size-3.5" />
            </a>
          </div>
          <div>
            <h3 className="eyebrow mb-5 text-cream/40">Hours</h3>
            <p className="text-cream/80">Open 7 days a week</p>
            <p className="text-cream/50">09:00 – 18:00</p>
            <p className="mt-4 text-sm text-cream/50">Booking in advance required</p>
          </div>
          <div>
            <h3 className="eyebrow mb-5 text-cream/40">Explore</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="link-draw text-cream/80 hover:text-cream">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-5 text-cream/40">Follow the ride</h3>
            <div className="flex flex-col gap-3">
              <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-cream/80 hover:text-cream">
                <span className="grid size-10 place-items-center rounded-full border border-cream/15 transition-colors group-hover:border-accent group-hover:text-accent"><InstagramIcon className="size-4" /></span>
                Instagram
              </a>
              <a href={BUSINESS.tiktok} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-cream/80 hover:text-cream">
                <span className="grid size-10 place-items-center rounded-full border border-cream/15 transition-colors group-hover:border-accent group-hover:text-accent"><TikTokIcon className="size-4" /></span>
                TikTok
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-cream/80 hover:text-cream">
                <span className="grid size-10 place-items-center rounded-full border border-cream/15 transition-colors group-hover:border-accent group-hover:text-accent"><WhatsAppIcon className="size-4" /></span>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="relative z-10 select-none overflow-hidden">
        <div className="display text-outline -mb-[0.18em] whitespace-nowrap text-center text-[15.5vw] leading-none">BOVILLA</div>
      </div>

      <div className="relative z-10 border-t border-cream/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between sm:pr-28 md:px-10 md:pr-32">
          <span suppressHydrationWarning>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</span>
          <span className="tracking-wide">
            Site by <span className="font-semibold text-cream/70 wide">cplusplusj</span>
          </span>
          <span className="flex gap-6">
            <Link to="/privacy-policy" className="link-draw hover:text-cream">Privacy</Link>
            <Link to="/terms-and-conditions" className="link-draw hover:text-cream">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
