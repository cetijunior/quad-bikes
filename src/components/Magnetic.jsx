import { useRef } from "react";

/**
 * Wraps a CTA so it drifts toward the cursor and springs back.
 * Pure DOM transforms in rAF: no React re-renders while moving.
 */
export default function Magnetic({ strength = 0.32, className = "", children }) {
  const ref = useRef(null);
  const state = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 });

  const tick = () => {
    const s = state.current;
    s.x += (s.tx - s.x) * 0.18;
    s.y += (s.ty - s.y) * 0.18;
    if (ref.current) ref.current.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
    if (Math.abs(s.tx - s.x) > 0.1 || Math.abs(s.ty - s.y) > 0.1) s.raf = requestAnimationFrame(tick);
    else s.raf = 0;
  };
  const kick = () => {
    if (!state.current.raf) state.current.raf = requestAnimationFrame(tick);
  };

  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    state.current.tx = (e.clientX - r.left - r.width / 2) * strength;
    state.current.ty = (e.clientY - r.top - r.height / 2) * strength;
    kick();
  };
  const onPointerLeave = () => {
    state.current.tx = 0;
    state.current.ty = 0;
    kick();
  };

  return (
    <span
      ref={ref}
      className={`inline-block will-change-transform ${className}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </span>
  );
}
