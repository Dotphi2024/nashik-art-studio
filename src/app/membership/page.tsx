import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { Check, ArrowUpRight } from "lucide-react";
import { ASSETS } from "@/data/nashikArtData";

export default function MembershipPage() {
  return (
    <PageShell
      eyebrow="Membership"
      title="Join the Art Movement"
      subtitle="Be a Part of Art movement, for the Artists by the Artists."
    >
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d94e34]">
              Nashik Art Foundation
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#12182b]">
              For the Artists, By the Artists
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#464d5e]">
              Egypt is the world&rsquo;s leading museum of history &amp;
              culture, housing a permanent collection of over 2.3 million
              objects that span over 5,000 years of human creativity.
            </p>

            <div className="space-y-3 py-4 border-y border-[#dfd5c2]">
              {["Art Promotion", "Art Conservation", "Art Education"].map(
                (pillar) => (
                  <div key={pillar} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#141e3c] text-[#d94e34]">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-base font-semibold text-[#12182b]">
                      {pillar}
                    </span>
                  </div>
                )
              )}
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="https://nashikartfoundation.com/demo/membership"
                className="magnetic-btn inline-flex items-center gap-2 bg-[#d94e34] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-[#141e3c] hover:text-[#f9f5ec]"
              >
                <span>Join Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://nashikartfoundation.com/demo/contact"
                className="magnetic-btn inline-flex items-center gap-2 border border-[#141e3c] px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#141e3c] hover:bg-[#141e3c] hover:text-[#f9f5ec]"
              >
                <span>Get Consultation</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="bg-white border border-[#dfd5c2] p-3 shadow-xl">
              <img
                src={ASSETS.videoPoster}
                alt="Nashik Art Foundation Membership"
                className="w-full h-80 object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
