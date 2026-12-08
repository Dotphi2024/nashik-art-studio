"use client";

import Link from "next/link";
import { X, MapPin, Phone, Mail, Clock } from "lucide-react";
import { ASSETS } from "@/data/nashikArtData";

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function SideDrawer({ open, onClose }: SideDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0c1328]/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Foundation information drawer"
    >
      <aside
        className="relative h-full w-full max-w-sm bg-[#141e3c] text-[#f9f5ec] p-8 overflow-y-auto shadow-2xl border-l border-[#d94e34]/25"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close side menu"
          className="absolute right-5 top-5 text-[#f9f5ec]/70 hover:text-[#d94e34] transition-colors cursor-pointer"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="mb-8">
          <img
            src={ASSETS.sideMenuLogo}
            alt="Nashik Art Foundation"
            className="h-14 w-auto object-contain"
          />
        </div>

        <div className="space-y-4">
          <h3 className="font-serif-display text-xl text-white">About Us</h3>
          <p className="text-sm leading-relaxed text-white/70">
            Egypt is the world&rsquo;s leading museum of history &amp; culture,
            housing a permanent collection of over 2.3 million objects that span
            over 5,000 years of human creativity.
          </p>
          <p className="text-sm leading-relaxed text-white/70">
            Desires to obtain pain of itself, because it is pain, but because
            occasionally circumstances occur some great pleasure.
          </p>
          <Link
            href="/contact"
            onClick={onClose}
            className="inline-block bg-[#d94e34] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white border border-transparent hover:bg-[#1c294f] hover:border-[#d94e34] hover:text-[#f9f5ec] transition-colors"
          >
            Get Consultation
          </Link>
        </div>

        <hr className="my-8 border-[#d94e34]/20" />

        <div className="space-y-4">
          <h3 className="font-serif-display text-xl text-[#f9f5ec]">Contact Us</h3>
          <ul className="space-y-3 text-sm text-[#f9f5ec]/75">
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#d94e34] shrink-0 mt-1" />
              <span>
                Rock St 12, Nashik City, India
                <br />
                CF24 3DG
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#d94e34] shrink-0" />
              <a
                href="tel:+919420695268"
                className="hover:text-[#d94e34] transition-colors"
              >
                +91-9420695268
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#d94e34] shrink-0" />
              <a
                href="mailto:info@nashikartfoundation.com"
                className="hover:text-[#d94e34] transition-colors"
              >
                info@nashikartfoundation.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="h-4 w-4 text-[#d94e34] shrink-0 mt-1" />
              <span>
                Week Days: 09.00 AM-06.00 PM
                <br />
                Sunday: Closed
              </span>
            </li>
          </ul>
        </div>

        <p className="mt-10 text-xs text-white/50">
          Nashik art foundation &copy; 2020 All Right Reserved
        </p>
      </aside>
    </div>
  );
}
