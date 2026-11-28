// One shared IntersectionObserver that adds `.is-in` once an element scrolls into view.
let observer;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  return observer;
}

/** Ref callback: `<div ref={revealRef} className="reveal">` */
export function revealRef(el) {
  if (!el || typeof window === "undefined") return;
  if (!("IntersectionObserver" in window)) {
    el.classList.add("is-in");
    return;
  }
  const o = getObserver();
  o.observe(el);
  return () => o.unobserve(el);
}
