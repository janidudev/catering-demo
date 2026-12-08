"use client";

import React, { useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import {
  ScrollFrameSequence,
  type SequenceKeyframe,
} from "@/components/animation/ScrollFrameSequence";
import { TextReveal } from "@/components/animation/TextReveal";
import { useEnquiry } from "@/context/EnquiryContext";

const LAMPRAIS_FRAMES: SequenceKeyframe[] = [
  {
    src: "/assets/images/food/lamprais/lamprais-closed.png",
    fallbackSrc: "/assets/images/placeholders/dark-landscape.svg",
    alt: "Closed banana-leaf baked Sri Lankan Burgher lamprais parcel",
    label: "01 Sealed Banana Leaf",
  },
  {
    src: "/assets/images/food/lamprais/lamprais-partial.png",
    fallbackSrc: "/assets/images/placeholders/dark-landscape.svg",
    alt: "Partially unfolded banana-leaf lamprais revealing fragrant samba rice",
    label: "02 Unfolding Aroma",
  },
  {
    src: "/assets/images/food/lamprais/lamprais-open.png",
    fallbackSrc: "/assets/images/placeholders/dark-landscape.svg",
    alt: "Opened Sri Lankan Burgher lamprais showing stock-cooked rice, frikkadels, brinjal moju, seeni sambol, ash plantain, and blachan",
    label: "03 Full Burgher Feast",
  },
];

const LAMPRAIS_ELEMENTS = [
  {
    title: "Stock-Cooked Samba Rice",
    detail: "Fragrant rice infused with spiced meat stock, ghee, and whole aromatics.",
  },
  {
    title: "Mixed Meat Curry & Frikkadels",
    detail: "Richly braised Sri Lankan meat curry paired with traditional spiced meatballs.",
  },
  {
    title: "Brinjal Moju & Ash Plantain",
    detail: "Sweet-tangy glazed aubergine pickle and savoury-spiced ash plantain curry.",
  },
  {
    title: "Seeni Sambol & Blachan",
    detail: "Caramelised onion relish and authentic roasted shrimp paste seasoning.",
  },
];

export function LampraisFeatureSection() {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const [manualStage, setManualStage] = useState<number | undefined>(undefined);
  const { isSelected, toggleItem } = useEnquiry();

  const lampraisSelected = isSelected("lamprais");

  return (
    <CinematicScrollSection
      id="lamprais"
      ariaLabel="Signature Lamprais Feature"
      theme="graphite"
      className="border-t border-white/10 py-24 sm:py-32"
    >
      <div ref={triggerRef} className="ceylon-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Visual sequence */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#101110] shadow-2xl">
              <ScrollFrameSequence
                frames={LAMPRAIS_FRAMES}
                triggerRef={triggerRef}
                activeIndexOverride={manualStage}
                className="h-full w-full"
              />
            </div>

            {/* Interactive stage controls (syncs nicely with keyboard / reduced motion / exploration) */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {LAMPRAIS_FRAMES.map((frame, idx) => {
                const isActive =
                  typeof manualStage === "number" ? manualStage === idx : idx === 2;
                return (
                  <button
                    key={frame.label}
                    type="button"
                    onClick={() =>
                      setManualStage((prev) => (prev === idx ? undefined : idx))
                    }
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-colors ${
                      isActive && typeof manualStage === "number"
                        ? "border-[#C6F36B] bg-[#C6F36B]/12 text-[#C6F36B]"
                        : "border-white/12 bg-[#171917] text-[#B9B9AF] hover:border-white/30 hover:text-[#F7F6F2]"
                    }`}
                  >
                    {frame.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[11px] text-[#B9B9AF]">
              Scroll to unwrap the parcel naturally, or select a stage above to inspect.
            </p>
          </div>

          {/* Editorial copy & ingredient breakdown */}
          <div className="lg:col-span-6">
            <p className="type-eyebrow text-[#C6F36B]">
              Signature Speciality · Burgher Heritage
            </p>
            <TextReveal as="h2" className="mt-4 type-section-h2 text-[#F7F6F2]">
              Banana-leaf baked Lamprais.
            </TextReveal>
            <p className="mt-5 type-lead text-[#F7F6F2]/85">
              One of Sri Lanka’s most treasured culinary traditions. Warm,
              stock-cooked samba rice and classic accompaniments are folded into
              a lightly singed banana leaf and slow-baked so every aroma melds
              together before it is opened at your table.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {LAMPRAIS_ELEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#181B18] p-4"
                >
                  <h3 className="font-display text-sm font-medium text-[#F7F6F2]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B9B9AF]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => toggleItem("lamprais")}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                  lampraisSelected
                    ? "border border-[#C6F36B] bg-[#C6F36B]/15 text-[#C6F36B]"
                    : "bg-[#C6F36B] text-[#101110] hover:bg-[#d5fa86]"
                }`}
              >
                {lampraisSelected ? (
                  <>
                    <Check className="h-4 w-4" />
                    Lamprais Added to Enquiry
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Add Lamprais to Quote
                  </>
                )}
              </button>
              <span className="text-xs text-[#B9B9AF]">
                Vegetarian &amp; shrimp-free options available on discussion
              </span>
            </div>
          </div>
        </div>
      </div>
    </CinematicScrollSection>
  );
}
