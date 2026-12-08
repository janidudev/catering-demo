# Ceylon Table — Design & Build Prompts

This document records the structured engineering, brand, and media build prompts used to construct the **Ceylon Table** flagship template (`_templates/ceylon-table/`).

---

## 1. Brand & Content Architecture Prompt

- **Brand Name:** Ceylon Table (`ceylon table.` wordmark, `ct.` monogram)
- **Domain:** Authentic Sri Lankan event catering in England, UK (JaniduDev Studio portfolio concept)
- **Voice & Copy Rules:**
  - Write exclusively in British English (`flavour`, `caramelised`, `aubergine`, `savoury`, `yoghurt`).
  - Write descriptions that are immediately clear to UK event hosts while remaining culturally accurate for Sri Lankan families.
  - Never describe every dish as "spicy" — articulate aroma, creaminess, tang, roasted spice depth, crispness, and caramelisation.
  - Maintain strict cultural authenticity: authentic Dutch-Burgher lamprais (samba rice, frikkadels/mixed meat curry, brinjal moju, seeni sambol, ash plantain, blachan baked in banana leaf) and authentic **Fish Ambul Thiyal** (never chicken ambul thiyal).
  - Never publish fabricated prices, phone numbers, street addresses, reviews, hygiene ratings, or false claims of live email delivery.
- **Inventory Scope:**
  - 92 total dishes across 6 categories (`src/data/food-menu.ts`): 12 Rice, 14 Curries & Bold, 16 Accompaniments, 12 Street Food & Traditional Favourites, 13 Sweet Endings, 25 Short Eats (8 featured signature items + 10 cut-open pairings).
  - 10 quote-only catering packages (`src/data/catering-packages.ts`).
  - 12 UK-safe, non-committal FAQs (`src/data/faq.ts`).

---

## 2. Frontend Architecture & Motion Build Prompt

- **Stack:** Next.js App Router, React 19, TypeScript, Tailwind CSS v4, GSAP 3 + ScrollTrigger, Lenis smooth scroll, Lucide React icons.
- **Typography:** `Space Grotesk` (display) and `Manrope` (body) loaded via `next/font/google` in `src/app/layout.tsx` with `lang="en-GB"`.
- **Palette:** `#101110` (Obsidian), `#F7F6F2` (Porcelain), `#232623` (Graphite), `#B9B9AF` (Stone), `#C6F36B` (Fresh Lime).
- **Interactive Capabilities:**
  - `EnquiryContext` sharing selected dishes, guest count, event type, and WhatsApp message builder across `InteractiveMenuExplorer`, `MenuPackageGrid`, and `QuoteEnquiryForm`.
  - `ShortEatCard` supporting whole vs. cut-open toggle for signature short eats.
  - `DishDetailModal` showing ingredients, dietary tags, allergen notes, and add/remove from enquiry.
  - `QuoteEnquiryForm` with all 13 UK event enquiry fields, validation, allergen acknowledgement, and honest demo-mode preview state.
- **Quality Bar:**
  - Zero TypeScript errors (`npx tsc --noEmit`), clean ESLint (`npm run lint`), clean production build (`npm run build`), and `npm run assets:check` passing with zero broken paths.

---

## 3. Culinary Photography & Video Prompt Suite

All visual generation prompts are modularised under `_templates/ceylon-table/prompts/`:

- **Master Direction & Guides:** `00-creative-direction.md`, `01-brand-identity.md`, `02-photography-style-guide.md`, `03-asset-generation-workflow.md`, `INTEGRATION-GUIDE.md`.
- **Cinematic Scroll Sequences:**
  - `prompts/cinematic/01-hero/` — Hero opening, flavour reveal, overhead reveal, final composition, desktop (16:9) & mobile (9:16) video prompts.
  - `prompts/cinematic/02-preparation/` — Whole Ceylon spices, clay/dark cooking vessel, steam close-up, finished Sri Lankan chicken curry, and video prompt.
  - `prompts/cinematic/03-events/` — Contemporary UK venue table setting, modern Sri Lankan buffet, dining space, final reveal, desktop & mobile videos.
  - `prompts/food/featured-lamprais/` — 4-stage banana-leaf lamprais unwrapping continuity sequence + reveal video.
- **Full Dish Catalogue Prompts:** Individual self-contained 18-point prompts for all 92 dishes plus 10 locked-perspective cut-open short eat prompts, tracked in `src/data/assets.json`, `prompts/ASSET-MANIFEST.md`, and `prompts/ASSET-CHECKLIST.md`.
