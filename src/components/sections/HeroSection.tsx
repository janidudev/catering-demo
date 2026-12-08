"use client";

import React, { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CinematicHeroEngine } from "@/components/animation/CinematicHeroEngine";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { useEnquiry } from "@/context/EnquiryContext";
import { siteConfig } from "@/data/site-config";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const vignetteRef = useRef<HTMLDivElement | null>(null);
  const { scrollToSection } = useEnquiry();

  return (
    <CinematicScrollSection
      id="hero"
      ariaLabel="Ceylon Table hero showcase"
      theme="dark"
      className="relative"
    >
      {/* Stable svh scroll track preventing mobile browser toolbar jump recalculations */}
      <div
        ref={containerRef}
        className="relative h-[260svh] lg:h-[320svh] motion-reduce:h-[100svh]"
      >
        <div className="sticky top-0 flex h-[100svh] w-full items-end overflow-hidden bg-[#101110]">
          {/* Instant first-frame WebP poster + device-matched scrubbable video engine */}
          <div className="absolute inset-0">
            <CinematicHeroEngine
              triggerRef={containerRef}
              overlayRef={overlayRef}
              vignetteRef={vignetteRef}
              alt={siteConfig.hero.headline}
            />
          </div>

          {/* Readability vignette — fades out completely by 10% scroll for unobstructed cinema */}
          <div
            ref={vignetteRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-[#101110]/90 via-[#101110]/35 to-[#101110]/50 will-change-[opacity]"
          />

          {/* Accessible skip option for keyboard/screen-reader users */}
          <a
            href="#story"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#story");
            }}
            className="sr-only focus:not-sr-only focus:fixed focus:bottom-6 focus:right-6 focus:z-50 focus:rounded-full focus:bg-[#C6F36B] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#101110]"
          >
            Skip cinematic intro
          </a>

          {/* Foreground editorial typography — fades out cleanly between 0% and 10% scroll */}
          <div
            ref={overlayRef}
            className="relative z-10 w-full pb-10 pt-24 sm:pb-16 lg:pb-20 will-change-[opacity,transform]"
          >
            <div className="ceylon-container">
              <div className="max-w-4xl">
                <p className="type-eyebrow text-[#C6F36B]">
                  {siteConfig.hero.eyebrow}
                </p>

                <h1 className="mt-4 type-hero-h1 text-[#F7F6F2]">
                  {siteConfig.hero.headline}
                </h1>

                <p className="mt-5 max-w-2xl type-lead text-[#F7F6F2]/85">
                  {siteConfig.hero.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href={siteConfig.cta.primaryHref}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(siteConfig.cta.primaryHref);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C6F36B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-[#101110] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>{siteConfig.cta.primaryLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={siteConfig.cta.secondaryHref}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(siteConfig.cta.secondaryHref);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#101110]/55 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-[#F7F6F2] backdrop-blur-sm transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
                  >
                    <span>{siteConfig.cta.secondaryLabel}</span>
                  </a>
                </div>
              </div>

              {/* Scroll discovery indicator */}
              <div className="mt-10 flex items-center justify-between border-t border-white/12 pt-4 text-xs text-[#B9B9AF]">
                <span>Scroll to experience the culinary sequence</span>
                <button
                  type="button"
                  onClick={() => scrollToSection("#story")}
                  aria-label="Begin journey — scroll to Our Story"
                  className="inline-flex items-center gap-1.5 text-[#F7F6F2]/80 transition-colors hover:text-[#C6F36B]"
                >
                  <span>Begin journey</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CinematicScrollSection>
  );
}
