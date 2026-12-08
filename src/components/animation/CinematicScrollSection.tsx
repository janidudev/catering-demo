"use client";

import React from "react";

interface CinematicScrollSectionProps {
  id?: string;
  ariaLabel?: string;
  theme?: "dark" | "light" | "graphite";
  className?: string;
  children: React.ReactNode;
}

/**
 * Semantic section wrapper providing consistent light/dark polarity markers
 * (`data-nav-theme`) so the adaptive Navbar switches cleanly on scroll.
 */
export function CinematicScrollSection({
  id,
  ariaLabel,
  theme = "dark",
  className = "",
  children,
}: CinematicScrollSectionProps) {
  const bgClass =
    theme === "light"
      ? "bg-[#F7F6F2] text-[#101110]"
      : theme === "graphite"
        ? "bg-[#232623] text-[#F7F6F2]"
        : "bg-[#101110] text-[#F7F6F2]";

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      data-nav-theme={theme === "light" ? "light" : "dark"}
      className={`relative w-full scroll-mt-20 ${bgClass} ${className}`}
    >
      {children}
    </section>
  );
}
