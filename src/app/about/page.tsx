import PageShell from "@/components/PageShell";
import AboutSection from "@/components/AboutSection";
import TestimonialsBlogAdsSection from "@/components/TestimonialsBlogAdsSection";

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About Us"
      title="Nashik Art Foundation"
      subtitle="Art Promotion, Art Conservation, and Art Education — Established 1956."
    >
      <AboutSection />
      <TestimonialsBlogAdsSection />
    </PageShell>
  );
}
