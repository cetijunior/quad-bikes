import { useId, useMemo, useState } from "react";
import { useClientValue } from "./useScrollProgress.js";
import { ArrowUpRight, CheckCheck } from "lucide-react";
import { BUSINESS, RIDES, whatsappLink } from "../site.js";
import { WhatsAppIcon } from "./Icons.jsx";

const fmtDate = (iso) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

// Cached per page load so useSyncExternalStore sees a stable snapshot.
let today, clock;
const todayIso = () => {
  if (!today) {
    const now = new Date();
    today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }
  return today;
};
const nowTime = () => (clock ??= new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));

export function buildMessage({ name, ride, date, riders, note }) {
  const lines = ["Hi Moto Rent Bovilla! I'd like to book an ATV ride."];
  if (name.trim()) lines.push(`Name: ${name.trim()}`);
  lines.push(`Ride: ${ride}`);
  lines.push(`Date: ${date ? fmtDate(date) : "Flexible"}`);
  lines.push(`Riders: ${riders}`);
  if (note.trim()) lines.push(`Note: ${note.trim()}`);
  return lines.join("\n");
}

/**
 * Booking request that is composed here and sent through WhatsApp.
 * Nothing is stored or sent anywhere else.
 */
export default function InquiryForm({ defaultRide = RIDES[1].name, tone = "dark" }) {
  const id = useId();
  const [form, setForm] = useState({ name: "", ride: defaultRide, date: "", riders: 2, note: "" });
  // Client-only values (avoid pre-render/hydration mismatch).
  const minDate = useClientValue(todayIso, undefined);
  const time = useClientValue(nowTime, "");

  const message = useMemo(() => buildMessage(form), [form]);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const light = tone === "light";
  const field = `w-full rounded-xl border px-4 py-3.5 text-base outline-none transition-colors duration-300 ${
    light
      ? "border-ink/15 bg-white/60 text-ink placeholder:text-ink/40 focus:border-ink"
      : "border-cream/15 bg-cream/[0.04] text-cream placeholder:text-cream/35 focus:border-accent focus:bg-cream/[0.07]"
  }`;
  const label = `mb-2 block text-xs font-semibold uppercase tracking-[0.18em] wide ${light ? "text-ink/60" : "text-cream/55"}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
      <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-label="Booking request via WhatsApp">
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-name`} className={label}>Your name</label>
          <input id={`${id}-name`} className={field} value={form.name} onChange={set("name")} placeholder="First name" autoComplete="given-name" required />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className={label}>Ride</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[...RIDES.map((r) => r.name), "Not sure yet"].map((r) => {
              const active = form.ride === r;
              return (
                <label
                  key={r}
                  className={`cursor-pointer rounded-xl border px-3 py-3 text-center text-sm font-medium transition-all duration-300 ${
                    active
                      ? light
                        ? "border-ink bg-ink text-cream"
                        : "border-accent bg-accent text-ink"
                      : light
                        ? "border-ink/15 text-ink/70 hover:border-ink/40"
                        : "border-cream/15 text-cream/70 hover:border-cream/40"
                  }`}
                >
                  <input type="radio" name={`${id}-ride`} value={r} checked={active} onChange={set("ride")} className="sr-only" />
                  {r}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${id}-date`} className={label}>Date</label>
          <input id={`${id}-date`} type="date" min={minDate} className={`${field} ${light ? "" : "[color-scheme:dark]"}`} value={form.date} onChange={set("date")} />
        </div>
        <div>
          <label htmlFor={`${id}-riders`} className={label}>Riders</label>
          <div className={`flex items-center justify-between rounded-xl border ${light ? "border-ink/15" : "border-cream/15"}`}>
            <button type="button" className="size-13 text-xl" onClick={() => setForm((f) => ({ ...f, riders: Math.max(1, f.riders - 1) }))} aria-label="Fewer riders">−</button>
            <input
              id={`${id}-riders`}
              type="number"
              min="1"
              max="20"
              inputMode="numeric"
              className="w-12 bg-transparent text-center text-lg font-semibold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
              value={form.riders}
              onChange={(e) => setForm((f) => ({ ...f, riders: Math.min(20, Math.max(1, Number(e.target.value) || 1)) }))}
            />
            <button type="button" className="size-13 text-xl" onClick={() => setForm((f) => ({ ...f, riders: Math.min(20, f.riders + 1) }))} aria-label="More riders">+</button>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${id}-note`} className={label}>Anything else? <span className="normal-case tracking-normal opacity-60">(optional)</span></label>
          <textarea id={`${id}-note`} rows={3} className={`${field} resize-none`} value={form.note} onChange={set("note")} placeholder="Preferred time, kids riding, questions…" />
        </div>

        <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            className={`group inline-flex h-14 shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full pl-6 pr-7 font-semibold wide transition-colors duration-300 ${
              light ? "bg-ink text-cream hover:bg-accent hover:text-ink" : "bg-accent text-ink hover:bg-cream"
            }`}
          >
            <WhatsAppIcon /> Send on WhatsApp
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.4} />
          </button>
          <p className={`text-xs ${light ? "text-ink/55" : "text-cream/45"}`}>
            Opens WhatsApp with your message to {BUSINESS.phoneDisplay}. Nothing is stored on this site.
          </p>
        </div>
      </form>

      {/* Live WhatsApp preview */}
      <div aria-hidden="true" className="relative hidden overflow-hidden rounded-[28px] border border-cream/10 bg-[#0b141a] lg:block">
        <div className="flex items-center gap-3 border-b border-white/5 bg-[#1f2c34] px-5 py-4">
          <div className="grid size-10 place-items-center rounded-full bg-ink">
            <img src="/media/logo-mark-160.png" alt="" className="w-7" width="160" height="98" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-[#e9edef]">{BUSINESS.name}</div>
            <div className="text-xs text-[#8696a0]">usually replies quickly</div>
          </div>
        </div>
        <div
          className="flex min-h-[340px] flex-col justify-end p-5"
          style={{
            backgroundImage:
              "radial-gradient(rgb(255 255 255 / 0.035) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-4 pb-2 pt-3 text-[0.92rem] leading-relaxed text-[#e9edef] shadow-lg">
            <p className="whitespace-pre-line break-words">{message}</p>
            <div className="mt-1 flex items-center justify-end gap-1 text-[0.68rem] text-[#8fd3c2]">
              {time} <CheckCheck className="size-3.5 text-[#53bdeb]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
