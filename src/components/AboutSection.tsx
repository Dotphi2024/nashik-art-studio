import { ArrowUpRight, Sparkles } from "lucide-react";
import { ASSETS } from "@/data/nashikArtData";
import Reveal from "./Reveal";

const PILLARS = [
  "Art Promotion",
  "Art Conservation",
  "Art Education",
  "246 Exhibitions Held",
  "93k+ Annual Visitors",
  "15k+ Art & Design Collections",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#f9f5ec] w-full overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        {/* Left Asymmetrical Masked Artwork Composition */}
        <Reveal direction="right" className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg pb-14 sm:pb-16">
            {/* Decorative Arch Frame */}
            <div className="relative w-4/5 overflow-hidden rounded-t-[160px] sm:rounded-t-[200px] border border-[#dfd5c2] bg-[#efe7d6] p-2.5 shadow-xl">
              <img
                src={ASSETS.aboutImage1}
                alt="Nashik Art Foundation Exhibition"
                className="w-full h-80 sm:h-[420px] object-cover rounded-t-[150px] sm:rounded-t-[190px] grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
              />
            </div>

            {/* Overlapping Secondary Artwork */}
            <div className="absolute right-0 bottom-0 w-3/5 bg-white p-2.5 shadow-2xl border border-[#dfd5c2]">
              <img
                src={ASSETS.aboutImage2}
                alt="Nashik Art Foundation Collection"
                className="w-full h-52 sm:h-64 object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* Charcoal Heritage Plaque */}
            <div className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6 bg-[#141e3c] text-[#f9f5ec] px-6 py-4 shadow-2xl border-l-4 border-[#d94e34]">
              <div className="flex items-baseline gap-1">
                <span className="font-serif-display text-3xl text-[#d94e34]">
                  E
                </span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#f9f5ec]/75">
                  stablished
                </span>
              </div>
              <div className="font-serif-display text-2xl tracking-wide text-[#f9f5ec]">
                1956
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Editorial Narrative */}
        <Reveal direction="left" delay={120} className="lg:col-span-6 space-y-6">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="text-xs font-mono text-[#d94e34]">01</span>
              <span className="h-[1px] w-6 bg-[#dfd5c2]" />
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d94e34]">
                About Us
              </p>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl text-[#141e3c] leading-[1.12]">
              Nashik Art Foundation
            </h2>
            <h3 className="mt-4 text-lg sm:text-xl font-medium text-[#464d5e]">
              The World&apos;s Leading Museum of Histrory &amp; Culture.
            </h3>
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#464d5e]">
            <p>
              Egypt is the world&rsquo;s leading museum of history &amp;
              culture, housing a permanent collection of over 2.3 million
              objects that span over 5,000 years of human creativity.
            </p>
            <p>
              Desires to obtain pain of itself, because it is pain, but because
              occasionally circumstances occur some great pleasure.
            </p>
          </div>

          {/* Editorial Pillar Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {PILLARS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 px-4 py-3 bg-[#efe7d6]/65 border border-[#dfd5c2] text-xs font-semibold uppercase tracking-wider text-[#141e3c]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#d94e34] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-3">
            <a
              href="https://nashikartfoundation.com/demo/about-us"
              className="magnetic-btn inline-flex items-center gap-2.5 bg-[#d94e34] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-[#141e3c] hover:text-[#f9f5ec]"
            >
              <span>MORE DETAILS</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
