"use client";

import React, { useEffect } from "react";
import { useFrameSequence } from "@/hooks/useFrameSequence";
import { getGsap } from "@/lib/gsap";

interface HeroFrameSequenceProps {
  triggerRef: React.RefObject<HTMLElement | null>;
  overlayRef: React.RefObject<HTMLElement | null>;
  vignetteRef: React.RefObject<HTMLElement | null>;
  alt: string;
}

/**
 * Apple-grade HTML5 Canvas WebP Image Sequence Hero Renderer.
 *
 * Preserves 100% of the approved Ceylon Table hero layout and 5-stage choreography:
 * - Stage 01 (0%)      : Immediate SSR-painted exact first-frame WebP poster + editorial text & CTAs
 * - Stage 02 (0%–10%)  : Hero text, CTAs, scroll cue & vignette fade smoothly away
 * - Stage 03 (10%–90%) : Unobstructed full-viewport 60fps Canvas frame sequence scrub (navbar retracts)
 * - Stage 04 (90%–100%): Grand feast final-frame reveal hold + navbar restores
 * - Reverse            : Deterministic reverse playback with zero video-seeking lag
 */
export function HeroFrameSequence({
  triggerRef,
  overlayRef,
  vignetteRef,
  alt,
}: HeroFrameSequenceProps) {
  const { canvasRef, isReady, setProgress } = useFrameSequence();

  useEffect(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const { gsap, ScrollTrigger } = getGsap();
    let lastImmersed = false;

    const emitImmersion = (immersed: boolean) => {
      if (immersed !== lastImmersed) {
        lastImmersed = immersed;
        window.dispatchEvent(
          new CustomEvent("ceylon:hero-immersion", { detail: { immersed } })
        );
      }
    };

    const ctx = gsap.context(() => {
      const overlayEl = overlayRef.current;
      const vignetteEl = vignetteRef.current;

      ScrollTrigger.create({
        trigger: triggerEl,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;

          // Stage 02 (0% -> 10%): Smoothly fade out hero text, CTAs & readability vignette
          const overlayAlpha = p <= 0 ? 1 : p >= 0.1 ? 0 : 1 - p / 0.1;
          const overlayY = p <= 0 ? 0 : p >= 0.1 ? -20 : -(p / 0.1) * 20;

          if (overlayEl) {
            overlayEl.style.opacity = overlayAlpha.toFixed(3);
            overlayEl.style.transform = `translate3d(0, ${overlayY.toFixed(1)}px, 0)`;
            overlayEl.style.pointerEvents = overlayAlpha < 0.15 ? "none" : "auto";
          }
          if (vignetteEl) {
            vignetteEl.style.opacity = overlayAlpha.toFixed(3);
          }

          // Stage 03 (10% -> 90%): Unobstructed immersion (softly hide navbar)
          // Stage 04 (90% -> 100%): Grand feast reveal hold (restore navbar)
          emitImmersion(p > 0.1 && p < 0.9);

          // Map 0% -> 92% scroll across all 240 native frames so 92% -> 100% holds cleanly on final frame
          if (!document.hidden) {
            const frameProgress = Math.min(1, p / 0.92);
            setProgress(frameProgress);
          }
        },
        onLeave: () => emitImmersion(false),
        onLeaveBack: () => emitImmersion(false),
      });
    }, triggerEl);

    return () => {
      emitImmersion(false);
      ctx.revert();
    };
  }, [triggerRef, overlayRef, vignetteRef, setProgress]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101110]">
      {/* Stage A (Priority 0): Immediate SSR first-frame WebP poster before JS hydrates */}
      <picture className="absolute inset-0 block h-full w-full">
        <source
          media="(min-width: 768px)"
          srcSet="/assets/images/hero/hero-desktop-poster-1280.webp 1280w, /assets/images/hero/hero-desktop-poster-1600.webp 1600w, /assets/images/hero/hero-desktop-poster-1920.webp 1920w"
          sizes="100vw"
          type="image/webp"
        />
        <img
          src="/assets/images/hero/hero-mobile-poster-720.webp"
          srcSet="/assets/images/hero/hero-mobile-poster-480.webp 480w, /assets/images/hero/hero-mobile-poster-720.webp 720w, /assets/images/hero/hero-mobile-poster-1080.webp 1080w"
          sizes="100vw"
          alt={alt}
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-center"
        />
      </picture>

      {/* Stage B–D: GPU-composited HTML5 Canvas WebP frame sequence (zero video seeking) */}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className={`absolute inset-0 h-full w-full transition-opacity duration-200 ${
          isReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
