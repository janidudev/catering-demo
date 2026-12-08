"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { getGsap } from "@/lib/gsap";

let pendingRefreshTimer: number | null = null;
function scheduleScrollTriggerRefresh() {
  if (typeof window === "undefined") return;
  if (pendingRefreshTimer !== null) window.clearTimeout(pendingRefreshTimer);
  pendingRefreshTimer = window.setTimeout(() => {
    pendingRefreshTimer = null;
    const { ScrollTrigger } = getGsap();
    ScrollTrigger.refresh();
  }, 120);
}

const FlavourJourneySection = dynamic(
  () =>
    import("@/components/sections/FlavourJourneySection").then(
      (m) => m.FlavourJourneySection
    ),
  { ssr: true }
);
const LampraisFeatureSection = dynamic(
  () =>
    import("@/components/sections/LampraisFeatureSection").then(
      (m) => m.LampraisFeatureSection
    ),
  { ssr: true }
);
const ShortEatsSection = dynamic(
  () =>
    import("@/components/sections/ShortEatsSection").then(
      (m) => m.ShortEatsSection
    ),
  { ssr: true }
);
const CateringServicesBento = dynamic(
  () =>
    import("@/components/sections/CateringServicesBento").then(
      (m) => m.CateringServicesBento
    ),
  { ssr: true }
);
const PreparationSection = dynamic(
  () =>
    import("@/components/sections/PreparationSection").then(
      (m) => m.PreparationSection
    ),
  { ssr: true }
);
const MenusPackagesSection = dynamic(
  () =>
    import("@/components/sections/MenusPackagesSection").then(
      (m) => m.MenusPackagesSection
    ),
  { ssr: true }
);
const WeddingsEventsSection = dynamic(
  () =>
    import("@/components/sections/WeddingsEventsSection").then(
      (m) => m.WeddingsEventsSection
    ),
  { ssr: true }
);
const GallerySection = dynamic(
  () =>
    import("@/components/sections/GallerySection").then(
      (m) => m.GallerySection
    ),
  { ssr: true }
);
const FaqSection = dynamic(
  () => import("@/components/sections/FaqSection").then((m) => m.FaqSection),
  { ssr: true }
);
const EnquiryConversionSection = dynamic(
  () =>
    import("@/components/sections/EnquiryConversionSection").then(
      (m) => m.EnquiryConversionSection
    ),
  { ssr: true }
);

interface LazyMountProps {
  id?: string;
  navTheme?: "dark" | "light";
  heightClassName?: string;
  rootMargin?: string;
  children: React.ReactNode;
}

/**
 * Priority 2/3 IntersectionObserver gate: prevents offscreen below-the-fold sections
 * from fetching their images/videos during Priority 0 Hero paint, while preserving
 * exact placeholder heights and `data-nav-theme` polarity until hydrated.
 */
function LazyMount({
  id,
  navTheme = "dark",
  heightClassName = "min-h-[60vh]",
  rootMargin = "700px 0px",
  children,
}: LazyMountProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) {
      scheduleScrollTriggerRefresh();
      return;
    }

    const onHashOrAnchor = () => setMounted(true);
    window.addEventListener("hashchange", onHashOrAnchor);
    window.addEventListener("ceylon:force-mount", onHashOrAnchor);

    // Immediately mount if user navigated directly via URL hash
    if (window.location.hash && window.location.hash !== "#hero") {
      const raf = window.requestAnimationFrame(() => setMounted(true));
      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener("hashchange", onHashOrAnchor);
        window.removeEventListener("ceylon:force-mount", onHashOrAnchor);
      };
    }

    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => setMounted(true));
      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener("hashchange", onHashOrAnchor);
        window.removeEventListener("ceylon:force-mount", onHashOrAnchor);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("hashchange", onHashOrAnchor);
      window.removeEventListener("ceylon:force-mount", onHashOrAnchor);
    };
  }, [mounted, rootMargin]);

  if (mounted) {
    return <>{children}</>;
  }

  return (
    <div
      ref={hostRef}
      id={id}
      data-nav-theme={navTheme}
      className={`w-full scroll-mt-20 ${
        navTheme === "light" ? "bg-[#F7F6F2]" : "bg-[#101110]"
      } ${heightClassName}`}
      aria-hidden="true"
    />
  );
}

export function ProgressiveSections() {
  return (
    <>
      <LazyMount
        id="flavour-journey"
        navTheme="dark"
        heightClassName="min-h-[100vh] lg:min-h-[360vh]"
        rootMargin="800px 0px"
      >
        <FlavourJourneySection />
      </LazyMount>
      <LazyMount
        id="lamprais"
        navTheme="dark"
        heightClassName="min-h-[80vh]"
        rootMargin="750px 0px"
      >
        <LampraisFeatureSection />
      </LazyMount>
      <LazyMount
        id="short-eats"
        navTheme="light"
        heightClassName="min-h-[80vh]"
        rootMargin="750px 0px"
      >
        <ShortEatsSection />
      </LazyMount>
      <LazyMount
        id="catering"
        navTheme="dark"
        heightClassName="min-h-[70vh]"
        rootMargin="700px 0px"
      >
        <CateringServicesBento />
      </LazyMount>
      <LazyMount
        id="preparation"
        navTheme="dark"
        heightClassName="min-h-[90vh]"
        rootMargin="700px 0px"
      >
        <PreparationSection />
      </LazyMount>
      <LazyMount
        id="menus"
        navTheme="dark"
        heightClassName="min-h-[90vh]"
        rootMargin="700px 0px"
      >
        <MenusPackagesSection />
      </LazyMount>
      <LazyMount
        id="weddings-events"
        navTheme="dark"
        heightClassName="min-h-[140vh] lg:min-h-[180vh]"
        rootMargin="700px 0px"
      >
        <WeddingsEventsSection />
      </LazyMount>
      <LazyMount
        id="gallery"
        navTheme="light"
        heightClassName="min-h-[80vh]"
        rootMargin="700px 0px"
      >
        <GallerySection />
      </LazyMount>
      <LazyMount
        id="faq"
        navTheme="dark"
        heightClassName="min-h-[50vh]"
        rootMargin="700px 0px"
      >
        <FaqSection />
      </LazyMount>
      <LazyMount
        id="contact"
        navTheme="dark"
        heightClassName="min-h-[70vh]"
        rootMargin="700px 0px"
      >
        <EnquiryConversionSection />
      </LazyMount>
    </>
  );
}
