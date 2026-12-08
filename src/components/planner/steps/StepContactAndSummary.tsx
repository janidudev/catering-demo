"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";
import {
  buildFullPlannerSummaryLines,
  buildPlannerWhatsAppPayload,
  formatUkEventDate,
  getFeastCardLabel,
  resolvePlannerThumb,
  type PlannerFormState,
} from "@/components/planner/plannerData";
import { foodMenu } from "@/data/food-menu";
import { siteConfig } from "@/data/site-config";
import { playCelebrate, playSelectPop } from "@/lib/plannerAudio";

export interface Step8Errors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function Step08ContactDetails({
  form,
  onUpdateForm,
  errors,
}: {
  form: PlannerFormState;
  onUpdateForm: <K extends keyof PlannerFormState>(
    key: K,
    val: PlannerFormState[K]
  ) => void;
  errors: Step8Errors;
}) {
  return (
    <div className="space-y-4 rounded-2xl border border-white/12 bg-[#161816] p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Full Name *
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => onUpdateForm("fullName", e.target.value)}
              placeholder="e.g. Amaya Perera"
              aria-invalid={Boolean(errors.fullName)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
          {errors.fullName && (
            <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Email Address *
            <input
              type="email"
              value={form.email}
              onChange={(e) => onUpdateForm("email", e.target.value)}
              placeholder="name@example.com"
              aria-invalid={Boolean(errors.email)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
          {errors.email && (
            <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Phone Number *
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => onUpdateForm("phone", e.target.value)}
              placeholder="e.g. +44 7700 900123"
              aria-invalid={Boolean(errors.phone)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
          {errors.phone && (
            <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-[#F7F6F2]">
            Additional Information (optional)
            <textarea
              rows={3}
              value={form.additionalInfo}
              onChange={(e) => onUpdateForm("additionalInfo", e.target.value)}
              placeholder="Share timings, venue kitchen access, family traditions, or anything else helpful..."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#101110] px-3.5 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#B9B9AF]/45 focus:border-[#C6F36B] focus:outline-none"
            />
          </label>
        </div>
      </div>

      <p className="text-[11px] leading-relaxed text-[#B9B9AF]">
        Privacy note: Your contact details and allergy notes are used only for preparing your enquiry and are never saved to browser storage.
      </p>
    </div>
  );
}

function SummaryRow({
  title,
  value,
  stepToEdit,
  onJumpToStep,
}: {
  title: string;
  value: string;
  stepToEdit: number;
  onJumpToStep: (step: number) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/10 py-3 last:border-b-0">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B9B9AF]">
          {title}
        </p>
        <p className="mt-0.5 text-sm text-[#F7F6F2]">{value}</p>
      </div>
      <button
        type="button"
        onClick={() => onJumpToStep(stepToEdit)}
        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold text-[#C6F36B] transition-colors hover:border-[#C6F36B]"
      >
        <Edit3 className="h-3 w-3" />
        <span>Edit</span>
      </button>
    </div>
  );
}

export function Step09FinalSummary({
  eventType,
  guestCount,
  selectedPackageIds,
  selectedItemIds,
  servicePreference,
  form,
  onJumpToStep,
  onCloseModal,
}: {
  eventType: string;
  guestCount: number;
  selectedPackageIds: string[];
  selectedItemIds: string[];
  servicePreference: string;
  form: PlannerFormState;
  onJumpToStep: (step: number) => void;
  onCloseModal: () => void;
}) {
  const [quotePreviewOpen, setQuotePreviewOpen] = useState(false);
  const [whatsAppPreviewOpen, setWhatsAppPreviewOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<"quote" | "wa" | null>(null);

  const dishMap = useMemo(
    () => new Map(foodMenu.map((d) => [d.id, d])),
    []
  );

  const selectedDishes = useMemo(
    () =>
      selectedItemIds
        .map((id) => dishMap.get(id))
        .filter((d): d is NonNullable<typeof d> => Boolean(d)),
    [selectedItemIds, dishMap]
  );

  const fullSummaryText = useMemo(
    () =>
      buildFullPlannerSummaryLines({
        eventType,
        guestCount,
        selectedPackageIds,
        selectedItemIds,
        servicePreference,
        form,
      }),
    [
      eventType,
      guestCount,
      selectedPackageIds,
      selectedItemIds,
      servicePreference,
      form,
    ]
  );

  const whatsapp = useMemo(
    () =>
      buildPlannerWhatsAppPayload({
        eventType,
        guestCount,
        selectedPackageIds,
        selectedItemIds,
        servicePreference,
        form,
      }),
    [
      eventType,
      guestCount,
      selectedPackageIds,
      selectedItemIds,
      servicePreference,
      form,
    ]
  );

  const handleCopy = async (text: string, key: "quote" | "wa") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  if (quotePreviewOpen) {
    return (
      <div className="space-y-5 rounded-3xl border border-[#C6F36B]/40 bg-[#161816] p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#C6F36B]" />
          <div>
            <p className="type-eyebrow text-[#C6F36B]">
              Enquiry Brief Prepared
            </p>
            <h4 className="mt-1.5 font-display text-2xl font-medium text-[#F7F6F2]">
              Your bespoke feast brief is ready.
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#B9B9AF] sm:text-sm">
              Thank you for planning your home-cooked Sri Lankan order with
              Ceylon Table. Copy your complete brief below or share it via
              WhatsApp so our kitchen team can confirm availability, delivery
              timings, and allergen details.
            </p>
          </div>
        </div>

        <pre className="max-h-60 overflow-auto rounded-2xl border border-white/10 bg-[#101110] p-4 font-mono text-xs leading-relaxed text-[#F7F6F2]/90 whitespace-pre-wrap">
          {fullSummaryText}
        </pre>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => handleCopy(fullSummaryText, "quote")}
            className="inline-flex items-center gap-2 rounded-full bg-[#C6F36B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#101110]"
          >
            {copiedKey === "quote" ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied Brief</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Full Brief</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setQuotePreviewOpen(false)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F6F2] hover:border-white/35"
          >
            Back to Review
          </button>

          <button
            type="button"
            onClick={onCloseModal}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#B9B9AF] hover:text-[#F7F6F2]"
          >
            Return to Site
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Structured editable summary */}
      <div className="rounded-2xl border border-white/12 bg-[#161816] px-5 py-2">
        <SummaryRow
          title="Occasion"
          value={
            eventType === "Something Else" && form.customOccasionNote.trim()
              ? `${eventType} — ${form.customOccasionNote.trim()}`
              : eventType
          }
          stepToEdit={1}
          onJumpToStep={onJumpToStep}
        />
        <SummaryRow
          title="Guests"
          value={`Approximately ${guestCount} guests`}
          stepToEdit={2}
          onJumpToStep={onJumpToStep}
        />
        <SummaryRow
          title="Feast Collections"
          value={
            selectedPackageIds.length > 0
              ? selectedPackageIds.map(getFeastCardLabel).join(", ")
              : "Open to catering team recommendations"
          }
          stepToEdit={3}
          onJumpToStep={onJumpToStep}
        />
        <SummaryRow
          title="Shortlisted Dishes"
          value={
            selectedDishes.length > 0
              ? `${selectedDishes.length} dishes shortlisted`
              : "Let the catering team recommend a menu"
          }
          stepToEdit={4}
          onJumpToStep={onJumpToStep}
        />
        <SummaryRow
          title="Date & Location"
          value={`${formatUkEventDate(form)} · ${form.townOrCity.trim()} ${form.postcode.trim().toUpperCase()}`}
          stepToEdit={5}
          onJumpToStep={onJumpToStep}
        />
        <SummaryRow
          title="Requested Service Preference"
          value={`${servicePreference} (subject to provider confirmation)`}
          stepToEdit={6}
          onJumpToStep={onJumpToStep}
        />
        <SummaryRow
          title="Dietary & Allergies"
          value={`Dietary: ${
            form.dietaryTags.length > 0
              ? form.dietaryTags.join(", ")
              : "None specified"
          } · Allergies: ${
            form.allergyStatus === "Yes"
              ? `Yes (${form.allergyDetails.trim()})`
              : form.allergyStatus || "Not specified"
          }`}
          stepToEdit={7}
          onJumpToStep={onJumpToStep}
        />
        <SummaryRow
          title="Contact"
          value={`${form.fullName.trim()} · ${form.email.trim()} · ${form.phone.trim()}`}
          stepToEdit={8}
          onJumpToStep={onJumpToStep}
        />
      </div>

      {/* Selected food thumbnails */}
      {selectedDishes.length > 0 && (
        <div className="rounded-2xl border border-white/12 bg-[#161816] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C6F36B]">
            Your Selected Dishes
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedDishes.map((dish) => (
              <div
                key={dish.id}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-[#101110] py-1 pl-1 pr-3"
              >
                <img
                  src={resolvePlannerThumb(dish.imagePath)}
                  alt={dish.name}
                  loading="lazy"
                  className="h-7 w-7 rounded-full object-cover"
                />
                <span className="text-xs text-[#F7F6F2]">{dish.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* UK Allergen reminder */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3.5 text-xs leading-relaxed text-[#F7F6F2]/85">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
        <p>{siteConfig.contact.allergenNotice}</p>
      </div>

      {/* Primary & Secondary CTAs */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => {
            playCelebrate();
            setQuotePreviewOpen(true);
          }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C6F36B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-[#101110] shadow-[0_8px_28px_rgba(198,243,107,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.97]"
        >
          <span>Request My Catering Quote</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        {!whatsapp.isDemoMode && whatsapp.url ? (
          <a
            href={whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-[#161816] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-[#F7F6F2] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
          >
            <MessageCircle className="h-4 w-4 text-[#C6F36B]" />
            <span>Send Enquiry via WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              playSelectPop();
              setWhatsAppPreviewOpen((v) => !v);
            }}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-[#161816] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-[#F7F6F2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6F36B] hover:text-[#C6F36B] active:scale-[0.97]"
          >
            <MessageCircle className="h-4 w-4 text-[#C6F36B]" />
            <span>Send Enquiry via WhatsApp</span>
          </button>
        )}
      </div>

      {/* Clear Demo WhatsApp preview when unconfigured */}
      {whatsAppPreviewOpen && whatsapp.isDemoMode && (
        <div className="rounded-2xl border border-[#C6F36B]/30 bg-[#101110] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C6F36B]">
              Ready-to-Send WhatsApp Message
            </span>
            <button
              type="button"
              onClick={() => handleCopy(whatsapp.message, "wa")}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C6F36B] px-3 py-1 text-[11px] font-semibold text-[#101110]"
            >
              {copiedKey === "wa" ? (
                <>
                  <Check className="h-3 w-3" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>
          <pre className="mt-3 max-h-48 overflow-auto font-mono text-xs leading-relaxed text-[#F7F6F2]/90 whitespace-pre-wrap">
            {whatsapp.message}
          </pre>
        </div>
      )}
    </div>
  );
}
