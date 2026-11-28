import { useEffect, useState } from "react";
import { whatsappLink } from "../site.js";
import { WhatsAppIcon } from "./Icons.jsx";

/** Floating WhatsApp button, shown once the visitor scrolls past the first screen. */
export default function WhatsAppFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`group fixed bottom-5 right-5 z-40 flex items-center gap-0 rounded-full bg-accent p-4 text-ink shadow-[0_12px_40px_-8px_rgb(31_176_238/0.65)] transition-all duration-500 hover:gap-3 hover:pr-6 md:bottom-8 md:right-8 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      tabIndex={show ? 0 : -1}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-accent/40 [animation-duration:2.6s]" />
      <WhatsAppIcon className="size-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold wide transition-[max-width] duration-500 group-hover:max-w-40">
        Book a ride
      </span>
    </a>
  );
}
