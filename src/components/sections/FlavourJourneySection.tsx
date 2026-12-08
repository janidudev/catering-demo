"use client";

import React, { useCallback } from "react";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { FoodChapter } from "@/components/animation/FoodChapter";
import { TextReveal } from "@/components/animation/TextReveal";
import { useEnquiry } from "@/context/EnquiryContext";
import { foodChapters, foodMenu, getFoodById } from "@/data/food-menu";
import type { FoodCategoryId, FoodItem } from "@/types/ceylon";

const CHAPTER_ITEMS = foodChapters.map((chapter) => ({
  chapter,
  dishes: chapter.featuredItemIds
    .map((id) => getFoodById(id))
    .filter((item): item is FoodItem => Boolean(item)),
  totalCount: foodMenu.filter((item) => item.category === chapter.category)
    .length,
}));

export function FlavourJourneySection() {
  const { scrollToSection } = useEnquiry();

  const handleExploreCategory = useCallback(
    (categoryId: FoodCategoryId) => {
      window.dispatchEvent(
        new CustomEvent("ceylon:filter-menu", { detail: categoryId })
      );
      scrollToSection("#menus-explorer");
    },
    [scrollToSection]
  );

  return (
    <CinematicScrollSection
      id="flavour-journey"
      ariaLabel="The Five Culinary Chapters"
      theme="dark"
      className="py-24 sm:py-32"
    >
      <div className="ceylon-container">
        <div className="max-w-3xl pb-8">
          <p className="type-eyebrow text-[#C6F36B]">
            The Culinary Journey · Five Chapters
          </p>
          <TextReveal as="h2" className="mt-4 type-section-h2 text-[#F7F6F2]">
            Explore the Ceylon Table repertoire.
          </TextReveal>
          <p className="mt-4 type-lead text-[#B9B9AF]">
            Scroll through five curated chapters — from fragrant island rice
            dishes and slow-simmered curries to crisp street food and kithul
            sweet endings. Click any dish to inspect ingredients and add it to
            your quote.
          </p>
        </div>

        <div>
          {CHAPTER_ITEMS.map(({ chapter, dishes, totalCount }) => (
            <FoodChapter
              key={chapter.id}
              chapter={chapter}
              dishes={dishes}
              totalCategoryCount={totalCount}
              onExploreCategory={handleExploreCategory}
            />
          ))}
        </div>
      </div>
    </CinematicScrollSection>
  );
}
