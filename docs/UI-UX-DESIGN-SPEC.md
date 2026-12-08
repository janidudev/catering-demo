# Ceylon Table — UI/UX Design Specification

**Project:** Ceylon Table (`_templates/ceylon-table/`)  
**Market:** England, United Kingdom — Authentic Sri Lankan Event Catering  
**Classification:** JaniduDev Studio flagship portfolio preview concept (`noindex: true`, non-commercial demo mode)

---

## 1. Brand Positioning & Visual Direction

Ceylon Table reimagines Sri Lankan event catering for contemporary English gatherings — weddings, Poruwa celebrations, private family dinners, corporate hospitality, and party short eats platters. Rather than leaning on clichés or rustic tourist tropes, the visual language blends editorial restraint with rich culinary photography:

- **Editorial Polarity:** High-contrast alternating dark studio stages (Obsidian Black `#101110` / Graphite `#232623`) and calm magazine reading surfaces (Porcelain White `#F7F6F2`).
- **Conversion Discipline:** Fresh Lime `#C6F36B` is reserved strictly for primary CTAs (`Get a Quote`), active filter/selection states, and the signature conversion bento card — never used as decorative wallpaper.
- **Honest Portfolio Concept:** No fabricated addresses, phone numbers, hygiene ratings, testimonials, prices, or live email delivery claims. All contact and WhatsApp actions operate transparently in configurable demo mode when `contact.whatsappNumber` is empty.

---

## 2. Design Tokens

### Colour Palette
| Token | Hex | Role |
|---|---|---|
| `--bg-obsidian` | `#101110` | Primary dark studio canvas, Hero, Flavour Journey, Lamprais, Preparation, Events, Footer |
| `--bg-porcelain` | `#F7F6F2` | Editorial light canvas — Culinary Story, Short Eats, Menus, Gallery, FAQ, Contact |
| `--bg-graphite` | `#232623` | Elevated dark card surfaces, subtle borders, pill chips on dark sections |
| `--text-porcelain` | `#F7F6F2` | Primary copy & headings on dark surfaces |
| `--text-ink` | `#101110` | Primary copy & headings on light surfaces |
| `--text-stone` | `#B9B9AF` | Secondary metadata, captions, eyebrows, and muted body copy |
| `--accent-lime` | `#C6F36B` | Primary CTA buttons, selected menu chips, active states, conversion card |
| `--accent-contrast` | `#101110` | High-contrast ink on Fresh Lime surfaces (WCAG AAA contrast) |

### Typography
- **Display Font:** `Space Grotesk` (weights 500, 600, 700), tight tracking (`-0.03em` to `-0.045em`) for editorial headlines, chapter numbers, and the `ceylon table.` wordmark.
- **Body Font:** `Manrope` (weights 400, 500, 600), generous line-height (`1.6–1.7`) for readable descriptions, allergen notices, and form controls.
- **Language:** British English (`lang="en-GB"` — *flavour*, *caramelised*, *aubergine*, *savoury*, *customisation*).

---

## 3. Section-by-Section Architecture (15 Modules)

1. **Preloader:** Minimalist `ceylon table.` reveal (0.8–1.5s max), guaranteed to dismiss cleanly even if external media fails or reduced motion is enabled.
2. **Navbar & MobileDrawer:** Fixed minimal header (`Home`, `Our Story`, `Menus`, `Catering`, `Gallery`, `Contact`, plus `Get a Quote` button). Automatically adapts polarity (light vs dark) based on the active section underneath.
3. **HeroSection (`#hero`):** Pinned scroll-controlled cinema stage (`260vh` desktop / `160vh` mobile) running `ScrollVideo` with graceful fallback to high-resolution desktop/mobile posters. Generous negative space for headline legibility.
4. **CulinaryStorySection (`#story`):** Porcelain `#F7F6F2` unpinned magazine editorial pairing heritage narrative with `EditorialImageReveal` photography of hands preparing spices and fresh Ceylon aromatics.
5. **FlavourJourneySection (`#journey`):** Dark Obsidian/Graphite 5-chapter culinary showcase (`01 The Rice Collection`, `02 Rich, Bold & Authentic`, `03 Perfect Accompaniments`, `04 Street Food & Traditional Favourites`, `05 Sweet Endings`). Each chapter stages 4–6 hero dishes in `FloatingFoodStage` with smooth forward/reverse ScrollTrigger scrub and direct links into the full menu explorer.
6. **LampraisFeatureSection (`#lamprais`):** Dedicated Burgher culinary speciality reveal transitioning through three continuous stages — closed banana-leaf parcel → partially opened → fully opened — accompanied by restrained ingredient callouts (stock-cooked samba rice, frikkadels/mixed meat curry, brinjal moju, seeni sambol, ash plantain, blachan).
7. **ShortEatsSection (`#short-eats`):** Porcelain showcase featuring 8 signature short eats with interactive **Whole ↔ Cut-Open** visual toggle (`ShortEatCard`) plus an accessible category/grid view for all 25 Sri Lankan short eats.
8. **CateringServicesBento (`#catering`):** Asymmetric 12-column bento grid featuring wider spans for *Wedding Catering* and *Short Eats & Party Platters*, four supporting event cards, and one Fresh Lime `#C6F36B` conversion card.
9. **PreparationSection (`#preparation`):** Dark editorial craft sequence transitioning from *"Great food begins with good ingredients."* to *"Made with care. Shared with love."* via `IngredientReveal`.
10. **MenusPackagesSection (`#menus`):** *"Your occasion. Your perfect menu."* — displays all 10 quote-based catering packages (`MenuPackageGrid`, no prices) followed by the `InteractiveMenuExplorer` (category filters across all 92 dishes, dietary/allergen drawer/modal, add-to-enquiry selection, guest count, event type, and WhatsApp/Quote prep).
11. **WeddingsEventsSection (`#events`):** Shorter pinned cinematic finale showcasing contemporary English dining halls and Sri Lankan buffet presentation.
12. **GallerySection (`#gallery`):** Porcelain masonry gallery (14 curated frames) with lazy loading and keyboard-accessible `AccessibleLightbox`.
13. **FaqSection (`#faq`):** 12-question accessible accordion covering England coverage, advance notice, weddings, customisation, short eats, vegetarian/vegan/halal discussions, allergies, minimum order, quote process, delivery/setup, and private gatherings, paired with the UK 14-allergen notice.
14. **EnquiryConversionSection (`#contact`):** Dual-column conversion block combining a Fresh Lime WhatsApp enquiry card (live `wa.me` link when configured, honest preview drawer/message when `whatsappNumber` is blank) and the 13-field `QuoteEnquiryForm` with full client validation and transparent demo-mode submission summary.
15. **Footer:** Oversized `ceylon table.` wordmark, navigation links, England service areas, policy notes, and explicit credit: *"Website concept by JaniduDev Studio."*

---

## 4. Motion, Accessibility & Performance Guardrails

- **Smooth Scroll:** Lenis synced cleanly with GSAP `ScrollTrigger` via `gsap.ticker` inside `src/lib/gsap.ts`.
- **Zero Per-Frame React State:** Scroll progress drives GSAP timelines, CSS transforms, or refs directly — never `setState` inside `onUpdate`.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables pinning, scrubbing, and parallax, presenting clean static layouts with full interactive access.
- **Responsive Integrity:** Strict `overflow-x: clip` / zero horizontal overflow on 390px mobile and 1440px desktop viewports; `DishDetailModal` and `AccessibleLightbox` support `Escape` key dismissal and focus restoration.
- **Graceful Asset Fallback:** Every dish, video, and editorial image resolves cleanly to local studio placeholders if an external AI-generated file has not yet been dropped in.

---

## 5. Config-First Reusability

All brand metadata, theme tokens, navigation, services, gallery items, service areas, allergen notices, and WhatsApp demo settings are driven from `src/config/client.config.json` and `src/data/*.ts`, enabling rapid cloning into `clients/<slug>/` for real UK hospitality or catering clients.
