"use client";

import React, { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

interface IngredientItem {
  name: string;
  sinhalaName?: string;
  role: string;
}

interface IngredientRevealProps {
  ingredients: IngredientItem[];
  className?: string;
}

/**
 * Staggered editorial ingredient reveal for the Culinary Preparation section.
 */
export function IngredientReveal({
  ingredients,
  className = "",
}: IngredientRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const { gsap } = getGsap();
    const cards = container.querySelectorAll("[data-ingredient-item]");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      {ingredients.map((item) => (
        <div
          key={item.name}
          data-ingredient-item
          className="rounded-xl border border-white/10 bg-[#181A18] p-4 transition-colors hover:border-[#C6F36B]/40"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="font-display text-base font-medium text-[#F7F6F2]">
              {item.name}
            </h4>
            {item.sinhalaName && (
              <span className="text-[11px] uppercase tracking-[0.12em] text-[#C6F36B]">
                {item.sinhalaName}
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#B9B9AF]">
            {item.role}
          </p>
        </div>
      ))}
    </div>
  );
}
