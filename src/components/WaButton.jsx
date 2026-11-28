import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "../site.js";
import { WhatsAppIcon } from "./Icons.jsx";
import Magnetic from "./Magnetic.jsx";

const VARIANTS = {
  accent:
    "bg-accent text-ink hover:bg-cream shadow-[0_10px_40px_-10px_rgb(31_176_238/0.7)] hover:shadow-[0_10px_40px_-10px_rgb(242_239_230/0.5)]",
  light: "bg-cream text-ink hover:bg-accent",
  ghost: "border border-cream/25 text-cream hover:border-cream hover:bg-cream hover:text-ink",
  dark: "bg-ink text-cream hover:bg-accent hover:text-ink",
};

/** Primary call to action: opens WhatsApp with a prefilled message. */
export default function WaButton({
  message,
  children = "Book on WhatsApp",
  variant = "accent",
  size = "lg",
  magnetic = true,
  icon = "whatsapp",
  className = "",
}) {
  const pad = size === "lg" ? "h-14 pl-6 pr-7 text-[0.95rem]" : "h-11 pl-4 pr-5 text-sm";
  const link = (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3 rounded-full font-semibold wide transition-[background-color,color,border-color,box-shadow] duration-300 ${pad} ${VARIANTS[variant]} ${className}`}
    >
      {icon === "whatsapp" ? (
        <WhatsAppIcon className={size === "lg" ? "size-5" : "size-4"} />
      ) : null}
      <span>{children}</span>
      <ArrowUpRight
        className={`${size === "lg" ? "size-4" : "size-3.5"} -mr-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
        strokeWidth={2.4}
      />
    </a>
  );
  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
