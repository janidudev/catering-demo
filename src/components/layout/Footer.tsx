"use client";

import React from "react";
import { BrandWordmark } from "@/components/ui/BrandWordmark";
import { useEnquiry } from "@/context/EnquiryContext";
import { siteConfig } from "@/data/site-config";

export function Footer() {
  const { scrollToSection } = useEnquiry();

  return (
    <footer
      data-nav-theme="dark"
      className="cv-auto-section relative border-t border-white/10 bg-[#101110] pt-20 pb-10 text-[#F7F6F2]"
    >
      <div className="ceylon-container">
        {/* Top Metadata Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="type-eyebrow text-[#C6F36B]">
              {siteConfig.brand.market}
            </p>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-[#F7F6F2]">
              {siteConfig.brand.tagline}
            </p>
            <p className="mt-4 text-sm text-[#B9B9AF]">
              {siteConfig.contact.address}
            </p>
            <p className="mt-1 text-sm text-[#B9B9AF]">
              {siteConfig.contact.hours}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="type-eyebrow text-[#B9B9AF]">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="text-sm text-[#F7F6F2]/85 transition-colors hover:text-[#C6F36B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="type-eyebrow text-[#B9B9AF]">
              Service Areas Across England
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {siteConfig.contact.serviceAreas.map((area) => (
                <li key={area} className="text-sm text-[#F7F6F2]/80">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Policy & Allergen Strip */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/10 py-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs leading-relaxed text-[#B9B9AF]">
              <strong className="font-semibold text-[#F7F6F2]">
                Allergen Notice:{" "}
              </strong>
              {siteConfig.contact.allergenNotice}
            </p>
          </div>
          <div className="space-y-1.5 md:col-span-5">
            {siteConfig.contact.policyNotes.map((note) => (
              <p key={note} className="text-xs leading-relaxed text-[#B9B9AF]">
                · {note}
              </p>
            ))}
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="py-12 sm:py-16">
          <BrandWordmark
            tone="light"
            size="footer"
            className="block w-full tracking-[-0.055em]"
          />
        </div>

        {/* Bottom Copyright & Studio Credit */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#B9B9AF] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.name}. Authentic
            home-cooked Sri Lankan food delivery &amp; catering.
          </p>
          <p className="font-medium text-[#F7F6F2]/90">
            {siteConfig.brand.studioCredit}
          </p>
        </div>
      </div>
    </footer>
  );
}
