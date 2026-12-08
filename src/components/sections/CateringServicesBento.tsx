"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CinematicScrollSection } from "@/components/animation/CinematicScrollSection";
import { TextReveal } from "@/components/animation/TextReveal";
import { useEnquiry } from "@/context/EnquiryContext";
import { useAssetStatus } from "@/hooks/useAssetStatus";
import { resolveCardThumbPath } from "@/lib/assets";
import { siteConfig } from "@/data/site-config";

function ServiceBentoCard({
  service,
  spanClass,
}: {
  service: (typeof siteConfig.services)[number];
  spanClass: string;
}) {
  const { scrollToQuoteWithPackage } = useEnquiry();
  const { src, handleError } = useAssetStatus(
    resolveCardThumbPath(service.imagePath, "/assets/images/placeholders/dark-landscape.svg"),
    "/assets/images/placeholders/dark-landscape.svg"
  );

  return (
    <article
      className={`group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#171917] p-6 sm:p-8 ${spanClass}`}
    >
      <img
        src={src}
        alt={service.title}
        loading="lazy"
        onError={handleError}
        className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101110] via-[#101110]/65 to-transparent"
      />

      <div className="relative z-10 max-w-lg">
        <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#F7F6F2]">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#F7F6F2]/85">
          {service.summary}
        </p>
        <button
          type="button"
          onClick={() => scrollToQuoteWithPackage(service.title)}
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#C6F36B] transition-transform group-hover:translate-x-0.5"
        >
          <span>Enquire for this occasion</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}

export function CateringServicesBento() {
  const { scrollToSection } = useEnquiry();

  return (
    <CinematicScrollSection
      id="catering"
      ariaLabel="Catering Services"
      theme="dark"
      className="py-24 sm:py-32"
    >
      <div className="ceylon-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="type-eyebrow text-[#C6F36B]">
              Catering Services · England, UK
            </p>
            <TextReveal as="h2" className="mt-4 type-section-h2 text-[#F7F6F2]">
              Tailored Sri Lankan hospitality for every gathering.
            </TextReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B9B9AF]">
            From formal English wedding banquets and Poruwa ceremonies to
            relaxed home birthdays and corporate lunches.
          </p>
        </div>

        {/* Asymmetric 12-column bento grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {siteConfig.services.map((service, index) => {
            const spanClass =
              index === 0
                ? "md:col-span-7 min-h-[380px]"
                : index === 1
                  ? "md:col-span-5 min-h-[380px]"
                  : index === 2 || index === 3
                    ? "md:col-span-4 min-h-[320px]"
                    : index === 4
                      ? "md:col-span-4 min-h-[320px]"
                      : "md:col-span-7 min-h-[300px]";

            return (
              <ServiceBentoCard
                key={service.id}
                service={service}
                spanClass={spanClass}
              />
            );
          })}

          {/* Dedicated Fresh Lime Conversion Bento Card */}
          <div className="flex min-h-[300px] flex-col justify-between rounded-3xl bg-[#C6F36B] p-6 text-[#101110] sm:p-8 md:col-span-5">
            <div>
              <p className="type-eyebrow text-[#101110]/70">
                Bespoke Event Planning
              </p>
              <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] sm:text-3xl">
                Hosting something custom? Let’s plan your table.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#101110]/80">
                Share your approximate guest count, postcode, and favourite
                dishes — we will prepare a clear, tailored menu proposal.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className="inline-flex items-center gap-2 rounded-full bg-[#101110] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F6F2] transition-transform hover:scale-[1.02]"
              >
                <span>Request a Bespoke Quote</span>
                <ArrowUpRight className="h-4 w-4 text-[#C6F36B]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </CinematicScrollSection>
  );
}
