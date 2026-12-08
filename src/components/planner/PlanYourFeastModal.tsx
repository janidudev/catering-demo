"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Volume2, VolumeX, X } from "lucide-react";
import {
  isPlannerSoundMuted,
  playSelectPop,
  playStepWhoosh,
  setPlannerSoundMuted,
} from "@/lib/plannerAudio";
import {
  INITIAL_PLANNER_FORM_STATE,
  PLANNER_STEPS,
  formatUkEventDate,
  getFeastCardLabel,
  isValidUkDateParts,
  type PlannerFormState,
} from "@/components/planner/plannerData";
import {
  Step01Occasion,
  Step02Guests,
} from "@/components/planner/steps/StepOccasionAndGuests";
import {
  Step03FeastStyle,
  Step04PersonaliseDishes,
} from "@/components/planner/steps/StepFeastAndDishes";
import {
  Step05DateAndLocation,
  Step06ServicePreference,
  Step07DietaryAndAllergies,
  type Step5Errors,
  type Step7Errors,
} from "@/components/planner/steps/StepLogisticsAndDietary";
import {
  Step08ContactDetails,
  Step09FinalSummary,
  type Step8Errors,
} from "@/components/planner/steps/StepContactAndSummary";
import { useEnquiry } from "@/context/EnquiryContext";
import { resolveAssetPath } from "@/lib/assets";

const POSTAL_CODE_REGEX = /^[A-Z0-9][A-Z0-9\s-]{1,14}[A-Z0-9]?$/i;
const INTERNATIONAL_PHONE_REGEX = /^\+?[\d\s().-]{7,22}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function PlanYourFeastModal() {
  const {
    plannerOpen,
    plannerInitialStep,
    closePlanner,
    eventType,
    setEventType,
    guestCount,
    setGuestCount,
    selectedPackageIds,
    togglePackage,
    selectedItemIds,
    toggleItem,
    removeItem,
    servicePreference,
    setServicePreference,
  } = useEnquiry();

  const [step, setStep] = useState<number>(plannerInitialStep || 1);
  const [stepDirection, setStepDirection] = useState<"forward" | "back">("forward");
  const [soundMuted, setSoundMuted] = useState<boolean>(() => isPlannerSoundMuted());
  const [form, setForm] = useState<PlannerFormState>(INITIAL_PLANNER_FORM_STATE);
  const [step1Error, setStep1Error] = useState<string | undefined>();
  const [step2Error, setStep2Error] = useState<string | undefined>();
  const [step5Errors, setStep5Errors] = useState<Step5Errors>({});
  const [step7Errors, setStep7Errors] = useState<Step7Errors>({});
  const [step8Errors, setStep8Errors] = useState<Step8Errors>({});

  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const rightScrollRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Body scroll lock, Escape handling, focus trap, and focus restoration
  useEffect(() => {
    if (!plannerOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePlanner();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [plannerOpen, closePlanner]);

  // Scroll right pane back to top when switching steps
  useEffect(() => {
    rightScrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [step]);

  const updateForm = useCallback(
    <K extends keyof PlannerFormState>(key: K, value: PlannerFormState[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      if (key === "dateDay" || key === "dateMonth" || key === "dateYear" || key === "dateFlexible") {
        setStep5Errors((prev) => ({ ...prev, date: undefined }));
      }
      if (key === "townOrCity") {
        setStep5Errors((prev) => ({ ...prev, townOrCity: undefined }));
      }
      if (key === "postcode") {
        setStep5Errors((prev) => ({ ...prev, postcode: undefined }));
      }
      if (key === "allergyStatus") {
        setStep7Errors((prev) => ({ ...prev, allergyStatus: undefined }));
      }
      if (key === "allergyDetails") {
        setStep7Errors((prev) => ({ ...prev, allergyDetails: undefined }));
      }
      if (key === "fullName" || key === "email" || key === "phone") {
        setStep8Errors((prev) => ({ ...prev, [key]: undefined }));
      }
    },
    []
  );

  const validateCurrentStep = (): boolean => {
    if (step === 1) {
      if (!eventType.trim()) {
        setStep1Error("Please choose an occasion to continue.");
        return false;
      }
      setStep1Error(undefined);
      return true;
    }

    if (step === 2) {
      if (!Number.isFinite(guestCount) || guestCount < 1) {
        setStep2Error("Please enter at least 1 guest.");
        return false;
      }
      setStep2Error(undefined);
      return true;
    }

    if (step === 5) {
      const next: Step5Errors = {};
      if (!form.dateFlexible) {
        if (!isValidUkDateParts(form.dateDay, form.dateMonth, form.dateYear)) {
          next.date =
            "Please enter a valid UK date (DD / MM / YYYY) or select “My date is flexible”.";
        }
      }
      if (!form.townOrCity.trim()) {
        next.townOrCity = "Please enter your town or city.";
      }
      if (!POSTAL_CODE_REGEX.test(form.postcode.trim())) {
        next.postcode =
          "Please enter a valid postal or ZIP code (e.g. SW1A 1AA, 00100, or 10001).";
      }
      if (Object.keys(next).length > 0) {
        setStep5Errors(next);
        return false;
      }
      setStep5Errors({});
      return true;
    }

    if (step === 7) {
      const next: Step7Errors = {};
      if (!form.allergyStatus) {
        next.allergyStatus =
          "Please tell us whether anyone attending has a food allergy or intolerance.";
      } else if (form.allergyStatus === "Yes" && !form.allergyDetails.trim()) {
        next.allergyDetails =
          "Please list the allergies or intolerances so they can be discussed with the caterer.";
      }
      if (Object.keys(next).length > 0) {
        setStep7Errors(next);
        return false;
      }
      setStep7Errors({});
      return true;
    }

    if (step === 8) {
      const next: Step8Errors = {};
      if (!form.fullName.trim() || form.fullName.trim().length < 2) {
        next.fullName = "Please enter your full name.";
      }
      if (!EMAIL_REGEX.test(form.email.trim())) {
        next.email = "Please enter a valid email address.";
      }
      const phoneTrimmed = form.phone.trim();
      const digitCount = phoneTrimmed.replace(/\D/g, "").length;
      if (!INTERNATIONAL_PHONE_REGEX.test(phoneTrimmed) || digitCount < 7) {
        next.phone =
          "Please enter a valid phone number including country code if international (e.g. +44 7700 900123).";
      }
      if (Object.keys(next).length > 0) {
        setStep8Errors(next);
        return false;
      }
      setStep8Errors({});
      return true;
    }

    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    playStepWhoosh("forward");
    setStepDirection("forward");
    setStep((s) => Math.min(9, s + 1));
  };

  const handleBack = () => {
    playStepWhoosh("back");
    setStepDirection("back");
    setStep((s) => Math.max(1, s - 1));
  };

  const handleToggleSound = () => {
    const next = !soundMuted;
    setPlannerSoundMuted(next);
    setSoundMuted(next);
    if (!next) playSelectPop();
  };

  const currentMeta = PLANNER_STEPS[step - 1] ?? PLANNER_STEPS[0];
  const progressPercent = Math.round((step / 9) * 100);
  const leftImageSrc = useMemo(
    () =>
      resolveAssetPath(
        currentMeta.imagePath,
        "/assets/images/placeholders/dark-landscape.svg"
      ),
    [currentMeta.imagePath]
  );

  if (!plannerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="planner-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101110]/90 backdrop-blur-md md:p-5 lg:p-8"
      onClick={closePlanner}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="animate-planner-modal-in relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#101110] text-[#F7F6F2] md:h-[min(860px,92dvh)] md:max-w-6xl md:grid md:grid-cols-12 md:rounded-3xl md:border md:border-white/15 md:shadow-2xl"
      >
        {/* Top Mobile Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#101110] px-4 py-3.5 md:hidden">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C6F36B]">
              Plan Your Feast · Step {step} of 9
            </p>
            <p className="font-display text-sm font-medium text-[#F7F6F2]">
              {currentMeta.question}
            </p>
          </div>
          <button
            type="button"
            onClick={closePlanner}
            aria-label="Close Plan Your Feast modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#161816] text-[#F7F6F2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile Progress Bar */}
        <div className="h-1 w-full bg-white/10 md:hidden">
          <div
            className="h-full bg-[#C6F36B] transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Left Desktop Editorial Context Panel */}
        <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-white/10 bg-[#141614] p-7 md:col-span-5 md:flex lg:p-9">
          <img
            key={leftImageSrc}
            src={leftImageSrc}
            alt={currentMeta.imageAlt}
            className="animate-planner-image pointer-events-none absolute inset-0 h-full w-full object-cover opacity-38"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101110] via-[#101110]/75 to-[#101110]/55"
          />

          {/* Top brand + progress */}
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-semibold tracking-[-0.04em] text-[#F7F6F2]">
                ceylon table<span className="text-[#C6F36B]">.</span>
              </span>
              <span className="rounded-full border border-white/15 bg-[#101110]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C6F36B]">
                Step {String(step).padStart(2, "0")} / 09
              </span>
            </div>

            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/12">
              <div
                className="h-full rounded-full bg-[#C6F36B] transition-[width] duration-300 motion-reduce:transition-none"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Middle editorial headline */}
          <div className="relative z-10 my-auto py-6">
            <p className="type-eyebrow text-[#C6F36B]">{currentMeta.eyebrow}</p>
            <h2
              id="planner-modal-title"
              className="mt-3 font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[#F7F6F2] lg:text-4xl"
            >
              {currentMeta.headline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F7F6F2]/80">
              {currentMeta.subtitle}
            </p>
          </div>

          {/* Bottom live personalised summary */}
          <div className="relative z-10 rounded-2xl border border-white/12 bg-[#101110]/85 p-4 backdrop-blur-sm">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B9B9AF]">
              Your Live Feast Brief
            </p>
            <dl className="mt-2.5 space-y-1.5 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#B9B9AF]">Occasion</dt>
                <dd className="truncate font-medium text-[#F7F6F2]">
                  {eventType}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#B9B9AF]">Guests</dt>
                <dd className="font-medium text-[#F7F6F2]">
                  {guestCount} {guestCount === 1 ? "guest" : "guests"}
                </dd>
              </div>
              {selectedPackageIds.length > 0 && (
                <div className="flex justify-between gap-2">
                  <dt className="text-[#B9B9AF]">Collections</dt>
                  <dd className="truncate font-medium text-[#C6F36B]">
                    {selectedPackageIds.length === 1
                      ? getFeastCardLabel(selectedPackageIds[0])
                      : `${selectedPackageIds.length} selected`}
                  </dd>
                </div>
              )}
              {selectedItemIds.length > 0 && (
                <div className="flex justify-between gap-2">
                  <dt className="text-[#B9B9AF]">Dishes</dt>
                  <dd className="font-medium text-[#F7F6F2]">
                    {selectedItemIds.length} shortlisted
                  </dd>
                </div>
              )}
              {(form.townOrCity.trim() || !form.dateFlexible && form.dateYear) && (
                <div className="flex justify-between gap-2">
                  <dt className="text-[#B9B9AF]">Date / Place</dt>
                  <dd className="truncate font-medium text-[#F7F6F2]">
                    {formatUkEventDate(form)}
                    {form.townOrCity.trim() ? ` · ${form.townOrCity.trim()}` : ""}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </aside>

        {/* Right Interactive Question Panel (ONLY active step mounted) */}
        <div className="flex min-h-0 flex-1 flex-col md:col-span-7">
          {/* Desktop close button + question header */}
          <div className="hidden items-start justify-between gap-4 border-b border-white/10 px-7 py-6 md:flex lg:px-9">
            <div>
              <p className="type-eyebrow text-[#B9B9AF]">
                {currentMeta.eyebrow}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.025em] text-[#F7F6F2]">
                {currentMeta.question}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={soundMuted ? "Unmute planner sound effects" : "Mute planner sound effects"}
                title={soundMuted ? "Sound off" : "Sound on"}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#161816] text-[#B9B9AF] transition-all duration-150 hover:border-[#C6F36B] hover:text-[#C6F36B] active:scale-90"
              >
                {soundMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4 text-[#C6F36B]" />
                )}
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closePlanner}
                aria-label="Close Plan Your Feast modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#161816] text-[#F7F6F2] transition-all duration-150 hover:border-[#C6F36B] hover:text-[#C6F36B] active:scale-90"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Scrollable step body with directional spring transition */}
          <div
            ref={rightScrollRef}
            className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6 md:px-7 md:py-6 lg:px-9"
          >
            <div
              key={step}
              className={
                stepDirection === "forward"
                  ? "animate-planner-step-forward"
                  : "animate-planner-step-back"
              }
            >
            {step === 1 && (
              <Step01Occasion
                eventType={eventType}
                onSelectEventType={(val) => {
                  setEventType(val);
                  setStep1Error(undefined);
                }}
                form={form}
                onUpdateForm={updateForm}
                error={step1Error}
              />
            )}

            {step === 2 && (
              <Step02Guests
                guestCount={guestCount}
                onChangeGuestCount={(count) => {
                  setGuestCount(count);
                  setStep2Error(undefined);
                }}
                error={step2Error}
              />
            )}

            {step === 3 && (
              <Step03FeastStyle
                selectedPackageIds={selectedPackageIds}
                onTogglePackage={(id) => {
                  playSelectPop();
                  togglePackage(id);
                }}
              />
            )}

            {step === 4 && (
              <Step04PersonaliseDishes
                selectedPackageIds={selectedPackageIds}
                selectedItemIds={selectedItemIds}
                onToggleItem={(id) => {
                  playSelectPop();
                  toggleItem(id);
                }}
                onRemoveItem={(id) => {
                  playStepWhoosh("back");
                  removeItem(id);
                }}
                onSkipToNext={() => {
                  playStepWhoosh("forward");
                  setStepDirection("forward");
                  setStep(5);
                }}
              />
            )}

            {step === 5 && (
              <Step05DateAndLocation
                form={form}
                onUpdateForm={updateForm}
                errors={step5Errors}
              />
            )}

            {step === 6 && (
              <Step06ServicePreference
                servicePreference={servicePreference}
                onSelectServicePreference={(pref) => {
                  playSelectPop();
                  setServicePreference(pref);
                }}
              />
            )}

            {step === 7 && (
              <Step07DietaryAndAllergies
                form={form}
                onUpdateForm={updateForm}
                errors={step7Errors}
              />
            )}

            {step === 8 && (
              <Step08ContactDetails
                form={form}
                onUpdateForm={updateForm}
                errors={step8Errors}
              />
            )}

            {step === 9 && (
              <Step09FinalSummary
                eventType={eventType}
                guestCount={guestCount}
                selectedPackageIds={selectedPackageIds}
                selectedItemIds={selectedItemIds}
                servicePreference={servicePreference}
                form={form}
                onJumpToStep={(target) => {
                  playStepWhoosh(target < step ? "back" : "forward");
                  setStepDirection(target < step ? "back" : "forward");
                  setStep(target);
                }}
                onCloseModal={closePlanner}
              />
            )}
            </div>
          </div>

          {/* Sticky Bottom Navigation Bar (Back & Continue for steps 1-8, Back only on step 9) */}
          <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#101110] px-4 py-3.5 sm:px-6 md:px-7 lg:px-9">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                step === 1
                  ? "cursor-not-allowed border-white/5 text-[#B9B9AF]/35"
                  : "border-white/20 text-[#F7F6F2] hover:border-white/40"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>

            {step < 9 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-full bg-[#C6F36B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#101110] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{step === 8 ? "Review My Feast" : "Continue"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="text-[11px] text-[#B9B9AF]">
                Home-cooked fresh to order · Tailored quote
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
