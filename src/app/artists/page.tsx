import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { SPECIAL_COLLECTIONS } from "@/data/nashikArtData";
import { ArrowUpRight, Palette } from "lucide-react";

export default function ArtistsPage() {
  const artistMap = new Map<
    string,
    { name: string; href: string; works: typeof SPECIAL_COLLECTIONS }
  >();

  for (const item of SPECIAL_COLLECTIONS) {
    const key = item.artistName || "Nashik Art Foundation";
    const existing = artistMap.get(key);
    if (existing) {
      existing.works.push(item);
    } else {
      artistMap.set(key, {
        name: key,
        href: item.artistHref,
        works: [item],
      });
    }
  }

  const artists = Array.from(artistMap.values());

  return (
    <PageShell
      eyebrow="Artists"
      title="Featured Artists"
      subtitle="Discover the artists contributing to Nashik Art Foundation's curated collections."
    >
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-12">
          {artists.map((artist, idx) => (
            <Reveal
              key={artist.name}
              delay={idx * 80}
              className="bg-white border border-[#dfd5c2] p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#dfd5c2] pb-5 mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 rounded-full bg-[#141e3c] text-[#d94e34] flex items-center justify-center shrink-0">
                    <Palette className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-serif-display text-2xl sm:text-3xl text-[#12182b]">
                      {artist.name}
                    </h2>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#6b7285]">
                      {artist.works.length}{" "}
                      {artist.works.length === 1 ? "Artwork" : "Artworks"} in Collection
                    </p>
                  </div>
                </div>

                <a
                  href={artist.href}
                  className="magnetic-btn inline-flex items-center gap-2 bg-[#d94e34] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#141e3c] hover:text-[#f9f5ec] self-start sm:self-auto"
                >
                  <span>Artist Profile</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {artist.works.map((work) => (
                  <div
                    key={work.id}
                    className="bg-[#f9f5ec] border border-[#dfd5c2] p-4 space-y-3"
                  >
                    <img
                      src={work.image}
                      alt={work.title}
                      loading="lazy"
                      className="h-60 w-full object-contain bg-[#141e3c] p-2 grayscale hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="space-y-1">
                      <h3 className="font-serif-display text-lg text-[#12182b]">
                        {work.title}
                      </h3>
                      <p className="text-xs text-[#464d5e]">
                        {work.medium} &bull; {work.size}
                      </p>
                      <p className="text-xs font-mono font-semibold text-[#b93b24]">
                        #NAFART-{work.id} &bull; Price: {work.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
