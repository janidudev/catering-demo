"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BoundedFrameCache } from "@/lib/frame-sequence/frame-cache";
import { ProgressiveFrameLoader } from "@/lib/frame-sequence/frame-loader";
import { CanvasFrameRenderer } from "@/lib/frame-sequence/frame-renderer";
import type {
  FrameSequenceTelemetry,
  HeroSequenceManifest,
  SequenceVariantKey,
} from "@/lib/frame-sequence/types";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

declare global {
  interface Window {
    __CEYLON_HERO_SEQ__?: () => FrameSequenceTelemetry;
  }
}

interface VariantBudget {
  variant: SequenceVariantKey;
  maxCache: number;
  maxConcurrency: number;
  aheadWindow: number;
  behindWindow: number;
  maxDpr: number;
}

function selectAdaptiveBudget(): VariantBudget | null {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const navConn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  const saveData = Boolean(navConn?.saveData);

  if (prefersReduced || saveData) {
    return null;
  }

  const width = window.innerWidth;
  const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const slowNet =
    navConn?.effectiveType === "slow-2g" ||
    navConn?.effectiveType === "2g" ||
    navConn?.effectiveType === "3g";

  // Mobile portrait composition (< 768px)
  if (width < 768) {
    return {
      variant: "mobile",
      maxCache: deviceMemory <= 4 ? 24 : 32,
      maxConcurrency: slowNet ? 4 : 6,
      aheadWindow: slowNet ? 12 : 18,
      behindWindow: 6,
      maxDpr: 1.5,
    };
  }

  // Tablet / mid-range laptop / low-memory / slow-network desktop
  if (width < 1024 || deviceMemory <= 4 || slowNet) {
    return {
      variant: "tablet",
      maxCache: 40,
      maxConcurrency: slowNet ? 4 : 6,
      aheadWindow: 20,
      behindWindow: 8,
      maxDpr: 1.25,
    };
  }

  // Sharp 1440x810 desktop with low fill-rate DPR cap for locked 60fps scrubs
  return {
    variant: "desktop",
    maxCache: 56,
    maxConcurrency: 8,
    aheadWindow: 28,
    behindWindow: 10,
    maxDpr: 1.25,
  };
}

export interface UseFrameSequenceReturn {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isReady: boolean;
  setProgress: (progress: number) => void;
}

/**
 * Imperative HTML5 Canvas WebP frame sequence hook.
 * Zero React re-renders during scrolling — all frame scheduling, decoding,
 * LRU memory eviction, and Canvas draws occur via refs and rAF.
 */
export function useFrameSequence(): UseFrameSequenceReturn {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isReady, setIsReady] = useState(false);

  const stateRef = useRef<{
    totalFrames: number;
    targetFrame: number;
    direction: 1 | -1;
    rafId: number | null;
    cache: BoundedFrameCache | null;
    loader: ProgressiveFrameLoader | null;
    renderer: CanvasFrameRenderer | null;
    variant: SequenceVariantKey | "static-poster";
    width: number;
    height: number;
    ready: boolean;
  }>({
    totalFrames: 120,
    targetFrame: 0,
    direction: 1,
    rafId: null,
    cache: null,
    loader: null,
    renderer: null,
    variant: "static-poster",
    width: 0,
    height: 0,
    ready: false,
  });

  const scheduleDrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;
    const mqDesktop = window.matchMedia("(min-width: 768px)");

    const drawCurrent = () => {
      const s = stateRef.current;
      s.rafId = null;
      if (!s.renderer || !s.cache) return;
      const nearest = s.cache.getNearest(s.targetFrame);
      if (!nearest) return;

      const drew = s.renderer.draw(nearest.index, nearest.frame);
      if (drew && !s.ready) {
        s.ready = true;
        setIsReady(true);
      }
    };

    const scheduleDraw = () => {
      const s = stateRef.current;
      if (s.rafId === null) {
        s.rafId = window.requestAnimationFrame(drawCurrent);
      }
    };
    scheduleDrawRef.current = scheduleDraw;

    const teardownEngine = () => {
      const s = stateRef.current;
      if (s.rafId !== null) {
        window.cancelAnimationFrame(s.rafId);
        s.rafId = null;
      }
      s.loader?.destroy();
      s.loader = null;
      s.cache?.clear();
      s.cache = null;
      s.renderer = null;
      s.ready = false;
    };

    const initEngine = async () => {
      teardownEngine();
      const budget = selectAdaptiveBudget();
      if (!budget) {
        stateRef.current.variant = "static-poster";
        return;
      }

      try {
        const res = await fetch("/media/hero-sequence/manifest.json", {
          cache: "force-cache",
        });
        if (!res.ok || cancelled) return;
        const manifest = (await res.json()) as HeroSequenceManifest;
        if (cancelled) return;

        const variantInfo = manifest.variants[budget.variant] ?? manifest.variants.desktop;
        const cache = new BoundedFrameCache(
          budget.maxCache,
          variantInfo.width,
          variantInfo.height,
          0
        );
        const renderer = new CanvasFrameRenderer(canvas, budget.maxDpr);
        const loader = new ProgressiveFrameLoader({
          basePath: variantInfo.basePath,
          frameCount: variantInfo.frameCount,
          cache,
          maxConcurrency: budget.maxConcurrency,
          aheadWindow: budget.aheadWindow,
          behindWindow: budget.behindWindow,
          version: manifest.version,
          onFrameDecoded: (decodedIdx) => {
            const s = stateRef.current;
            // Redraw immediately if the newly decoded frame matches or improves upon what is shown
            const currentShown = s.renderer?.lastIndex ?? -1;
            const distNew = Math.abs(decodedIdx - s.targetFrame);
            const distOld = currentShown === -1 ? Infinity : Math.abs(currentShown - s.targetFrame);
            if (distNew <= distOld) {
              scheduleDraw();
            }
          },
        });

        const s = stateRef.current;
        s.totalFrames = variantInfo.frameCount;
        s.cache = cache;
        s.loader = loader;
        s.renderer = renderer;
        s.variant = variantInfo.name;
        s.width = variantInfo.width;
        s.height = variantInfo.height;

        // Stage A + B: Load Frame 0 + initial scroll buffer immediately
        loader.prioritize(s.targetFrame, 1);

        // Expose live telemetry getter for QA & memory verification
        window.__CEYLON_HERO_SEQ__ = (): FrameSequenceTelemetry => ({
          variant: s.variant,
          width: s.width,
          height: s.height,
          totalFrames: s.totalFrames,
          currentFrame: s.targetFrame,
          renderedFrame: s.renderer?.lastIndex ?? -1,
          cachedFrames: s.cache?.size ?? 0,
          maxCachedFrames: s.cache?.capacity ?? 0,
          estimatedBitmapMB: s.cache?.estimatedMB ?? 0,
          requestsStarted: s.loader?.requestsStarted ?? 0,
          requestsCompleted: s.loader?.requestsCompleted ?? 0,
          requestsAborted: s.loader?.requestsAborted ?? 0,
          redrawCount: s.renderer?.redrawCount ?? 0,
          decodeErrors: s.loader?.decodeErrors ?? 0,
          ready: s.ready,
        });
      } catch {
        // Gracefully remain on SSR poster if manifest fails
      }
    };

    void initEngine();

    resizeObserver = new ResizeObserver(() => {
      const s = stateRef.current;
      if (s.renderer && s.renderer.resize()) {
        scheduleDraw();
      }
    });
    resizeObserver.observe(canvas);

    const onBreakpointCross = () => {
      setIsReady(false);
      void initEngine();
    };
    mqDesktop.addEventListener("change", onBreakpointCross);

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      mqDesktop.removeEventListener("change", onBreakpointCross);
      teardownEngine();
      delete window.__CEYLON_HERO_SEQ__;
    };
  }, []);

  const setProgress = useCallback((progress: number) => {
    const s = stateRef.current;
    const clamped = Math.max(0, Math.min(1, progress));
    const nextFrame = Math.round(clamped * (s.totalFrames - 1));
    if (nextFrame === s.targetFrame && s.renderer?.lastIndex === nextFrame) {
      return;
    }

    const dir: 1 | -1 = nextFrame < s.targetFrame ? -1 : 1;
    s.targetFrame = nextFrame;
    s.direction = dir;
    s.loader?.prioritize(nextFrame, dir);
    scheduleDrawRef.current();
  }, []);

  return { canvasRef, isReady, setProgress };
}
