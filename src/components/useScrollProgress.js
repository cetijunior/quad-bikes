import { useEffect, useRef, useSyncExternalStore } from "react";

/* ------------------------------------------------------------------------
 * One shared scroll loop for the whole site.
 *
 * Every scroll-linked effect subscribes here instead of adding its own
 * listener. Per frame we only read window.scrollY / innerHeight (no
 * getBoundingClientRect, so no forced layout); element positions are cached
 * and re-measured only when something resizes.
 * ---------------------------------------------------------------------- */
const subs = new Set();
let raf = 0;
let started = false;

function frame() {
  raf = 0;
  const y = window.scrollY;
  const vh = window.innerHeight;
  for (const fn of subs) fn(y, vh);
}
function schedule() {
  if (!raf) raf = requestAnimationFrame(frame);
}

/** Subscribe to (scrollY, viewportHeight) once per animation frame while scrolling. */
export function onScrollFrame(fn) {
  if (!started && typeof window !== "undefined") {
    started = true;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  subs.add(fn);
  schedule();
  return () => subs.delete(fn);
}

/**
 * Calls `onProgress(p)` when the element's scroll progress changes, where p goes 0 → 1.
 *   mode "through": 0 when its top hits the viewport bottom, 1 when its bottom leaves the top.
 *   mode "pin":     0 when its top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
 * Pass `enabled: false` to skip the work entirely (e.g. on touch devices).
 */
export default function useScrollProgress(ref, onProgress, mode = "through", enabled = true) {
  const cb = useRef(onProgress);
  useEffect(() => {
    cb.current = onProgress;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const geo = { top: 0, h: 1 };
    let last = -1;

    const measure = () => {
      const r = el.getBoundingClientRect();
      geo.top = r.top + window.scrollY;
      geo.h = r.height;
      last = -1; // force the next frame to re-apply
      schedule();
    };
    measure();
    // Anything above us changing height (fonts, images) moves our offset: re-measure.
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(document.body);

    const off = onScrollFrame((y, vh) => {
      const raw = mode === "pin" ? (y - geo.top) / Math.max(1, geo.h - vh) : (y + vh - geo.top) / (geo.h + vh);
      const p = raw < 0 ? 0 : raw > 1 ? 1 : raw;
      if (Math.abs(p - last) < 0.0005) return; // off-screen or unchanged: no DOM writes
      last = p;
      cb.current(p);
    });
    return () => {
      off();
      ro.disconnect();
    };
  }, [ref, mode, enabled]);
}

/* ------------------------------------------------------------ media queries */
const mq = (query) => {
  const subscribe = (cb) => {
    const m = window.matchMedia(query);
    m.addEventListener("change", cb);
    return () => m.removeEventListener("change", cb);
  };
  const get = () => window.matchMedia(query).matches;
  return { subscribe, get };
};

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
/** Desktop with a mouse/trackpad and motion allowed: where pinned / parallax effects run. Mirrors the `pin:` CSS variant. */
export const RICH_MOTION = "(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION).matches;

const reduced = mq(REDUCED_MOTION);
const rich = mq(RICH_MOTION);

/** Reduced-motion preference as state; `false` during pre-render. */
export function useReducedMotion() {
  return useSyncExternalStore(reduced.subscribe, reduced.get, () => false);
}

/** True on desktop pointer devices with motion allowed; `false` during pre-render. */
export function useRichMotion() {
  return useSyncExternalStore(rich.subscribe, rich.get, () => false);
}

/** Whether the browser runs scroll-driven CSS animations (compositor-synced). */
export const supportsScrollTimeline = () =>
  typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");

const noopSubscribe = () => () => {};
/** A value that only exists in the browser (e.g. today's date); `serverValue` during pre-render/hydration. */
export function useClientValue(getValue, serverValue) {
  return useSyncExternalStore(noopSubscribe, getValue, () => serverValue);
}
