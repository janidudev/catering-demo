"use client";

import React, { useMemo, useState } from "react";
import { Check, Plus, Sparkles, X } from "lucide-react";
import {
  FEAST_OPTION_CARDS,
  STEP4_CATEGORY_TABS,
  getDishesForStep4Tab,
  resolvePlannerThumb,
  type Step4CategoryTabId,
} from "@/components/planner/plannerData";
import { foodMenu } from "@/data/food-menu";

function ThumbImage({
  src,
  alt,
  fallback,
}: {
  src: string;
  alt: string;
  fallback: string;
}) {
  const [errored, setErrored] = useState(false);
  const resolved = errored ? fallback : resolvePlannerThumb(src, fallback);
  return (
    <img
      src={resolved}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setErrored(true)}
      className="h-full w-full object-cover"
    />
  );
}

export function Step03FeastStyle({
  selectedPackageIds,
  onTogglePackage,
}: {
  selectedPackageIds: string[];
  onTogglePackage: (id: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {FEAST_OPTION_CARDS.map((card) => {
          const selected = selectedPackageIds.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onTogglePackage(card.id)}
              className={`group flex items-center gap-3.5 rounded-2xl border p-3 text-left transition-colors ${
                selected
                  ? "border-[#C6F36B] bg-[#C6F36B]/10"
                  : "border-white/12 bg-[#161816] hover:border-white/30"
              }`}
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#0D0E0D]">
                <ThumbImage
                  src={card.imagePath}
                  alt={card.name}
                  fallback="/assets/images/placeholders/dark-dish.svg"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-medium leading-snug text-[#F7F6F2]">
                  {card.name}
                </p>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-[#B9B9AF]">
                  {card.tagline}
                </p>
              </div>

              <span
                className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  selected
                    ? "border-[#C6F36B] bg-[#C6F36B] text-[#101110]"
                    : "border-white/20 text-transparent"
                }`}
              >
                <Check className="h-3 w-3" />
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-[#B9B9AF]">
        You can select multiple collections or choose &ldquo;Help Me Decide&rdquo;.
      </p>
    </div>
  );
}

export function Step04PersonaliseDishes({
  selectedPackageIds,
  selectedItemIds,
  onToggleItem,
  onRemoveItem,
  onSkipToNext,
}: {
  selectedPackageIds: string[];
  selectedItemIds: string[];
  onToggleItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onSkipToNext: () => void;
}) {
  const [activeTab, setActiveTab] = useState<Step4CategoryTabId>("rice");

  const dishMap = useMemo(
    () => new Map(foodMenu.map((d) => [d.id, d])),
    []
  );

  // Lazy-render ONLY the active category's dishes
  const activeDishes = useMemo(
    () => getDishesForStep4Tab(activeTab),
    [activeTab]
  );

  return (
    <div className="space-y-5">
      {/* Prominent optional skip CTA */}
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#C6F36B]/30 bg-[#C6F36B]/8 p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#C6F36B]" />
          <div>
            <p className="text-xs font-semibold text-[#F7F6F2]">
              Prefer our chefs to curate the balance?
            </p>
            <p className="text-[11px] text-[#B9B9AF]">
              Shortlisting dishes is completely optional — skip straight ahead if you like.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onSkipToNext}
          className="shrink-0 rounded-full border border-[#C6F36B] bg-[#101110] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C6F36B] transition-colors hover:bg-[#C6F36B] hover:text-[#101110]"
        >
          Let the catering team recommend a menu
        </button>
      </div>

      {/* Selected collections summary if any */}
      {selectedPackageIds.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#B9B9AF]">
          <span className="uppercase tracking-[0.12em]">Selected styles:</span>
          {selectedPackageIds.map((pkgId) => {
            const label =
              FEAST_OPTION_CARDS.find((c) => c.id === pkgId)?.name ?? pkgId;
            return (
              <span
                key={pkgId}
                className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[#F7F6F2]"
              >
                {label}
              </span>
            );
          })}
        </div>
      )}

      {/* Lightweight selected dishes tray */}
      {selectedItemIds.length > 0 && (
        <div className="rounded-2xl border border-white/12 bg-[#161816] p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C6F36B]">
            Shortlisted Dishes ({selectedItemIds.length})
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {selectedItemIds.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onRemoveItem(id)}
                className="inline-flex items-center gap-1 rounded-full border border-[#C6F36B]/30 bg-[#C6F36B]/12 px-2.5 py-1 text-[11px] text-[#F7F6F2] transition-colors hover:border-rose-400/50 hover:text-rose-200"
              >
                <span>{dishMap.get(id)?.name ?? id}</span>
                <X className="h-3 w-3" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 7 Category Tabs */}
      <div
        role="tablist"
        aria-label="Filter dishes by category"
        className="flex flex-wrap gap-1.5"
      >
        {STEP4_CATEGORY_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#C6F36B] text-[#101110]"
                  : "border border-white/12 bg-[#161816] text-[#B9B9AF] hover:border-white/30 hover:text-[#F7F6F2]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Category Dish List ONLY */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {activeDishes.map((dish) => {
          const selected = selectedItemIds.includes(dish.id);
          return (
            <button
              key={dish.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onToggleItem(dish.id)}
              className={`flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-colors ${
                selected
                  ? "border-[#C6F36B] bg-[#C6F36B]/10"
                  : "border-white/10 bg-[#161816] hover:border-white/25"
              }`}
            >
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#0D0E0D]">
                <ThumbImage
                  src={dish.imagePath}
                  alt={dish.name}
                  fallback="/assets/images/placeholders/dark-dish.svg"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-xs font-medium text-[#F7F6F2] sm:text-sm">
                  {dish.name}
                </p>
                <p className="truncate text-[11px] text-[#B9B9AF]">
                  {dish.dietaryTags.slice(0, 2).join(" · ")}
                </p>
              </div>
              <span
                className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                  selected
                    ? "border-[#C6F36B] bg-[#C6F36B] text-[#101110]"
                    : "border-white/20 text-[#B9B9AF]"
                }`}
              >
                {selected ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
