"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Plus, ShieldAlert, Sparkles, X } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { useAssetStatus } from "@/hooks/useAssetStatus";

export function DishDetailModal() {
  const { activeDish, closeDishModal, isSelected, toggleItem } = useEnquiry();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [cutOpenForId, setCutOpenForId] = useState<string | null>(null);

  const viewCutOpen = Boolean(activeDish && cutOpenForId === activeDish.id);

  useEffect(() => {
    if (!activeDish) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDishModal();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeDish, closeDishModal]);

  const targetSrc = activeDish
    ? viewCutOpen && activeDish.cutOpenImagePath
      ? activeDish.cutOpenImagePath
      : activeDish.imagePath
    : "/assets/images/placeholders/dark-dish.svg";

  const { src, handleError } = useAssetStatus(
    targetSrc,
    "/assets/images/placeholders/dark-dish.svg"
  );

  if (!activeDish) return null;

  const selected = isSelected(activeDish.id);
  const hasCutOpen = Boolean(activeDish.cutOpenImagePath);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101110]/85 p-4 backdrop-blur-md sm:p-6"
      onClick={closeDishModal}
    >
      <div
        className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-white/15 bg-[#151715] text-[#F7F6F2] shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={closeDishModal}
          aria-label="Close dish details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#101110]/85 text-[#F7F6F2] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image panel */}
        <div className="relative flex flex-col justify-between bg-[#0D0E0D] p-6 md:col-span-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#181A18]">
            <img
              src={src}
              alt={
                viewCutOpen
                  ? `${activeDish.name} cut open showing filling`
                  : activeDish.name
              }
              onError={handleError}
              className="h-full w-full object-cover"
            />
          </div>

          {hasCutOpen && (
            <div className="mt-4 flex rounded-full border border-white/12 bg-[#181A18] p-1">
              <button
                type="button"
                onClick={() => setCutOpenForId(null)}
                className={`flex-1 rounded-full py-2 text-xs font-semibold transition-colors ${
                  !viewCutOpen
                    ? "bg-[#C6F36B] text-[#101110]"
                    : "text-[#B9B9AF] hover:text-[#F7F6F2]"
                }`}
              >
                Whole Presentation
              </button>
              <button
                type="button"
                onClick={() => setCutOpenForId(activeDish.id)}
                className={`flex-1 rounded-full py-2 text-xs font-semibold transition-colors ${
                  viewCutOpen
                    ? "bg-[#C6F36B] text-[#101110]"
                    : "text-[#B9B9AF] hover:text-[#F7F6F2]"
                }`}
              >
                Cut-Open Filling
              </button>
            </div>
          )}
        </div>

        {/* Details panel */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#C6F36B]">
                {activeDish.category.replace("-", " ")}
              </span>
              {activeDish.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/8 px-2.5 py-1 text-[11px] text-[#F7F6F2]">
                  <Sparkles className="h-3 w-3 text-[#C6F36B]" />
                  Signature Dish
                </span>
              )}
            </div>

            <h3
              id="dish-modal-title"
              className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-[#F7F6F2] sm:text-3xl"
            >
              {activeDish.name}
            </h3>
            {activeDish.altName && (
              <p className="mt-1 text-sm text-[#B9B9AF]">
                Also known as {activeDish.altName}
              </p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[#F7F6F2]/85 sm:text-base">
              {activeDish.description}
            </p>

            {/* Key Ingredients */}
            <div className="mt-6">
              <h4 className="type-eyebrow text-[#B9B9AF]">Key Ingredients</h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeDish.mainIngredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-[#F7F6F2]/90"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Dietary tags */}
            <div className="mt-5">
              <h4 className="type-eyebrow text-[#B9B9AF]">Dietary Profile</h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeDish.dietaryTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#232623] px-2.5 py-1 text-[11px] font-medium text-[#F7F6F2]/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Allergen notice */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3.5 text-xs leading-relaxed text-[#F7F6F2]/85">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <div>
                <span className="font-semibold text-amber-200">
                  Allergen Information:{" "}
                </span>
                {activeDish.allergenNotes}
              </div>
            </div>
          </div>

          {/* Action footer */}
          <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-[#B9B9AF]">
              Quoted bespoke to guest count &amp; occasion
            </span>
            <button
              type="button"
              onClick={() => toggleItem(activeDish.id)}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                selected
                  ? "border border-[#C6F36B] bg-[#C6F36B]/15 text-[#C6F36B]"
                  : "bg-[#C6F36B] text-[#101110] hover:bg-[#d5fa86]"
              }`}
            >
              {selected ? (
                <>
                  <Check className="h-4 w-4" />
                  Added to Quote Enquiry
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Add to Quote Enquiry
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
