import { Link } from "react-router";

export default function Logo({ className = "" }) {
  return (
    <Link to="/" className={`group flex items-center gap-3 ${className}`} aria-label="Moto Rent Bovilla, home">
      <picture>
        <source type="image/webp" srcSet="/media/logo-mark-160.webp" />
        <img
          src="/media/logo-mark-160.png"
          alt=""
          width="160"
          height="98"
          className="h-7 w-auto transition-transform duration-500 group-hover:-translate-x-0.5 group-hover:-rotate-6 md:h-8"
        />
      </picture>
      <span className="leading-none">
        <span className="block text-[0.6rem] font-semibold tracking-[0.32em] text-cream/60 wide">MOTO RENT</span>
        <span className="block text-lg font-extrabold tracking-[0.18em] text-cream [font-stretch:125%]">BOVILLA</span>
      </span>
    </Link>
  );
}
