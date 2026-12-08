"use client";

import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CollectionsSection from "@/components/CollectionsSection";
import AuthModals, { type AuthModalType } from "@/components/AuthModals";
import SideDrawer from "@/components/SideDrawer";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { HERO_SLIDES, type ArtworkItem } from "@/data/nashikArtData";

export default function GalleryPage() {
  const [authModal, setAuthModal] = useState<AuthModalType>(null);
  const [sideDrawerOpen, setSideDrawerOpen] = useState(false);
  const [cartItems, setCartItems] = useState<ArtworkItem[]>([]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f5ec] text-[#12182b]">
      <SiteHeader
        cartCount={cartItems.length}
        onOpenAuthModal={setAuthModal}
        onOpenSideDrawer={() => setSideDrawerOpen(true)}
      />

      <section className="group/banner relative bg-[#0c1328] text-[#f9f5ec] py-16 sm:py-22 px-4 sm:px-6 lg:px-8 border-b-2 border-[#d94e34] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-75 grayscale group-hover/banner:grayscale-0 group-hover/banner:scale-105 transition-all duration-700"
          style={{ backgroundImage: `url(${HERO_SLIDES[3].image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#141e3c]/65 via-[#d94e34]/45 to-[#d49b35]/50 mix-blend-color opacity-0 group-hover/banner:opacity-100 transition-opacity duration-700 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1328]/80 via-[#0c1328]/45 to-[#0c1328]/20 transition-opacity duration-700 group-hover/banner:opacity-80" />
        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#f9f5ec]/65">
              <Link href="/" className="hover:text-[#d94e34] transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#d94e34]" />
              <span className="text-[#d94e34] font-bold">Gallery</span>
            </div>
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl">
              Special Collections &amp; Genres
            </h1>
            <p className="text-sm sm:text-base text-[#f9f5ec]/80">
              Explore curated paintings, photographs, and artworks from Nashik Art Foundation.
            </p>
          </Reveal>
        </div>
      </section>

      <main className="flex-1">
        <CollectionsSection
          onAddToCart={(item) => setCartItems((prev) => [...prev, item])}
          onOpenAuthModal={setAuthModal}
        />
      </main>

      <SiteFooter />

      <AuthModals
        activeModal={authModal}
        onClose={() => setAuthModal(null)}
        onSwitch={setAuthModal}
      />

      <SideDrawer
        open={sideDrawerOpen}
        onClose={() => setSideDrawerOpen(false)}
      />
    </div>
  );
}
