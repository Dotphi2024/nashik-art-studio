import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ADVERTISEMENTS } from "@/data/nashikArtData";

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Contact Us"
      subtitle="Reach out to Nashik Art Foundation for exhibitions, memberships, and art consultations."
    >
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Reveal className="bg-white border border-[#dfd5c2] p-6 space-y-3 shadow-xs">
            <div className="h-11 w-11 bg-[#141e3c] text-[#d94e34] flex items-center justify-center">
              <MapPin className="h-5 w-5" />
            </div>
            <h2 className="font-serif-display text-lg text-[#12182b]">
              Address
            </h2>
            <p className="text-sm text-[#464d5e]">
              Rock St 12, Nashik City, India
              <br />
              CF24 3DG
            </p>
          </Reveal>

          <Reveal delay={80} className="bg-white border border-[#dfd5c2] p-6 space-y-3 shadow-xs">
            <div className="h-11 w-11 bg-[#141e3c] text-[#d94e34] flex items-center justify-center">
              <Phone className="h-5 w-5" />
            </div>
            <h2 className="font-serif-display text-lg text-[#12182b]">Phone</h2>
            <a
              href="tel:+919420695268"
              className="text-sm font-semibold text-[#464d5e] hover:text-[#d94e34] transition-colors block"
            >
              +91-9420695268
            </a>
          </Reveal>

          <Reveal delay={160} className="bg-white border border-[#dfd5c2] p-6 space-y-3 shadow-xs">
            <div className="h-11 w-11 bg-[#141e3c] text-[#d94e34] flex items-center justify-center">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="font-serif-display text-lg text-[#12182b]">Email</h2>
            <a
              href="mailto:info@nashikartfoundation.com"
              className="text-sm font-semibold text-[#464d5e] hover:text-[#d94e34] transition-colors block break-all"
            >
              info@nashikartfoundation.com
            </a>
          </Reveal>

          <Reveal delay={240} className="bg-white border border-[#dfd5c2] p-6 space-y-3 shadow-xs">
            <div className="h-11 w-11 bg-[#141e3c] text-[#d94e34] flex items-center justify-center">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="font-serif-display text-lg text-[#12182b]">Hours</h2>
            <p className="text-sm text-[#464d5e]">
              Week Days: 09.00 AM-06.00 PM
              <br />
              Sunday: Closed
            </p>
          </Reveal>
        </div>

        <div>
          <h3 className="font-serif-display text-2xl text-[#12182b] mb-6">
            Featured Announcements
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADVERTISEMENTS.map((ad) => (
              <a
                key={ad.id}
                href={ad.href}
                className="block overflow-hidden bg-white border border-[#dfd5c2] shadow-xs hover:shadow-xl transition-shadow group"
              >
                <img
                  src={ad.image}
                  alt={`Advertisement ${ad.id}`}
                  className="h-52 w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
