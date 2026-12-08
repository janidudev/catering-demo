"use client";

import React, { useEffect, useRef } from "react";
import { ShortEatCard } from "@/components/food/ShortEatCard";
import { getGsap } from "@/lib/gsap";
import type { FoodItem } from "@/types/ceylon";

interface ShortEatsShowcaseProps {
  items: FoodItem[];
}

/**
 * Original horizontal scroll-driven showcase for signature Sri Lankan Short Eats.
 * Uses pure CSS `lg:sticky` inside a dedicated scroll-travel container instead of
 * GSAP `pin: true` (`position: fixed`), guaranteeing the horizontal track stays
 * strictly bounded inside `#short-eats` and can NEVER overlap adjacent sections
 * even when upstream lazy sections hydrate or resize.
 */
export function ShortEatsShowcase({ items }: ShortEatsShowcaseProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!outer || !viewport || !track || items.length === 0) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        let cachedShift = 0;

        const measure = () => {
          const overflow = track.scrollWidth - viewport.clientWidth;
          cachedShift = overflow > 0 ? -overflow : 0;
          // Give the outer wrapper exact vertical scroll distance matching horizontal travel
          const travel = Math.max(0, Math.abs(cachedShift));
          outer.style.height =
            travel > 0 ? `${viewport.offsetHeight + travel}px` : "";
          return cachedShift;
        };

        if (measure() === 0) return;

        gsap.to(track, {
          x: () => cachedShift,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: outer,
            start: "top 14%",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
              measure();
            },
          },
        });

        return () => {
          outer.style.height = "";
        };
      }
    );

    return () => {
      mm.revert();
      outer.style.height = "";
    };
  }, [items.length]);

  return (
    <div ref={outerRef} className="relative">
      <div
        ref={viewportRef}
        className="relative overflow-hidden py-4 lg:sticky lg:top-24"
      >
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 no-scrollbar lg:snap-none lg:overflow-visible lg:pb-0"
        >
          {items.map((item) => (
            <ShortEatCard
              key={item.id}
              item={item}
              preloadCutOpen
              className="w-[82vw] shrink-0 snap-start sm:w-[330px] lg:w-[340px]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
