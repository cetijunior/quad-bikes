import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { BUSINESS, NAV, whatsappLink } from "../site.js";
import Logo from "./Logo.jsx";
import WaButton from "./WaButton.jsx";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./Icons.jsx";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const setOpen = (v) => setOpenOn((typeof v === "function" ? v(open) : v) ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the menu is open; Esc closes it.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,padding] duration-500 ${
          scrolled && !open
            ? "border-b border-cream/10 bg-ink/70 py-3 backdrop-blur-xl"
            : "border-b border-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 md:px-10">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-medium wide transition-colors duration-300 ${
                    isActive ? "text-cream" : "text-cream/60 hover:text-cream"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <WaButton size="sm" magnetic={false}>
                Book a ride
              </WaButton>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:border-cream lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`grain fixed inset-0 z-40 overflow-hidden bg-ink transition-[clip-path] duration-700 ease-[var(--ease-out-expo)] lg:hidden ${
          open ? "[clip-path:circle(150%_at_calc(100%-3rem)_2.5rem)]" : "pointer-events-none [clip-path:circle(0%_at_calc(100%-3rem)_2.5rem)]"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="aurora -right-1/3 top-0" />
        <div className="relative z-10 flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `display flex items-baseline gap-4 border-b border-cream/10 py-4 text-[clamp(2.4rem,11vw,4rem)] transition-all duration-700 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  } ${isActive ? "text-cream" : "text-cream/45"}`
                }
                style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
              >
                <span className="font-sans text-xs font-medium tracking-normal text-cream/40 [font-stretch:100%]">0{i + 1}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="space-y-6">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl bg-accent px-6 py-5 text-ink"
            >
              <span className="flex items-center gap-3 font-semibold wide">
                <WhatsAppIcon /> {BUSINESS.phoneDisplay}
              </span>
              <span className="eyebrow">Book</span>
            </a>
            <div className="flex items-center justify-between text-sm text-cream/60">
              <span>{BUSINESS.hours}</span>
              <span className="flex gap-4">
                <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon />
                </a>
                <a href={BUSINESS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                  <TikTokIcon />
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
