import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { EVENT_TABS, FUN_FACTS } from "@/data/nashikArtData";

export default function FaqPage() {
  return (
    <PageShell
      eyebrow="FAQ"
      title="Frequently Asked Questions"
      subtitle="Key details about Nashik Art Foundation, exhibitions, and visiting hours."
    >
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-6">
        <Reveal className="bg-white border border-[#dfd5c2] p-6 sm:p-8 space-y-2">
          <h2 className="font-serif-display text-xl text-[#12182b]">
            What are Nashik Art Foundation&apos;s core focus areas?
          </h2>
          <p className="text-sm text-[#464d5e] leading-relaxed">
            Art Promotion, Art Conservation, and Art Education — for the Artists,
            by the Artists.
          </p>
        </Reveal>

        <Reveal delay={80} className="bg-white border border-[#dfd5c2] p-6 sm:p-8 space-y-2">
          <h2 className="font-serif-display text-xl text-[#12182b]">
            What is the current event schedule status?
          </h2>
          <p className="text-sm text-[#464d5e] leading-relaxed">
            {EVENT_TABS[0].message}
          </p>
        </Reveal>

        <Reveal delay={160} className="bg-white border border-[#dfd5c2] p-6 sm:p-8 space-y-2">
          <h2 className="font-serif-display text-xl text-[#12182b]">
            What are the foundation&apos;s visiting hours and contact details?
          </h2>
          <p className="text-sm text-[#464d5e] leading-relaxed">
            Week Days: 09.00 AM-06.00 PM (Sunday: Closed). Located at Rock St 12,
            Nashik City, India, CF24 3DG. Phone: +91-9420695268 &bull; Email:
            info@nashikartfoundation.com.
          </p>
        </Reveal>

        <Reveal delay={240} className="bg-[#141e3c] text-[#f9f5ec] p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {FUN_FACTS.map((fact) => (
            <div key={fact.id}>
              <div className="font-serif-display text-2xl text-[#d94e34]">
                {fact.count}
                {fact.suffix ?? ""}
              </div>
              <div className="text-xs uppercase tracking-wider font-bold">
                {fact.label}
              </div>
              <div className="text-[11px] text-[#f9f5ec]/70">
                {fact.sublabel}
              </div>
            </div>
          ))}
        </Reveal>
      </section>
    </PageShell>
  );
}
