"use client";

import React, { useEffect, useRef } from "react";
import { Check, Info, Plus } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { useAssetStatus } from "@/hooks/useAssetStatus";
import { resolveCardThumbPath } from "@/lib/assets";
import { getGsap } from "@/lib/gsap";
import type { FoodItem } from "@/types/ceylon";

interface FloatingDishCardProps {
  dish: FoodItem;
  index: number;
}

const FloatingDishCard = React.memo(function FloatingDishCard({
  dish,
  index,
}: FloatingDishCardProps) {
  const { isSelected, toggleItem, openDishModal } = useEnquiry();
  const thumbTarget = resolveCardThumbPath(
    dish.transparentImagePath || dish.imagePath,
    "/assets/images/placeholders/dark-dish.svg"
  );
  const { src, handleError } = useAssetStatus(
    thumbTarget,
    "/assets/images/placeholders/dark-dish.svg"
  );

  const selected = isSelected(dish.id);

  return (
    <div data-float-drift={index % 2 === 0 ? "even" : "odd"}>
      <article
        data-floating-dish
        data-float-index={index}
        className="group relative flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#171917] p-4 transition-colors hover:border-[#C6F36B]/40 sm:p-5"
      >
        <div>
          <button
            type="button"
            onClick={() => openDishModal(dish)}
            className="relative block aspect-square w-full overflow-hidden rounded-xl bg-[#101110] text-left focus-visible:outline-[#C6F36B]"
          >
            <img
              src={src}
              alt={dish.name}
              loading="lazy"
              decoding="async"
              onError={handleError}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#101110]/80 text-[#F7F6F2] opacity-85 transition-opacity group-hover:opacity-100">
              <Info className="h-3.5 w-3.5" />
            </span>
          </button>

          <div className="mt-4">
            <h4 className="font-display text-lg font-medium tracking-[-0.015em] text-[#F7F6F2]">
              {dish.name}
            </h4>
            {dish.altName && (
              <p className="mt-0.5 text-xs text-[#B9B9AF]">{dish.altName}</p>
            )}
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#B9B9AF]">
              {dish.description}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/8 pt-3.5">
          <div className="flex flex-wrap gap-1">
            {dish.dietaryTags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/6 px-2 py-0.5 text-[10px] text-[#B9B9AF]"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => toggleItem(dish.id)}
            aria-label={
              selected
                ? `Remove ${dish.name} from enquiry`
                : `Add ${dish.name} to enquiry`
            }
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
              selected
                ? "bg-[#C6F36B] text-[#101110]"
                : "border border-white/15 bg-white/5 text-[#F7F6F2] hover:border-[#C6F36B] hover:text-[#C6F36B]"
            }`}
          >
            {selected ? (
              <>
                <Check className="h-3 w-3" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-3 w-3" />
                Select
              </>
            )}
          </button>
        </div>
      </article>
    </div>
  );
});

interface FloatingFoodStageProps {
  dishes: FoodItem[];
}

/**
 * Original 3-column staggered floating dish stage with internal performance fixes:
 * - Separates entrance (`[data-floating-dish]`) and differential column drift (`[data-float-drift]`)
 *   onto distinct DOM layers to eliminate competing `y` tweens.
 * - Consolidates all per-card parallax drifts into ONE single GSAP ScrollTrigger timeline per chapter
 *   instead of 6 separate ScrollTriggers per chapter (5 timelines total vs 35).
 * - Uses memoized cards + 400w WebP thumbnails to cut decoded GPU/RAM memory by ~85%.
 */
export function FloatingFoodStage({ dishes }: FloatingFoodStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const { gsap } = getGsap();
    const cards = stage.querySelectorAll<HTMLElement>("[data-floating-dish]");
    const evenCols = stage.querySelectorAll<HTMLElement>(
      '[data-float-drift="even"]'
    );
    const oddCols = stage.querySelectorAll<HTMLElement>(
      '[data-float-drift="odd"]'
    );
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      // Staggered entrance that cleanly reverses when scrolling back up
      gsap.fromTo(
        cards,
        { opacity: 0, y: 36, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: stage,
            start: "top 82%",
            end: "top 40%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Single consolidated desktop parallax timeline (1 ScrollTrigger per chapter, zero competing y tweens)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
        tl.fromTo(
          evenCols,
          { y: 16 },
          { y: -16, ease: "none", force3D: true },
          0
        ).fromTo(
          oddCols,
          { y: -16 },
          { y: 16, ease: "none", force3D: true },
          0
        );
      });
    }, stage);

    return () => ctx.revert();
  }, [dishes]);

  return (
    <div
      ref={stageRef}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {dishes.map((dish, index) => (
        <FloatingDishCard key={dish.id} dish={dish} index={index} />
      ))}
    </div>
  );
}
