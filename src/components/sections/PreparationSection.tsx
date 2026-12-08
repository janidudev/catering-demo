"use client";

import React, { useRef } from "react";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { IngredientReveal } from "@/components/animation/IngredientReveal";
import { ScrollVideo } from "@/components/animation/ScrollVideo";
import { TextReveal } from "@/components/animation/TextReveal";

const KEY_INGREDIENTS = [
  {
    name: "Fresh Curry Leaves",
    sinhalaName: "Karapincha",
    role: "Tempered in warm oil at the first crackle for unmistakable aromatic depth.",
  },
  {
    name: "Ceylon Cinnamon",
    sinhalaName: "Kurundu",
    role: "True alba-grade quills lending delicate sweetness without harsh bitterness.",
  },
  {
    name: "Pandan Leaves",
    sinhalaName: "Rampe",
    role: "Simmered into yellow rice, kiribath, and curries for gentle botanical warmth.",
  },
  {
    name: "Roasted Curry Powder",
    sinhalaName: "Thuna Paha",
    role: "Coriander, cumin, and fennel slow-roasted dark for rich meat and fish curries.",
  },
  {
    name: "Goraka & Tamarind",
    sinhalaName: "Garcinia",
    role: "Smoky-tart fruit essential for authentic fish ambul thiyal and coastal dishes.",
  },
  {
    name: "Fresh Coconut & Kithul",
    sinhalaName: "Pol & Hakuru",
    role: "Creamy coconut milk for balance and pure kithul jaggery for watalappan.",
  },
];

const PREP_SCENES = [
  {
    src: "/assets/images/preparation/scene-01-ingredients.png",
    alt: "Whole Sri Lankan spices and fresh curry leaves on dark surface",
  },
  {
    src: "/assets/images/preparation/cooking-vessel.png",
    alt: "Traditional dark clay cooking vessel with tempering spices",
  },
  {
    src: "/assets/images/preparation/scene-04-finished-dish.png",
    alt: "Finished slow-simmered Sri Lankan chicken curry",
  },
];

export function PreparationSection() {
  const triggerRef = useRef<HTMLDivElement | null>(null);

  return (
    <CinematicScrollSection
      id="preparation"
      ariaLabel="Ingredients and Preparation"
      theme="graphite"
      className="border-t border-white/10 py-24 sm:py-32"
    >
      <div ref={triggerRef} className="ceylon-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="type-eyebrow text-[#C6F36B]">
              From Scratch · Traditional Technique
            </p>
            <TextReveal as="h2" className="mt-4 type-section-h2 text-[#F7F6F2]">
              Great food begins with good ingredients.
            </TextReveal>
            <p className="mt-3 font-display text-xl text-[#B9B9AF] sm:text-2xl">
              Made with care. Shared with love.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#B9B9AF] sm:text-base">
              Every curry base is built patiently from whole roasted spices,
              freshly crushed garlic and ginger, aromatic pandan, and fresh
              curry leaves — never shortcuts or generic pastes.
            </p>

            <div className="mt-8">
              <IngredientReveal ingredients={KEY_INGREDIENTS} />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#101110] shadow-2xl">
              <ScrollVideo
                videoSrc="/assets/videos/preparation-desktop.mp4"
                mobileVideoSrc="/assets/videos/preparation-mobile.mp4"
                posterSrc="/assets/images/preparation/cooking-vessel.png"
                fallbackSrc="/assets/images/placeholders/dark-landscape.svg"
                alt="Slow-simmered Sri Lankan preparation over warm flame"
                triggerRef={triggerRef}
                sceneImages={PREP_SCENES}
              />
            </div>
          </div>
        </div>
      </div>
    </CinematicScrollSection>
  );
}
