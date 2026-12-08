"use client";

import React, { useEffect, useRef } from "react";
import { resolveAssetPath } from "@/lib/assets";
import { getGsap } from "@/lib/gsap";

export interface SequenceKeyframe {
  src: string;
  fallbackSrc?: string;
  alt: string;
  label?: string;
}

interface ScrollFrameSequenceProps {
  frames: SequenceKeyframe[];
  triggerRef: React.RefObject<HTMLElement | null>;
  className?: string;
  activeIndexOverride?: number;
}

/**
 * Scroll-driven image sequence controller.
 * Pre-resolves frames via `assets.json` so ungenerated assets never 404.
 */
export function ScrollFrameSequence({
  frames,
  triggerRef,
  className = "",
  activeIndexOverride,
}: ScrollFrameSequenceProps) {
  const frameRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    if (typeof activeIndexOverride === "number") {
      frameRefs.current.forEach((el, idx) => {
        if (!el) return;
        el.style.opacity = idx === activeIndexOverride ? "1" : "0";
      });
      return;
    }

    const triggerEl = triggerRef.current;
    if (!triggerEl || frames.length <= 1) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      frameRefs.current.forEach((el, idx) => {
        if (!el) return;
        el.style.opacity = idx === frames.length - 1 ? "1" : "0";
      });
      return;
    }

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerEl,
        start: "top 65%",
        end: "bottom 40%",
        scrub: true,
        onUpdate: (self) => {
          const maxIndex = frames.length - 1;
          const active = Math.min(
            maxIndex,
            Math.max(0, Math.round(self.progress * maxIndex))
          );
          frameRefs.current.forEach((el, idx) => {
            if (!el) return;
            el.style.opacity = idx === active ? "1" : "0";
          });
        },
      });
    }, triggerEl);

    return () => ctx.revert();
  }, [frames.length, triggerRef, activeIndexOverride]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {frames.map((frame, idx) => {
        const resolved = resolveAssetPath(
          frame.src,
          frame.fallbackSrc ?? "/assets/images/placeholders/dark-landscape.svg"
        );
        return (
          <img
            key={frame.src + idx}
            ref={(el) => {
              frameRefs.current[idx] = el;
            }}
            src={resolved}
            alt={frame.alt}
            loading={idx === 0 ? "eager" : "lazy"}
            onError={(e) => {
              const target = e.currentTarget;
              if (
                frame.fallbackSrc &&
                target.src !== window.location.origin + frame.fallbackSrc
              ) {
                target.src = frame.fallbackSrc;
              }
            }}
            style={{
              opacity:
                typeof activeIndexOverride === "number"
                  ? idx === activeIndexOverride
                    ? 1
                    : 0
                  : idx === 0
                    ? 1
                    : 0,
            }}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out"
          />
        );
      })}
    </div>
  );
}
