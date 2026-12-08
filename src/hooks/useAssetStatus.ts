"use client";

import { useCallback, useState } from "react";
import { resolveAssetPath } from "@/lib/assets";

export type AssetLoadState = "loading" | "ready" | "fallback";

/**
 * Resolves an image source against `src/data/assets.json` immediately so ungenerated
 * `Prompted` assets render their studio SVG placeholder with zero 404 network errors,
 * while still guarding unexpected runtime failures via `handleError`.
 */
export function useAssetStatus(
  primarySrc: string,
  fallbackSrc = "/assets/images/placeholders/dark-dish.svg"
) {
  const resolvedPrimary = resolveAssetPath(primarySrc, fallbackSrc);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const isManifestFallback = resolvedPrimary !== primarySrc;
  const isErrorFallback =
    failedSrc === resolvedPrimary && resolvedPrimary !== fallbackSrc;
  const isFallback = isManifestFallback || isErrorFallback;
  const src = isErrorFallback ? fallbackSrc : resolvedPrimary;

  const status: AssetLoadState = isFallback
    ? "fallback"
    : loadedSrc === resolvedPrimary
      ? "ready"
      : "loading";

  const handleLoad = useCallback(() => {
    setLoadedSrc(resolvedPrimary);
  }, [resolvedPrimary]);

  const handleError = useCallback(() => {
    setFailedSrc(resolvedPrimary);
  }, [resolvedPrimary]);

  return {
    src,
    status,
    isFallback,
    handleLoad,
    handleError,
  };
}
