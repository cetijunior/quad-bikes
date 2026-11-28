import { useCallback, useState } from "react";
import { Play } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import Picture from "../components/Picture.jsx";
import Reveal from "../components/Reveal.jsx";
import SplitWords from "../components/SplitWords.jsx";
import Lightbox from "../components/Lightbox.jsx";
import { InstagramIcon, TikTokIcon } from "../components/Icons.jsx";
import { BUSINESS } from "../site.js";
import { Booking } from "./Home.jsx";
import media from "../data/media.json";

const PHOTOS = [
  "quads-flags-lake",
  "convoy-wide",
  "quad-gorge-blue-sky",
  "rider-child-lakeside",
  "reservoir-gorge",
  "convoy-mountain",
  "quad-lake-overlook",
  "riders-forest-trail",
  "quads-viewpoint-lake",
  "rider-green-quad",
  "reservoir-aerial",
  "quad-front-lake",
  "convoy-ridge",
  "quad-gorge-crop",
  "quads-flags-crop",
].map((name) => ({ name, caption: media[name].alt }));

const REELS = [
  { platform: "instagram", id: "DPZAkqKjOAU", poster: "quads-flags-crop" },
  { platform: "tiktok", id: "7528484990670081286", poster: "convoy-mountain" },
  { platform: "instagram", id: "DMQjvooNemp", poster: "quad-lake-overlook" },
  { platform: "tiktok", id: "7535068083363368197", poster: "rider-green-quad" },
  { platform: "instagram", id: "DJAHEvjNpMv", poster: "quad-gorge-blue-sky" },
  { platform: "tiktok", id: "7491083914488925445", poster: "rider-child-lakeside" },
];

const embedUrl = (r) =>
  r.platform === "instagram"
    ? `https://www.instagram.com/reel/${r.id}/embed/`
    : `https://www.tiktok.com/embed/v2/${r.id}`;

/** Click-to-load facade: no Instagram/TikTok scripts or cookies until the visitor asks. */
function Reel({ reel }) {
  const [live, setLive] = useState(false);
  const Icon = reel.platform === "instagram" ? InstagramIcon : TikTokIcon;
  const label = reel.platform === "instagram" ? "Instagram" : "TikTok";
  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-[24px] border border-cream/10 bg-ink-2">
      {live ? (
        <iframe
          src={embedUrl(reel)}
          title={`${label} reel from ${BUSINESS.instagramHandle}`}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          loading="lazy"
        />
      ) : (
        <button type="button" onClick={() => setLive(true)} className="group absolute inset-0 text-left" aria-label={`Play ${label} reel`}>
          <Picture name={reel.poster} alt="" sizes="(min-width:1024px) 22vw, 45vw" className="absolute inset-0" imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/30" />
          <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-xs font-semibold backdrop-blur wide">
            <Icon className="size-3.5" /> {label}
          </span>
          <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-ink transition-all duration-300 group-hover:scale-110 group-hover:bg-accent">
            <Play className="ml-0.5 size-6 fill-current" />
          </span>
          <span className="absolute inset-x-4 bottom-4 text-xs text-cream/60">Loads from {label}</span>
        </button>
      )}
    </div>
  );
}

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const close = useCallback(() => setIndex(null), []);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        parts={["From", "the", { text: "trail", serif: true }]}
        intro="Real rides, real riders, photographed on our routes around the Bovilla Reservoir."
        image="reservoir-gorge"
      />

      <section className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {PHOTOS.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 90} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group relative block w-full overflow-hidden rounded-[22px]"
                  aria-label={`Open photo: ${p.caption}`}
                >
                  <Picture name={p.name} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" imgClassName="h-auto w-full transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute inset-x-5 bottom-4 translate-y-2 text-left text-sm text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {p.caption}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SplitWords parts={["On", { text: "reel", serif: true }]} className="display text-[clamp(2.6rem,7vw,6rem)]" />
            <Reveal className="flex gap-3">
              <a href={BUSINESS.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-cream/20 px-5 text-sm font-semibold wide hover:border-cream hover:bg-cream hover:text-ink">
                <InstagramIcon className="size-4" /> Instagram
              </a>
              <a href={BUSINESS.tiktok} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-cream/20 px-5 text-sm font-semibold wide hover:border-cream hover:bg-cream hover:text-ink">
                <TikTokIcon className="size-4" /> TikTok
              </a>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-3 xl:grid-cols-6">
            {REELS.map((r, i) => (
              <Reveal key={r.id} delay={(i % 6) * 70}>
                <Reel reel={r} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Booking />
      <Lightbox items={PHOTOS} index={index} onChange={setIndex} onClose={close} />
    </>
  );
}
