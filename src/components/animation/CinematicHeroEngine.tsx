"use client";

import React, { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

interface CinematicHeroEngineProps {
  triggerRef: React.RefObject<HTMLElement | null>;
  overlayRef: React.RefObject<HTMLElement | null>;
  vignetteRef: React.RefObject<HTMLElement | null>;
  alt: string;
}

/**
 * Production-grade cinematic hero renderer:
 * 1. Renders an SSR-visible responsive `<picture>` first-frame WebP poster immediately (Priority 0).
 * 2. After hydration, detects viewport orientation, `prefers-reduced-motion`, and network constraints
 *    BEFORE attaching a single device-matched zero-B-frame H.264 MP4 source (zero duplicate downloads).
 * 3. Uses a coalesced `requestAnimationFrame` + `seeked` / `requestVideoFrameCallback` seek scheduler
 *    driven by one GSAP ScrollTrigger — zero React state updates during scrolling.
 * 4. Executes 5-stage Apple-style hero choreography:
 *    - 0%       : Initial hero composition (exact first frame + editorial text + CTAs)
 *    - 0%–10%   : Hero text, CTAs, scroll cue & vignette fade smoothly away
 *    - 10%–90%  : Unobstructed full-viewport cinematic scrub (navbar softly retracts)
 *    - 90%–100% : Grand feast final-frame reveal hold + navbar restores
 *    - Reverse  : Deterministic reverse playback and text/nav restoration
 */
export function CinematicHeroEngine({
  triggerRef,
  overlayRef,
  vignetteRef,
  alt,
}: CinematicHeroEngineProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isPortraitFit, setIsPortraitFit] = useState(false);

  // Device-specific media selection (runs client-side ONLY after mount so SSR never loads wrong orientation)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navConn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
    const saveData = Boolean(navConn?.saveData);
    const slowNet =
      navConn?.effectiveType === "slow-2g" ||
      navConn?.effectiveType === "2g" ||
      navConn?.effectiveType === "3g";

    if (prefersReduced || saveData) {
      return;
    }

    const mqDesktop = window.matchMedia("(min-width: 768px)");

    const selectSource = () => {
      const desktop = mqDesktop.matches;
      setIsPortraitFit(!desktop);
      if (desktop) {
        setVideoSrc(
          slowNet
            ? "/assets/videos/opt/hero-desktop-low.v1.mp4"
            : "/assets/videos/opt/hero-desktop.v2.mp4"
        );
      } else {
        setVideoSrc(
          slowNet
            ? "/assets/videos/opt/hero-mobile-low.v1.mp4"
            : "/assets/videos/opt/hero-mobile.v2.mp4"
        );
      }
    };

    // Attach device-matched video source immediately on mount (poster is already preloaded in <head>)
    selectSource();

    // Only react to true breakpoint crossings (desktop <-> mobile orientation), not minor resizes
    const onMqChange = () => {
      setVideoReady(false);
      selectSource();
    };
    mqDesktop.addEventListener("change", onMqChange);

    return () => {
      mqDesktop.removeEventListener("change", onMqChange);
    };
  }, []);

  // Single coordinated ScrollTrigger + coalesced rAF seek scheduler
  useEffect(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const { gsap, ScrollTrigger } = getGsap();

    let desiredTime = 0;
    let lastAppliedTime = -1;
    let isSeeking = false;
    let rafId: number | null = null;
    let lastImmersed = false;

    const videoEl = videoRef.current;

    const emitImmersion = (immersed: boolean) => {
      if (immersed !== lastImmersed) {
        lastImmersed = immersed;
        window.dispatchEvent(
          new CustomEvent("ceylon:hero-immersion", { detail: { immersed } })
        );
      }
    };

    const flushSeek = () => {
      rafId = null;
      if (!videoEl || isSeeking) return;
      if (videoEl.readyState < 1 || !Number.isFinite(videoEl.duration) || videoEl.duration <= 0) {
        return;
      }

      let clamped = Math.max(0, Math.min(videoEl.duration - 0.02, desiredTime));

      // Guard against cold-network HTTP 206 stalls: if the video is still buffering,
      // clamp seeks to the furthest buffered timestamp until more bytes arrive.
      if (videoEl.readyState < 4 && videoEl.buffered.length > 0) {
        const maxBuffered = videoEl.buffered.end(videoEl.buffered.length - 1);
        if (clamped > maxBuffered) {
          clamped = Math.max(0, maxBuffered - 0.04);
        }
      }

      if (Math.abs(clamped - lastAppliedTime) < 0.015) return;

      isSeeking = true;
      lastAppliedTime = clamped;
      try {
        videoEl.currentTime = clamped;
      } catch {
        isSeeking = false;
      }
    };

    const scheduleSeek = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flushSeek);
      }
    };

    const onSeeked = () => {
      isSeeking = false;
      if (!document.hidden && videoEl && Math.abs(desiredTime - lastAppliedTime) >= 0.02) {
        scheduleSeek();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        isSeeking = false;
        if (videoEl && !videoEl.paused) {
          videoEl.pause();
        }
      } else if (videoEl && Math.abs(desiredTime - lastAppliedTime) >= 0.02) {
        scheduleSeek();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);

    const onBufferedMore = () => {
      if (!document.hidden && videoEl && !isSeeking && Math.abs(desiredTime - lastAppliedTime) >= 0.02) {
        scheduleSeek();
      }
    };

    if (videoEl) {
      videoEl.addEventListener("seeked", onSeeked);
      videoEl.addEventListener("progress", onBufferedMore);
      videoEl.addEventListener("canplaythrough", onBufferedMore);
      // Use requestVideoFrameCallback where supported to release seek lock on actual paint
      const rVfc = (
        videoEl as HTMLVideoElement & {
          requestVideoFrameCallback?: (cb: () => void) => number;
        }
      ).requestVideoFrameCallback;
      if (typeof rVfc === "function") {
        const trackFrame = () => {
          isSeeking = false;
        };
        rVfc.call(videoEl, trackFrame);
      }
    }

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

          // Map 0% -> 92% scroll across full 0 -> duration so 92% -> 100% holds cleanly on final frame
          if (!document.hidden && videoEl && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
            const videoProgress = Math.min(1, p / 0.92);
            desiredTime = videoProgress * (videoEl.duration - 0.02);
            scheduleSeek();
          }
        },
        onLeave: () => emitImmersion(false),
        onLeaveBack: () => emitImmersion(false),
      });
    }, triggerEl);

    return () => {
      emitImmersion(false);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (videoEl) {
        videoEl.removeEventListener("seeked", onSeeked);
        videoEl.removeEventListener("progress", onBufferedMore);
        videoEl.removeEventListener("canplaythrough", onBufferedMore);
      }
      ctx.revert();
    };
  }, [triggerRef, overlayRef, vignetteRef, videoSrc]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#101110]">
      {/* Priority 0: Server-rendered exact first-frame WebP poster (instant paint before JS hydrates) */}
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

      {/* Priority 1: Single device-matched zero-B-frame scrubbable MP4 (reveals seamlessly over identical frame 0) */}
      {videoSrc && (
        <video
          ref={videoRef}
          key={videoSrc}
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          aria-label={alt}
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          className={`absolute inset-0 h-full w-full object-center transition-opacity duration-200 ${
            isPortraitFit ? "object-cover" : "object-cover xl:object-cover"
          } ${videoReady ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
