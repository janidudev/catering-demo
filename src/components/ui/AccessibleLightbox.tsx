"use client";

import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { resolveAssetPath } from "@/lib/assets";

export interface LightboxItem {
  id: string;
  src: string;
  fallbackSrc?: string;
  alt: string;
  title: string;
  category?: string;
  caption?: string;
}

interface AccessibleLightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function AccessibleLightbox({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: AccessibleLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight" && activeIndex !== null) {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (event.key === "ArrowLeft" && activeIndex !== null) {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || !activeItem || activeIndex === null) return null;

  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % items.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101110]/94 p-4 sm:p-8 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#161816] text-[#F7F6F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            {activeItem.category && (
              <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#C6F36B]">
                {activeItem.category}
              </span>
            )}
            <span className="text-xs text-[#B9B9AF]">
              {activeIndex + 1} / {items.length}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F6F2] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Image frame */}
        <div className="relative flex max-h-[68vh] min-h-[300px] items-center justify-center bg-[#0C0D0C] p-3 sm:p-6">
          <img
            src={resolveAssetPath(
              activeItem.src,
              activeItem.fallbackSrc ?? "/assets/images/placeholders/dark-landscape.svg"
            )}
            alt={activeItem.alt}
            onError={(e) => {
              const target = e.currentTarget;
              if (activeItem.fallbackSrc && target.src !== window.location.origin + activeItem.fallbackSrc) {
                target.src = activeItem.fallbackSrc;
              }
            }}
            className="max-h-[62vh] w-auto max-w-full rounded-xl object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous gallery image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101110]/85 text-[#F7F6F2] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next gallery image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101110]/85 text-[#F7F6F2] transition-colors hover:border-[#C6F36B] hover:text-[#C6F36B]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption */}
        <div className="flex flex-col gap-1 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <h3 className="font-display text-lg font-medium text-[#F7F6F2]">
            {activeItem.title}
          </h3>
          {activeItem.caption && (
            <p className="text-sm text-[#B9B9AF]">{activeItem.caption}</p>
          )}
        </div>
      </div>
    </div>
  );
}
