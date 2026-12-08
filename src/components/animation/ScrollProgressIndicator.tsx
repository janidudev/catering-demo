"use client";

import React, { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

export function ScrollProgressIndicator() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          bar.style.transform = `scaleY(${self.progress.toFixed(4)})`;
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-3 top-1/2 z-40 hidden h-28 w-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/15 lg:block mix-blend-difference"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-top bg-[#C6F36B]"
        style={{ transform: "scaleY(0)" }}
      />
    </div>
  );
}
