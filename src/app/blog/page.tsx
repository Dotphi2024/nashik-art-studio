import PageShell from "@/components/PageShell";
import TestimonialsBlogAdsSection from "@/components/TestimonialsBlogAdsSection";

export default function BlogPage() {
  return (
    <PageShell
      eyebrow="Blog"
      title="Foundation Stories & Blogs"
      subtitle="Read our latest English and Marathi articles, press releases, and visitor reflections."
    >
      <TestimonialsBlogAdsSection />
    </PageShell>
  );
}
