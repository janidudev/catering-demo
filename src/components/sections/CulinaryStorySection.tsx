"use client";

import React from "react";
import { Check } from "lucide-react";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { EditorialImageReveal } from "@/components/animation/EditorialImageReveal";
import { TextReveal } from "@/components/animation/TextReveal";
import { siteConfig } from "@/data/site-config";

export function CulinaryStorySection() {
  return (
    <CinematicScrollSection
      id="story"
      ariaLabel="Our Culinary Story"
      theme="light"
      className="py-24 sm:py-32"
    >
      <div className="ceylon-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="type-eyebrow text-[#4A4D48]">Our Culinary Story</p>
            <TextReveal as="h2" className="mt-4 type-section-h2 text-[#101110]">
              {siteConfig.about.headline}
            </TextReveal>

            <p className="mt-6 type-lead text-[#101110]/85">
              {siteConfig.about.body}
            </p>

            <ul className="mt-8 space-y-3.5 border-t border-[#101110]/12 pt-7">
              {siteConfig.about.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#101110]/85"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#101110] text-[#C6F36B]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right asymmetric editorial imagery */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 lg:col-span-7">
            <div className="sm:col-span-7">
              <EditorialImageReveal
                src={siteConfig.about.imagePath}
                fallbackSrc="/assets/images/placeholders/light-editorial.svg"
                alt="Hands preparing fresh Sri Lankan spices and curry leaves"
                aspectClassName="aspect-[4/5]"
                caption="Whole Ceylon spices tempered with fresh curry leaves and pandan."
              />
            </div>

            <div className="flex flex-col justify-between gap-6 sm:col-span-5">
              <EditorialImageReveal
                src="/assets/images/story/fresh-spices.png"
                fallbackSrc="/assets/images/placeholders/light-editorial.svg"
                alt="Fresh Sri Lankan spices including cinnamon quills, curry leaves, turmeric, and coconut"
                aspectClassName="aspect-square"
                caption="Roasted curry powder, Ceylon cinnamon, goraka, and fresh coconut."
              />

              <div className="rounded-2xl border border-[#101110]/10 bg-white p-6">
                <p className="type-eyebrow text-[#4A4D48]">Balanced Craft</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#101110]/80">
                  Sri Lankan cooking is defined by contrast — earthy roasted
                  spices lifted by bright lime, sweet caramelised onions, and
                  velvety coconut milk, tailored thoughtfully for every guest.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CinematicScrollSection>
  );
}
