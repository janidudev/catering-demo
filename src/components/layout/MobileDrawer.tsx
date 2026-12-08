"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { BrandWordmark } from "@/components/ui/BrandWordmark";
import { useEnquiry } from "@/context/EnquiryContext";
import { siteConfig } from "@/data/site-config";

export function MobileDrawer() {
  const {
    mobileDrawerOpen,
    setMobileDrawerOpen,
    scrollToSection,
    selectedItemIds,
  } = useEnquiry();

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileDrawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileDrawerOpen, setMobileDrawerOpen]);

  if (!mobileDrawerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex justify-end bg-[#101110]/80 backdrop-blur-sm lg:hidden"
      onClick={() => setMobileDrawerOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-sm flex-col justify-between border-l border-white/12 bg-[#101110] p-6 text-[#F7F6F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <BrandWordmark tone="light" size="md" />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F6F2]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile sections" className="mt-8 flex flex-col gap-2">
            {siteConfig.navigation.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="group flex items-center justify-between rounded-xl px-3 py-3.5 text-xl font-display font-medium text-[#F7F6F2] transition-colors hover:bg-white/5 hover:text-[#C6F36B]"
              >
                <span className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#B9B9AF]">
                    0{idx + 1}
                  </span>
                  {item.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#B9B9AF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6F36B]" />
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-4 border-t border-white/10 pt-6">
          {selectedItemIds.length > 0 && (
            <p className="text-xs text-[#B9B9AF]">
              {selectedItemIds.length} menu{" "}
              {selectedItemIds.length === 1 ? "item" : "items"} staged for your
              quote enquiry.
            </p>
          )}
          <button
            type="button"
            onClick={() => scrollToSection("#contact")}
            className="w-full rounded-full bg-[#C6F36B] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-[#101110]"
          >
            {siteConfig.cta.primaryLabel}
          </button>
          <p className="text-center text-xs text-[#B9B9AF]">
            {siteConfig.brand.market}
          </p>
        </div>
      </div>
    </div>
  );
}
