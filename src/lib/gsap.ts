"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let pluginsRegistered = false;

/**
 * Registers GSAP ScrollTrigger once on the client and configures mobile-safe
 * resize handling so address-bar collapse never triggers layout jumps.
 */
export function getGsap() {
  if (typeof window !== "undefined" && !pluginsRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
      limitCallbacks: true,
    });
    pluginsRegistered = true;
  }
  return { gsap, ScrollTrigger };
}

export interface ScrollRuntimeHandle {
  destroy: () => void;
}

/**
 * Configures pure native browser scrolling with a single coordinated GSAP
 * ScrollTrigger runtime and `visibilitychange` lifecycle management so
 * background tabs sleep the GSAP ticker and pause videos.
 */
export function initScrollRuntime(): ScrollRuntimeHandle | null {
  if (typeof window === "undefined") return null;

  const { gsap: g, ScrollTrigger: st } = getGsap();

  const onVisibilityChange = () => {
    if (document.hidden) {
      g.ticker.sleep();
      document.querySelectorAll("video").forEach((video) => {
        if (!video.paused) {
          video.pause();
        }
      });
    } else {
      g.ticker.wake();
      st.update();
    }
  };

  document.addEventListener("visibilitychange", onVisibilityChange);

  return {
    destroy: () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      g.ticker.wake();
    },
  };
}

export const GSAP_BREAKPOINTS = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  motionSafe: "(prefers-reduced-motion: no-preference)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;

export function createScrollMatchMedia() {
  const { gsap: g } = getGsap();
  return g.matchMedia();
}
