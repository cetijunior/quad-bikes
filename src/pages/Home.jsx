import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Picture from "../components/Picture.jsx";
import Reveal, { ImageReveal } from "../components/Reveal.jsx";
import SplitWords from "../components/SplitWords.jsx";
import WaButton from "../components/WaButton.jsx";
import InquiryForm from "../components/InquiryForm.jsx";
import useScrollProgress, { prefersReducedMotion, supportsScrollTimeline, useRichMotion } from "../components/useScrollProgress.js";
import { InstagramIcon, TikTokIcon } from "../components/Icons.jsx";
import { BUSINESS, ESSENTIALS, RIDES } from "../site.js";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Statement />
      <RouteScroller />
      <Rides />
      <Essentials />
      <QuoteBand />
      <Social />
      <Booking />
    </>
  );
}

/* ------------------------------------------------------------------ HERO */
const HERO_IMAGE = "quads-flags-lake";

function Hero() {
  const ref = useRef(null);
  const spot = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0, on: false });
  const bgRef = useRef(null);

  // Cursor "flashlight": a full-colour copy of the photo revealed through a soft
  // radial mask that follows the pointer with easing.
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const s = spot.current;
    const tick = () => {
      s.x += (s.tx - s.x) * 0.12;
      s.y += (s.ty - s.y) * 0.12;
      el.style.setProperty("--mx", `${s.x}px`);
      el.style.setProperty("--my", `${s.y}px`);
      s.raf = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      s.tx = e.clientX - r.left;
      s.ty = e.clientY - r.top;
      if (!s.on) {
        s.on = true;
        s.x = s.tx;
        s.y = s.ty;
        el.style.setProperty("--spot", "1");
      }
      if (!s.raf) s.raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      s.on = false;
      el.style.setProperty("--spot", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(s.raf);
    };
  }, []);

  // Pause the continuous headline sweep while the hero is out of view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-offscreen", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gentle parallax on the way out (desktop only: on touch devices a JS-driven
  // transform lags behind native scrolling and reads as judder).
  const rich = useRichMotion();
  useScrollProgress(
    ref,
    (p) => {
      if (!bgRef.current) return;
      const k = Math.max(0, (p - 0.5) * 2); // only once the hero starts leaving
      bgRef.current.style.transform = `translate3d(0, ${(k * 18).toFixed(2)}%, 0)`;
    },
    "through",
    rich,
  );

  return (
    <section
      ref={ref}
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
      style={{ "--mx": "50%", "--my": "40%", "--spot": "0" }}
    >
      <div ref={bgRef} className="absolute inset-0 -z-10 pin:will-change-transform">
        {/* Base: graded down */}
        <div className="kenburns absolute inset-0">
          <Picture
            name={HERO_IMAGE}
            priority
            sizes="100vw"
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover [filter:saturate(0.9)_brightness(0.8)_contrast(1.05)]"
            position="50% 58%"
          />
        </div>
        {/* Flashlight: full colour */}
        <div
          aria-hidden="true"
          className="spotlight kenburns absolute inset-0 hidden transition-opacity duration-700 pointer-fine:block"
          style={{
            opacity: "var(--spot)",
            WebkitMaskImage: "radial-gradient(280px 280px at var(--mx) var(--my), #000 0%, rgb(0 0 0 / 0.6) 45%, transparent 75%)",
            maskImage: "radial-gradient(280px 280px at var(--mx) var(--my), #000 0%, rgb(0 0 0 / 0.6) 45%, transparent 75%)",
          }}
        >
          <Picture name={HERO_IMAGE} alt="" sizes="100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover [filter:saturate(1.15)_brightness(1.02)]" position="50% 58%" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-transparent via-40% to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/10 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-14 pt-32 md:px-10 md:pb-20">
        <div className="mb-auto hidden justify-end pt-6 md:flex">
          <Reveal delay={900} className="text-right text-xs leading-relaxed tracking-[0.2em] text-cream/55 wide">
            <div>41.40° N — 19.83° E</div>
            <div>BOVILLA RESERVOIR, ALBANIA</div>
          </Reveal>
        </div>

        <Reveal delay={150} as="p" className="eyebrow mb-6 flex items-center gap-3 text-cream/70">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Guided ATV tours · Open daily
        </Reveal>

        <SplitWords
          as="h1"
          delay={250}
          parts={["Ride above", "\n", "the", { text: "turquoise", serif: true, className: "sheen pr-[0.08em]" }, "\n", "lake."]}
          className="display max-w-[14ch] text-[clamp(3.1rem,10.5vw,10rem)]"
        />

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal delay={700} as="p" className="max-w-md text-lg leading-relaxed text-cream/75">
            Quad bike tours on the mountain dirt roads around Bovilla, with viewpoints over the reservoir.
            Helmet included, beginners welcome, <span className="text-cream">from €50 per rider.</span>
          </Reveal>
          <Reveal delay={850} className="flex flex-wrap items-center gap-4">
            <WaButton message="Hi Moto Rent Bovilla! I'd like to book an ATV ride. What dates are available?">Book on WhatsApp</WaButton>
            <Link to="/tours" className="group inline-flex h-14 items-center gap-2 rounded-full border border-cream/25 px-6 text-[0.95rem] font-semibold text-cream wide transition-colors hover:border-cream hover:bg-cream hover:text-ink">
              See the rides <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>

      <a
        href="#intro"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-cream/50 lg:flex"
        aria-label="Scroll to content"
      >
        SCROLL
        <span className="relative h-10 w-px overflow-hidden bg-cream/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_var(--ease-cine)_infinite] bg-cream" />
        </span>
        <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
      </a>
    </section>
  );
}

/* --------------------------------------------------------------- MARQUEE */
const TICKER = ["Guided ATV tours", "Bovilla Reservoir", "Helmet included", "Beginners welcome", "Cash on arrival", "No deposit", "Open 7 days", "Sunset rides"];

function Marquee() {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {TICKER.map((t) => (
        <li key={t} className="flex items-center gap-8 pr-8 text-sm font-semibold uppercase tracking-[0.2em] wide">
          {t}
          <ArrowDown className="size-3.5 -rotate-90 opacity-50" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-accent py-4 text-ink">
      <div className="marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- STATEMENT */
const STATEMENT = [
  "We take you up the",
  { img: "riders-forest-trail", alt: "Forest trail" },
  "dirt roads above Bovilla, past",
  { img: "quad-gorge-blue-sky", alt: "Limestone gorge" },
  "limestone cliffs, to viewpoints where the water turns a colour",
  { img: "reservoir-aerial", alt: "Turquoise reservoir" },
  "you have to see to believe.",
];

function Statement() {
  const ref = useRef(null);
  const words = [];
  STATEMENT.forEach((chunk) => {
    if (typeof chunk === "string") chunk.split(" ").forEach((w) => words.push({ w }));
    else words.push(chunk);
  });
  const total = words.length;

  // Words light up as the paragraph scrolls through the viewport. The value only
  // changes once per word (a short CSS fade does the rest), so the paragraph
  // repaints ~40 times in total instead of on every scroll frame.
  const lit = useRef(-1);
  useScrollProgress(ref, (p) => {
    if (!ref.current) return;
    const t = prefersReducedMotion() ? 1 : Math.min(1, Math.max(0, (p - 0.18) / 0.42));
    const n = Math.round(t * (total + 1));
    if (n === lit.current) return;
    lit.current = n;
    ref.current.style.setProperty("--lit", n);
  });

  return (
    <section id="intro" className="relative bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-44">
        <Reveal as="p" className="eyebrow mb-10 text-cream/45">( Moto Rent Bovilla — since {BUSINESS.founded} )</Reveal>
        <p ref={ref} className="max-w-[22ch] text-[clamp(2rem,5.4vw,5.2rem)] font-semibold leading-[1.04] tracking-[-0.03em] [font-stretch:112%] md:max-w-[24ch]" style={{ "--lit": 0 }}>
          {words.map((item, i) =>
            item.img ? (
              <span
                key={i}
                className="relative mx-[0.12em] inline-block h-[0.82em] w-[1.9em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline transition-opacity duration-500"
                style={{ opacity: `clamp(0.15, calc(var(--lit) - ${i}), 1)` }}
              >
                <Picture name={item.img} alt="" sizes="200px" className="absolute inset-0" imgClassName="h-full w-full object-cover" />
              </span>
            ) : (
              <span key={i} className="transition-opacity duration-500" style={{ opacity: `clamp(0.15, calc(var(--lit) - ${i}), 1)` }}>
                {item.w}{" "}
              </span>
            ),
          )}
        </p>

        <dl className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-cream/10 bg-cream/10 md:mt-32 md:grid-cols-4">
          {[
            ["€50", "per rider"],
            ["7", "days a week"],
            ["7+", "minimum age, with an adult"],
            ["€0", "deposit — pay on arrival"],
          ].map(([v, l], i) => (
            <Reveal key={l} delay={i * 90} className="bg-ink p-6 md:p-10">
              <dt className="sr-only">{l}</dt>
              <dd>
                <span className="display block text-[clamp(2.6rem,5vw,4.5rem)] text-cream">{v}</span>
                <span className="mt-3 block text-sm text-cream/55">{l}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- ROUTE SCROLL */
const ROUTE = [
  { img: "convoy-mountain", n: "01", title: "Gear up", text: "Helmets on, a quick briefing, and the guide leads out from the pickup point at Zall Herr." },
  { img: "quad-gorge-blue-sky", n: "02", title: "The climb", text: "Gravel switchbacks under the limestone walls of the gorge." },
  { img: "quads-viewpoint-lake", n: "03", title: "The lookout", text: "Engines off on the ridge. The reservoir opens up below you." },
  { img: "rider-child-lakeside", n: "04", title: "Water's edge", text: "Down to the shoreline for the photo everyone asks about." },
  { img: "convoy-ridge", n: "05", title: "Ride home", text: "Dust on the boots, a camera roll full of turquoise." },
];

/**
 * Desktop (mouse + wide screen): the section pins and the cards slide sideways
 * as you scroll. Where the browser supports scroll-driven CSS animations the
 * motion runs on the compositor (perfectly in sync with scrolling); other
 * desktop browsers get a lightweight JS fallback.
 * Touch devices: a native swipe carousel with snap points, no scroll hijacking.
 */
function RouteScroller() {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const rich = useRichMotion();
  const jsFallback = rich && !supportsScrollTimeline();

  useScrollProgress(
    ref,
    (p) => {
      const track = trackRef.current;
      if (!track) return;
      const max = track.scrollWidth - track.parentElement.clientWidth;
      track.style.transform = `translate3d(${(-p * max).toFixed(1)}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    },
    "pin",
    jsFallback,
  );

  return (
    <section ref={ref} className="route relative bg-ink pin:h-[var(--route-h)]" style={{ "--route-h": `${ROUTE.length * 85 + 60}vh` }} aria-label="How a ride goes">
      <div className="route-stage flex flex-col justify-center py-20 pin:sticky pin:top-0 pin:h-[100svh] pin:overflow-hidden pin:py-16">
        <div className="mx-auto mb-10 flex w-full max-w-[1400px] items-end justify-between gap-6 px-5 md:px-10">
          <SplitWords parts={["The", { text: "route", serif: true }]} className="display text-[clamp(2.6rem,7vw,6rem)]" />
          <p className="hidden max-w-xs text-sm text-cream/55 md:block">How a typical ride unfolds, from the briefing to the last switchback.</p>
          <p className="flex items-center gap-2 pb-2 text-xs uppercase tracking-[0.2em] text-cream/45 pin:hidden md:hidden" aria-hidden="true">
            Swipe <ArrowRight className="size-3.5" />
          </p>
        </div>

        <div className="route-viewport snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-px-5 pb-2 [scrollbar-width:none] md:scroll-px-10 [&::-webkit-scrollbar]:hidden pin:snap-none pin:overflow-visible pin:pb-0">
          <ol ref={trackRef} className="route-track flex w-max gap-4 px-5 md:gap-8 md:px-10 pin:will-change-transform">
            {ROUTE.map((s) => (
              <li key={s.n} className="group relative h-[min(62svh,560px)] w-[80vw] shrink-0 snap-start overflow-hidden rounded-[28px] sm:w-[52vw] lg:w-[36vw] pin:h-[62svh] pin:max-h-none">
                <Picture name={s.img} sizes="(min-width:1024px) 36vw, (min-width:640px) 52vw, 80vw" className="absolute inset-0" imgClassName="h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <span className="eyebrow text-accent">{s.n}</span>
                  <h3 className="display mt-3 text-[clamp(1.7rem,3vw,2.8rem)]">{s.title}</h3>
                  <p className="mt-3 max-w-sm text-cream/70">{s.text}</p>
                </div>
              </li>
            ))}
            <li className="flex h-[min(62svh,560px)] w-[80vw] shrink-0 snap-start flex-col justify-between rounded-[28px] border border-cream/15 p-8 sm:w-[52vw] lg:w-[28vw] pin:h-[62svh]">
              <span className="eyebrow text-cream/45">Your turn</span>
              <div>
                <p className="display text-[clamp(2rem,3.4vw,3.2rem)]">
                  Ready to <span className="serif-accent">ride?</span>
                </p>
                <div className="mt-8">
                  <WaButton message="Hi Moto Rent Bovilla! I'd like to book a ride. When is the next free slot?" magnetic={false}>Check availability</WaButton>
                </div>
              </div>
            </li>
          </ol>
        </div>

        <div className="mx-auto mt-10 hidden w-full max-w-[1400px] px-5 md:px-10 pin:block">
          <div className="h-px w-full bg-cream/15">
            <div ref={barRef} className="route-bar h-px origin-left scale-x-0 bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- RIDES */
function Rides() {
  return (
    <section className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40">
        <div className="mb-16 grid gap-8 md:mb-24 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Reveal as="p" className="eyebrow mb-6 text-ink/50">Tours & prices</Reveal>
            <SplitWords parts={["Pick your", { text: "ride", serif: true }]} className="display text-[clamp(2.8rem,8vw,7rem)]" />
          </div>
          <Reveal delay={200} className="max-w-sm text-ink/65">
            One simple price: <strong className="text-ink">€50 per rider</strong>. Helmet included, no deposit, cash on the day.
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-5 lg:gap-8">
          {RIDES.map((r, i) => (
            <Reveal key={r.id} delay={i * 120} as="article" className="group flex flex-col">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[26px]">
                <Picture name={r.image} sizes="(min-width:768px) 33vw, 100vw" className="absolute inset-0" imgClassName="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute left-5 top-5 flex gap-2">
                  {r.meta.map((m) => (
                    <span key={m} className="rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur wide">{m}</span>
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-cream">
                  <h3 className="display text-[clamp(2rem,3.2vw,2.8rem)]">{r.name.split(" ")[0]}<br /><span className="serif-accent text-[0.9em]">{r.name.split(" ").slice(1).join(" ").toLowerCase()}</span></h3>
                  <span className="text-right">
                    <span className="display block text-3xl">€{r.price}</span>
                    <span className="text-xs text-cream/70">per rider</span>
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col px-1 pt-6">
                <p className="text-lg leading-snug text-ink/80">{r.tagline}</p>
                <ul className="mt-5 space-y-2 border-t border-ink/10 pt-5 text-sm text-ink/65">
                  {r.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="size-1.5 rounded-full bg-ink/30 transition-colors duration-300 group-hover:bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <WaButton variant="dark" size="sm" magnetic={false} message={`Hi Moto Rent Bovilla! I'd like to book the ${r.name}. What dates are available?`}>
                    Book the {r.name.toLowerCase()}
                  </WaButton>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex justify-center">
          <Link to="/tours" className="link-draw inline-flex items-center gap-2 font-semibold wide">
            Full tour details, ages & rules <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ ESSENTIALS */
function Essentials() {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink-2">
      <div className="aurora -left-1/4 -top-1/3 -z-10" />
      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-16 px-5 py-28 md:px-10 md:py-36 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal as="p" className="eyebrow mb-6 text-cream/45">Before you come</Reveal>
          <SplitWords parts={["Good", "\n", "to", { text: "know", serif: true }]} className="display text-[clamp(2.8rem,7vw,6rem)]" />
          <Reveal delay={200} className="mt-10 flex flex-wrap gap-4">
            <a href={BUSINESS.pickupMap} target="_blank" rel="noopener noreferrer" className="group inline-flex h-12 items-center gap-2 rounded-full border border-cream/25 px-5 text-sm font-semibold wide transition-colors hover:border-cream hover:bg-cream hover:text-ink">
              Pickup point <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>
        <ol className="divide-y divide-cream/10 border-y border-cream/10">
          {ESSENTIALS.map((e, i) => (
            <Reveal as="li" key={e.title} delay={i * 80} className="group grid grid-cols-[auto_1fr] gap-6 py-8 md:gap-10 md:py-10">
              <span className="font-serif text-3xl italic text-cream/35 transition-colors duration-500 group-hover:text-accent">0{i + 1}</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight wide">{e.title}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-cream/60">{e.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ QUOTE BAND */
function QuoteBand() {
  const ref = useRef(null);
  const imgRef = useRef(null);
  const rich = useRichMotion();
  useScrollProgress(
    ref,
    (p) => {
      if (!imgRef.current) return;
      // `scale` (1.25) comes from the pin:scale-125 class and composes with this translate.
      imgRef.current.style.transform = `translate3d(0, ${((p - 0.5) * -22).toFixed(2)}%, 0)`;
    },
    "through",
    rich,
  );
  return (
    <section ref={ref} className="grain relative isolate flex min-h-[90svh] items-center overflow-hidden">
      <div ref={imgRef} className="absolute inset-0 -z-10 pin:scale-125 pin:will-change-transform">
        <Picture name="convoy-wide" sizes="100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-ink/55" />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 text-center md:px-10">
        <SplitWords
          as="p"
          parts={["Adrenaline,", "views,", "\n", "and", { text: "mud", serif: true }, "included."]}
          className="display text-[clamp(2rem,9vw,8.5rem)]"
        />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- SOCIAL */
function Social() {
  const cards = [
    { href: BUSINESS.instagram, label: "Instagram", handle: BUSINESS.instagramHandle, Icon: InstagramIcon, imgs: ["quad-front-lake", "rider-green-quad"] },
    { href: BUSINESS.tiktok, label: "TikTok", handle: BUSINESS.tiktokHandle, Icon: TikTokIcon, imgs: ["quads-flags-crop", "quad-lake-overlook"] },
  ];
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitWords parts={["Follow", "the", { text: "dust", serif: true }]} className="display text-[clamp(2.6rem,7vw,6rem)]" />
          <Reveal className="flex items-center gap-6">
            <Link to="/gallery" className="link-draw inline-flex items-center gap-2 font-semibold wide">
              Open the gallery <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {cards.map(({ href, label, handle, Icon, imgs }, i) => (
            <Reveal key={label} delay={i * 120}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-[28px] border border-cream/10 bg-ink-2 p-3">
                <div className="grid grid-cols-2 gap-3">
                  {imgs.map((img, k) => (
                    <div key={img} className={`relative overflow-hidden rounded-[20px] ${k === 0 ? "aspect-[3/4]" : "aspect-[3/4] translate-y-6 transition-transform duration-700 group-hover:translate-y-0"}`}>
                      <Picture name={img} sizes="(min-width:768px) 25vw, 50vw" className="absolute inset-0" imgClassName="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between px-3 pb-3 pt-8">
                  <span className="flex items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-full border border-cream/15 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-xl font-semibold wide">{label}</span>
                      <span className="text-sm text-cream/50">{handle}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-6 text-cream/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cream" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- BOOKING */
function Booking() {
  return (
    <section id="book" className="relative border-t border-cream/10 bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
        <div className="mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Reveal as="p" className="eyebrow mb-6 text-cream/45">Booking request</Reveal>
            <SplitWords parts={["Plan your", { text: "ride", serif: true }]} className="display text-[clamp(2.6rem,7vw,6rem)]" />
          </div>
          <Reveal delay={150} className="max-w-sm text-cream/60">
            Fill this in and it lands in our WhatsApp as a ready-made message. We confirm the time and pickup with you there.
          </Reveal>
        </div>
        <Reveal delay={100}>
          <InquiryForm />
        </Reveal>
      </div>
    </section>
  );
}

// Re-exported so other pages can reuse the same building blocks.
export { Booking, Marquee, QuoteBand, ImageReveal };
