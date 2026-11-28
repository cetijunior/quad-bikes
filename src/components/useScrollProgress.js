import { useEffect, useSyncExternalStore } from "react";

/**
 * Calls `onProgress(p, rect)` on every animation frame while scrolling, where p
 * goes 0 → 1 as the element travels through the viewport.
 *   mode "through": 0 when its top hits the viewport bottom, 1 when its bottom leaves the top.
 *   mode "pin":     0 when its top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
 */
export default function useScrollProgress(ref, onProgress, mode = "through") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p =
        mode === "pin"
          ? -r.top / Math.max(1, r.height - vh)
          : (vh - r.top) / (r.height + vh);
      onProgress(Math.min(1, Math.max(0, p)), r);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, mode]);
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const RM_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb) => {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Reduced-motion preference as state; `false` during pre-render. */
export function useReducedMotion() {
  return useSyncExternalStore(subscribeRM, prefersReducedMotion, () => false);
}

const noopSubscribe = () => () => {};
/** A value that only exists in the browser (e.g. today's date); `serverValue` during pre-render/hydration. */
export function useClientValue(getValue, serverValue) {
  return useSyncExternalStore(noopSubscribe, getValue, () => serverValue);
}
