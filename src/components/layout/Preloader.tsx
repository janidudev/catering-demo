"use client";

import React, { useEffect, useState } from "react";
import { BrandWordmark } from "@/components/ui/BrandWordmark";

/**
 * Brief architectural preloader (0.85s) that clears deterministically and never
 * blocks interaction on slow or missing media.
 */
export function Preloader() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const exitDelay = prefersReduced ? 0 : 850;
    const doneDelay = prefersReduced ? 20 : 1250;

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, exitDelay);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, doneDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101110] px-6 transition-opacity duration-400 ease-out motion-reduce:hidden ${
        phase === "exiting" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <BrandWordmark tone="light" size="lg" />
        <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-full origin-left animate-[ceylonProgress_0.85s_ease-out_forwards] bg-[#C6F36B]" />
        </div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#B9B9AF]">
          England, UK · Authentic Sri Lankan Catering
        </p>
      </div>
      <style jsx>{`
        @keyframes ceylonProgress {
          0% {
            transform: scaleX(0.08);
          }
          100% {
            transform: scaleX(1);
          }
        }
      `}</style>
    </div>
  );
}
