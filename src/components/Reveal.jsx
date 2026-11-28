import { revealRef } from "./reveal.js";

/** Rises and un-blurs into view. `delay` in ms staggers siblings. */
export default function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...rest }) {
  return (
    <Tag ref={revealRef} className={`reveal ${className}`} style={{ "--delay": `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/** Clip-path image reveal wrapper. */
export function ImageReveal({ className = "", children, ...rest }) {
  return (
    <div ref={revealRef} className={`img-reveal overflow-hidden ${className}`} {...rest}>
      {children}
    </div>
  );
}
