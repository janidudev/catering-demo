"use client";

import React, { useState } from "react";
import { Check, Eye, Info, Plus } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { useAssetStatus } from "@/hooks/useAssetStatus";
import { resolveCardThumbPath } from "@/lib/assets";
import type { FoodItem } from "@/types/ceylon";

interface ShortEatCardProps {
  item: FoodItem;
  className?: string;
  /** Render both whole and cut-open layers in place for instant zero-refetch toggling */
  preloadCutOpen?: boolean;
}

/**
 * Interactive Short Eat showcase card featuring a Whole vs Cut-Open toggle
 * for filled savouries, lightweight 400w WebP thumbnails, dietary badges,
 * and one-tap quote selection.
 */
export const ShortEatCard = React.memo(function ShortEatCard({
  item,
  className = "",
  preloadCutOpen = false,
}: ShortEatCardProps) {
  const { isSelected, toggleItem, openDishModal } = useEnquiry();
  const [showCutOpen, setShowCutOpen] = useState(false);

  const hasCutOpen = Boolean(item.cutOpenImagePath);
  const wholeThumb = resolveCardThumbPath(
    item.imagePath,
    "/assets/images/placeholders/light-dish.svg"
  );
  const cutThumb = hasCutOpen
    ? resolveCardThumbPath(
        item.cutOpenImagePath!,
        "/assets/images/placeholders/light-dish.svg"
      )
    : null;

  const singleTarget = showCutOpen && cutThumb ? cutThumb : wholeThumb;

  const wholeAsset = useAssetStatus(
    preloadCutOpen ? wholeThumb : singleTarget,
    "/assets/images/placeholders/light-dish.svg"
  );
  const cutAsset = useAssetStatus(
    cutThumb ?? wholeThumb,
    "/assets/images/placeholders/light-dish.svg"
  );

  const selected = isSelected(item.id);

  return (
    <article
      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#101110]/10 bg-white p-4 shadow-[0_8px_30px_rgba(16,17,16,0.04)] transition-colors hover:border-[#101110]/25 sm:p-5 ${className}`}
    >
      <div>
        {/* Product image + Whole/Cut-open switch */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFECE3]">
          {preloadCutOpen && hasCutOpen ? (
            <>
              <img
                src={wholeAsset.src}
                alt={item.name}
                loading="lazy"
                decoding="async"
                onError={wholeAsset.handleError}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${
                  showCutOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <img
                src={cutAsset.src}
                alt={`${item.name} cut open revealing spiced interior filling`}
                loading="lazy"
                decoding="async"
                onError={cutAsset.handleError}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${
                  showCutOpen ? "opacity-100" : "opacity-0"
                }`}
              />
            </>
          ) : (
            <img
              src={wholeAsset.src}
              alt={
                showCutOpen
                  ? `${item.name} cut open revealing spiced interior filling`
                  : item.name
              }
              loading="lazy"
              decoding="async"
              onError={wholeAsset.handleError}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}

          {hasCutOpen && (
            <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-2 rounded-full border border-[#101110]/10 bg-[#F7F6F2]/92 p-1 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setShowCutOpen(false)}
                aria-pressed={!showCutOpen}
                className={`flex-1 rounded-full py-1.5 text-[11px] font-semibold transition-colors ${
                  !showCutOpen
                    ? "bg-[#101110] text-[#F7F6F2]"
                    : "text-[#101110]/70 hover:text-[#101110]"
                }`}
              >
                Whole
              </button>
              <button
                type="button"
                onClick={() => setShowCutOpen(true)}
                aria-pressed={showCutOpen}
                className={`flex-1 rounded-full py-1.5 text-[11px] font-semibold transition-colors ${
                  showCutOpen
                    ? "bg-[#C6F36B] text-[#101110]"
                    : "text-[#101110]/70 hover:text-[#101110]"
                }`}
              >
                Cut-Open
              </button>
            </div>
          )}
        </div>

        {/* Copy */}
        <div className="mt-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-[#101110]">
                {item.name}
              </h3>
              {item.altName && (
                <p className="text-xs text-[#4A4D48]">{item.altName}</p>
              )}
            </div>

            <button
              type="button"
              onClick={() => openDishModal(item)}
              aria-label={`Inspect ${item.name} ingredients and allergens`}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#101110]/12 text-[#101110]/75 transition-colors hover:border-[#101110] hover:text-[#101110]"
            >
              <Info className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4A4D48]">
            {item.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.dietaryTags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#F7F6F2] px-2.5 py-1 text-[11px] font-medium text-[#101110]/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex items-center gap-2 border-t border-[#101110]/8 pt-4">
        <button
          type="button"
          onClick={() => toggleItem(item.id)}
          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
            selected
              ? "bg-[#101110] text-[#C6F36B]"
              : "bg-[#C6F36B] text-[#101110] hover:bg-[#b8ea56]"
          }`}
        >
          {selected ? (
            <>
              <Check className="h-3.5 w-3.5" />
              In Enquiry
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              Add to Platter
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => openDishModal(item)}
          className="inline-flex items-center justify-center gap-1 rounded-full border border-[#101110]/15 px-3.5 py-2.5 text-xs font-medium text-[#101110] transition-colors hover:border-[#101110]"
        >
          <Eye className="h-3.5 w-3.5" />
          Details
        </button>
      </div>
    </article>
  );
});
