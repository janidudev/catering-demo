"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Copy, ShieldAlert } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { foodMenu } from "@/data/food-menu";
import { siteConfig } from "@/data/site-config";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  townOrCity: string;
  postcode: string;
  deliveryPreference: string;
  dietaryRequirements: string;
  allergies: string;
  additionalInfo: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const POSTAL_CODE_REGEX = /^[A-Z0-9][A-Z0-9\s-]{1,14}[A-Z0-9]?$/i;
const INTERNATIONAL_PHONE_REGEX = /^\+?[\d\s().-]{7,22}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function QuoteEnquiryForm() {
  const {
    selectedItemIds,
    selectedPackageId,
    guestCount,
    eventType,
    toggleItem,
    setGuestCount,
    setEventType,
  } = useEnquiry();

  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    eventType,
    eventDate: "",
    guestCount: String(guestCount),
    townOrCity: "",
    postcode: "",
    deliveryPreference: siteConfig.deliveryOptions[0] ?? "Venue Delivery & Setup",
    dietaryRequirements: "",
    allergies: "",
    additionalInfo: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [quickPickId, setQuickPickId] = useState<string>("");
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const dishNameMap = useMemo(
    () => new Map(foodMenu.map((item) => [item.id, item.name])),
    []
  );

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    const phoneTrimmed = form.phone.trim();
    if (
      !INTERNATIONAL_PHONE_REGEX.test(phoneTrimmed) ||
      phoneTrimmed.replace(/\D/g, "").length < 7
    ) {
      next.phone = "Please enter a valid phone number (including country code if international).";
    }
    if (!form.eventType) {
      next.eventType = "Please select an event type.";
    }
    if (!form.eventDate) {
      next.eventDate = "Please choose your preferred event date.";
    }
    const guestsNum = Number(form.guestCount);
    if (!Number.isFinite(guestsNum) || guestsNum < 10) {
      next.guestCount = "Please enter an estimated guest count (minimum 10).";
    }
    if (!form.townOrCity.trim()) {
      next.townOrCity = "Please enter your town or city.";
    }
    if (!POSTAL_CODE_REGEX.test(form.postcode.trim())) {
      next.postcode = "Please enter a valid postal or ZIP code (e.g. SW1A 1AA, 00100, or 10001).";
    }
    if (!form.deliveryPreference) {
      next.deliveryPreference = "Please choose a delivery or collection preference.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const selectedDishes =
      selectedItemIds.length > 0
        ? selectedItemIds.map((id) => dishNameMap.get(id) ?? id).join(", ")
        : "No individual dishes shortlisted yet (open to recommendations)";

    const summary = [
      `CEYLON TABLE — QUOTE ENQUIRY PREVIEW (PORTFOLIO DEMO)`,
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Event Type: ${form.eventType}`,
      `Preferred Date: ${form.eventDate}`,
      `Estimated Guests: ${form.guestCount}`,
      `Town / City: ${form.townOrCity.trim()}`,
      `Postal / ZIP Code: ${form.postcode.trim().toUpperCase()}`,
      `Service Preference: ${form.deliveryPreference}`,
      `Package Interest: ${selectedPackageId ?? "Bespoke / Not specified"}`,
      `Selected Menu Items: ${selectedDishes}`,
      `Dietary Requirements: ${form.dietaryRequirements.trim() || "None specified"}`,
      `Allergies & Intolerances: ${form.allergies.trim() || "None declared"}`,
      `Additional Notes: ${form.additionalInfo.trim() || "None"}`,
    ].join("\n");

    setSubmittedSummary(summary);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  if (submittedSummary) {
    return (
      <div className="rounded-3xl border border-[#C6F36B]/40 bg-[#151815] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#C6F36B]" />
          <div>
            <p className="type-eyebrow text-[#C6F36B]">
              Demo Preview Mode · Validation Complete
            </p>
            <h3 className="mt-2 font-display text-2xl font-medium text-[#F7F6F2]">
              Your quote enquiry summary is ready.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B9B9AF]">
              This is a portfolio concept preview by JaniduDev Studio — no email
              was transmitted to a live inbox. Below is the exact structured
              enquiry payload a live client deployment sends.
            </p>
          </div>
        </div>

        <pre className="mt-6 max-h-72 overflow-auto rounded-2xl border border-white/10 bg-[#0D0E0D] p-4 font-mono text-xs leading-relaxed text-[#F7F6F2]/90 whitespace-pre-wrap">
          {submittedSummary}
        </pre>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 rounded-full bg-[#C6F36B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#101110]"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{copiedSummary ? "Copied Summary" : "Copy Enquiry Summary"}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubmittedSummary(null)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F6F2] hover:border-white/35"
          >
            Edit Enquiry Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-white/12 bg-[#151715] p-6 sm:p-8"
    >
      <div className="border-b border-white/10 pb-5">
        <p className="type-eyebrow text-[#C6F36B]">Custom Quote Request</p>
        <h3 className="mt-2 font-display text-2xl font-medium text-[#F7F6F2]">
          Tell us about your celebration.
        </h3>
        <p className="mt-1.5 text-xs text-[#B9B9AF]">
          Fields marked with * are required so we can check availability and
          prepare a tailored quotation.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* 1. Full Name */}
        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Full Name *
            <input
              type="text"
              required
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="e.g. Amaya Perera"
              aria-invalid={Boolean(errors.fullName)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/50 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
          {errors.fullName && (
            <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
          )}
        </div>

        {/* 2. Email */}
        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Email Address *
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="name@example.co.uk"
              aria-invalid={Boolean(errors.email)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/50 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
          {errors.email && (
            <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
          )}
        </div>

        {/* 3. UK Phone */}
        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Phone Number *
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="e.g. 07700 900123"
              aria-invalid={Boolean(errors.phone)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/50 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
          {errors.phone && (
            <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
          )}
        </div>

        {/* 4. Event Type */}
        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Event Type *
            <select
              value={form.eventType}
              onChange={(e) => {
                updateField("eventType", e.target.value);
                setEventType(e.target.value);
              }}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] focus:border-[#C6F36B] focus:outline-none"
            >
              {siteConfig.eventTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>
          {errors.eventType && (
            <p className="mt-1 text-xs text-rose-400">{errors.eventType}</p>
          )}
        </div>

        {/* 5. Event Date */}
        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Preferred Event Date *
            <input
              type="date"
              required
              value={form.eventDate}
              onChange={(e) => updateField("eventDate", e.target.value)}
              aria-invalid={Boolean(errors.eventDate)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
          {errors.eventDate && (
            <p className="mt-1 text-xs text-rose-400">{errors.eventDate}</p>
          )}
        </div>

        {/* 6. Guest Count */}
        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Estimated Guest Count *
            <input
              type="number"
              min={10}
              max={1000}
              required
              value={form.guestCount}
              onChange={(e) => {
                updateField("guestCount", e.target.value);
                const parsed = Number(e.target.value);
                if (Number.isFinite(parsed) && parsed > 0) {
                  setGuestCount(parsed);
                }
              }}
              aria-invalid={Boolean(errors.guestCount)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
          {errors.guestCount && (
            <p className="mt-1 text-xs text-rose-400">{errors.guestCount}</p>
          )}
        </div>

        {/* 7. Town / City */}
        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Town or City (England) *
            <input
              type="text"
              required
              value={form.townOrCity}
              onChange={(e) => updateField("townOrCity", e.target.value)}
              placeholder="e.g. Guildford, London, Reading"
              aria-invalid={Boolean(errors.townOrCity)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/50 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
          {errors.townOrCity && (
            <p className="mt-1 text-xs text-rose-400">{errors.townOrCity}</p>
          )}
        </div>

        {/* 8. UK Postcode */}
        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Postal / ZIP Code *
            <input
              type="text"
              required
              value={form.postcode}
              onChange={(e) => updateField("postcode", e.target.value)}
              placeholder="e.g. GU1 3AB"
              aria-invalid={Boolean(errors.postcode)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm uppercase text-[#F7F6F2] placeholder:normal-case placeholder:text-[#B9B9AF]/50 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
          {errors.postcode && (
            <p className="mt-1 text-xs text-rose-400">{errors.postcode}</p>
          )}
        </div>

        {/* 9. Delivery / Collection Preference */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Delivery or Collection Preference *
            <select
              value={form.deliveryPreference}
              onChange={(e) =>
                updateField("deliveryPreference", e.target.value)
              }
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] focus:border-[#C6F36B] focus:outline-none"
            >
              {siteConfig.deliveryOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* 10. Selected Menu Items */}
        <div className="sm:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#F7F6F2]">
              Selected Menu Items ({selectedItemIds.length})
            </span>
            {selectedPackageId && (
              <span className="rounded-full bg-[#C6F36B]/15 px-2.5 py-0.5 text-[11px] text-[#C6F36B]">
                Package: {selectedPackageId}
              </span>
            )}
          </div>

          <div className="mt-2 flex gap-2">
            <select
              aria-label="Quick add a dish to enquiry"
              value={quickPickId}
              onChange={(e) => {
                const val = e.target.value;
                if (val) {
                  toggleItem(val);
                  setQuickPickId("");
                }
              }}
              className="w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-xs text-[#F7F6F2] focus:border-[#C6F36B] focus:outline-none"
            >
              <option value="">
                + Add a dish directly from the menu inventory...
              </option>
              {foodMenu.map((dish) => (
                <option key={dish.id} value={dish.id}>
                  {dish.name} ({dish.category})
                </option>
              ))}
            </select>
          </div>

          {selectedItemIds.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {selectedItemIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleItem(id)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#C6F36B]/30 bg-[#C6F36B]/10 px-3 py-1 text-[11px] text-[#C6F36B] hover:bg-red-500/15 hover:text-red-300"
                >
                  <span>{dishNameMap.get(id) ?? id}</span>
                  <span aria-hidden="true">×</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 11. Dietary Requirements */}
        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Dietary Requirements
            <input
              type="text"
              value={form.dietaryRequirements}
              onChange={(e) =>
                updateField("dietaryRequirements", e.target.value)
              }
              placeholder="e.g. Vegetarian guests, halal discussion, mild spice"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/50 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
        </div>

        {/* 12. Allergies */}
        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Allergies &amp; Intolerances
            <input
              type="text"
              value={form.allergies}
              onChange={(e) => updateField("allergies", e.target.value)}
              placeholder="e.g. Tree nuts, crustaceans, gluten, dairy"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/50 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
        </div>

        {/* 13. Additional Info */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Additional Information
            <textarea
              rows={3}
              value={form.additionalInfo}
              onChange={(e) => updateField("additionalInfo", e.target.value)}
              placeholder="Share timings, venue access notes, spice preferences, or special family traditions..."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/50 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
        </div>
      </div>

      {/* Clear Allergen Notice */}
      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-3.5 text-xs leading-relaxed text-[#B9B9AF]">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
        <p>{siteConfig.contact.allergenNotice}</p>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-[11px] text-[#B9B9AF]">
          Portfolio concept preview · No live booking or payment is processed.
        </p>
        <button
          type="submit"
          className="w-full rounded-full bg-[#C6F36B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-[#101110] transition-transform hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
        >
          Preview Quote Enquiry
        </button>
      </div>
    </form>
  );
}
