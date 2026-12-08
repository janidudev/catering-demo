"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Info,
  MessageSquare,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { useAssetStatus } from "@/hooks/useAssetStatus";
import { resolveCardThumbPath } from "@/lib/assets";
import { foodCategories, foodMenu } from "@/data/food-menu";
import { siteConfig } from "@/data/site-config";
import type { DietaryTag, FoodCategoryId, FoodItem } from "@/types/ceylon";

const DIETARY_FILTERS: DietaryTag[] = [
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Dairy-Free",
  "Nut-Free",
];

function MenuExplorerCard({ dish }: { dish: FoodItem }) {
  const { isSelected, toggleItem, openDishModal } = useEnquiry();
  const { src, handleError } = useAssetStatus(
    resolveCardThumbPath(dish.imagePath, "/assets/images/placeholders/dark-dish.svg"),
    "/assets/images/placeholders/dark-dish.svg"
  );
  const selected = isSelected(dish.id);

  return (
    <article
      onClick={() => toggleItem(dish.id)}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleItem(dish.id);
        }
      }}
      className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6F36B] ${
        selected
          ? "border-[#C6F36B]/70 bg-[#181C17]"
          : "border-white/10 bg-[#141614] hover:border-white/25"
      }`}
    >
      <div>
        <div className="flex items-start gap-3.5">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#0D0E0D]">
            <img
              src={src}
              alt={dish.name}
              loading="lazy"
              decoding="async"
              onError={handleError}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-display text-base font-medium leading-snug text-[#F7F6F2]">
                {dish.name}
              </h4>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openDishModal(dish);
                }}
                aria-label={`View details and allergens for ${dish.name}`}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#B9B9AF] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
              >
                <Info className="h-3.5 w-3.5" />
              </button>
            </div>
            {dish.altName && (
              <p className="mt-0.5 text-xs text-[#B9B9AF]">{dish.altName}</p>
            )}
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#B9B9AF]">
              {dish.description}
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {dish.dietaryTags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/6 px-2.5 py-0.5 text-[10px] text-[#B9B9AF]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/8 pt-3">
        <span className="truncate text-[11px] text-[#B9B9AF]">
          {dish.allergenNotes}
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleItem(dish.id);
          }}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            selected
              ? "bg-[#C6F36B] text-[#101110]"
              : "border border-white/15 bg-white/5 text-[#F7F6F2] hover:border-[#C6F36B] hover:text-[#C6F36B]"
          }`}
        >
          {selected ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Added
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              Add
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export function InteractiveMenuExplorer() {
  const {
    selectedItemIds,
    guestCount,
    setGuestCount,
    eventType,
    setEventType,
    clearItems,
    removeItem,
    openPlanner,
    getWhatsAppPayload,
  } = useEnquiry();

  const [activeCategory, setActiveCategory] = useState<FoodCategoryId | "all">(
    "all"
  );
  const [activeDietary, setActiveDietary] = useState<DietaryTag | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllItems, setShowAllItems] = useState(false);

  // Listen for chapter jump events from FlavourJourneySection
  useEffect(() => {
    const onFilterEvent = (e: Event) => {
      const custom = e as CustomEvent<FoodCategoryId>;
      if (custom.detail) {
        setActiveCategory(custom.detail);
        setShowAllItems(true);
      }
    };
    window.addEventListener("ceylon:filter-menu", onFilterEvent);
    return () => window.removeEventListener("ceylon:filter-menu", onFilterEvent);
  }, []);

  const dishNameMap = useMemo(
    () => new Map(foodMenu.map((item) => [item.id, item.name])),
    []
  );

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return foodMenu.filter((dish) => {
      if (activeCategory !== "all" && dish.category !== activeCategory) {
        return false;
      }
      if (activeDietary && !dish.dietaryTags.includes(activeDietary)) {
        return false;
      }
      if (q) {
        const haystack = [
          dish.name,
          dish.altName ?? "",
          dish.description,
          ...dish.mainIngredients,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, activeDietary, searchQuery]);

  const visibleDishes =
    showAllItems || searchQuery.trim() !== "" || activeCategory !== "all"
      ? filteredDishes
      : filteredDishes.slice(0, 12);

  const whatsappPreview = getWhatsAppPayload(dishNameMap);

  return (
    <div
      id="menus-explorer"
      className="mt-20 scroll-mt-20 rounded-3xl border border-white/12 bg-[#111311] p-5 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-[#C6F36B]">
            Interactive Menu Explorer · {foodMenu.length} Authentic Dishes
          </p>
          <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-[#F7F6F2] sm:text-3xl">
            Build your bespoke Sri Lankan shortlist.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#B9B9AF]">
            Filter by course, dietary preference, or ingredient. Add dishes to
            your enquiry and request a tailored quote — no fixed prices or
            online checkout.
          </p>
        </div>

        {/* Search box */}
        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B9B9AF]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dishes, ingredients..."
            aria-label="Search Ceylon Table menu"
            className="w-full rounded-full border border-white/15 bg-[#181A18] py-2.5 pl-10 pr-4 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/65 focus:border-[#C6F36B] focus:outline-none"
          />
        </div>
      </div>

      {/* Category & Dietary Filter Controls */}
      <div className="mt-6 space-y-4">
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              activeCategory === "all"
                ? "bg-[#C6F36B] text-[#101110]"
                : "border border-white/15 bg-white/5 text-[#F7F6F2]/85 hover:border-white/30"
            }`}
          >
            All Dishes ({foodMenu.length})
          </button>

          {foodCategories.map((cat) => {
            const count = foodMenu.filter((d) => d.category === cat.id).length;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#C6F36B] text-[#101110]"
                    : "border border-white/15 bg-white/5 text-[#F7F6F2]/85 hover:border-white/30"
                }`}
              >
                {cat.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#B9B9AF]">
            Dietary:
          </span>
          {DIETARY_FILTERS.map((tag) => {
            const active = activeDietary === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveDietary(active ? null : tag)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "border border-[#C6F36B] bg-[#C6F36B]/15 text-[#C6F36B]"
                    : "border border-white/12 text-[#B9B9AF] hover:border-white/30 hover:text-[#F7F6F2]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Enquiry Builder Bar */}
      <div className="mt-6 rounded-2xl border border-[#C6F36B]/25 bg-[#171B16] p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
            <label className="block">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-[#B9B9AF]">
                Occasion
              </span>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#101110] px-3 py-2 text-xs text-[#F7F6F2] focus:border-[#C6F36B] focus:outline-none"
              >
                {siteConfig.eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-[#B9B9AF]">
                Est. Guest Count
              </span>
              <input
                type="number"
                min={10}
                max={1000}
                value={guestCount}
                onChange={(e) =>
                  setGuestCount(Math.max(1, Number(e.target.value) || 1))
                }
                className="mt-1 w-full rounded-xl border border-white/15 bg-[#101110] px-3 py-2 text-xs text-[#F7F6F2] focus:border-[#C6F36B] focus:outline-none"
              />
            </label>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#F7F6F2]">
              {selectedItemIds.length === 0
                ? "Select dishes below to include in your quote"
                : `${selectedItemIds.length} ${
                    selectedItemIds.length === 1 ? "dish" : "dishes"
                  } staged for ${guestCount} guests`}
            </p>
            {selectedItemIds.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedItemIds.slice(0, 4).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => removeItem(id)}
                    title="Remove dish"
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-[#F7F6F2] hover:bg-red-500/20"
                  >
                    <span>{dishNameMap.get(id) ?? id}</span>
                    <span aria-hidden="true">×</span>
                  </button>
                ))}
                {selectedItemIds.length > 4 && (
                  <span className="text-[11px] text-[#C6F36B]">
                    +{selectedItemIds.length - 4} more
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end">
            {selectedItemIds.length > 0 && (
              <button
                type="button"
                onClick={clearItems}
                aria-label="Clear selected dishes"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#B9B9AF] transition-colors hover:border-red-400/50 hover:text-red-300"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => openPlanner(4)}
              className="inline-flex items-center gap-2 rounded-full bg-[#C6F36B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#101110] transition-colors hover:bg-[#d5fa86]"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {selectedItemIds.length > 0 && (
          <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3 text-[11px] text-[#B9B9AF]">
            <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#C6F36B]" />
            <span className="truncate">
              WhatsApp summary ready: {whatsappPreview.message.replace(/\n/g, " · ")}
            </span>
          </div>
        )}
      </div>

      {/* Dish Cards Grid */}
      {visibleDishes.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#141614] p-10 text-center">
          <p className="font-display text-lg text-[#F7F6F2]">
            No dishes match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setActiveDietary(null);
              setSearchQuery("");
            }}
            className="mt-4 rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-[#C6F36B]"
          >
            Reset Menu Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleDishes.map((dish) => (
            <MenuExplorerCard key={dish.id} dish={dish} />
          ))}
        </div>
      )}

      {/* Expand all button when showing initial subset */}
      {!showAllItems &&
        activeCategory === "all" &&
        searchQuery.trim() === "" &&
        filteredDishes.length > 12 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllItems(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.09em] text-[#F7F6F2] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
            >
              Show all {filteredDishes.length} dishes
            </button>
          </div>
        )}
    </div>
  );
}
