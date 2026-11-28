import { Link } from "react-router";
import Reveal from "../components/Reveal.jsx";
import { BUSINESS, whatsappLink } from "../site.js";

const UPDATED = "28 November 2026";

function LegalPage({ title, intro, sections }) {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-3xl px-5 pb-28 pt-40 md:px-10 md:pt-48">
        <Reveal as="p" className="eyebrow mb-6 text-cream/45">{BUSINESS.name}</Reveal>
        <Reveal as="h1" className="display text-[clamp(2.6rem,7vw,5rem)]">{title}</Reveal>
        <Reveal as="p" delay={100} className="mt-8 text-lg leading-relaxed text-cream/70">{intro}</Reveal>
        <div className="mt-14 divide-y divide-cream/10 border-y border-cream/10">
          {sections.map(([h, body], i) => (
            <Reveal key={h} delay={i * 50} className="grid gap-3 py-8 md:grid-cols-[3rem_1fr]">
              <span className="font-serif text-xl italic text-cream/35">0{i + 1}</span>
              <div>
                <h2 className="text-xl font-semibold wide">{h}</h2>
                <div className="mt-3 leading-relaxed text-cream/65">{body}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-sm text-cream/40">Last updated: {UPDATED}</p>
      </div>
    </section>
  );
}

const waLink = (
  <a href={whatsappLink("Hi Moto Rent Bovilla, I have a question about my data.")} target="_blank" rel="noopener noreferrer" className="text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-accent">
    WhatsApp ({BUSINESS.phoneDisplay})
  </a>
);

export function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      intro={`At ${BUSINESS.name} we respect your privacy and are committed to protecting the personal data you share with us.`}
      sections={[
        ["Information we collect", "Your name, phone number and any details you choose to include when you message us on WhatsApp to ask a question or book a ride. The booking form on this website does not store or send anything itself; it only prepares a WhatsApp message that you send."],
        ["How we use it", "Only to manage bookings, answer your questions and improve your experience. We never sell your data or share it without your consent."],
        ["Third-party content", "Maps, Instagram and TikTok content on this site only loads when you choose to open it, and is then subject to those services' own privacy policies. WhatsApp messages are handled under WhatsApp's terms."],
        ["Your rights", "You can ask to see, correct or delete the personal data we hold about you at any time."],
        ["Contact", <>For privacy questions, contact us on {waLink}.</>],
      ]}
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      title="Terms & conditions"
      intro={`These terms govern the use of the services of ${BUSINESS.name}. By making a booking, you accept them.`}
      sections={[
        ["Booking & confirmation", <>All bookings are subject to availability and are confirmed with you on WhatsApp. Booking in advance is required. See <Link to="/tours" className="text-cream underline decoration-cream/30 underline-offset-4">tours & prices</Link>.</>],
        ["Payment", "Payment is made in cash on arrival, unless arranged otherwise in advance. No deposit is required. Prices may vary by tour type and duration."],
        ["Cancellations", "Please let us know at least 24 hours before your tour if you need to cancel. Late cancellations may incur fees."],
        ["Age requirements", "Kids aged 7–14 must ride with an adult. Teens aged 15–17 need a guardian's signature. Adults aged 18+ may ride solo."],
        ["Safety & liability", `All participants must follow the safety instructions provided by the guide. ${BUSINESS.name} is not responsible for injuries resulting from reckless behaviour.`],
        ["Weather", "Tours may be rescheduled or cancelled due to extreme weather for your safety. We will notify you in advance."],
      ]}
    />
  );
}
