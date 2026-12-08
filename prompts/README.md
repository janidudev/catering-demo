# Ceylon Table — Visual Production & Prompt Library

**Brand:** Ceylon Table — Authentic Sri Lankan Catering in England, United Kingdom  
**Studio Concept:** Flagship Portfolio Preview by JaniduDev Studio  
**Version:** 1.0  
**Language & Tone:** British English — warm, refined, culturally faithful, contemporary hospitality

---

## 1. Purpose of This Library

This `prompts/` directory is the complete, self-contained visual production system for the **Ceylon Table** web experience. Every still photography prompt, cinematic scroll-video prompt, continuity guide, and integration specification in this folder is engineered so a creative producer, photographer, or AI operator can copy-paste directly into Google Gemini (Imagen 3 / Veo 2), Midjourney, Runway Gen-3/Gen-4, or Kling and produce cohesive, publication-grade culinary imagery and scroll-driven video sequences with **strict visual continuity**.

Unlike ad-hoc prompt collections, every sequence here locks:
- **Tabletop & venue materials** (exact dark honed slate, charred timber, or contemporary English limestone/linen surfaces)
- **Tableware diameters, rim profiles, and glaze finishes** (matte obsidian stoneware, unglazed clay *atti* / *chatti*, porcelain service plates)
- **Exact dish spatial coordinates** (millimetre/centimetre tabletop grid and clock-face positions so dishes never teleport or morph between frames)
- **Camera perspective & lens focal length** (35mm, 50mm, 85mm macro, or 90-degree flat-lay locked per scene)
- **Warm directional lighting** (3800K–4200K key light, soft 3200K rim/fill, controlled specular highlights on natural curry oils and fresh spices)
- **Culinary authenticity** (verified Sri Lankan dishes and garnishes — never South Indian thalis, naan, butter chicken, Thai herbs, or generic stock clichés)

---

## 2. Directory Structure

```text
prompts/
├── README.md                              # Master index and library overview (this file)
├── 00-creative-direction.md               # Art direction, colour psychology, motion grammar, cultural ethos
├── 01-brand-identity.md                   # Visual identity tokens, typography, wordmark rules, UK brand voice
├── 02-photography-style-guide.md          # Lighting rig, lens matrix, tableware kit, food styling & colour grade
├── 03-asset-generation-workflow.md        # Step-by-step Gemini / Imagen / Veo production & QC workflow
├── INTEGRATION-GUIDE.md                   # Next.js asset drop-in, ScrollVideo / ScrollFrameSequence & FFmpeg guide
├── ASSET-MANIFEST.md                      # Complete machine-aligned catalogue of all visual assets
├── ASSET-CHECKLIST.md                     # Production priority tracker (P1 through P4)
├── ASSET-SOURCES.md                       # Provenance & licence log for generated/sourced imagery
│
├── cinematic/
│   ├── 01-hero/                           # Hero pinned scroll sequence (260vh desktop / 160vh mobile)
│   │   ├── CONTINUITY-GUIDE.md
│   │   ├── scene-01-opening.md
│   │   ├── scene-02-flavour-reveal.md
│   │   ├── scene-03-overhead-reveal.md
│   │   ├── scene-04-final-composition.md
│   │   ├── desktop-video.md               # -> public/assets/videos/hero-desktop.mp4
│   │   └── mobile-video.md                # -> public/assets/videos/hero-mobile.mp4
│   ├── 02-preparation/                    # Culinary craft & spice tempering scroll sequence
│   │   ├── CONTINUITY-GUIDE.md
│   │   ├── scene-01-ingredients.md
│   │   ├── scene-02-preparation.md
│   │   ├── scene-03-cooking.md
│   │   ├── scene-04-finished-dish.md
│   │   └── video.md                       # -> public/assets/videos/preparation-{desktop,mobile}.mp4
│   └── 03-events/                         # Contemporary English venue & catering finale sequence
│       ├── CONTINUITY-GUIDE.md
│       ├── scene-01-table-setting.md
│       ├── scene-02-buffet.md
│       ├── scene-03-event-space.md
│       ├── scene-04-final-reveal.md
│       ├── desktop-video.md               # -> public/assets/videos/events-desktop.mp4
│       └── mobile-video.md                # -> public/assets/videos/events-mobile.mp4
│
├── food/
│   ├── featured-lamprais/                 # Signature Burgher Lamprais banana-leaf parcel reveal
│   │   ├── CONTINUITY-GUIDE.md
│   │   ├── lamprais-01-closed-parcel.md
│   │   ├── lamprais-02-partially-opened.md
│   │   ├── lamprais-03-fully-opened.md
│   │   ├── lamprais-04-ingredients-breakdown.md
│   │   └── lamprais-reveal-video.md       # -> public/assets/videos/lamprais-reveal.mp4
│   ├── rice/                              # 12 overhead rice dish prompts (Flavour Journey Ch. 1)
│   ├── curries/                           # 6 overhead signature curry prompts (Flavour Journey Ch. 2)
│   ├── devilled-dishes/                   # 8 overhead devilled, ambul thiyal & fried dish prompts
│   ├── accompaniments/                    # 16 overhead sambol, moju, mallung & vegetable curry prompts (Ch. 3)
│   ├── traditional-favourites/            # 12 overhead kottu, hoppers, string hoppers, pittu & roti prompts (Ch. 4)
│   ├── short-eats/
│   │   ├── whole-products/                # 25 three-quarter studio short eats prompts
│   │   └── cut-open-products/             # 10 matched cut-open cross-section prompts
│   └── desserts/                          # 13 overhead traditional sweet endings prompts (Ch. 5)
│
└── editorial/
    ├── culinary-story/                    # 4 unpinned magazine editorial photographs
    ├── catering-services/                 # 7 asymmetric bento service cards
    ├── wedding-events/                    # 2 high-resolution poster stills (desktop 16:9 & mobile 9:16)
    └── gallery/                           # 14 curated editorial & catering gallery frames
```

---

## 3. Core Design & Continuity Rules

| Dimension | Locked Standard |
|---|---|
| **Surface Palette** | Obsidian Black `#101110`, Porcelain White `#F7F6F2`, Graphite `#232623`, Stone `#B9B9AF` |
| **UI Accent (Never in Food)** | Fresh Lime `#C6F36B` — strictly reserved for primary conversion buttons, active indicators, and WhatsApp CTA card |
| **Lighting Temperature** | Warm directional key light at **3800K–4200K**; deep controlled shadow roll-off; never flat overhead fluorescent or clinical 6500K daylight |
| **Typography Pairing** | Space Grotesk (architectural display) + Manrope (warm editorial body copy) |
| **Desktop Video / Hero Ratio** | `16:9` (`1920x1080` or `2560x1440` master stills; `1920x1080` H.264/MP4 scroll video) |
| **Mobile Video / Hero Ratio** | `9:16` (`1080x1920` vertical composition with generous upper/lower text-safe negative space) |
| **Short Eats Product Angle** | Locked 3/4 studio hero perspective (`35°–40°` elevation) with identical lighting for whole and cut-open pairs |
| **Flavour Journey Angle** | Locked `90°` dead-overhead flat-lay on clean solid neutral background for transparent PNG isolation (`FloatingFoodStage`) |
| **Cultural Guardrails** | 100% authentic Sri Lankan culinary visual language. Zero South Indian thali bowls, zero naan/chapati, zero butter chicken, zero coriander-drowned curry clichés, zero elephant/palm-tree clip-art props |

---

## 4. Recommended Reading Order

1. Start with **[00-creative-direction.md](./00-creative-direction.md)** to align on the visual thesis, emotional pacing, and contrast between dark culinary theatre and porcelain editorial calm.
2. Review **[01-brand-identity.md](./01-brand-identity.md)** for colour discipline, British English tone, and non-committal UK catering presentation standards.
3. Study **[02-photography-style-guide.md](./02-photography-style-guide.md)** before generating any stills — it defines the shared tableware kit, spice authenticity rules, and colour-grading baseline.
4. Follow **[03-asset-generation-workflow.md](./03-asset-generation-workflow.md)** to execute keyframe-first image generation, multi-frame video interpolation, and background removal cleanly.
5. Use **[INTEGRATION-GUIDE.md](./INTEGRATION-GUIDE.md)** when placing finished `.webp`, `.png`, and `.mp4` / frame-sequence assets into `public/assets/` and running `npm run assets:check`.

---

## 5. Quick Validation Commands

From the `_templates/ceylon-table/` project root:

```bash
# Validate every asset path in src/data/assets.json against public/assets/
npm run assets:check

# Convert source PNGs to WebP/AVIF or extract scroll frame sequences via FFmpeg
npm run assets:optimize
```
