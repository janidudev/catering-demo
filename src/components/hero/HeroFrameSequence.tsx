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

    let autoPlayRaf: number | null = null;
    let isAutoPlaying = false;
    let hasAutoPlayed = false;
    let inertiaGuardUntil = 0;
    let touchStartY: number | null = null;

    const stopAutoPlay = (withInertiaGuard = false) => {
      if (autoPlayRaf !== null) {
        window.cancelAnimationFrame(autoPlayRaf);
        autoPlayRaf = null;
      }
      isAutoPlaying = false;
      if (withInertiaGuard) {
        // Absorb residual trackpad/wheel momentum for 350ms after landing on #story
        inertiaGuardUntil = performance.now() + 350;
      }
    };

    const startOneScrollAutoPlay = () => {
      if (isAutoPlaying || hasAutoPlayed) return;
      hasAutoPlayed = true;
      isAutoPlaying = true;

      const startY = window.scrollY;
      const heroTop = triggerEl.offsetTop;
      const heroHeight = triggerEl.offsetHeight;
      const vh = window.innerHeight;
      // End of pinned hero sequence (progress = 1.0, frame 239)
      const sequenceEndY = Math.max(startY, heroTop + heroHeight - vh);
      // Top of next section (#story) — next viewport height
      const nextSectionY = heroTop + heroHeight;

      const seqDurationMs = 3200; // Full 240-frame cinematic showcase at 60 FPS
      const revealDurationMs = 750; // Smooth glide into the next viewport (#story)
      const totalDurationMs = seqDurationMs + revealDurationMs;
      const t0 = performance.now();

      const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

      const step = (now: number) => {
        if (!isAutoPlaying || document.hidden) {
          stopAutoPlay();
          return;
        }
        const elapsed = now - t0;

        if (elapsed < seqDurationMs) {
          const p = Math.min(1, elapsed / seqDurationMs);
          const eased = easeInOutSine(p);
          const y = startY + (sequenceEndY - startY) * eased;
          window.scrollTo(0, y);
          autoPlayRaf = window.requestAnimationFrame(step);
        } else if (elapsed < totalDurationMs) {
          const p = Math.min(1, (elapsed - seqDurationMs) / revealDurationMs);
          const eased = easeOutCubic(p);
          const y = sequenceEndY + (nextSectionY - sequenceEndY) * eased;
          window.scrollTo(0, y);
          autoPlayRaf = window.requestAnimationFrame(step);
        } else {
          window.scrollTo(0, nextSectionY);
          stopAutoPlay(true);
        }
      };

      autoPlayRaf = window.requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (isAutoPlaying || performance.now() < inertiaGuardUntil) {
        e.preventDefault();
        return;
      }
      if (!hasAutoPlayed && window.scrollY <= 160 && e.deltaY > 4) {
        e.preventDefault();
        startOneScrollAutoPlay();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (isAutoPlaying || performance.now() < inertiaGuardUntil) {
        e.preventDefault();
        return;
      }
      if (
        !hasAutoPlayed &&
        touchStartY !== null &&
        window.scrollY <= 160 &&
        e.touches.length === 1
      ) {
        const deltaY = touchStartY - e.touches[0].clientY;
        if (deltaY > 14) {
          e.preventDefault();
          touchStartY = null;
          startOneScrollAutoPlay();
        }
      }
    };

    const onTouchEnd = () => {
      touchStartY = null;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isAutoPlaying) {
        if (e.key === "Escape") {
          stopAutoPlay();
        }
        return;
      }
      if (
        !hasAutoPlayed &&
        window.scrollY <= 40 &&
        (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ")
      ) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") {
          return;
        }
        e.preventDefault();
        startOneScrollAutoPlay();
      }
    };

    const onInteractiveClick = (e: MouseEvent) => {
      if (!isAutoPlaying) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button")) {
        stopAutoPlay();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("click", onInteractiveClick, { capture: true });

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
      stopAutoPlay();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("click", onInteractiveClick, { capture: true });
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
