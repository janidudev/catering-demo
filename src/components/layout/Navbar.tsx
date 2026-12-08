"use client";

import React, { useEffect, useState } from "react";
import { Menu, ShoppingBag } from "lucide-react";
import { BrandWordmark } from "@/components/ui/BrandWordmark";
import { useEnquiry } from "@/context/EnquiryContext";
import { siteConfig } from "@/data/site-config";

export function Navbar() {
  const {
    selectedItemIds,
    scrollToSection,
    openPlanner,
    setMobileDrawerOpen,
  } = useEnquiry();

  const [navTheme, setNavTheme] = useState<"dark" | "light">("dark");
  const [scrolled, setScrolled] = useState(false);
  const [heroImmersed, setHeroImmersed] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updatePolarity = () => {
      ticking = false;
      setScrolled(window.scrollY > 28);

      const probeY = 40;
      const sections = document.querySelectorAll<HTMLElement>("[data-nav-theme]");
      let active: "dark" | "light" = "dark";

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const themeAttr = sec.getAttribute("data-nav-theme");
          if (themeAttr === "light" || themeAttr === "dark") {
            active = themeAttr;
          }
        }
      });

      setNavTheme(active);
    };

    const scheduleUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updatePolarity);
      }
    };

    const onHeroImmersion = (e: Event) => {
      const detail = (e as CustomEvent<{ immersed: boolean }>).detail;
      setHeroImmersed(Boolean(detail?.immersed));
    };

    // Observe Intersection & lazy-mounted sections inside <main> so polarity
    // stays exact immediately when below-the-fold sections hydrate.
    let io: IntersectionObserver | null = null;
    const observed = new Set<Element>();

    const attachObservers = () => {
      const nodes = document.querySelectorAll("[data-nav-theme]");
      if (io) {
        nodes.forEach((node) => {
          if (!observed.has(node)) {
            observed.add(node);
            io?.observe(node);
          }
        });
      }
      scheduleUpdate();
    };

    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        () => {
          scheduleUpdate();
        },
        { rootMargin: "-36px 0px -88% 0px", threshold: [0, 0.01] }
      );
    }

    const mainEl = document.getElementById("main-content");
    const mo =
      typeof MutationObserver !== "undefined" && mainEl
        ? new MutationObserver(attachObservers)
        : null;

    if (mo && mainEl) {
      mo.observe(mainEl, { childList: true, subtree: true });
    }

    attachObservers();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("ceylon:hero-immersion", onHeroImmersion);

    return () => {
      io?.disconnect();
      mo?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("ceylon:hero-immersion", onHeroImmersion);
    };
  }, []);

  const isLight = navTheme === "light";

  const surfaceClass = isLight
    ? "bg-[#F7F6F2]/94 border-[#101110]/10 text-[#101110] backdrop-blur-md"
    : scrolled
      ? "bg-[#101110]/90 border-white/12 text-[#F7F6F2] backdrop-blur-md"
      : "bg-transparent border-transparent text-[#F7F6F2]";

  const immersionClass = heroImmersed
    ? "opacity-0 -translate-y-3 pointer-events-none"
    : "opacity-100 translate-y-0 pointer-events-auto";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[opacity,transform,background-color,border-color,color] duration-300 ease-out ${surfaceClass} ${immersionClass}`}
    >
      <div className="ceylon-container flex h-18 items-center justify-between gap-4 sm:h-20">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#hero");
          }}
          aria-label="Ceylon Table home"
          className="inline-flex items-center focus-visible:outline-[#C6F36B]"
        >
          <BrandWordmark tone={isLight ? "dark" : "light"} size="md" />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className={`text-sm font-medium tracking-[-0.01em] transition-colors ${
                isLight
                  ? "text-[#101110]/85 hover:text-[#101110]"
                  : "text-[#F7F6F2]/85 hover:text-[#C6F36B]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {selectedItemIds.length > 0 && (
            <button
              type="button"
              onClick={() => openPlanner(4)}
              aria-label={`Open quotation planner with ${selectedItemIds.length} selected dishes`}
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                isLight
                  ? "border-[#101110]/15 bg-[#101110]/5 text-[#101110] hover:border-[#101110]"
                  : "border-white/15 bg-white/5 text-[#F7F6F2] hover:border-[#C6F36B]"
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#C6F36B]" />
              <span>{selectedItemIds.length} selected</span>
            </button>
          )}

          <a
            href={siteConfig.cta.primaryHref}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(siteConfig.cta.primaryHref);
            }}
            className="inline-flex items-center justify-center rounded-full bg-[#C6F36B] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#101110] transition-transform hover:scale-[1.02] active:scale-[0.98] sm:px-5"
          >
            {siteConfig.cta.primaryLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open menu navigation"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              isLight
                ? "border-[#101110]/15 text-[#101110]"
                : "border-white/20 text-[#F7F6F2]"
            }`}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
