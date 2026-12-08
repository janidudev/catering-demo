import React from "react";
import { SmoothScrollInit } from "@/components/layout/SmoothScrollInit";
import { ProgressiveSections } from "@/components/layout/ProgressiveSections";
import { CulinaryStorySection } from "@/components/sections/CulinaryStorySection";
import { HeroSection } from "@/components/sections/HeroSection";

/**
 * React Server Component landing page:
 * - Priority 0/1: HeroSection (SSR first-frame WebP poster + editorial copy) & CulinaryStorySection
 * - Priority 2/3: ProgressiveSections (code-split + IntersectionObserver-gated below-the-fold modules)
 */
export default function HomePage() {
  return (
    <main id="main-content" className="relative w-full overflow-x-clip">
      <SmoothScrollInit />
      <HeroSection />
      <CulinaryStorySection />
      <ProgressiveSections />
    </main>
  );
}
