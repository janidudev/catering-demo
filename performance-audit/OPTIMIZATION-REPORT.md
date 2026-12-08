# Optimization Report — Ceylon Table (`perf/hero-production-optimization`)

All optimizations strictly preserve the locked visual design, layout, typography, colour palette, 160 integrated assets, and scroll choreography.

## Implemented Changes

1. **High-Keyframe `v2` Hero Videos (`public/assets/videos/opt/hero-desktop.v2.mp4`, `hero-mobile.v2.mp4`):**
   - Re-encoded from untouched `_originals/videos/` masters with `libx264` Main profile, `-bf 0`, `-g 4 -keyint_min 4 -sc_threshold 0`, `-an`, `-movflags +faststart`.
   - Desktop: **4.64 MB -> 2.58 MB (-44.4%)**, 60 keyframes, SSIM **0.9654**.
   - Mobile: **3.64 MB -> 1.94 MB (-46.7%)**, 60 keyframes, SSIM **0.9527**.
   - Removed superseded `v1` hero files (-8.28 MB from repo/Vercel static bundle); retained `-low.v1.mp4` fallbacks for `2g`/`3g`.
   - Updated `scripts/optimise-videos.mjs`, `scripts/validate-assets.mjs`, `src/lib/assets.ts`, and `src/config/client.config.json`.

2. **Instant Attachment & Buffered-Range Seek Clamping (`src/components/animation/CinematicHeroEngine.tsx`):**
   - Removed the `60 ms` `setTimeout` delay before attaching `videoSrc`.
   - Clamped `desiredTime` to `videoEl.buffered` when `readyState < 4` and added `progress` / `canplaythrough` listeners so seeks catch up cleanly as bytes arrive without aborting HTTP 206 requests.

3. **Early Hero Poster Preload (`src/app/layout.tsx`):**
   - Added media-scoped `<link rel="preload" as="image" fetchPriority="high">` tags in `<head>` for desktop (`min-width: 768px`) and mobile (`max-width: 767px`) first-frame WebP posters.

4. **Production Crawlability Fix (`src/app/robots.ts`):**
   - Wired `robots.ts` to respect `siteConfig.meta.noindex`, emitting `allow: "/"` in production (Lighthouse SEO **66 -> 100**).

5. **Accessibility Label Alignment (`src/components/sections/HeroSection.tsx`):**
   - Updated button `aria-label` to `"Begin journey — scroll to Our Story"` to match visible text (0 failed Lighthouse audits).

6. **Clean CDN Response Headers (`next.config.ts`):**
   - Removed duplicate `Accept-Ranges: bytes` header on `/assets/videos/opt/:path*` while retaining `Cache-Control: public, max-age=31536000, immutable`.
