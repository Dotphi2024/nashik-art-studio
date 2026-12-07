"use client";

import { useState } from "react";
import SiteHeader from "./SiteHeader";
import HeroSlider from "./HeroSlider";
import AboutSection from "./AboutSection";
import CollectionsSection from "./CollectionsSection";
import EventsAndVideoSection from "./EventsAndVideoSection";
import TestimonialsBlogAdsSection from "./TestimonialsBlogAdsSection";
import SiteFooter from "./SiteFooter";
import AuthModals, { type AuthModalType } from "./AuthModals";
import SideDrawer from "./SideDrawer";
import type { ArtworkItem } from "@/data/nashikArtData";

export default function NashikArtApp() {
  const [authModal, setAuthModal] = useState<AuthModalType>(null);
  const [sideDrawerOpen, setSideDrawerOpen] = useState(false);
  const [cartItems, setCartItems] = useState<ArtworkItem[]>([]);

  const handleAddToCart = (artwork: ArtworkItem) => {
    setCartItems((prev) => [...prev, artwork]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader
        cartCount={cartItems.length}
        onOpenAuthModal={setAuthModal}
        onOpenSideDrawer={() => setSideDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSlider />
        <AboutSection />
        <CollectionsSection
          onAddToCart={handleAddToCart}
          onOpenAuthModal={setAuthModal}
        />
        <EventsAndVideoSection />
        <TestimonialsBlogAdsSection />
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
