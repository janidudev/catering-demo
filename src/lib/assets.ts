import manifestData from "@/data/assets.json";
import type { AssetManifestEntry } from "@/types/ceylon";

const manifest = manifestData as AssetManifestEntry[];

const ASSET_MAP = new Map<string, AssetManifestEntry>(
  manifest.map((entry) => [entry.expectedPath, entry])
);

const OPT_VIDEO_MAP: Record<string, string> = {
  "/assets/videos/hero-desktop.mp4": "/assets/videos/opt/hero-desktop.v2.mp4",
  "/assets/videos/New-Hero-Lg.mp4": "/assets/videos/opt/hero-desktop.v2.mp4",
  "/assets/videos/hero-mobile.mp4": "/assets/videos/opt/hero-mobile.v2.mp4",
  "/assets/videos/New-Hero-Sm.mp4": "/assets/videos/opt/hero-mobile.v2.mp4",
  "/assets/videos/preparation-desktop.mp4": "/assets/videos/opt/preparation-desktop.v1.mp4",
  "/assets/videos/preparation-mobile.mp4": "/assets/videos/opt/preparation-mobile.v1.mp4",
  "/assets/videos/events-desktop.mp4": "/assets/videos/opt/events-desktop.v1.mp4",
  "/assets/videos/events-mobile.mp4": "/assets/videos/opt/events-mobile.v1.mp4",
  "/assets/videos/lamprais-reveal.mp4": "/assets/videos/opt/lamprais-reveal.v1.mp4",
};

/**
 * Returns `true` only when the requested path exists in `src/data/assets.json`
 * and is already saved on disk (`Integrated` or `Generated`), or is a known
 * pre-optimised derivative / placeholder.
 */
export function isAssetAvailable(requestedPath?: string | null): boolean {
  if (!requestedPath) return false;
  if (
    requestedPath.startsWith("/assets/images/placeholders/") ||
    requestedPath.startsWith("/assets/videos/opt/") ||
    requestedPath.startsWith("/assets/images-opt/")
  ) {
    return true;
  }

  const entry = ASSET_MAP.get(requestedPath);
  if (!entry) return false;
  return entry.status === "Integrated" || entry.status === "Generated";
}

/**
 * Maps any source PNG/JPG image path under `/assets/images/` to its
 * pre-optimised WebP derivative under `/assets/images-opt/`.
 */
export function toOptimisedImagePath(webPath: string): string {
  if (
    webPath.startsWith("/assets/images/") &&
    !webPath.startsWith("/assets/images/placeholders/") &&
    /\.(png|jpe?g)$/i.test(webPath)
  ) {
    return webPath
      .replace("/assets/images/", "/assets/images-opt/")
      .replace(/\.(png|jpe?g)$/i, ".webp");
  }
  return webPath;
}

/**
 * Maps a gallery image path to its lightweight 480w WebP masonry thumbnail.
 */
export function resolveGalleryThumbPath(
  requestedPath: string,
  explicitFallback = "/assets/images/placeholders/light-editorial.svg"
): string {
  const resolved = resolveAssetPath(requestedPath, explicitFallback);
  if (resolved.startsWith("/assets/images-opt/gallery/") && resolved.endsWith(".webp")) {
    const file = resolved.split("/").pop();
    if (file) return `/assets/images-opt/gallery/thumb/${file}`;
  }
  return resolved;
}

/**
 * Maps food, catering, and story card image paths to lightweight 400w WebP
 * thumbnails under `/assets/images-opt/thumb/` while falling back cleanly
 * to `resolveAssetPath` for unintegrated or non-card assets.
 */
export function resolveCardThumbPath(
  requestedPath: string,
  explicitFallback = "/assets/images/placeholders/dark-dish.svg"
): string {
  if (!requestedPath) return explicitFallback;
  if (
    requestedPath.startsWith("/assets/images/placeholders/") ||
    requestedPath.startsWith("/assets/images-opt/thumb/")
  ) {
    return requestedPath;
  }

  const entry = ASSET_MAP.get(requestedPath);
  if (entry && entry.status !== "Integrated" && entry.status !== "Generated") {
    return entry.fallbackPath || explicitFallback;
  }

  const cardMatch = requestedPath.match(
    /^\/assets\/images\/(food\/.+|catering\/[^/]+|story\/[^/]+)\.(png|jpe?g)$/i
  );
  if (cardMatch) {
    return `/assets/images-opt/thumb/${cardMatch[1]}.webp`;
  }

  return resolveAssetPath(requestedPath, explicitFallback);
}

/**
 * Maps a source video path to its scroll-scrubbable zero-B-frame H.264 derivative.
 */
export function resolveOptimisedVideoPath(requestedPath?: string | null): string | undefined {
  if (!requestedPath) return undefined;
  return OPT_VIDEO_MAP[requestedPath] ?? requestedPath;
}

/**
 * Resolves a requested asset path against `src/data/assets.json`, automatically
 * serving pre-optimised WebP derivatives for raster images and optimised MP4s
 * for videos, while falling back cleanly to studio SVGs for ungenerated entries.
 */
export function resolveAssetPath(
  requestedPath: string,
  explicitFallback = "/assets/images/placeholders/dark-dish.svg"
): string {
  if (!requestedPath) return explicitFallback;
  if (
    requestedPath.startsWith("/assets/images/placeholders/") ||
    requestedPath.startsWith("/assets/images-opt/") ||
    requestedPath.startsWith("/assets/videos/opt/")
  ) {
    return requestedPath;
  }

  if (OPT_VIDEO_MAP[requestedPath]) {
    return OPT_VIDEO_MAP[requestedPath];
  }

  const entry = ASSET_MAP.get(requestedPath);
  if (!entry) {
    return toOptimisedImagePath(requestedPath);
  }

  if (entry.status === "Integrated" || entry.status === "Generated") {
    return toOptimisedImagePath(entry.expectedPath);
  }

  return entry.fallbackPath || explicitFallback;
}
