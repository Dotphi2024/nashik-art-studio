"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  User,
  UserPlus,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  PanelRightOpen,
} from "lucide-react";
import { ASSETS, NAV_ITEMS } from "@/data/nashikArtData";
import type { AuthModalType } from "./AuthModals";

interface SiteHeaderProps {
  cartCount: number;
  onOpenAuthModal: (modal: AuthModalType) => void;
  onOpenSideDrawer: () => void;
}

export default function SiteHeader({
  cartCount,
  onOpenAuthModal,
  onOpenSideDrawer,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(
    null
  );
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="w-full sticky top-0 z-50 flex flex-col font-sans">
      {/* Top Charcoal Atelier Bar */}
      <div className="bg-[#141e3c] text-[#f9f5ec]/85 text-xs tracking-wide py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 w-full">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d94e34]" />
            Welcome to Nashik Art Foundation
          </span>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenAuthModal("register")}
                className="flex items-center gap-1.5 hover:text-[#d94e34] transition-colors cursor-pointer"
              >
                <UserPlus className="h-3.5 w-3.5 text-[#d94e34]" />
                <span>Registration</span>
              </button>
              <span className="opacity-30">|</span>
              <button
                type="button"
                onClick={() => onOpenAuthModal("login")}
                className="flex items-center gap-1.5 hover:text-[#d94e34] transition-colors cursor-pointer"
              >
                <User className="h-3.5 w-3.5 text-[#d94e34]" />
                <span>Login</span>
              </button>
            </div>

            <Link
              href="/gallery"
              title="View Gallery & Cart"
              className="flex items-center gap-1.5 bg-[#1c294f] text-[#f9f5ec] px-3 py-0.5 border border-white/10 hover:border-[#d94e34] hover:text-[#d94e34] transition-colors"
            >
              <ShoppingCart className="h-3.5 w-3.5 text-[#d94e34]" />
              <span>
                {cartCount === 0
                  ? "(Empty)"
                  : `(${cartCount} ${cartCount === 1 ? "Item" : "Items"})`}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Warm Ivory Editorial Navigation */}
      <div
        className={`w-full bg-[#f9f5ec]/92 backdrop-blur-md text-[#141e3c] px-4 transition-all duration-300 border-b border-[#dfd5c2] ${
          scrolled ? "py-3 shadow-md" : "py-4"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="max-w-7xl mx-auto flex items-center justify-between gap-4"
        >
          {/* Brand Logo & Title */}
          <Link href="/" className="flex items-center gap-3.5 group shrink-0">
            <div className="flex shrink-0 w-12 h-12 rounded-full bg-white border border-[#dfd5c2] items-center justify-center overflow-hidden shadow-xs group-hover:border-[#d94e34] transition-colors p-1">
              <img
                src={ASSETS.logo}
                alt="Nashik Art Foundation"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-logo text-base sm:text-lg md:text-xl tracking-wide leading-tight text-[#141e3c] group-hover:text-[#d94e34] transition-colors">
                Nashik Art Foundation
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#6b7285]">
                Estd. 1956 &bull; Nashik
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs font-bold tracking-[0.14em] uppercase">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.label} className="relative group py-2">
                  <Link
                    href={item.href}
                    className={`editorial-link flex items-center gap-1 py-1 transition-colors hover:text-[#d94e34] ${
                      isActive ? "text-[#d94e34]" : "text-[#141e3c]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.children && (
                      <ChevronDown className="h-3.5 w-3.5 opacity-60 group-hover:rotate-180 transition-transform duration-300" />
                    )}
                  </Link>

                {item.children && (
                  <ul className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 top-full mt-1 w-56 bg-[#141e3c] text-[#f9f5ec] py-2 shadow-2xl border border-white/10 border-t-2 border-t-[#d94e34] z-50 origin-top scale-95 group-hover:scale-100">
                    {item.children.map((sub) => (
                      <li key={sub.label}>
                        <Link
                          href={sub.href}
                          className="block px-4 py-2.5 text-xs font-semibold tracking-wider normal-case hover:bg-[#d94e34] hover:text-white transition-all duration-200 hover:pl-5"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+919420695268"
              className="hidden xl:flex flex-col items-end border-l border-[#dfd5c2] pl-4 py-0.5 hover:text-[#d94e34] transition-colors group"
            >
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#d94e34] font-bold">
                Contact For Info
              </span>
              <span className="text-xs font-bold tracking-wider text-[#141e3c] group-hover:text-[#d94e34] transition-colors">
                +91-9420695268
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenSideDrawer}
              aria-label="Open foundation info drawer"
              className="hidden sm:inline-flex items-center justify-center p-2.5 text-[#141e3c] hover:text-[#d94e34] border border-[#dfd5c2] bg-white/70 hover:border-[#d94e34] transition-colors cursor-pointer"
            >
              <PanelRightOpen className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden inline-flex items-center justify-center p-2 text-[#141e3c] hover:text-[#d94e34] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#dfd5c2] mt-3 pt-3 pb-2 space-y-1 max-w-7xl mx-auto">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      className="flex w-full items-center justify-between px-2 py-2.5 text-sm font-semibold text-[#141e3c] hover:text-[#d94e34]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          openMobileDropdown === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openMobileDropdown === item.label && (
                      <div className="pl-4 pb-2 space-y-1">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-1.5 text-xs text-[#464d5e] hover:text-[#d94e34]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-2 py-2.5 text-sm font-semibold ${
                      pathname === item.href ? "text-[#d94e34]" : "text-[#141e3c]"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
