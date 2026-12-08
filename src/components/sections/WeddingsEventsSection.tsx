"use client";

import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { ScrollVideo } from "@/components/animation/ScrollVideo";
import { useEnquiry } from "@/context/EnquiryContext";

const EVENT_SCENES = [
  {
    src: "/assets/images/events/events-desktop.png",
    alt: "Contemporary English wedding dining venue arranged with Sri Lankan tableware",
  },
  {
    src: "/assets/images/catering/wedding-catering.png",
    alt: "Modern Sri Lankan catering buffet spread inside an English hall",
  },
];

export function WeddingsEventsSection() {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const { openPlanner } = useEnquiry();

  return (
    <CinematicScrollSection
      id="weddings-events"
      ariaLabel="Weddings and Contemporary English Events"
      theme="dark"
      className="border-t border-white/10"
    >
      <div
        ref={triggerRef}
        className="relative min-h-[85svh] h-[140svh] lg:h-[180svh] motion-reduce:h-auto motion-reduce:min-h-[75svh]"
      >
        <div className="sticky top-0 flex h-[85svh] min-h-[560px] w-full items-end overflow-hidden bg-[#101110] lg:h-[100svh]">
          {/* Unfiltered hardware-decoded video layer (zero CSS filter shaders on scroll) */}
          <div className="absolute inset-0">
            <ScrollVideo
              videoSrc="/assets/videos/events-desktop.mp4"
              mobileVideoSrc="/assets/videos/events-mobile.mp4"
              posterSrc="/assets/images/events/events-desktop.png"
              mobilePosterSrc="/assets/images/events/events-mobile.png"
              fallbackSrc="/assets/images/placeholders/dark-landscape.svg"
              alt="Contemporary UK wedding and celebratory dining setting"
              triggerRef={triggerRef}
              sceneImages={EVENT_SCENES}
            />
          </div>

          {/* Lightweight alpha-only dark scrims (no backdrop-blur or CSS filter re-rasterisation) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-[#101110]/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#101110]/95 via-[#101110]/55 to-[#101110]/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#101110]/85 via-[#101110]/35 to-transparent"
          />

          <div className="relative z-10 w-full py-14 sm:py-20">
            <div className="ceylon-container">
              <div className="max-w-3xl rounded-3xl border border-white/12 bg-[#101110]/80 p-6 sm:p-9">
                <p className="type-eyebrow text-[#C6F36B]">
                  Weddings &amp; Contemporary Events
                </p>
                <h2 className="mt-4 type-section-h2 text-[#F7F6F2]">
                  Designed for English country halls, barns, and city venues.
                </h2>
                <p className="mt-4 max-w-xl type-lead text-[#F7F6F2]/92">
                  Seamless buffet choreography, welcome short eats platters, and
                  thoughtful spice balance so every guest at your celebration
                  feels looked after.
                </p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => openPlanner(1)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C6F36B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#101110] transition-transform hover:scale-[1.02]"
                  >
                    <span>Plan Your Wedding Menu</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CinematicScrollSection>
  );
}
