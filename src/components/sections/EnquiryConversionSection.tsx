"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { TextReveal } from "@/components/animation/TextReveal";
import { useEnquiry } from "@/context/EnquiryContext";
import { foodMenu } from "@/data/food-menu";
import { siteConfig } from "@/data/site-config";
import { resolveAssetPath } from "@/lib/assets";

export function EnquiryConversionSection() {
  const {
    guestCount,
    eventType,
    selectedItemIds,
    selectedPackageIds,
    openPlanner,
    getWhatsAppPayload,
  } = useEnquiry();

  const [waPreviewOpen, setWaPreviewOpen] = useState(false);
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);

  const dishNameMap = useMemo(
    () => new Map(foodMenu.map((item) => [item.id, item.name])),
    []
  );

  const whatsapp = getWhatsAppPayload(dishNameMap);

  const heroDishImage = useMemo(
    () =>
      resolveAssetPath(
        "/assets/images/hero/scene-04-final-composition.png",
        "/assets/images/placeholders/dark-landscape.svg"
      ),
    []
  );

  const lampraisImage = useMemo(
    () =>
      resolveAssetPath(
        "/assets/images/food/lamprais/lamprais-open.png",
        "/assets/images/placeholders/dark-dish.svg"
      ),
    []
  );

  const weddingImage = useMemo(
    () =>
      resolveAssetPath(
        "/assets/images/catering/wedding-catering.png",
        "/assets/images/placeholders/dark-landscape.svg"
      ),
    []
  );

  const handleCopyWhatsApp = async () => {
    try {
      await navigator.clipboard.writeText(whatsapp.message);
      setCopiedWhatsApp(true);
      window.setTimeout(() => setCopiedWhatsApp(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const totalStagedCount = selectedItemIds.length + selectedPackageIds.length;

  return (
    <CinematicScrollSection
      id="contact"
      ariaLabel="Plan your feast and request a quote"
      theme="dark"
      className="py-24 sm:py-32"
    >
      <div className="ceylon-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Editorial Invitation & Primary Conversion Bento */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#151715] p-7 sm:p-10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="type-eyebrow text-[#C6F36B]">
                  GOOD FOOD. GREAT GATHERINGS.
                </p>

                {totalStagedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => openPlanner(selectedItemIds.length > 0 ? 4 : 3)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C6F36B]/40 bg-[#C6F36B]/12 px-3 py-1 text-[11px] font-semibold text-[#C6F36B] transition-colors hover:bg-[#C6F36B]/20"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>
                      {selectedPackageIds.length > 0 &&
                        `${selectedPackageIds.length} ${
                          selectedPackageIds.length === 1 ? "collection" : "collections"
                        }`}
                      {selectedPackageIds.length > 0 &&
                        selectedItemIds.length > 0 &&
                        " · "}
                      {selectedItemIds.length > 0 &&
                        `${selectedItemIds.length} ${
                          selectedItemIds.length === 1 ? "dish" : "dishes"
                        }`}{" "}
                      ready in planner
                    </span>
                  </button>
                )}
              </div>

              <TextReveal as="h2" className="mt-5 type-section-h2 text-[#F7F6F2]">
                Let&apos;s plan your feast.
              </TextReveal>

              <p className="mt-5 max-w-xl type-lead text-[#B9B9AF]">
                Tell us a little about your occasion and discover a catering
                experience built around you.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openPlanner(1)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C6F36B] px-7 py-4 text-xs font-semibold uppercase tracking-[0.09em] text-[#101110] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Start Planning</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                {!whatsapp.isDemoMode && whatsapp.url ? (
                  <a
                    href={whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#101110] px-6 py-4 text-xs font-semibold uppercase tracking-[0.09em] text-[#F7F6F2] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C6F36B]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setWaPreviewOpen((open) => !open)}
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#101110] px-6 py-4 text-xs font-semibold uppercase tracking-[0.09em] text-[#F7F6F2] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C6F36B]" />
                    <span>Chat on WhatsApp</span>
                  </button>
                )}
              </div>

              {/* Dynamic Demo WhatsApp Preview Drawer when clicked in portfolio mode */}
              {waPreviewOpen && whatsapp.isDemoMode && (
                <div className="mt-6 rounded-2xl border border-[#C6F36B]/30 bg-[#101110] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C6F36B]">
                      Your Ready-to-Send WhatsApp Order Summary
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyWhatsApp}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#C6F36B] px-3.5 py-1.5 text-[11px] font-semibold text-[#101110]"
                    >
                      {copiedWhatsApp ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-[#B9B9AF]">
                    Prepared for {eventType} (~{guestCount} guests
                    {selectedItemIds.length > 0
                      ? `, ${selectedItemIds.length} shortlisted dishes`
                      : ""}
                    ). Copy your formatted brief below to send directly to our kitchen team on WhatsApp.
                  </p>
                  <pre className="mt-3 max-h-44 overflow-auto rounded-xl border border-white/10 bg-[#151715] p-3 font-mono text-xs leading-relaxed text-[#F7F6F2]/90 whitespace-pre-wrap">
                    {whatsapp.message}
                  </pre>
                </div>
              )}
            </div>

            {/* Coverage & UK Allergen Summary */}
            <div className="mt-10 space-y-5 border-t border-white/10 pt-6">
              <div>
                <p className="type-eyebrow text-[#B9B9AF]">
                  Serving Regions Across England
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {siteConfig.contact.serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-white/10 bg-[#101110] px-3 py-1 text-[11px] text-[#F7F6F2]/85"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-3.5 text-xs leading-relaxed text-[#B9B9AF]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <p>{siteConfig.contact.allergenNotice}</p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Visual Composition + Restrained Fresh Lime Accent Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-3xl border border-white/12 bg-[#151715] min-h-[260px]">
              <img
                src={heroDishImage}
                alt="Overhead Sri Lankan celebratory spread with yellow rice, curries, and sambols"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101110]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C6F36B]">
                    9-Step Guided Planner
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-[#F7F6F2]">
                    Occasion, menu, dietary &amp; date in one flow.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/12 bg-[#151715]">
                <img
                  src={lampraisImage}
                  alt="Authentic Sri Lankan Burgher lamprais in banana leaf"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/12 bg-[#151715]">
                <img
                  src={weddingImage}
                  alt="Contemporary English wedding banquet dressed for Sri Lankan catering"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-3xl bg-[#C6F36B] p-6 text-[#101110]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#101110]/75">
                  Bespoke Quotations Only
                </p>
                <p className="mt-1.5 font-display text-xl font-medium tracking-[-0.02em]">
                  No fixed prices. Tailored around your guest count and dishes.
                </p>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#101110]/15 pt-3.5 text-xs">
                <span className="text-[#101110]/80">
                  Freshly home-cooked to order · Tailored delivery &amp; catering
                </span>
                <button
                  type="button"
                  onClick={() => openPlanner(1)}
                  className="inline-flex shrink-0 items-center gap-1 font-semibold uppercase tracking-[0.08em] text-[#101110] underline underline-offset-4"
                >
                  <span>Open Planner</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CinematicScrollSection>
  );
}
