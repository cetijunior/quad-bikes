import { revealRef } from "./reveal.js";

/**
 * Headline whose words slide up out of a mask, staggered.
 * `parts` is an array of strings or { text, serif: true } / { text, className }.
 * Use "\n" as its own part to force a line break.
 */
export default function SplitWords({ as: Tag = "h2", parts, className = "", delay = 0, ...rest }) {
  let i = 0;
  const label = parts.map((p) => (typeof p === "string" ? p : p.text)).join(" ").replace(/\s*\n\s*/g, " ");
  return (
    <Tag ref={revealRef} className={`words ${className}`} style={{ "--delay": `${delay}ms` }} aria-label={label} {...rest}>
      {parts.map((part, pi) => {
        if (part === "\n") return <br key={`br${pi}`} />;
        const { text, serif, className: cls = "" } = typeof part === "string" ? { text: part } : part;
        return text.split(" ").filter(Boolean).map((word, wi) => (
          <span className="w" key={`${pi}-${wi}`} aria-hidden="true">
            <span style={{ "--i": i++ }} className={`${serif ? "serif-accent" : ""} ${cls}`}>
              {word}
            </span>
            {" "}
          </span>
        ));
      })}
    </Tag>
  );
}
