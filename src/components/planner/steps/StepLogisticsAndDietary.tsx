"use client";

import React from "react";
import { Calendar, Check, MapPin, ShieldAlert, Truck } from "lucide-react";
import {
  DIETARY_CHIP_OPTIONS,
  SERVICE_PREFERENCE_OPTIONS,
  type AllergyStatusChoice,
  type PlannerFormState,
} from "@/components/planner/plannerData";
import { siteConfig } from "@/data/site-config";

export interface Step5Errors {
  date?: string;
  townOrCity?: string;
  postcode?: string;
}

export interface Step7Errors {
  allergyStatus?: string;
  allergyDetails?: string;
}

export function Step05DateAndLocation({
  form,
  onUpdateForm,
  errors,
}: {
  form: PlannerFormState;
  onUpdateForm: <K extends keyof PlannerFormState>(
    key: K,
    val: PlannerFormState[K]
  ) => void;
  errors: Step5Errors;
}) {
  return (
    <div className="space-y-6">
      {/* Date toggle */}
      <div className="rounded-2xl border border-white/12 bg-[#161816] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6F36B]">
          <Calendar className="h-3.5 w-3.5" />
          <span>Event Date (UK Format DD/MM/YYYY)</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            aria-pressed={!form.dateFlexible}
            onClick={() => onUpdateForm("dateFlexible", false)}
            className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors ${
              !form.dateFlexible
                ? "border-[#C6F36B] bg-[#C6F36B]/12 text-[#F7F6F2]"
                : "border-white/12 bg-[#101110] text-[#B9B9AF] hover:border-white/30"
            }`}
          >
            I know my event date
          </button>
          <button
            type="button"
            aria-pressed={form.dateFlexible}
            onClick={() => onUpdateForm("dateFlexible", true)}
            className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors ${
              form.dateFlexible
                ? "border-[#C6F36B] bg-[#C6F36B]/12 text-[#F7F6F2]"
                : "border-white/12 bg-[#101110] text-[#B9B9AF] hover:border-white/30"
            }`}
          >
            My date is flexible
          </button>
        </div>

        {!form.dateFlexible ? (
          <div className="mt-4">
            <div className="grid grid-cols-3 gap-3">
              <label className="block text-[11px] font-medium text-[#B9B9AF]">
                Day (DD)
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  placeholder="DD"
                  value={form.dateDay}
                  onChange={(e) =>
                    onUpdateForm("dateDay", e.target.value.replace(/\D/g, ""))
                  }
                  aria-label="Event day (DD)"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3 py-2.5 text-center text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
                />
              </label>
              <label className="block text-[11px] font-medium text-[#B9B9AF]">
                Month (MM)
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  placeholder="MM"
                  value={form.dateMonth}
                  onChange={(e) =>
                    onUpdateForm("dateMonth", e.target.value.replace(/\D/g, ""))
                  }
                  aria-label="Event month (MM)"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3 py-2.5 text-center text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
                />
              </label>
              <label className="block text-[11px] font-medium text-[#B9B9AF]">
                Year (YYYY)
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="YYYY"
                  value={form.dateYear}
                  onChange={(e) =>
                    onUpdateForm("dateYear", e.target.value.replace(/\D/g, ""))
                  }
                  aria-label="Event year (YYYY)"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3 py-2.5 text-center text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
                />
              </label>
            </div>
            {errors.date && (
              <p className="mt-2 text-xs text-rose-400">{errors.date}</p>
            )}
          </div>
        ) : (
          <div className="mt-4">
            <label className="block text-xs font-medium text-[#F7F6F2]">
              Approximate month or season (optional)
              <input
                type="text"
                value={form.flexibleDateNote}
                onChange={(e) =>
                  onUpdateForm("flexibleDateNote", e.target.value)
                }
                placeholder="e.g. Late August weekend, or autumn 2027"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
              />
            </label>
          </div>
        )}

        <p className="mt-3 text-[11px] text-[#B9B9AF]">
          Note: All dates are subject to availability confirmation with the catering provider during quotation.
        </p>
      </div>

      {/* Event Location */}
      <div className="rounded-2xl border border-white/12 bg-[#161816] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6F36B]">
          <MapPin className="h-3.5 w-3.5" />
          <span>Event Location</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#F7F6F2]">
              Town or city *
              <input
                type="text"
                value={form.townOrCity}
                onChange={(e) => onUpdateForm("townOrCity", e.target.value)}
                placeholder="e.g. London, Colombo, Toronto"
                aria-invalid={Boolean(errors.townOrCity)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
              />
            </label>
            {errors.townOrCity && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.townOrCity}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-[#F7F6F2]">
              Postal / ZIP code *
              <input
                type="text"
                value={form.postcode}
                onChange={(e) => onUpdateForm("postcode", e.target.value)}
                placeholder="e.g. SW1A 1AA, 00100, 10001"
                aria-invalid={Boolean(errors.postcode)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm uppercase text-[#F7F6F2] placeholder:normal-case placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
              />
            </label>
            {errors.postcode && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.postcode}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Step06ServicePreference({
  servicePreference,
  onSelectServicePreference,
}: {
  servicePreference: string;
  onSelectServicePreference: (pref: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SERVICE_PREFERENCE_OPTIONS.map((opt) => {
          const selected = servicePreference === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelectServicePreference(opt.id)}
              className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors ${
                selected
                  ? "border-[#C6F36B] bg-[#C6F36B]/10"
                  : "border-white/12 bg-[#161816] hover:border-white/30"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 shrink-0 text-[#C6F36B]" />
                  <span className="font-display text-base font-medium text-[#F7F6F2]">
                    {opt.title}
                  </span>
                </div>
                <span
                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    selected
                      ? "border-[#C6F36B] bg-[#C6F36B] text-[#101110]"
                      : "border-white/20 text-transparent"
                  }`}
                >
                  <Check className="h-3 w-3" />
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#B9B9AF]">
                {opt.description}
              </p>
            </button>
          );
        })}
      </div>

      <p className="rounded-xl border border-white/10 bg-[#161816] px-4 py-3 text-xs text-[#B9B9AF]">
        This records your <strong className="text-[#F7F6F2]">requested service preference</strong> — delivery radius, timings, and venue setup arrangements are always subject to confirmation with the catering provider.
      </p>
    </div>
  );
}

export function Step07DietaryAndAllergies({
  form,
  onUpdateForm,
  errors,
}: {
  form: PlannerFormState;
  onUpdateForm: <K extends keyof PlannerFormState>(
    key: K,
    val: PlannerFormState[K]
  ) => void;
  errors: Step7Errors;
}) {
  const toggleDietaryChip = (chip: string) => {
    const current = form.dietaryTags;
    if (chip === "No special preferences") {
      onUpdateForm(
        "dietaryTags",
        current.includes(chip) ? [] : ["No special preferences"]
      );
      return;
    }
    const withoutNone = current.filter((c) => c !== "No special preferences");
    const next = withoutNone.includes(chip)
      ? withoutNone.filter((c) => c !== chip)
      : [...withoutNone, chip];
    onUpdateForm("dietaryTags", next);
  };

  const allergyChoices: AllergyStatusChoice[] = ["Yes", "No", "Not sure yet"];

  return (
    <div className="space-y-6">
      {/* Dietary preferences */}
      <div className="rounded-2xl border border-white/12 bg-[#161816] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6F36B]">
          Dietary Preferences
        </p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          {DIETARY_CHIP_OPTIONS.map((chip) => {
            const active = form.dietaryTags.includes(chip);
            return (
              <button
                key={chip}
                type="button"
                aria-pressed={active}
                onClick={() => toggleDietaryChip(chip)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#C6F36B] text-[#101110]"
                    : "border border-white/15 bg-[#101110] text-[#F7F6F2]/85 hover:border-[#C6F36B]"
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        <label className="mt-4 block text-xs font-medium text-[#F7F6F2]">
          Additional dietary notes (optional)
          <input
            type="text"
            value={form.dietaryNotes}
            onChange={(e) => onUpdateForm("dietaryNotes", e.target.value)}
            placeholder="e.g. Around 15 vegetarian guests, mild spice for children..."
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
          />
        </label>
      </div>

      {/* SEPARATE explicit allergy section */}
      <div className="rounded-2xl border border-amber-400/25 bg-[#161816] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-300">
          Food Allergies &amp; Intolerances
        </p>
        <p className="mt-2 font-display text-base font-medium text-[#F7F6F2]">
          Does anyone attending have a food allergy or intolerance? *
        </p>

        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          {allergyChoices.map((choice) => {
            const selected = form.allergyStatus === choice;
            return (
              <button
                key={choice}
                type="button"
                aria-pressed={selected}
                onClick={() => onUpdateForm("allergyStatus", choice)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                  selected
                    ? "border-[#C6F36B] bg-[#C6F36B] text-[#101110]"
                    : "border-white/15 bg-[#101110] text-[#F7F6F2] hover:border-white/35"
                }`}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {errors.allergyStatus && (
          <p className="mt-2 text-xs text-rose-400">{errors.allergyStatus}</p>
        )}

        {form.allergyStatus === "Yes" && (
          <div className="mt-4">
            <label className="block text-xs font-medium text-[#F7F6F2]">
              Please list all allergies or intolerances *
              <textarea
                rows={3}
                value={form.allergyDetails}
                onChange={(e) => onUpdateForm("allergyDetails", e.target.value)}
                placeholder="e.g. Tree nuts (cashews), crustaceans, dairy, coeliac/gluten..."
                aria-invalid={Boolean(errors.allergyDetails)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
              />
            </label>
            {errors.allergyDetails && (
              <p className="mt-1.5 text-xs text-rose-400">
                {errors.allergyDetails}
              </p>
            )}
          </div>
        )}

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3.5 text-xs leading-relaxed text-[#F7F6F2]/85">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <p>{siteConfig.contact.allergenNotice}</p>
        </div>
      </div>
    </div>
  );
}
