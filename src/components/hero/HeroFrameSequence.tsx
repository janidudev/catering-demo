"use client";

import React, { useEffect, useRef } from "react";
import { useFrameSequence } from "@/hooks/useFrameSequence";
import { getGsap } from "@/lib/gsap";

interface HeroFrameSequenceProps {
  triggerRef: React.RefObject<HTMLElement | null>;
  overlayRef: React.RefObject<HTMLElement | null>;
  vignetteRef: React.RefObject<HTMLElement | null>;
  alt: string;
}

function smoothProgress(progress: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return t * t * (3 - 2 * t);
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
  const flagRef = useRef<HTMLDivElement>(null);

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
    let safetyTimer: number | null = null;
    let isAutoPlaying = false;
    let inertiaGuardUntil = 0;
    let touchStartY: number | null = null;

    const getHeroBounds = () => {
      const heroTop = triggerEl.offsetTop;
      const heroHeight = triggerEl.offsetHeight;
      const vh = window.innerHeight;
      return {
        heroTop,
        sequenceEndY: Math.max(0, heroTop + heroHeight - vh),
        nextSectionY: heroTop + heroHeight,
      };
    };

    const stopAutoPlay = (withInertiaGuard = false) => {
      if (autoPlayRaf !== null) {
        window.cancelAnimationFrame(autoPlayRaf);
        autoPlayRaf = null;
      }
      if (safetyTimer !== null) {
        window.clearTimeout(safetyTimer);
        safetyTimer = null;
      }
      isAutoPlaying = false;
      if (withInertiaGuard) {
        // Absorb residual trackpad/wheel momentum for 350ms after landing
        inertiaGuardUntil = performance.now() + 350;
      }
    };

    const startHeroTransition = (direction: "forward" | "reverse") => {
      if (isAutoPlaying) return;
      isAutoPlaying = true;

      const startY = window.scrollY;
      const { heroTop, sequenceEndY, nextSectionY } = getHeroBounds();
      const t0 = performance.now();

      const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

      if (direction === "forward") {
        const seqDurationMs = 3200; // Full 240-frame cinematic showcase at 60 FPS
        const revealDurationMs = 750; // Smooth glide into #story
        const totalDurationMs = seqDurationMs + revealDurationMs;

        // Hard safety fallback so scroll lock can never get stuck
        safetyTimer = window.setTimeout(() => {
          window.scrollTo(0, nextSectionY);
          stopAutoPlay(true);
        }, totalDurationMs + 400);

        const step = (now: number) => {
          if (!isAutoPlaying) return;
          if (document.hidden) {
            window.scrollTo(0, nextSectionY);
            stopAutoPlay(false);
            return;
          }
          const elapsed = now - t0;

          if (elapsed < seqDurationMs) {
            const p = Math.min(1, elapsed / seqDurationMs);
            const eased = easeInOutSine(p);
            window.scrollTo(0, startY + (sequenceEndY - startY) * eased);
            autoPlayRaf = window.requestAnimationFrame(step);
          } else if (elapsed < totalDurationMs) {
            const p = Math.min(1, (elapsed - seqDurationMs) / revealDurationMs);
            const eased = easeOutCubic(p);
            window.scrollTo(0, sequenceEndY + (nextSectionY - sequenceEndY) * eased);
            autoPlayRaf = window.requestAnimationFrame(step);
          } else {
            window.scrollTo(0, nextSectionY);
            stopAutoPlay(true);
          }
        };

        autoPlayRaf = window.requestAnimationFrame(step);
      } else {
        // Smooth cinematic reverse rewind back to hero top (scrollY = 0)
        const reverseDurationMs = 2000;

        safetyTimer = window.setTimeout(() => {
          window.scrollTo(0, heroTop);
          stopAutoPlay(true);
        }, reverseDurationMs + 400);

        const stepReverse = (now: number) => {
          if (!isAutoPlaying) return;
          if (document.hidden) {
            window.scrollTo(0, heroTop);
            stopAutoPlay(false);
            return;
          }
          const elapsed = now - t0;
          if (elapsed < reverseDurationMs) {
            const p = Math.min(1, elapsed / reverseDurationMs);
            const eased = easeInOutSine(p);
            window.scrollTo(0, startY + (heroTop - startY) * eased);
            autoPlayRaf = window.requestAnimationFrame(stepReverse);
          } else {
            window.scrollTo(0, heroTop);
            stopAutoPlay(true);
          }
        };

        autoPlayRaf = window.requestAnimationFrame(stepReverse);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (isAutoPlaying || performance.now() < inertiaGuardUntil) {
        e.preventDefault();
        return;
      }
      const y = window.scrollY;
      const { nextSectionY } = getHeroBounds();

      // Any downward scroll while inside the hero triggers full forward playback to #story
      if (e.deltaY > 4 && y < nextSectionY - 12) {
        e.preventDefault();
        startHeroTransition("forward");
        return;
      }

      // Any upward scroll from the top of #story or inside the hero smoothly rewinds to hero top
      if (e.deltaY < -4 && y > 12 && y <= nextSectionY + 48) {
        e.preventDefault();
        startHeroTransition("reverse");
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
      if (touchStartY !== null && e.touches.length === 1) {
        const deltaY = touchStartY - e.touches[0].clientY;
        const y = window.scrollY;
        const { nextSectionY } = getHeroBounds();

        if (deltaY > 14 && y < nextSectionY - 12) {
          e.preventDefault();
          touchStartY = null;
          startHeroTransition("forward");
          return;
        }
        if (deltaY < -14 && y > 12 && y <= nextSectionY + 48) {
          e.preventDefault();
          touchStartY = null;
          startHeroTransition("reverse");
        }
      }
    };

    const onTouchEnd = () => {
      touchStartY = null;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isAutoPlaying) {
        if (e.key === "Escape") {
          stopAutoPlay(false);
        }
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") {
        return;
      }
      const y = window.scrollY;
      const { nextSectionY } = getHeroBounds();

      if (
        (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") &&
        y < nextSectionY - 12
      ) {
        e.preventDefault();
        startHeroTransition("forward");
      } else if (
        (e.key === "ArrowUp" || e.key === "PageUp") &&
        y > 12 &&
        y <= nextSectionY + 48
      ) {
        e.preventDefault();
        startHeroTransition("reverse");
      }
    };

    const onInteractiveClick = (e: MouseEvent) => {
      if (!isAutoPlaying) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button")) {
        stopAutoPlay(false);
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
      const flagEl = flagRef.current;
      const desktopFlag = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");

      const updateFlag = (progress: number) => {
        if (!flagEl || !desktopFlag.matches) return;

        // Keep a soft presence through the rewind and clear the opening titles.
        const fade = smoothProgress(progress, 0.1, 0.48);
        const reveal = smoothProgress(progress, 0.58, 0.8);
        const exit = smoothProgress(progress, 0.94, 1);
        const travel = smoothProgress(progress, 0.1, 1);
        flagEl.style.opacity = ((0.24 * fade + 0.7 * reveal) * (1 - exit)).toFixed(3);
        flagEl.style.transform = `translate3d(0, ${(14 - 30 * travel).toFixed(2)}px, 0)`;
      };

      ScrollTrigger.create({
        trigger: triggerEl,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onRefresh: (self) => updateFlag(self.progress),
        onUpdate: (self) => {
          const p = self.progress;
          updateFlag(p);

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

      <div
        ref={flagRef}
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-[11%] left-[4.5%] hidden aspect-[3/4] w-[min(20.5vw,410px,44svh)] bg-[url('/assets/images/hero/sri-lanka-uk-flag-overlay-648.webp')] bg-contain bg-center bg-no-repeat opacity-0 will-change-[opacity,transform] ${
          isReady ? "motion-safe:min-[1024px]:block" : ""
        }`}
      />
    </div>
  );
}
