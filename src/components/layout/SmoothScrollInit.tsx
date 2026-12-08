"use client";

import { useEffect } from "react";
import { initScrollRuntime } from "@/lib/gsap";

/**
 * Mount-only client initializer for pure native scroll + coordinated GSAP
 * ScrollTrigger runtime and `visibilitychange` ticker pause/resume.
 */
export function SmoothScrollInit() {
  useEffect(() => {
    const handle = initScrollRuntime();
    return () => {
      handle?.destroy();
    };
  }, []);

  return null;
}
