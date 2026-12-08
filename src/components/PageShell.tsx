"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import AuthModals, { type AuthModalType } from "./AuthModals";
import SideDrawer from "./SideDrawer";
import Reveal from "./Reveal";
import { HERO_SLIDES } from "@/data/nashikArtData";

interface PageShellProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  bannerImage?: string;
  children: React.ReactNode;
  initialCartCount?: number;
}

export default function PageShell({
  eyebrow,
  title,
  subtitle,
  bannerImage = HERO_SLIDES[1].image,
  children,
  initialCartCount = 0,
}: PageShellProps) {
  const [authModal, setAuthModal] = useState<AuthModalType>(null);
  const [sideDrawerOpen, setSideDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f5ec] text-[#12182b]">
      <SiteHeader
        cartCount={initialCartCount}
        onOpenAuthModal={setAuthModal}
        onOpenSideDrawer={() => setSideDrawerOpen(true)}
      />

      {/* Editorial Page Banner */}
      <section className="group/banner relative bg-[#0c1328] text-[#f9f5ec] py-16 sm:py-22 px-4 sm:px-6 lg:px-8 border-b-2 border-[#d94e34] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-75 grayscale group-hover/banner:grayscale-0 group-hover/banner:scale-105 transition-all duration-700"
          style={{ backgroundImage: `url(${bannerImage})` }}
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
              <span className="text-[#d94e34] font-bold">{eyebrow}</span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
              {title}
            </h1>

            {subtitle && (
              <p className="text-sm sm:text-base text-[#f9f5ec]/80 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <main className="flex-1">{children}</main>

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
