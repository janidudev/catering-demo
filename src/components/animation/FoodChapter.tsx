"use client";

import React from "react";
import { ArrowDownRight } from "lucide-react";
import { FloatingFoodStage } from "@/components/animation/FloatingFoodStage";
import type { FoodChapterMeta, FoodItem } from "@/types/ceylon";

interface FoodChapterProps {
  chapter: FoodChapterMeta;
  dishes: FoodItem[];
  onExploreCategory: (categoryId: FoodChapterMeta["category"]) => void;
  totalCategoryCount: number;
}

export const FoodChapter = React.memo(function FoodChapter({
  chapter,
  dishes,
  onExploreCategory,
  totalCategoryCount,
}: FoodChapterProps) {
  return (
    <div
      data-chapter-id={chapter.id}
      className="border-t border-white/10 py-16 first:border-t-0 sm:py-24"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left editorial chapter details */}
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.18em] text-[#C6F36B]">
              {chapter.chapterNumber}
            </span>
            <span className="h-[1px] w-8 bg-white/20" />
            <span className="type-eyebrow text-[#B9B9AF]">{chapter.eyebrow}</span>
          </div>

          <h3 className="mt-4 type-section-h2 text-[#F7F6F2]">{chapter.title}</h3>

          <p className="mt-4 text-base leading-relaxed text-[#B9B9AF]">
            {chapter.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onExploreCategory(chapter.category)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F6F2] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
            >
              <span>View all {totalCategoryCount} dishes</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right staggered floating dish stage */}
        <div className="lg:col-span-8">
          <FloatingFoodStage dishes={dishes} />
        </div>
      </div>
    </div>
  );
});
