import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
    formats: ["image/webp", "image/avif"],
    deviceSizes: [480, 640, 750, 828, 1080, 1280, 1600, 1920],
    imageSizes: [192, 256, 384, 480, 640, 800],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        // Versioned, optimised video derivatives — safe for long-lived immutable CDN caching
        // (Vercel Edge emits Accept-Ranges: bytes automatically; avoid duplicate header)
        source: "/assets/videos/opt/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Immutable WebP hero frame sequence assets — served straight from Vercel Edge CDN
        source: "/media/hero-sequence/:variant(desktop|tablet|mobile)/:frame*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Hero sequence manifest & posters — cacheable with stale-while-revalidate
        source: "/media/hero-sequence/:file(manifest\\.json|poster\\.webp|poster-mobile\\.webp)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Pre-optimised WebP image derivatives
        source: "/assets/images-opt/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Hero posters & brand SVGs — revalidatable cache so future visual updates propagate cleanly
        source: "/assets/images/hero/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/assets/brand/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
