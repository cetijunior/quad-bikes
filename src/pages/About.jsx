import PageHero from "../components/PageHero.jsx";
import Picture from "../components/Picture.jsx";
import Reveal, { ImageReveal } from "../components/Reveal.jsx";
import SplitWords from "../components/SplitWords.jsx";
import WaButton from "../components/WaButton.jsx";
import { Booking } from "./Home.jsx";

const TIMELINE = [
  { year: "2023", title: "The idea", text: "Weekend rides around Bovilla turn into a plan: share these roads and views with other people." },
  { year: "2024", title: "Trails & testing", text: "Safe routes mapped, a base set up, and the first test riders out on the trails giving feedback." },
  { year: "2025", title: "First season", text: "Official tours launch, welcoming riders from Albania and beyond." },
];

const VALUES = [
  { t: "Guided, always", d: "Someone who knows the roads rides with you, from the briefing at the pickup point to the last viewpoint." },
  { t: "Safety first", d: "Helmets for every rider, clear age rules, and we reschedule when the weather turns." },
  { t: "Small groups", d: "Group rides go out with up to four quads, so nobody gets lost in a crowd." },
  { t: "Simple & honest", d: "One price per rider, no deposit, cash on the day. Book with a WhatsApp message." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        parts={["Built", "on", "\n", { text: "weekend", serif: true }, "rides"]}
        intro="We started with a love for nature and engines, and built Moto Rent Bovilla to give people a real taste of Albania's raw landscape, one ride at a time."
        image="convoy-ridge"
        position="50% 45%"
      />

      {/* Story */}
      <section className="bg-ink">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-5 py-28 md:px-10 md:py-40 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal as="p" className="eyebrow mb-8 text-cream/45">Our story</Reveal>
            <Reveal as="p" className="text-[clamp(1.6rem,3.2vw,2.8rem)] font-medium leading-[1.15] tracking-[-0.02em] [font-stretch:108%]">
              Bovilla is one of those places people drive past without knowing what's up the hill.{" "}
              <span className="text-cream/45">
                Dirt roads climb above the reservoir, the limestone walls close in, and suddenly the water below is a turquoise you'd expect much further south.
              </span>
            </Reveal>
            <Reveal delay={150} as="p" className="mt-10 max-w-xl text-lg leading-relaxed text-cream/60">
              We rode these roads for fun long before we did it for work. Moto Rent Bovilla is how we share them: a quad, a helmet, a guide who knows every turn, and enough time at the viewpoints to take it in.
            </Reveal>
          </div>
          <div className="relative lg:col-span-5">
            <ImageReveal className="aspect-[3/4] rounded-[28px]">
              <Picture name="rider-child-lakeside" sizes="(min-width:1024px) 40vw, 100vw" imgClassName="h-full w-full object-cover" />
            </ImageReveal>
            <ImageReveal className="absolute -bottom-12 -left-6 hidden aspect-square w-48 rounded-[22px] border-4 border-ink md:block lg:-left-20 lg:w-56">
              <Picture name="quad-front-lake" sizes="240px" imgClassName="h-full w-full object-cover" />
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-paper text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
          <SplitWords parts={["How", "we", { text: "got", serif: true }, "here"]} className="display mb-16 text-[clamp(2.6rem,7vw,6rem)] md:mb-24" />
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {TIMELINE.map((m, i) => (
              <Reveal as="li" key={m.year} delay={i * 140} className="relative border-t-2 border-ink pt-8">
                <span className="absolute -top-[7px] left-0 size-3 rounded-full bg-ink" />
                <span className="display block text-[clamp(3.5rem,7vw,6rem)] text-ink/15">{m.year}</span>
                <h3 className="mt-4 text-2xl font-semibold wide">{m.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-ink/65">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="grain relative isolate overflow-hidden bg-ink-2">
        <div className="aurora -right-1/4 top-0 -z-10" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SplitWords parts={["How", "we", { text: "ride", serif: true }]} className="display text-[clamp(2.6rem,7vw,6rem)]" />
            <Reveal><WaButton>Ride with us</WaButton></Reveal>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[28px] border border-cream/10 bg-cream/10 md:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={i * 90} className="group bg-ink-2 p-8 transition-colors duration-500 hover:bg-ink-3 md:p-12">
                <span className="font-serif text-2xl italic text-cream/35 transition-colors duration-500 group-hover:text-accent">0{i + 1}</span>
                <h3 className="mt-6 text-3xl font-semibold tracking-tight wide">{v.t}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-cream/60">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Booking />
    </>
  );
}
