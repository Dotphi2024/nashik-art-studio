import PageShell from "@/components/PageShell";
import EventsAndVideoSection from "@/components/EventsAndVideoSection";

export default function EventsPage() {
  return (
    <PageShell
      eyebrow="Events"
      title="Events & Program Schedule"
      subtitle="Stay updated with current, upcoming, and past exhibitions and programs."
    >
      <EventsAndVideoSection />
    </PageShell>
  );
}
