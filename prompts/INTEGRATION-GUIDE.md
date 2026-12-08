# Integration Guide — Dropping Generated Assets Into Ceylon Table

This guide explains how generated stills, transparent dish PNGs, scroll-driven MP4 videos, and optional JPEG/WebP frame sequences connect directly to the **Ceylon Table** Next.js App Router codebase.

---

## 1. Public Asset Directory Map

All media files live locally under `public/assets/` (never external hotlinks):

```text
public/assets/
├── brand/
│   ├── wordmark-light.svg
│   ├── wordmark-dark.svg
│   ├── monogram.svg
│   ├── favicon.svg
│   └── og-preview.svg
├── images/
│   ├── placeholders/              # Built-in SVG studio fallbacks (never delete)
│   ├── hero/                      # hero-desktop.webp, hero-mobile.webp, scene-01..04.png
│   ├── story/                     # hands-preparing.png, fresh-spices.png, traditional-meal.png, contemporary-prep.png
│   ├── preparation/               # scene-01-ingredients.png .. scene-04-finished-dish.png, cooking-vessel.png
│   ├── events/                    # events-desktop.png, events-mobile.png, scene-01..04.png
│   ├── catering/                  # 7 bento service card images
│   ├── gallery/                   # 01-traditional-rice-and-curry.png .. 14-sweet-endings-table.png
│   └── food/
│       ├── lamprais/              # lamprais-closed.png, lamprais-partial.png, lamprais-open.png, lamprais-ingredients-breakdown.png
│       ├── rice/
│       ├── curries/
│       ├── devilled-dishes/
│       ├── accompaniments/
│       ├── traditional-favourites/
│       ├── desserts/
│       └── short-eats/
│           ├── whole/
│           └── cut-open/
├── videos/                        # Scroll-scrubbed MP4 videos (dense keyframes, muted)
│   ├── hero-desktop.mp4
│   ├── hero-mobile.mp4
│   ├── preparation-desktop.mp4
│   ├── preparation-mobile.mp4
│   ├── events-desktop.mp4
│   ├── events-mobile.mp4
│   └── lamprais-reveal.mp4
└── sequences/                     # Optional canvas frame sequences for ultra-smooth mobile scrubbing
    ├── hero-desktop/              # frame-0001.webp .. frame-0180.webp
    ├── hero-mobile/               # frame-0001.webp .. frame-0150.webp
    ├── lamprais/                  # frame-0001.webp .. frame-0090.webp
    ├── preparation/               # frame-0001.webp .. frame-0120.webp
    └── events/                    # frame-0001.webp .. frame-0120.webp
```

---

## 2. How Website Components Consume These Assets

### A. `ScrollVideo` (`src/components/animation/ScrollVideo.tsx`)
Used by:
- `HeroSection` (`hero-desktop.mp4` / `hero-mobile.mp4` + poster `hero-desktop.webp` / `hero-mobile.webp`)
- `PreparationSection` (`preparation-desktop.mp4` / `preparation-mobile.mp4` + `scene-01`..`scene-04` fallback)
- `WeddingsEventsSection` (`events-desktop.mp4` / `events-mobile.mp4` + `events-desktop.png` / `events-mobile.png` posters)
- `LampraisFeatureSection` (`lamprais-reveal.mp4` + 3-stage `lamprais-closed` / `lamprais-partial` / `lamprais-open` crossfade fallback)

**Graceful Fallback Behaviour:**
1. On load, `ScrollVideo` checks whether the configured `.mp4` exists and is playable (`readyState >= 2`) and whether `prefers-reduced-motion` is disabled.
2. If the `.mp4` has not been generated yet (or the user prefers reduced motion), `ScrollVideo` automatically renders the high-resolution **poster still** or **multi-scene keyframe crossfade** with subtle GSAP scale/opacity choreography — zero broken video players, zero blank black screens, zero console errors.

### B. `ScrollFrameSequence` (`src/components/animation/ScrollFrameSequence.tsx`)
For ultra-silky reverse-and-forward scrubbing on Safari iOS (where native `<video>` `currentTime` seeking can lag), you can optionally extract any `.mp4` into numbered `.webp` frames under `public/assets/sequences/<name>/frame-0001.webp` and point the section's `sequenceBasePath` + `frameCount` props to it.

### C. `FloatingFoodStage` & `FoodChapter`
Reads `transparentImagePath` (falling back to `imagePath`, then studio SVG placeholder) from `src/data/food-menu.ts` and `src/data/assets.json`. Placing clean transparent overhead `.png`/`.webp` cutouts into `public/assets/images/food/<category>/` automatically upgrades the floating dishes with zero code changes.

### D. `ShortEatCard` & `ShortEatsShowcase`
Reads `imagePath` (whole) and `cutOpenImagePath` (cut-open cross-section) from `src/data/food-menu.ts`. Because both images share the exact locked `35°–40°` perspective, the interactive whole/cut-open toggle transitions seamlessly.

---

## 3. Mandatory FFmpeg Encoding Commands for Scroll Videos

Never drop a raw AI-exported `.mp4` straight into `public/assets/videos/`. Standard MP4s use sparse GOP keyframes that freeze during reverse scrolling. Re-encode every scroll video with FFmpeg:

### Desktop Scroll Video (`1920x1080`, dense I-frames, muted, faststart)
```bash
ffmpeg -i raw-hero-desktop.mp4 \
  -an \
  -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24" \
  -c:v libx264 -profile:v main -level 4.0 -pix_fmt yuv420p \
  -g 4 -keyint_min 4 -sc_threshold 0 -bf 0 \
  -crf 23 -movflags +faststart \
  public/assets/videos/hero-desktop.mp4
```

### Mobile Scroll Video (`1080x1920`, dense I-frames, muted, faststart)
```bash
ffmpeg -i raw-hero-mobile.mp4 \
  -an \
  -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=24" \
  -c:v libx264 -profile:v main -level 4.0 -pix_fmt yuv420p \
  -g 4 -keyint_min 4 -sc_threshold 0 -bf 0 \
  -crf 24 -movflags +faststart \
  public/assets/videos/hero-mobile.mp4
```

### Optional Canvas Frame Sequence Extraction (for `ScrollFrameSequence`)
```bash
ffmpeg -i public/assets/videos/lamprais-reveal.mp4 \
  -vf "fps=15,scale=1280:-1" \
  -c:v libwebp -quality 82 \
  public/assets/sequences/lamprais/frame-%04d.webp
```

---

## 4. Updating `src/data/assets.json` & Validating

After dropping new generated files into `public/assets/`:
1. Open `src/data/assets.json` and update the corresponding entry's `"status"` from `"Planned"` to `"Integrated"` (and record provenance in `prompts/ASSET-SOURCES.md`).
2. Run the automated asset verifier:
   ```bash
   npm run assets:check
   ```
3. Run the optional media optimiser helper to batch-convert large source PNGs to WebP:
   ```bash
   npm run assets:optimize
   ```
4. Verify in the browser (`npm run dev`) across both desktop (`1440x900`) and mobile (`390x844`) viewports, checking both forward and reverse scroll scrubbing and `prefers-reduced-motion` fallback behaviour.
