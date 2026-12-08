# Ceylon Table — Performance Optimisation & Cinematic Hero Architecture

## 1. Baseline Audit & Root Causes

Inspecting `_templates/ceylon-table/` before optimisation revealed five structural bottlenecks behind slow initial loads, heavy media transfer, and laggy scroll-controlled playback:

1. **Sparse video keyframes & unoptimised MP4 bitrates (`New-Hero-Lg.mp4` & `New-Hero-Sm.mp4`):**
   - `New-Hero-Lg.mp4` (`9.15 MB`, `1920×1080`, `24fps`, `7.5 Mbps`, AAC audio) contained **only 3 keyframes** across its entire 10-second duration (`0.00s`, `2.17s`, `4.33s` — zero keyframes from `4.33s` to `10.00s`).
   - `New-Hero-Sm.mp4` (`9.83 MB`, `1080×1920`, `24fps`, `8.1 Mbps`, AAC audio) contained **only 1 keyframe (`0.00s`)** across all 240 frames.
   - Direct `video.currentTime = targetTime` inside `ScrollTrigger.onUpdate` forced browsers to decode up to 240 sequential inter-frames from `0.00s` on every reverse or forward scrub step, causing multi-hundred-millisecond decoder stalls.
2. **Uncompressed raster image payload (`316.18 MB` across 146 PNGs):**
   - Average PNG size was `~2.17 MB`, served directly with `images: { unoptimized: true }`.
3. **Blocking full-screen `Preloader`:**
   - A fixed `850ms–1250ms` full-screen overlay covered the hero on initial mount, directly delaying Largest Contentful Paint (LCP) and interactivity.
4. **Client-only landing page & eager media attachment:**
   - `src/app/page.tsx` was marked `"use client"`, synchronously bundling all 12 landing sections.
   - `ScrollVideo` initialized `isMobile` to `false` during SSR/mount, causing mobile browsers to begin downloading desktop footage before switching to mobile footage.
5. **Hero text & vignette obstructing the cinema:**
   - Hero typography and dark gradients remained permanently visible across 0%–100% of the pinned scroll distance instead of fading out for unobstructed cinematic viewing.

---

## 2. Before-and-After Media Measurements

All original source videos and images are preserved untouched under `_originals/videos/` and `_originals/images/`.

### Video Derivatives (`public/assets/videos/opt/`)
Transcoded with FFmpeg using zero B-frames (`-bf 0`), dense keyframes (`-g 6 -keyint_min 6 -sc_threshold 0`), stripped audio (`-an`), `yuv420p` Main Profile Level 4.0, and `+faststart` moov placement:

| Asset | Original Size (Keyframes) | Optimised Derivative | Optimised Size (Keyframes) | Reduction |
| :--- | :--- | :--- | :--- | :--- |
| Desktop Hero (`New-Hero-Lg.mp4`) | `9.15 MB` (`3` keyframes) | `opt/hero-desktop.v1.mp4` (`1440×810`) | `4.64 MB` (`40` keyframes) | **-49%** |
| Desktop Hero Low-Data | `9.15 MB` (`3` keyframes) | `opt/hero-desktop-low.v1.mp4` (`960×540`) | `1.90 MB` (`30` keyframes) | **-79%** |
| Mobile Hero (`New-Hero-Sm.mp4`) | `9.83 MB` (`1` keyframe) | `opt/hero-mobile.v1.mp4` (`720×1280`) | `3.64 MB` (`40` keyframes) | **-63%** |
| Mobile Hero Low-Data | `9.83 MB` (`1` keyframe) | `opt/hero-mobile-low.v1.mp4` (`540×960`) | `1.81 MB` (`30` keyframes) | **-82%** |
| Preparation Desktop | `8.38 MB` | `opt/preparation-desktop.v1.mp4` (`1280×720`) | `2.49 MB` (`24` keyframes) | **-70%** |
| Preparation Mobile | `8.86 MB` | `opt/preparation-mobile.v1.mp4` (`640×1138`) | `1.86 MB` (`24` keyframes) | **-79%** |
| Events Desktop | `6.97 MB` | `opt/events-desktop.v1.mp4` (`1280×720`) | `2.49 MB` (`24` keyframes) | **-64%** |
| Events Mobile | `7.94 MB` | `opt/events-mobile.v1.mp4` (`640×1138`) | `1.86 MB` (`24` keyframes) | **-77%** |
| Lamprais Reveal | `8.66 MB` | `opt/lamprais-reveal.v1.mp4` (`1280×720`) | `2.49 MB` (`24` keyframes) | **-71%** |

### First-Frame Hero Posters (`public/assets/images/hero/`)
Extracted from exact frame `0` (`-ss 0 -frames:v 1`) of `New-Hero-Lg.mp4` and `New-Hero-Sm.mp4`:
- Desktop: `hero-desktop-poster-1280.webp` (**21.8 KB**), `1600` (**30.2 KB**), `1920` (**40.5 KB**).
- Mobile: `hero-mobile-poster-480.webp` (**14.7 KB**), `720` (**23.5 KB**), `1080` (**40.0 KB**).

### Raster Image Optimisation (`public/assets/images-opt/`)
- **146 PNGs (`316.18 MB`) → 146 WebP derivatives (`9.39 MB`, `-97%`)**, plus `480w` WebP masonry thumbnails under `public/assets/images-opt/gallery/thumb/`.

---

## 3. Selected Cinematic Rendering Strategy

**Strategy A + Instant SSR First-Frame Poster (`CinematicHeroEngine.tsx`)** was selected over a full-time Canvas frame sequence because:
1. Re-encoding `New-Hero-Lg.mp4` and `New-Hero-Sm.mp4` with `-bf 0 -g 6` provides 40 evenly spaced I-frames (`0.25s` spacing) with zero B-frame reordering overhead at `3.64–4.64 MB` (`1.81–1.90 MB` on slow networks), compared to `~10–18 MB` for 150–240 high-res WebP frames and `150+` HTTP requests.
2. A coalesced `requestAnimationFrame` + `seeked` / `requestVideoFrameCallback` seek scheduler prevents overlapping seek queues and avoids React re-renders on scroll frames.
3. The server-rendered `<picture>` exact first-frame WebP poster (`14.7–40.5 KB`) guarantees instant LCP (`t = 0`) with zero black screen, while the `<video>` fades from `opacity-0` to `opacity-100` only after `loadeddata` decodes frame 0.
4. `scripts/generate-frame-sequences.mjs` (`npm run media:frames`) remains available if a future deployment requires Canvas frame-sequence playback.

---

## 4. Progressive Loading & Caching Architecture

- **Priority 0 (SSR Critical):** HTML, critical CSS, `Space Grotesk` + `Manrope` WOFF2 fonts (`display: "swap"`), Navbar, Hero headline/CTAs, and responsive `<picture>` first-frame WebP poster (`fetchPriority="high"`).
- **Priority 1 (Hero Cinema):** Single device-matched video source attached client-side after orientation + `prefers-reduced-motion` + `navigator.connection.saveData` detection (`206 Partial Content` streaming).
- **Priority 2 & 3 (Below-the-Fold):** `src/app/page.tsx` is a React Server Component; below-the-fold sections are code-split with `next/dynamic` inside `ProgressiveSections.tsx` and gated via `IntersectionObserver` (`700px–800px` preload margin, bypassed immediately on anchor clicks / hash navigation). Supporting `ScrollVideo` sections (`Preparation`, `Events`) defer attaching `<video src>` until within `650px` of viewport.
- **Caching (`next.config.ts`):** Versioned derivatives (`/assets/videos/opt/*`, `/assets/images-opt/*`) serve `Cache-Control: public, max-age=31536000, immutable` with `Accept-Ranges: bytes`; mutable posters/brand SVGs serve `max-age=86400, stale-while-revalidate=604800`.
- **Scroll Engine (`src/lib/gsap.ts`):** Pure native browser scrolling across desktop and mobile with `ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true })` and `document.visibilitychange` ticker pause/resume (`gsap.ticker.sleep()` / `wake()`). Lenis was removed in Phase 2 to eliminate scroll-scrub input latency.

---

## 5. Production Verification Results (`next build && next start`)

Verified on local production build (`Next.js 16.5.1`, `npx next start -p 3060`) via live Chromium across **Desktop (`1440×900`)** and **Mobile (`390×844`)** (no live Vercel deployment URL was provided in this session):

- **Static Checks:** `npm run media:validate` PASS (`146` WebP image derivatives totaling `9.39 MB`, `9` scrubbable `.mp4` videos, `8` hero posters), `npm run assets:check` PASS (`160/160` Integrated), `npx tsc --noEmit` PASS (`0` errors), `npm run lint` PASS (`0` errors, `0` warnings), `npm run build` PASS.
- **Phase 2 Card Thumbnail Coverage:** `117` `400w` WebP card thumbnails (`1.72 MB` total under `public/assets/images-opt/thumb/`) wired via `resolveCardThumbPath()` across `FlavourJourneySection`, `ShortEatCard`, `InteractiveMenuExplorer`, `CateringServicesBento`, and `PlanYourFeastModal`.
- **Desktop (`1440×900`) at 0% Scroll:** Only **16 total requests** — exclusively `hero-desktop-poster-1600.webp` (`200`) and `opt/hero-desktop.v1.mp4` (`206`). **0** mobile video requests, **0** below-the-fold video/gallery downloads, **0** console errors, **0** HTTP 404s, **0px** horizontal overflow (`1430px <= 1440px`).
- **Mobile (`390×844`) at 0% Scroll:** Only **17 total requests** — exclusively `hero-mobile-poster-480.webp` and `opt/hero-mobile.v1.mp4`. **0** desktop video requests, **0** console errors, **0** HTTP 404s, **0px** horizontal overflow (`390px <= 390px`).
- **Restored Design-Lock Scroll Choreography:**
  - `FlavourJourneySection`: restored 5 stacked chapters (`30` cards, `3`-col desktop, `sticky` left column) with separated entrance/drift layers, consolidated `1` ScrollTrigger per chapter, `React.memo`, and `400w` WebP thumbnails (`0` Long Tasks on desktop).
  - `ShortEatsShowcase`: restored desktop pinned horizontal track (`8` featured cards, `scrub: true`, `force3D: true`, cached shift calculation) + native mobile `snap-x` scroll-snap and preloaded Whole/Cut-Open opacity crossfade.
  - Scroll frame metrics (`next start -p 3060`): Desktop `20.47 ms` avg (`0` Long Tasks, `6.01 MB` JS heap, `1,389` DOM nodes); Mobile `17.36 ms` avg (`16.7 ms` P95, `948` DOM nodes).
- **Below-the-Fold & Progressive Hydration:** `99` rendered `<img>` tags on desktop verified (`0` broken images across desktop `1440×900`, tablet `768×1024`, and mobile `390×844`).

See [RUNTIME-PERFORMANCE-AUDIT.md](./RUNTIME-PERFORMANCE-AUDIT.md) and [QUOTE-PLANNER-UX.md](./QUOTE-PLANNER-UX.md) for detailed Phase 2 profiling and 9-step planner verification results.

---

## 6. Automated Media Pipeline Commands

When replacing or adding future hero videos or food photography:

```bash
npm run media:posters   # Extract exact frame-0 responsive WebP posters from New-Hero-Lg/Sm.mp4
npm run media:images    # Backup originals to _originals/images/ & generate WebP derivatives + gallery thumbs
npm run media:videos    # Backup originals to _originals/videos/ & transcode scrubbable zero-B-frame MP4s
npm run media:validate  # Validate all posters, optimised videos, WebP coverage & size budgets
npm run media:optimise  # Run full pipeline (posters + images + videos + validate)
npm run media:frames    # Optional: extract WebP frame sequences for Canvas benchmarking
```
