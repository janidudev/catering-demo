"use client";

import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { useAssetStatus } from "@/hooks/useAssetStatus";
import { resolveCardThumbPath } from "@/lib/assets";
import { cateringPackages } from "@/data/catering-packages";
import type { CateringPackage } from "@/types/ceylon";

function PackageCard({ pkg }: { pkg: CateringPackage }) {
  const { scrollToQuoteWithPackage } = useEnquiry();
  const { src, handleError } = useAssetStatus(
    resolveCardThumbPath(pkg.imagePath, "/assets/images/placeholders/dark-landscape.svg"),
    "/assets/images/placeholders/dark-landscape.svg"
  );

  return (
    <article
      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border transition-all ${
        pkg.featured
          ? "border-[#C6F36B]/30 bg-[#171A17]"
          : "border-white/10 bg-[#141614]"
      }`}
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0F0E]">
          <img
            src={src}
            alt={pkg.name}
            loading="lazy"
            onError={handleError}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          {pkg.featured && (
            <span className="absolute left-3.5 top-3.5 rounded-full bg-[#C6F36B] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#101110]">
              Signature Collection
            </span>
          )}
        </div>

        <div className="p-5 sm:p-6">
          <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#F7F6F2]">
            {pkg.name}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#C6F36B]">
            {pkg.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#B9B9AF]">
            {pkg.description}
          </p>

          <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
            {pkg.includedHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#F7F6F2]/85"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6F36B]" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {pkg.idealFor.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] text-[#B9B9AF]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 p-5 sm:px-6">
        <p className="mb-3 text-[11px] leading-relaxed text-[#B9B9AF]">
          {pkg.dietaryNote}
        </p>
        <button
          type="button"
          onClick={() => scrollToQuoteWithPackage(pkg.name)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6F36B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#101110] transition-colors hover:bg-[#d5fa86]"
        >
          <span>{pkg.ctaLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}

export function MenuPackageGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {cateringPackages.map((pkg) => (
        <PackageCard key={pkg.id} pkg={pkg} />
      ))}
    </div>
  );
}
