import { Check, Clock, Users, Sunset, MapPin, Banknote, ShieldCheck, CloudSun } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import Picture from "../components/Picture.jsx";
import Reveal from "../components/Reveal.jsx";
import SplitWords from "../components/SplitWords.jsx";
import WaButton from "../components/WaButton.jsx";
import { BUSINESS, FAQ, RIDES } from "../site.js";
import { Booking } from "./Home.jsx";

const ICONS = { solo: Clock, group: Users, sunset: Sunset };


export default function Tours() {
  return (
    <>
      <PageHero
        eyebrow="Tours & prices"
        parts={["Three ways", "\n", "to", { text: "ride", serif: true }]}
        intro="Every ride is guided and follows the dirt roads and viewpoints around the Bovilla Reservoir. One price for all of them: €50 per rider."
        image="quad-gorge-crop"
        position="50% 60%"
      />

      {/* Rides, alternating rows */}
      <section className="bg-ink">
        <div className="mx-auto max-w-[1400px] space-y-24 px-5 py-24 md:space-y-36 md:px-10 md:py-36">
          {RIDES.map((r, i) => {
            const Icon = ICONS[r.id];
            return (
              <article key={r.id} className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
                  <Picture name={r.image} sizes="(min-width:768px) 50vw, 100vw" className="absolute inset-0" imgClassName="h-full w-full object-cover" />
                  <span className="absolute left-6 top-6 grid size-14 place-items-center rounded-full bg-ink/70 text-cream backdrop-blur">
                    <Icon className="size-6" strokeWidth={1.6} />
                  </span>
                </Reveal>
                <div>
                  <Reveal as="p" className="eyebrow mb-5 text-cream/45">0{i + 1} / 0{RIDES.length}</Reveal>
                  <SplitWords parts={[r.name.split(" ")[0], { text: r.name.split(" ").slice(1).join(" ").toLowerCase(), serif: true }]} className="display text-[clamp(2.8rem,6vw,5.5rem)]" />
                  <Reveal delay={150} as="p" className="mt-6 max-w-md text-xl leading-snug text-cream/75">{r.tagline}</Reveal>
                  <Reveal delay={220} className="mt-8 flex flex-wrap gap-2">
                    {r.meta.map((m) => (
                      <span key={m} className="rounded-full border border-cream/20 px-4 py-2 text-sm wide">{m}</span>
                    ))}
                  </Reveal>
                  <Reveal delay={280} as="ul" className="mt-8 space-y-3 border-t border-cream/10 pt-8">
                    {r.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-cream/75">
                        <Check className="size-4 text-accent" strokeWidth={2.6} /> {f}
                      </li>
                    ))}
                  </Reveal>
                  <Reveal delay={340} className="mt-10 flex flex-wrap items-center gap-6">
                    <span>
                      <span className="display text-5xl">€{r.price}</span>
                      <span className="ml-2 text-cream/55">per rider</span>
                    </span>
                    <WaButton message={`Hi Moto Rent Bovilla! I'd like to book the ${r.name}. What dates are available?`}>Book this ride</WaButton>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Requirements strip */}
      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[1400px] gap-px px-5 py-24 md:grid-cols-2 md:px-10 md:py-32 lg:grid-cols-4">
          {[
            { Icon: ShieldCheck, t: "Ages", d: "Kids 7–14 ride with an adult. Teens 15–17 need a guardian's signature. Adults 18+ ride solo." },
            { Icon: Banknote, t: "Payment", d: "No deposit. Cash payment at the location on the day." },
            { Icon: MapPin, t: "Pickup", d: `Our pickup point in ${BUSINESS.area}. Booking in advance is required.` },
            { Icon: CloudSun, t: "Weather", d: "Extreme weather means we reschedule for your safety and tell you in advance." },
          ].map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 90} className="border-t border-ink/15 pt-8 lg:pr-8">
              <Icon className="size-7 text-ink/70" strokeWidth={1.5} />
              <h3 className="mt-6 text-2xl font-semibold wide">{t}</h3>
              <p className="mt-3 leading-relaxed text-ink/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ink">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 py-28 md:px-10 md:py-36 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SplitWords parts={["Questions,", "\n", { text: "answered", serif: true }]} className="display text-[clamp(2.6rem,6vw,5rem)]" />
            <Reveal delay={200} as="p" className="mt-8 max-w-sm text-cream/60">Anything else? Ask us on WhatsApp and we'll reply quickly.</Reveal>
          </div>
          <div className="divide-y divide-cream/10 border-y border-cream/10">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group py-2 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium wide md:text-xl">
                  {q}
                  <span className="relative size-5 shrink-0">
                    <span className="absolute left-0 top-1/2 h-px w-5 bg-cream" />
                    <span className="absolute left-1/2 top-0 h-5 w-px bg-cream transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-cream/65">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Booking />
    </>
  );
}
