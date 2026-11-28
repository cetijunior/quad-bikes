import Picture from "./Picture.jsx";
import Reveal from "./Reveal.jsx";
import SplitWords from "./SplitWords.jsx";

/** Shorter cinematic hero used on inner pages. */
export default function PageHero({ eyebrow, parts, intro, image, position, children }) {
  return (
    <section className="grain relative isolate flex min-h-[78svh] flex-col justify-end overflow-hidden bg-ink">
      {image && (
        <div className="kenburns absolute inset-0 -z-10">
          <Picture name={image} priority sizes="100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover [filter:saturate(0.9)_brightness(0.78)]" position={position} />
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 via-transparent to-ink" />
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-16 pt-40 md:px-10 md:pb-24">
        <Reveal as="p" className="eyebrow mb-6 text-cream/60">{eyebrow}</Reveal>
        <SplitWords as="h1" delay={120} parts={parts} className="display text-[clamp(2.5rem,10vw,9rem)]" />
        {intro && (
          <Reveal delay={500} as="p" className="mt-8 max-w-xl text-lg leading-relaxed text-cream/70">
            {intro}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
