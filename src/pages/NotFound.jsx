import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import Picture from "../components/Picture.jsx";
import SplitWords from "../components/SplitWords.jsx";
import Reveal from "../components/Reveal.jsx";

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        <Picture name="riders-forest-trail" sizes="100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover [filter:saturate(0.6)_brightness(0.4)]" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 md:px-10">
        <Reveal as="p" className="eyebrow mb-6 text-cream/60">Error 404</Reveal>
        <SplitWords as="h1" parts={["Off", "the", { text: "trail", serif: true }]} className="display text-[clamp(3.4rem,12vw,11rem)]" />
        <Reveal delay={400} as="p" className="mt-8 max-w-md text-lg text-cream/70">This page doesn't exist. Let's get you back on the road.</Reveal>
        <Reveal delay={550} className="mt-10">
          <Link to="/" className="inline-flex h-14 items-center gap-3 rounded-full bg-accent px-7 font-semibold text-ink wide hover:bg-cream">
            <ArrowLeft className="size-4" /> Back to home
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
