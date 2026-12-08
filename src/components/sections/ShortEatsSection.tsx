"use client";

import React, { useState } from "react";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { ShortEatsShowcase } from "@/components/animation/ShortEatsShowcase";
import { TextReveal } from "@/components/animation/TextReveal";
import { ShortEatCard } from "@/components/food/ShortEatCard";
import { getAllShortEats, getFeaturedShortEats } from "@/data/food-menu";

export function ShortEatsSection() {
  const [showFullCatalog, setShowFullCatalog] = useState(false);

  const featuredShortEats = getFeaturedShortEats();
  const allShortEats = getAllShortEats();
  const remainingShortEats = allShortEats.filter((item) => !item.featured);

  return (
    <CinematicScrollSection
      id="short-eats"
      ariaLabel="Handcrafted Sri Lankan Short Eats"
      theme="light"
      className="py-24 sm:py-32"
    >
      <div className="ceylon-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="type-eyebrow text-[#4A4D48]">
              Short Eats &amp; Savoury Platters
            </p>
            <TextReveal as="h2" className="mt-3 type-section-h2 text-[#101110]">
              Golden, crisp, and filled from scratch.
            </TextReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A4D48]">
            Toggle between Whole and Cut-Open views on our signature rolls,
            cutlets, malu paan, and patties to inspect the spiced fillings inside.
          </p>
        </div>

        {/* Signature horizontal showcase */}
        <div className="mt-12">
          <ShortEatsShowcase items={featuredShortEats} />
        </div>

        {/* Accessible toggle for all 25 short eats */}
        <div className="mt-14 border-t border-[#101110]/10 pt-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-medium text-[#101110]">
                Complete Short Eats Platter Inventory ({allShortEats.length} items)
              </h3>
              <p className="mt-1 text-sm text-[#4A4D48]">
                Browse every savoury roll, cutlet, bun, puff, patty, samosa, and
                vadai available for bespoke platters.
              </p>
            </div>

            <button
              type="button"
              aria-expanded={showFullCatalog}
              onClick={() => setShowFullCatalog((prev) => !prev)}
              className="inline-flex items-center rounded-full border border-[#101110]/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#101110] transition-colors hover:bg-[#101110] hover:text-[#C6F36B]"
            >
              {showFullCatalog
                ? "Hide Remaining Short Eats"
                : `View All ${remainingShortEats.length} More Short Eats`}
            </button>
          </div>

          {showFullCatalog && (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {remainingShortEats.map((item) => (
                <ShortEatCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </CinematicScrollSection>
  );
}
