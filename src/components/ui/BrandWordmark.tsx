import React from "react";

interface BrandWordmarkProps {
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg" | "footer";
  variant?: "wordmark" | "monogram";
  className?: string;
}

/**
 * Minimal architectural wordmark for Ceylon Table (`ceylon table.` / `ct.`).
 */
export function BrandWordmark({
  tone = "light",
  size = "md",
  variant = "wordmark",
  className = "",
}: BrandWordmarkProps) {
  const inkClass = tone === "light" ? "text-[#F7F6F2]" : "text-[#101110]";

  const sizeClass =
    size === "footer"
      ? "text-[clamp(3.25rem,12vw,10.5rem)] leading-[0.88] tracking-[-0.055em]"
      : size === "lg"
        ? "text-2xl sm:text-3xl tracking-[-0.04em]"
        : size === "sm"
          ? "text-base sm:text-lg tracking-[-0.03em]"
          : "text-xl sm:text-2xl tracking-[-0.035em]";

  if (variant === "monogram") {
    return (
      <span
        className={`font-display font-semibold select-none inline-flex items-baseline ${sizeClass} ${inkClass} ${className}`}
      >
        ct<span className="text-[#C6F36B]">.</span>
      </span>
    );
  }

  return (
    <span
      className={`font-display font-medium select-none inline-flex items-baseline ${sizeClass} ${inkClass} ${className}`}
    >
      ceylon table<span className="text-[#C6F36B]">.</span>
    </span>
  );
}
