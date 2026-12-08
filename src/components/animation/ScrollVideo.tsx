"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  isAssetAvailable,
  resolveAssetPath,
  resolveOptimisedVideoPath,
} from "@/lib/assets";
import { getGsap } from "@/lib/gsap";

interface ScrollVideoProps {
  videoSrc?: string;
  mobileVideoSrc?: string;
  posterSrc: string;
  mobilePosterSrc?: string;
  fallbackSrc?: string;
  alt: string;
  triggerRef: React.RefObject<HTMLElement | null>;
  className?: string;
  sceneImages?: Array<{ src: string; alt: string }>;
}

/**
 * Lazy-loaded, device-specific scroll video for supporting cinematic sections
 * (Preparation & Weddings/Events).
 * - Buffers via `preload="auto"` only once within 900px of viewport so the small
 *   1.8–2.5 MB optimised MP4 is already in memory before scrubbing begins (zero
 *   mid-scroll HTTP 206 range stalls).
 * - Coalesced rAF + `seeked` / `requestVideoFrameCallback` scheduler synced directly
 *   to sticky scroll (`start: "top top"`, `end: "bottom bottom"`, `scrub: true`).
 */
export function ScrollVideo({
  videoSrc,
  mobileVideoSrc,
  posterSrc,
  mobilePosterSrc,
  fallbackSrc = "/assets/images/placeholders/dark-landscape.svg",
  alt,
  triggerRef,
  className = "",
}: ScrollVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [inPreloadRange, setInPreloadRange] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [failedVideo, setFailedVideo] = useState(false);

  // Detect device orientation once + listen only to breakpoint crossings
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const raf = window.requestAnimationFrame(() => setIsMobile(mq.matches));
    const onChange = (e: MediaQueryListEvent) => {
      setVideoReady(false);
      setIsMobile(e.matches);
    };
    mq.addEventListener("change", onChange);
    return () => {
      window.cancelAnimationFrame(raf);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  // Priority 2/3 IntersectionObserver: buffer supporting video 900px before entering
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInPreloadRange(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rawPoster = isMobile && mobilePosterSrc ? mobilePosterSrc : posterSrc;
  const resolvedPoster = resolveAssetPath(rawPoster, fallbackSrc);

  const selectedRawVideo =
    isMobile === null
      ? undefined
      : isMobile && mobileVideoSrc
        ? mobileVideoSrc
        : videoSrc;
  const optimisedVideo = resolveOptimisedVideoPath(selectedRawVideo);
  const shouldMountVideo =
    inPreloadRange &&
    Boolean(optimisedVideo) &&
    isAssetAvailable(optimisedVideo) &&
    !failedVideo;

  // Coalesced rAF seek scheduler scoped strictly to the sticky scroll travel
  useEffect(() => {
    const triggerEl = triggerRef.current;
    const containerEl = containerRef.current;
    if (!triggerEl || !containerEl || !shouldMountVideo) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const { gsap, ScrollTrigger } = getGsap();
    const videoEl = videoRef.current;
    if (!videoEl) return;

    let desiredTime = 0;
    let lastAppliedTime = -1;
    let isSeeking = false;
    let rafId: number | null = null;
    let isHidden = document.hidden;

    const flushSeek = () => {
      rafId = null;
      if (
        isHidden ||
        isSeeking ||
        videoEl.readyState < 2 ||
        !Number.isFinite(videoEl.duration) ||
        videoEl.duration <= 0
      ) {
        return;
      }
      let clamped = Math.max(0, Math.min(videoEl.duration - 0.04, desiredTime));
      if (videoEl.readyState < 4 && videoEl.buffered.length > 0) {
        const maxBuffered = videoEl.buffered.end(videoEl.buffered.length - 1);
        if (clamped > maxBuffered) {
          clamped = Math.max(0, maxBuffered - 0.04);
        }
      }
      if (Math.abs(clamped - lastAppliedTime) < 0.03) return;
      isSeeking = true;
      lastAppliedTime = clamped;
      try {
        videoEl.currentTime = clamped;
      } catch {
        isSeeking = false;
      }
    };

    const scheduleSeek = () => {
      if (rafId === null && !isHidden) {
        rafId = window.requestAnimationFrame(flushSeek);
      }
    };

    const onSeeked = () => {
      isSeeking = false;
      if (Math.abs(desiredTime - lastAppliedTime) >= 0.035) scheduleSeek();
    };

    const onVisibilityChange = () => {
      isHidden = document.hidden;
      if (isHidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    videoEl.addEventListener("seeked", onSeeked);
    document.addEventListener("visibilitychange", onVisibilityChange);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerEl,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
            desiredTime = self.progress * (videoEl.duration - 0.04);
            scheduleSeek();
          }
        },
      });
    }, containerEl);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      videoEl.removeEventListener("seeked", onSeeked);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      ctx.revert();
    };
  }, [triggerRef, shouldMountVideo, optimisedVideo]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#101110] ${className}`}
    >
      <img
        src={resolvedPoster}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center"
      />

      {shouldMountVideo && optimisedVideo && (
        <video
          ref={videoRef}
          key={optimisedVideo}
          src={optimisedVideo}
          muted
          playsInline
          preload="auto"
          aria-label={alt}
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setFailedVideo(true)}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-200 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Lightweight alpha vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101110]/85 via-[#101110]/25 to-[#101110]/45"
      />
    </div>
  );
}
