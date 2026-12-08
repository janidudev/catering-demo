"use client";

import React, { useState } from "react";
import { ChevronDown, ShieldAlert } from "lucide-react";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { TextReveal } from "@/components/animation/TextReveal";
import { faqItems } from "@/data/faq";
import { siteConfig } from "@/data/site-config";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <CinematicScrollSection
      id="faq"
      ariaLabel="Frequently Asked Questions"
      theme="graphite"
      className="border-t border-white/10 py-24 sm:py-32"
    >
      <div className="ceylon-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="type-eyebrow text-[#C6F36B]">
                Planning &amp; Enquiries
              </p>
              <TextReveal as="h2" className="mt-4 type-section-h2 text-[#F7F6F2]">
                Questions answered clearly.
              </TextReveal>
              <p className="mt-4 text-sm leading-relaxed text-[#B9B9AF]">
                Everything you need to know about areas covered across England,
                custom menus, short eats platters, and dietary arrangements.
              </p>

              <div className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-amber-200">
                  <ShieldAlert className="h-4 w-4 text-amber-300" />
                  <span>UK Allergen Guidance</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#F7F6F2]/80">
                  {siteConfig.contact.allergenNotice}
                </p>
              </div>
            </div>
          </div>

          {/* Right accordion list */}
          <div className="cv-auto-section lg:col-span-8">
            <div className="divide-y divide-white/10 rounded-3xl border border-white/12 bg-[#161816]">
              {faqItems.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="px-5 sm:px-7">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <div className="flex items-baseline gap-3 sm:gap-4">
                        <span className="font-mono text-xs text-[#C6F36B]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-base font-medium text-[#F7F6F2] sm:text-lg">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#B9B9AF] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#C6F36B]" : ""
                        }`}
                      />
                    </button>

                    <div
                      id={`faq-panel-${item.id}`}
                      hidden={!isOpen}
                      className="pb-6 pl-7 pr-4 sm:pl-9"
                    >
                      <p className="text-sm leading-relaxed text-[#B9B9AF]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </CinematicScrollSection>
  );
}
