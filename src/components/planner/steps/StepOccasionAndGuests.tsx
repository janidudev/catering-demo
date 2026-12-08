"use client";

import React from "react";
import {
  Briefcase,
  Cake,
  Check,
  Compass,
  Heart,
  Minus,
  Music,
  Plus,
  Sparkles,
  Users,
  Wine,
} from "lucide-react";
import {
  GUEST_QUICK_PILLS,
  OCCASION_OPTIONS,
  type PlannerFormState,
} from "@/components/planner/plannerData";
import { playSelectPop, playTick } from "@/lib/plannerAudio";

const OCCASION_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Wedding: Sparkles,
  Birthday: Cake,
  "Family Gathering": Heart,
  "Corporate Event": Briefcase,
  "Community Celebration": Users,
  Anniversary: Wine,
  "Private Party": Music,
  "Something Else": Compass,
};

function getGuestVibeLabel(count: number): string {
  if (count <= 25) return "Intimate Table";
  if (count <= 60) return "Warm Family Gathering";
  if (count <= 130) return "Lively Celebration";
  if (count <= 240) return "Grand Banquet";
  return "Festival-Scale Feast";
}

export function Step01Occasion({
  eventType,
  onSelectEventType,
  form,
  onUpdateForm,
  error,
}: {
  eventType: string;
  onSelectEventType: (val: string) => void;
  form: PlannerFormState;
  onUpdateForm: <K extends keyof PlannerFormState>(
    key: K,
    val: PlannerFormState[K]
  ) => void;
  error?: string;
}) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {OCCASION_OPTIONS.map((opt) => {
          const selected = eventType === opt.id;
          const Icon = OCCASION_ICON_MAP[opt.id] ?? Sparkles;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                playSelectPop();
                onSelectEventType(opt.id);
              }}
              className={`group flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${
                selected
                  ? "border-[#C6F36B] bg-[#C6F36B]/12 text-[#F7F6F2] shadow-[0_8px_28px_rgba(198,243,107,0.12)]"
                  : "border-white/12 bg-[#161816] text-[#F7F6F2] hover:border-white/30 hover:bg-[#1B1E1B]"
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
                    selected
                      ? "border-[#C6F36B]/50 bg-[#C6F36B]/20 text-[#C6F36B]"
                      : "border-white/10 bg-[#101110] text-[#B9B9AF] group-hover:border-[#C6F36B]/30 group-hover:text-[#F7F6F2]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-base font-medium tracking-[-0.015em]">
                    {opt.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B9B9AF]">
                    {opt.caption}
                  </p>
                </div>
              </div>
              <span
                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  selected
                    ? "animate-planner-pop border-[#C6F36B] bg-[#C6F36B] text-[#101110]"
                    : "border-white/20 text-transparent"
                }`}
              >
                <Check className="h-3 w-3" />
              </span>
            </button>
          );
        })}
      </div>

      {eventType === "Something Else" && (
        <div className="animate-planner-step-forward rounded-2xl border border-white/12 bg-[#161816] p-4">
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Tell us a little about your occasion (optional)
            <input
              type="text"
              value={form.customOccasionNote}
              onChange={(e) => onUpdateForm("customOccasionNote", e.target.value)}
              placeholder="e.g. Engagement dinner, graduation lunch, almsgiving (dana)..."
              className="mt-2 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/55 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
        </div>
      )}

      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
}

export function Step02Guests({
  guestCount,
  onChangeGuestCount,
  error,
}: {
  guestCount: number;
  onChangeGuestCount: (count: number) => void;
  error?: string;
}) {
  const sliderValue = Math.min(500, Math.max(1, guestCount));
  const vibeLabel = getGuestVibeLabel(guestCount);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/12 bg-[#161816] p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6F36B]">
                <Users className="h-3.5 w-3.5" />
                Estimated Guest Count
              </span>
              <span
                key={vibeLabel}
                className="animate-planner-pop rounded-full border border-[#C6F36B]/30 bg-[#C6F36B]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#C6F36B]"
              >
                {vibeLabel}
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span
                key={guestCount}
                className="animate-planner-pop inline-block font-display text-5xl font-semibold tracking-[-0.04em] text-[#F7F6F2] sm:text-6xl"
              >
                {guestCount}
              </span>
              <span className="text-sm text-[#B9B9AF]">
                {guestCount === 1 ? "guest" : "guests"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                playTick();
                onChangeGuestCount(Math.max(1, guestCount - 5));
              }}
              aria-label="Decrease guest count by 5"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#101110] text-[#F7F6F2] transition-all duration-150 hover:border-[#C6F36B] hover:text-[#C6F36B] active:scale-90"
            >
              <Minus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                playTick();
                onChangeGuestCount(guestCount + 5);
              }}
              aria-label="Increase guest count by 5"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#101110] text-[#F7F6F2] transition-all duration-150 hover:border-[#C6F36B] hover:text-[#C6F36B] active:scale-90"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Range Slider */}
        <div className="mt-6">
          <label htmlFor="planner-guest-slider" className="sr-only">
            Estimated number of guests
          </label>
          <input
            id="planner-guest-slider"
            type="range"
            min={1}
            max={500}
            step={5}
            value={sliderValue}
            onChange={(e) => {
              playTick();
              onChangeGuestCount(Math.max(1, Number(e.target.value) || 1));
            }}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#C6F36B]"
          />
          <div className="mt-2 flex justify-between text-[11px] text-[#B9B9AF]">
            <span>Intimate</span>
            <span>Mid-size</span>
            <span>Large celebration</span>
          </div>
        </div>

        {/* Quick-select pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {GUEST_QUICK_PILLS.map((pill) => {
            const active = guestCount === pill.value;
            return (
              <button
                key={pill.label}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  playSelectPop();
                  onChangeGuestCount(pill.value);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 hover:-translate-y-0.5 active:scale-95 ${
                  active
                    ? "bg-[#C6F36B] text-[#101110] shadow-[0_4px_16px_rgba(198,243,107,0.25)]"
                    : "border border-white/15 bg-[#101110] text-[#F7F6F2] hover:border-[#C6F36B] hover:text-[#C6F36B]"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Exact manual entry */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <label className="flex flex-col gap-2 text-xs font-medium text-[#B9B9AF] sm:flex-row sm:items-center sm:justify-between">
            <span>Or enter an exact guest count (any size welcome):</span>
            <input
              type="number"
              min={1}
              inputMode="numeric"
              value={guestCount}
              onChange={(e) => {
                const parsed = parseInt(e.target.value, 10);
                if (!Number.isNaN(parsed) && parsed >= 1) {
                  onChangeGuestCount(parsed);
                }
              }}
              aria-label="Custom guest count"
              className="w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2 text-sm font-medium text-[#F7F6F2] focus:border-[#C6F36B] focus:outline-none sm:w-36"
            />
          </label>
        </div>
      </div>

      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
}
