"use client";

import React, { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import { resolveAssetPath, resolveGalleryThumbPath } from "@/lib/assets";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { TextReveal } from "@/components/animation/TextReveal";
import {
  AccessibleLightbox,
  type LightboxItem,
} from "@/components/ui/AccessibleLightbox";
import { siteConfig } from "@/data/site-config";

function GalleryTile({
  item,
  onOpen,
  tall,
}: {
  item: (typeof siteConfig.gallery)[number];
  onOpen: () => void;
  tall: boolean;
}) {
  const fallback = "/assets/images/placeholders/light-editorial.svg";
  const initialSrc = resolveGalleryThumbPath(item.imagePath, fallback);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const src = failedSrc === initialSrc ? fallback : initialSrc;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open ${item.title} in gallery preview`}
      className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#101110]/10 bg-white text-left focus-visible:outline-[#101110]"
    >
      <div
        className={`relative w-full overflow-hidden bg-[#ECE9DF] ${
          tall ? "aspect-[3/4]" : "aspect-[4/3]"
        }`}
      >
        <img
          src={src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          onError={() => {
            if (src !== fallback) setFailedSrc(initialSrc);
          }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#101110]/75 text-[#F7F6F2] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <Expand className="h-4 w-4" />
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4A4D48]">
            {item.category}
          </p>
          <h3 className="mt-0.5 font-display text-base font-medium text-[#101110]">
            {item.title}
          </h3>
        </div>
        <span className="text-xs text-[#4A4D48]">{item.location}</span>
      </div>
    </button>
  );
}

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(
      new Set(siteConfig.gallery.map((g) => g.category))
    );
    return ["All", ...cats];
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return siteConfig.gallery;
    return siteConfig.gallery.filter((g) => g.category === activeCategory);
  }, [activeCategory]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      filteredItems.map((g) => ({
        id: g.id,
        src: resolveAssetPath(g.imagePath, "/assets/images/placeholders/dark-landscape.svg"),
        fallbackSrc: "/assets/images/placeholders/dark-landscape.svg",
        alt: g.alt,
        title: g.title,
        category: g.category,
        caption: g.location,
      })),
    [filteredItems]
  );

  return (
    <CinematicScrollSection
      id="gallery"
      ariaLabel="Culinary Gallery"
      theme="light"
      className="py-24 sm:py-32"
    >
      <div className="ceylon-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="type-eyebrow text-[#4A4D48]">Visual Gallery</p>
            <TextReveal as="h2" className="mt-3 type-section-h2 text-[#101110]">
              From studio dishes to English dining rooms.
            </TextReveal>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#101110] text-[#C6F36B]"
                      : "border border-[#101110]/15 bg-white text-[#101110]/80 hover:border-[#101110]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* CSS Masonry columns */}
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <GalleryTile
              key={item.id}
              item={item}
              tall={idx % 3 === 0}
              onOpen={() => setLightboxIndex(idx)}
            />
          ))}
        </div>
      </div>

      <AccessibleLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </CinematicScrollSection>
  );
}
