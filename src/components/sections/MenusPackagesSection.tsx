"use client";

import React from "react";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { TextReveal } from "@/components/animation/TextReveal";
import { InteractiveMenuExplorer } from "@/components/menus/InteractiveMenuExplorer";
import { MenuPackageGrid } from "@/components/menus/MenuPackageGrid";

export function MenusPackagesSection() {
  return (
    <CinematicScrollSection
      id="menus"
      ariaLabel="Catering Packages and Menu Explorer"
      theme="dark"
      className="py-24 sm:py-32"
    >
      <div className="ceylon-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="type-eyebrow text-[#C6F36B]">
              Curated Collections · Bespoke Quotations
            </p>
            <TextReveal as="h2" className="mt-4 type-section-h2 text-[#F7F6F2]">
              Your occasion. Your perfect menu.
            </TextReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B9B9AF]">
            Choose a curated package below as your starting point, or compose a
            tailored shortlist in our interactive explorer. Every menu is quoted
            individually to your guest count and preferences.
          </p>
        </div>

        {/* All 10 Catering Packages */}
        <div className="mt-12">
          <MenuPackageGrid />
        </div>

        {/* Interactive Menu Explorer */}
        <InteractiveMenuExplorer />
      </div>
    </CinematicScrollSection>
  );
}
