"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/nashikArtData";

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      setScrollY(Math.min(window.scrollY, 500));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[activeIndex];
  const nextSlide = HERO_SLIDES[(activeIndex + 1) % HERO_SLIDES.length];

  return (
    <section className="group/hero relative min-h-[580px] sm:min-h-[650px] lg:min-h-[720px] w-full overflow-hidden bg-[#0c1328] flex items-center">
      {/* Parallax Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center grayscale group-hover/hero:grayscale-0 transition-all duration-700 will-change-transform"
        style={{
          backgroundImage: `url(${slide.image})`,
          transform: `translate3d(0, ${scrollY * 0.22}px, 0) scale(1.06)`,
        }}
      />
      {/* Artistic Color-Wash Reveal for B&W / Monochrome Hero Photos on Hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#141e3c]/65 via-[#d94e34]/45 to-[#d49b35]/50 mix-blend-color opacity-0 group-hover/hero:opacity-100 transition-opacity duration-700 pointer-events-none" />
      {/* Editorial Charcoal Gradient Scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c1328]/90 via-[#0c1328]/65 to-[#0c1328]/35 transition-opacity duration-700 group-hover/hero:opacity-80" />

      {/* Main Asymmetrical Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Expressive Typography */}
          <div className="lg:col-span-8 space-y-6 text-left text-[#f9f5ec]">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#d94e34]" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-[#d94e34]">
                {slide.tagLine}
              </span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.08] tracking-tight">
              {slide.title}
            </h1>

            <p className="text-sm sm:text-base tracking-[0.08em] text-[#f9f5ec]/80 max-w-2xl leading-relaxed">
              {slide.text}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href={slide.ctaHref}
                className="magnetic-btn inline-flex items-center gap-2 bg-[#d94e34] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-xl hover:bg-[#141e3c] hover:text-[#f9f5ec]"
              >
                <span>Find Out More</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#collections"
                className="magnetic-btn inline-flex items-center gap-2 border border-[#f9f5ec]/30 bg-white/5 backdrop-blur-xs px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#f9f5ec] hover:border-[#d94e34] hover:text-[#d94e34]"
              >
                <span>Explore Collections</span>
              </a>
            </div>
          </div>

          {/* Right Overlapping Masked Preview Card (Desktop) */}
          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <button
              type="button"
              onClick={handleNext}
              aria-label="Preview next exhibition slide"
              className="group relative w-72 bg-[#141e3c] p-3 border border-white/15 shadow-2xl text-left cursor-pointer transition-transform duration-500 hover:-translate-y-1.5"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={nextSlide.image}
                  alt={nextSlide.title}
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#d94e34]/55 via-[#d49b35]/40 to-[#141e3c]/45 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1328]/80 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 bg-[#141e3c]/85 px-2.5 py-1 text-[10px] font-mono tracking-widest text-[#d94e34] border border-white/10">
                  0{activeIndex + 1} / 0{HERO_SLIDES.length}
                </span>
              </div>
              <div className="pt-3 pb-1 px-1 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#d94e34] block">
                    Up Next
                  </span>
                  <span className="font-serif-display text-sm text-[#f9f5ec] line-clamp-1">
                    {nextSlide.tagLine}
                  </span>
                </div>
                <ChevronRight className="h-4 w-4 text-[#d94e34] group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Slider Navigation */}
      <div className="absolute inset-x-0 bottom-6 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button
          type="button"
          onClick={handlePrev}
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f9f5ec]/75 hover:text-[#d94e34] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Prev</span>
        </button>

        <div className="flex items-center gap-2.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-8 bg-[#d94e34]"
                  : "w-2 bg-[#f9f5ec]/40 hover:bg-[#f9f5ec]/70"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f9f5ec]/75 hover:text-[#d94e34] transition-colors cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
