"use client";

import { useState } from "react";
import {
  ThumbsUp,
  Heart,
  Eye,
  Maximize2,
  ChevronRight,
  ShoppingCart,
  X,
  Check,
} from "lucide-react";
import {
  SPECIAL_COLLECTIONS,
  GENRES,
  type ArtworkItem,
} from "@/data/nashikArtData";
import type { AuthModalType } from "./AuthModals";
import Reveal from "./Reveal";

interface CollectionsSectionProps {
  onAddToCart: (artwork: ArtworkItem) => void;
  onOpenAuthModal: (modal: AuthModalType) => void;
}

export default function CollectionsSection({
  onAddToCart,
  onOpenAuthModal,
}: CollectionsSectionProps) {
  const [likes, setLikes] = useState<Record<number, number>>(() =>
    Object.fromEntries(SPECIAL_COLLECTIONS.map((item) => [item.id, item.likes]))
  );
  const [likedIds, setLikedIds] = useState<Record<number, boolean>>({});
  const [views, setViews] = useState<Record<number, number>>(() =>
    Object.fromEntries(SPECIAL_COLLECTIONS.map((item) => [item.id, item.views]))
  );
  const [addedIds, setAddedIds] = useState<Record<number, boolean>>({});
  const [lightboxItem, setLightboxItem] = useState<ArtworkItem | null>(null);

  const handleLike = (id: number) => {
    setLikes((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + (likedIds[id] ? -1 : 1),
    }));
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenLightbox = (item: ArtworkItem) => {
    setViews((prev) => ({ ...prev, [item.id]: (prev[item.id] ?? 0) + 1 }));
    setLightboxItem(item);
  };

  const handleCartClick = (item: ArtworkItem) => {
    onAddToCart(item);
    setAddedIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1800);
  };

  return (
    <>
      {/* Special Collections — Editorial Gallery Grid */}
      <section
        id="collections"
        className="py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#dfd5c2] w-full"
      >
        <div className="max-w-7xl mx-auto space-y-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#dfd5c2] pb-8">
            <div>
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="text-xs font-mono text-[#d94e34]">02</span>
                <span className="h-[1px] w-6 bg-[#dfd5c2]" />
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d94e34]">
                  Collections
                </p>
              </div>
              <h2 className="font-serif-display text-4xl sm:text-5xl text-[#12182b]">
                Special Collections
              </h2>
            </div>

            <a
              href="https://nashikartfoundation.com/demo/all_collection/0/0/0"
              className="editorial-link inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#12182b] hover:text-[#d94e34] transition-colors self-start md:self-auto"
            >
              <span>View More Collections</span>
              <ChevronRight className="h-4 w-4 text-[#d94e34]" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SPECIAL_COLLECTIONS.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 90}>
                <article className="bg-[#f9f5ec] border border-[#dfd5c2] p-4 shadow-xs hover:shadow-2xl transition-all duration-500 flex flex-col justify-between space-y-4 group h-full">
                  <div>
                    {/* Image Container with Gallery Frame — full artwork visible */}
                    <div className="relative h-72 w-full overflow-hidden bg-[#141e3c] p-2">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-contain grayscale group-hover:grayscale-0 group-hover:scale-103 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-[#0c1328]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <button
                          type="button"
                          onClick={() => handleOpenLightbox(item)}
                          aria-label={`Preview ${item.title}`}
                          className="magnetic-btn flex h-13 w-13 items-center justify-center rounded-full bg-[#d94e34] text-white shadow-xl hover:bg-[#141e3c] hover:text-[#f9f5ec] cursor-pointer"
                        >
                          <Maximize2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>

                    {/* Charcoal Engagement Strip */}
                    <div className="flex items-center justify-between bg-[#12182b] px-4 py-2.5 text-xs text-[#f9f5ec]">
                      <button
                        type="button"
                        onClick={() => handleLike(item.id)}
                        className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                          likedIds[item.id]
                            ? "text-[#d94e34]"
                            : "text-[#f9f5ec] hover:text-[#d94e34]"
                        }`}
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                        <span>{likes[item.id]} likes</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenAuthModal("login")}
                        title="Login to add to wishlist"
                        className="text-[#f9f5ec] hover:text-[#d94e34] transition-colors cursor-pointer"
                      >
                        <Heart className="h-4 w-4" />
                      </button>

                      <div className="flex items-center gap-1.5 text-[#f9f5ec]/80">
                        <Eye className="h-3.5 w-3.5" />
                        <span>{views[item.id]} views</span>
                      </div>
                    </div>

                    {/* Museum Placard Metadata */}
                    <div className="pt-4 space-y-1.5 text-sm text-[#464d5e]">
                      <h3 className="font-serif-display text-lg text-[#12182b]">
                        <span className="text-[#6b7285] font-sans text-[11px] uppercase tracking-wider mr-1.5">
                          Title-
                        </span>
                        {item.title}
                      </h3>
                      <p>
                        <span className="text-[#6b7285] text-[11px] uppercase tracking-wider mr-1.5">
                          Medium-
                        </span>
                        {item.medium}
                      </p>
                      <p>
                        <span className="text-[#6b7285] text-[11px] uppercase tracking-wider mr-1.5">
                          Size-
                        </span>
                        {item.size}
                      </p>
                      <p>
                        <span className="text-[#6b7285] text-[11px] uppercase tracking-wider mr-1.5">
                          Artist-
                        </span>
                        <a
                          href={item.artistHref}
                          className="text-[#12182b] font-semibold hover:text-[#d94e34] transition-colors"
                        >
                          {item.artistName || "—"}
                        </a>
                      </p>
                      <p>
                        <span className="text-[#6b7285] text-[11px] uppercase tracking-wider mr-1.5">
                          Price:
                        </span>
                        <span className="font-bold text-[#12182b]">
                          {item.price}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-[#dfd5c2] flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-[#b93b24]">
                      #NAFART-{item.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCartClick(item)}
                      className={`magnetic-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                        addedIds[item.id]
                          ? "bg-emerald-700 text-white"
                          : "bg-[#d94e34] text-white hover:bg-[#141e3c] hover:text-[#f9f5ec]"
                      }`}
                    >
                      {addedIds[item.id] ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-3.5 w-3.5" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Genre / Selection of Artworks */}
      <section className="py-24 bg-[#efe7d6] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="text-xs font-mono text-[#d94e34]">03</span>
              <span className="h-[1px] w-6 bg-[#dfd5c2]" />
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d94e34]">
                Genre
              </p>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl text-[#12182b]">
              A selection of Artworks and Paintings
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GENRES.map((genre, idx) => (
              <Reveal key={genre.id} delay={(idx % 4) * 80}>
                <div className="group border border-[#dfd5c2] bg-[#f9f5ec] p-7 text-center hover:border-[#d94e34] hover:bg-white hover:shadow-xl transition-all duration-300 h-full">
                  <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white border border-[#dfd5c2] shadow-xs group-hover:scale-108 group-hover:border-[#d94e34] transition-all duration-300">
                    <img
                      src={genre.icon}
                      alt={genre.title}
                      loading="lazy"
                      className="h-12 w-12 object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <h3 className="font-serif-display text-lg text-[#12182b] mb-2">
                    <a
                      href={genre.href}
                      className="hover:text-[#d94e34] transition-colors"
                    >
                      {genre.title}
                    </a>
                  </h3>
                  <a
                    href={genre.href}
                    className="editorial-link inline-block text-xs font-bold uppercase tracking-wider text-[#b93b24]"
                  >
                    Explore The Collection
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1328]/92 p-4 backdrop-blur-md"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl w-full bg-[#12182b] text-[#f9f5ec] overflow-hidden shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0c1328]/80 text-[#f9f5ec] border border-white/15 hover:bg-[#d94e34] hover:border-[#d94e34] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="w-full max-h-[75vh] object-contain bg-[#0c1328]"
            />
            <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <div>
                <h4 className="font-serif-display text-2xl">
                  {lightboxItem.title}
                </h4>
                <p className="text-xs text-[#f9f5ec]/70 mt-1">
                  {lightboxItem.medium} &bull; {lightboxItem.size} &bull;{" "}
                  {lightboxItem.artistName || "Nashik Art Foundation"}
                </p>
              </div>
              <span className="text-sm font-mono font-semibold text-[#d94e34]">
                #NAFART-{lightboxItem.id} &bull; Price: {lightboxItem.price}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
