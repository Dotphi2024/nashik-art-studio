"use client";

import { useState } from "react";
import {
  Play,
  Check,
  X,
  Landmark,
  Smile,
  Award,
  Archive,
  Calendar,
} from "lucide-react";
import {
  EVENT_TABS,
  FUN_FACTS,
  ASSETS,
  type EventTab,
} from "@/data/nashikArtData";
import Reveal from "./Reveal";

const FACT_ICONS: Record<string, React.ReactNode> = {
  exhibitions: <Landmark className="h-7 w-7 text-[#d94e34]" />,
  visitors: <Smile className="h-7 w-7 text-[#d94e34]" />,
  awards: <Award className="h-7 w-7 text-[#d94e34]" />,
  collections: <Archive className="h-7 w-7 text-[#d94e34]" />,
};

export default function EventsAndVideoSection() {
  const [activeTab, setActiveTab] = useState<EventTab["key"]>("current");
  const [videoOpen, setVideoOpen] = useState(false);

  const currentTab =
    EVENT_TABS.find((t) => t.key === activeTab) ?? EVENT_TABS[0];

  return (
    <>
      {/* Framed Events & Art Movement Split Card */}
      <section
        id="events"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-[#f9f5ec] w-full"
      >
        <Reveal className="max-w-7xl mx-auto bg-white border border-[#dfd5c2] shadow-xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Schedule Tabs & Foundation Pillars */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="flex flex-wrap items-center gap-2">
                {EVENT_TABS.map((tab) => {
                  const isActive = tab.key === activeTab;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#141e3c] text-[#f9f5ec] border-[#141e3c]"
                          : "bg-[#f9f5ec] text-[#464d5e] border-[#dfd5c2] hover:border-[#d94e34] hover:text-[#141e3c]"
                      }`}
                    >
                      {tab.number} {tab.label}
                    </button>
                  );
                })}
              </div>

              <div>
                <div className="inline-flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono text-[#d94e34]">04</span>
                  <span className="h-[1px] w-6 bg-[#dfd5c2]" />
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d94e34]">
                    Events
                  </span>
                </div>
                <h2 className="font-serif-display text-3xl sm:text-4xl text-[#141e3c] leading-snug">
                  Events &amp; Program Schedule
                </h2>
              </div>

              <p className="text-base font-medium text-[#b93b24] bg-[#efe7d6]/60 border-l-2 border-[#d94e34] px-4 py-3">
                {currentTab.label} Schedule: {currentTab.message}
              </p>

              <p className="text-sm text-[#464d5e]">
                Be a Part of Art movement, for the Artists by the Artists.
              </p>

              <div className="space-y-3 py-4 border-y border-[#dfd5c2]">
                {["Art Promotion", "Art Conservation", "Art Education"].map(
                  (label) => (
                    <div key={label} className="flex gap-3 items-center">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#141e3c] text-[#d94e34] shrink-0">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-[#6b7285] block leading-none">
                          Foundation Pillar
                        </span>
                        <span className="text-sm font-semibold text-[#141e3c]">
                          {label}
                        </span>
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <a
                  href="https://nashikartfoundation.com/demo/upcoming_events"
                  className="editorial-link inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#141e3c] hover:text-[#d94e34] transition-colors"
                >
                  <Calendar className="h-4 w-4 text-[#d94e34]" />
                  <span>View All Upcoming Events</span>
                </a>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVideoOpen(true)}
                    className="magnetic-btn border border-[#141e3c] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#141e3c] hover:bg-[#141e3c] hover:text-[#f9f5ec] cursor-pointer"
                  >
                    Watch Video
                  </button>
                  <a
                    href="https://nashikartfoundation.com/demo/membership"
                    className="magnetic-btn bg-[#d94e34] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#141e3c] hover:text-[#f9f5ec]"
                  >
                    Join Now
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Framed Video Showcase */}
            <div className="lg:col-span-5">
              <div className="bg-[#f9f5ec] border border-[#dfd5c2] shadow-2xl p-3 relative group">
                <div className="relative h-72 sm:h-88 w-full overflow-hidden bg-[#141e3c]">
                  <img
                    src={ASSETS.videoPoster}
                    alt="Nashik Art Foundation Movement"
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-[#0c1328]/40 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setVideoOpen(true)}
                      aria-label="Play foundation video"
                      className="magnetic-btn flex h-20 w-20 items-center justify-center rounded-full bg-[#d94e34] text-white shadow-2xl hover:bg-[#141e3c] hover:text-[#f9f5ec] cursor-pointer"
                    >
                      <Play className="h-8 w-8 fill-current ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Charcoal Editorial Stats Bar */}
      <section className="py-14 bg-[#141e3c] text-[#f9f5ec] border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {FUN_FACTS.map((fact, idx) => (
              <Reveal
                key={fact.id}
                delay={idx * 80}
                className="flex items-center gap-4 p-5 justify-center sm:justify-start"
              >
                <div className="shrink-0 flex h-14 w-14 items-center justify-center rounded-full bg-white/5 border border-white/10">
                  {FACT_ICONS[fact.id]}
                </div>
                <div>
                  <div className="font-serif-display text-3xl sm:text-4xl text-[#f9f5ec]">
                    {fact.count}
                    {fact.suffix ?? ""}
                  </div>
                  <div className="text-xs text-[#f9f5ec]/65 mt-0.5">
                    <span className="uppercase font-bold text-[#d94e34] tracking-wider block">
                      {fact.label}
                    </span>
                    {fact.sublabel}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1328]/90 p-4 backdrop-blur-sm"
          onClick={() => setVideoOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-4xl aspect-video bg-black shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
              className="absolute -top-11 right-0 text-[#f9f5ec] hover:text-[#d94e34] transition-colors cursor-pointer"
            >
              <X className="h-7 w-7" />
            </button>
            <iframe
              src={ASSETS.youtubeEmbedUrl}
              title="Nashik Art Foundation Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        </div>
      )}
    </>
  );
}
