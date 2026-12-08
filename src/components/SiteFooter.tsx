"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Phone, Mail, MapPin } from "lucide-react";
import { ASSETS, FOOTER_LINKS, GENRES } from "@/data/nashikArtData";

export default function SiteFooter() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="relative py-12 border-t border-[#d94e34]/20 font-sans overflow-hidden bg-[#0c1328] text-[#f9f5ec]">
        {/* Background Image & Dark Overlay */}
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
          <img
            src={ASSETS.videoPoster}
            alt="Art gallery background"
            className="w-full h-full object-cover filter blur-[0.5px]"
          />
          <div className="absolute inset-0 bg-[#0c1328]/85 pointer-events-none" />
        </div>

        {/* Upper Footer Brand & Badge */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-8 border-b pb-8 relative z-10 border-white/10">
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
            <Link href="/" className="group flex items-center gap-3">
              <img
                src={ASSETS.logo}
                alt="Nashik Art Foundation"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
              <h2 className="font-serif-logo text-2xl md:text-3xl font-extrabold tracking-wider group-hover:text-[#d94e34] transition-colors text-[#f9f5ec]">
                Nashik Art Foundation
              </h2>
            </Link>
            <p className="text-xs uppercase tracking-widest text-[#d94e34] font-bold">
              Art Promotion &bull; Art Conservation &bull; Art Education
            </p>
          </div>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            <div className="shrink-0 flex items-center gap-4 bg-[#141e3c]/90 border border-[#d94e34]/30 px-5 py-3 backdrop-blur-md shadow-sm">
              <div className="w-11 h-11 bg-[#d94e34] border border-[#b93b24] flex flex-col items-center justify-center text-[#0c1328] font-black">
                <span className="text-[10px] leading-none">1956</span>
                <span className="text-[8px] leading-none uppercase">Est.</span>
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase font-bold text-[#d94e34] tracking-widest leading-none">
                  Heritage Foundation
                </p>
                <p className="text-xs text-white/95 font-bold tracking-wider mt-1">
                  For the Artists, By the Artists
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              title="Scroll to top of page"
              className="bg-[#d94e34] hover:bg-[#141e3c] text-white hover:text-[#f9f5ec] border border-[#d94e34] hover:border-white/25 px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm flex items-center gap-2 group cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>

        {/* 4-Column Architectural Grid */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10 relative z-10">
          {/* Column 1: Legacy */}
          <div className="flex flex-col gap-5 text-left">
            <h3 className="text-xs font-bold tracking-widest uppercase border-l-2 border-[#d94e34] pl-3 text-[#f9f5ec]">
              Foundation Legacy
            </h3>
            <p className="text-sm leading-relaxed text-zinc-300/90">
              Nashik Art Foundation is dedicated to Art Promotion, Art
              Conservation, and Art Education — celebrating creativity and
              cultural heritage.
            </p>
            <div className="pt-4 border-t flex flex-col gap-2 border-white/10">
              <div className="flex justify-between items-center bg-[#141e3c]/85 border border-white/5 p-2.5 text-[11px] font-semibold tracking-wider text-zinc-300">
                <span>ESTABLISHED:</span>
                <span className="font-mono text-[#d94e34] font-bold">1956</span>
              </div>
              <div className="flex justify-between items-center bg-[#141e3c]/85 border border-white/5 p-2.5 text-[11px] font-semibold tracking-wider text-zinc-300">
                <span>COLLECTIONS:</span>
                <span className="font-mono text-[#d94e34] font-bold">
                  15K+ ARTWORKS
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Art Genres */}
          <div className="flex flex-col gap-5 text-left">
            <h3 className="text-xs font-bold tracking-widest uppercase border-l-2 border-[#d94e34] pl-3 text-[#f9f5ec]">
              <a
                href="#collections"
                className="hover:text-[#d94e34] transition-colors"
              >
                Art Genres
              </a>
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-zinc-200">
              {GENRES.slice(0, 4).map((genre) => (
                <li
                  key={genre.id}
                  className="bg-[#141e3c]/80 border border-white/5 p-2.5 hover:border-[#d94e34]/50 transition-colors"
                >
                  <a href={genre.href} className="block">
                    <span className="font-bold text-[#d94e34] text-xs block">
                      {genre.title}
                    </span>
                    <span className="text-[11px] text-zinc-300 opacity-85 font-medium">
                      Explore The Collection
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Directory & Contact */}
          <div className="flex flex-col gap-5 text-left">
            <h3 className="text-xs font-bold tracking-widest uppercase border-l-2 border-[#d94e34] pl-3 text-[#f9f5ec]">
              Directory &amp; Helpline
            </h3>
            <div className="flex flex-col gap-4 text-sm text-zinc-300">
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 bg-[#141e3c] border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#d94e34]" />
                </div>
                <div className="text-xs leading-normal space-y-0.5">
                  <span className="block font-semibold">
                    Phone:{" "}
                    <a
                      href="tel:+919420695268"
                      className="hover:text-[#d94e34] transition-colors"
                    >
                      +91-9420695268
                    </a>
                  </span>
                  <span className="block text-[11px] opacity-80">
                    Mon - Sat: 09.00 AM - 06.00 PM
                  </span>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 bg-[#141e3c] border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#d94e34]" />
                </div>
                <a
                  href="mailto:info@nashikartfoundation.com"
                  className="text-xs hover:text-[#d94e34] transition-colors pt-1.5 block font-semibold break-all"
                >
                  info@nashikartfoundation.com
                </a>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 bg-[#141e3c] border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#d94e34]" />
                </div>
                <p className="text-xs leading-relaxed opacity-95">
                  Rock St 12, Nashik City, India, CF24 3DG
                </p>
              </div>
            </div>
          </div>

          {/* Column 4: Sitemap Navigation */}
          <div className="flex flex-col gap-5 text-left">
            <h3 className="text-xs font-bold tracking-widest uppercase border-l-2 border-[#d94e34] pl-3 text-[#f9f5ec]">
              Sitemap Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs font-semibold text-zinc-300">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 hover:text-[#d94e34] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Social Bar */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t flex flex-col md:flex-row items-center justify-between text-xs gap-4 text-center md:text-left relative z-10 border-white/10 text-zinc-400">
          <div>
            &copy; 2019 Nashik art foundation. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#d94e34] hover:text-white transition-colors cursor-pointer uppercase tracking-wider"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <span>|</span>
            <a href="#privacy" className="hover:text-[#d94e34] transition-colors">
              Privacy Policy
            </a>
            <span>|</span>
            <a href="#terms" className="hover:text-[#d94e34] transition-colors">
              Terms of Use
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-white/70 hover:text-[#d94e34] transition-colors"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="text-white/70 hover:text-[#d94e34] transition-colors"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-white/70 hover:text-[#d94e34] transition-colors"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="text-white/70 hover:text-[#d94e34] transition-colors"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center bg-[#d94e34] text-white border-2 border-[#d94e34] shadow-2xl hover:bg-[#141e3c] hover:text-[#f9f5ec] hover:border-[#f9f5ec]/30 transition-colors cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
}
