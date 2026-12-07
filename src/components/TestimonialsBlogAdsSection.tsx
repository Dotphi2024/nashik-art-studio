"use client";

import { ChevronRight, Quote, Plus } from "lucide-react";
import {
  TESTIMONIALS,
  MARATHI_BLOGS,
  ADVERTISEMENTS,
} from "@/data/nashikArtData";
import Reveal from "./Reveal";

export default function TestimonialsBlogAdsSection() {
  return (
    <>
      {/* Editorial Testimonials Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#efe7d6] w-full">
        <div className="max-w-7xl mx-auto space-y-14">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="text-xs font-mono text-[#d94e34]">05</span>
              <span className="h-[1px] w-6 bg-[#dfd5c2]" />
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d94e34]">
                Testimonials
              </p>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl text-[#12182b]">
              What Visitors Say
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 100}>
                <div className="bg-white border border-[#dfd5c2] p-7 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6 h-full">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <div className="w-13 h-13 rounded-full overflow-hidden border-2 border-[#d94e34] shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-serif-display text-base text-[#12182b]">
                          {item.name}
                        </h3>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#b93b24] font-semibold">
                          {item.designation}
                        </p>
                      </div>
                    </div>
                    <Quote className="h-6 w-6 text-[#d94e34]/35 shrink-0" />
                  </div>

                  <p className="text-sm sm:text-base italic leading-relaxed text-[#464d5e]">
                    &ldquo;{item.text}&rdquo;
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* English Blog */}
      <section id="blog" className="py-16 bg-white border-y border-[#dfd5c2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d94e34] mb-2">
                English Blog
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl text-[#12182b]">
                Latest Our Blog
              </h2>
            </div>

            <a
              href="https://nashikartfoundation.com/demo/all_english_blog"
              className="magnetic-btn inline-flex items-center gap-2 border border-[#12182b] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#12182b] hover:bg-[#12182b] hover:text-[#f9f5ec] self-start sm:self-auto"
            >
              <span>View All Blog</span>
              <ChevronRight className="h-4 w-4 text-[#d94e34]" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Marathi Blog */}
      <section className="py-24 bg-[#f9f5ec] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d94e34] mb-2">
              Marathi Blog
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl text-[#12182b]">
              Latest Our Blog
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {MARATHI_BLOGS.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 90}>
                <article className="bg-white border border-[#dfd5c2] overflow-hidden shadow-xs hover:shadow-xl transition-shadow group h-full flex flex-col justify-between">
                  <div>
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      />
                      <a
                        href={post.href}
                        aria-label={`Read ${post.title}`}
                        className="absolute inset-0 bg-[#0c1328]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d94e34] text-white shadow-lg">
                          <Plus className="h-5 w-5" />
                        </span>
                      </a>
                    </div>

                    <div className="p-6 space-y-4">
                      <div className="text-xs uppercase tracking-wider text-[#6b7285] flex items-center gap-2">
                        <a
                          href={post.href}
                          className="hover:text-[#d94e34] transition-colors"
                        >
                          {post.author}
                        </a>
                        <span>_</span>
                        <a
                          href={post.href}
                          className="hover:text-[#d94e34] transition-colors"
                        >
                          {post.category}
                        </a>
                      </div>

                      <h3 className="font-serif-display text-xl text-[#12182b]">
                        <a
                          href={post.href}
                          className="hover:text-[#d94e34] transition-colors"
                        >
                          {post.title}
                        </a>
                      </h3>

                      <p className="text-sm leading-relaxed text-[#464d5e]">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-[#dfd5c2]">
                    <a
                      href={post.href}
                      className="magnetic-btn inline-block bg-[#d94e34] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#141e3c] hover:text-[#f9f5ec]"
                    >
                      Details
                    </a>
                    <a
                      href={post.href}
                      className="text-xs font-semibold text-[#6b7285] hover:text-[#d94e34]"
                    >
                      {post.date}
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://nashikartfoundation.com/demo/all_marathi_blog"
              className="editorial-link inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#12182b] hover:text-[#d94e34] transition-colors"
            >
              <span>View All Blog</span>
              <ChevronRight className="h-4 w-4 text-[#d94e34]" />
            </a>
          </div>
        </div>
      </section>

      {/* Advertisement Slider */}
      <section className="py-16 bg-[#efe7d6] border-t border-[#dfd5c2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="font-serif-display text-2xl sm:text-3xl text-[#12182b] mb-8">
            Advertisement Slider
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADVERTISEMENTS.map((ad, idx) => (
              <Reveal key={ad.id} delay={idx * 70}>
                <a
                  href={ad.href}
                  className="block overflow-hidden bg-white border border-[#dfd5c2] shadow-xs hover:shadow-xl transition-shadow group"
                >
                  <img
                    src={ad.image}
                    alt={`Advertisement ${ad.id}`}
                    loading="lazy"
                    className="h-52 w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
