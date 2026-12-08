# Ceylon Table — Sri Lankan Catering Template (England, UK)

Flagship portfolio preview template by **JaniduDev Studio** showcasing authentic Sri Lankan catering across England, UK. Built with Next.js App Router, Tailwind CSS v4, GSAP ScrollTrigger, and Lenis smooth scroll.

## Features

- **100% Config-Driven Branding**: Driven by `src/config/client.config.json` and `src/data/*` (menus, catering packages, FAQs, asset manifest).
- **Scrollytelling & Motion Architecture**:
  - Pinned scroll-controlled Hero video/poster sequence (`260vh` desktop / `160vh` mobile)
  - 5-chapter Flavour Journey (`FloatingFoodStage` + `FoodChapter` with forward/reverse scroll sync)
  - Interactive Lamprais banana-leaf parcel reveal (closed -> partially opened -> fully opened)
  - Short Eats horizontal showcase with whole vs. cut-open inspection toggle
  - Preparation ingredient reveal & Weddings/Events cinematic venue finale
  - Full `prefers-reduced-motion` static fallback across every section
- **Interactive Quote & Menu Builder**:
  - Category & dietary filter across the complete Sri Lankan inventory
  - Guest count, event type, custom WhatsApp message preview, and validated 13-field Quote Enquiry form (with honest demo-mode preview)

## Development

```bash
npm install
npm run assets:check
npm run dev
```

## Production Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```
