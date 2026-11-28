import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Picture from "./Picture.jsx";

/** Native <dialog> lightbox: arrows / swipe to move, Esc or backdrop to close. */
export default function Lightbox({ items, index, onChange, onClose }) {
  const ref = useRef(null);
  const touch = useRef(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") onChange((index + 1) % items.length);
      if (e.key === "ArrowLeft") onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, items.length, onChange]);

  const item = open ? items[index] : null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) onChange((index + (dx < 0 ? 1 : -1) + items.length) % items.length);
        touch.current = null;
      }}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 text-cream backdrop:bg-ink/95 backdrop:backdrop-blur-sm"
      aria-label="Photo viewer"
    >
      {item && (
        <div className="pointer-events-none flex h-full w-full flex-col items-center justify-center gap-4 p-4 md:p-10">
          <Picture
            key={item.name}
            name={item.name}
            sizes="100vw"
            priority
            className="pointer-events-auto flex max-h-[82dvh] max-w-full"
            imgClassName="max-h-[82dvh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
          />
          <p className="pointer-events-auto max-w-xl text-center text-sm text-cream/65">
            <span className="mr-3 text-cream/40 tabular-nums">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
            {item.caption}
          </p>
        </div>
      )}
      <button type="button" onClick={onClose} className="fixed right-4 top-4 grid size-12 place-items-center rounded-full bg-cream/10 backdrop-blur hover:bg-cream hover:text-ink" aria-label="Close">
        <X className="size-5" />
      </button>
      <button type="button" onClick={() => onChange((index - 1 + items.length) % items.length)} className="fixed left-4 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 backdrop-blur hover:bg-cream hover:text-ink md:grid" aria-label="Previous photo">
        <ChevronLeft className="size-5" />
      </button>
      <button type="button" onClick={() => onChange((index + 1) % items.length)} className="fixed right-4 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 backdrop-blur hover:bg-cream hover:text-ink md:grid" aria-label="Next photo">
        <ChevronRight className="size-5" />
      </button>
    </dialog>
  );
}
