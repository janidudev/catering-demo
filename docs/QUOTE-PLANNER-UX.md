# Ceylon Table — Plan Your Feast (9-Step Interactive Quote Planner UX)

> **Verification Scope:** Tested end-to-end on local production build (`npx next start -p 3060`) across Desktop (`1440×900`) and Mobile (`390×844`) viewports. No live Vercel deployment URL or live email/WhatsApp backend was configured in this session; portfolio demo preview states were verified directly.

---

## 1. Landing Page Conversion Architecture (`#contact`)

The traditional 13-field landing form was removed from `#contact` (`document.querySelectorAll('form').length === 0` on initial page load) and replaced with `EnquiryConversionSection.tsx`:

- **Eyebrow:** `GOOD FOOD. GREAT GATHERINGS.`
- **Headline:** `Let's plan your feast.`
- **Primary CTA:** `Start Planning` — lazily mounts and opens `PlanYourFeastModal` (`next/dynamic` with `ssr: false` inside `PlannerModalHost.tsx`, contributing zero modal DOM/JS while closed).
- **Secondary CTA:** `Chat on WhatsApp` — formats live occasion, guest count, and shortlisted dishes; displays an honest copyable **Demo Mode** preview when `contact.whatsappNumber` in `src/config/client.config.json` is blank.
- **Live Shortlist Badge:** Surfaces dishes/collections staged from `FlavourJourneySection`, `LampraisFeatureSection`, `ShortEatsSection`, `CateringServicesBento`, `MenusPackagesSection`, or `InteractiveMenuExplorer`.

---

## 2. 9-Step Guided Modal (`src/components/planner/`)

### Layout & Accessibility
- **Desktop (`1440×900`):** Split-screen modal (`md:grid-cols-12`) — Left editorial panel shows contextual culinary photography (`resolveAssetPath`), step badge (`STEP 01 / 09`–`STEP 09 / 09`), progress bar, dynamic headline, and live summary card (`YOUR LIVE FEAST BRIEF`); Right panel renders only the active step with inline validation and `Back` / `Continue` (`Review My Feast` on Step 8) controls.
- **Mobile (`390×844`):** Full-viewport `100dvh` sheet with compact header, top progress bar, scrollable step canvas, and sticky bottom navigation bar.
- **Keyboard & Focus:** `role="dialog"`, `aria-modal="true"`, `Escape`-to-close, `Tab` / `Shift+Tab` focus trap, body scroll lock (`overflow: hidden`) while open and clean restoration on close (`body.style.overflow === ""`), and focus return to the trigger element.

### Step-by-Step Flow (Verified E2E)
1. **Step 01 — Occasion (`What are we celebrating?`)**: 8 single-select celebration cards (`Wedding`, `Birthday`, `Family Gathering`, `Corporate Event`, `Community Celebration`, `Anniversary`, `Private Party`, `Something Else` with optional custom occasion input).
2. **Step 02 — Guests (`How many guests are joining us?`)**: Large live count, `-5` / `+5` controls, range slider, quick-select pills (`20`, `50`, `100`, `150`, `250+` guests), and direct numeric input.
3. **Step 03 — Culinary Direction (`What kind of feast do you have in mind?`)**: Multi-select feast collection cards backed by `400w` WebP thumbnails (`resolveCardThumbPath`), pre-populated when entering from package/service CTAs.
4. **Step 04 — Optional Personalisation (`Your feast, your favourites.`)**: Category-tabbed dish picker lazy-rendering only the active category, selected-dish removable chips, plus `Let the catering team recommend a menu` skip action.
5. **Step 05 — Date & Location (`Let's set the scene.`)**: Explicit toggle between `I know my event date` (UK `DD / MM / YYYY` inputs) and `My date is flexible`, plus required `Town or city` and `UK postcode` validation (never claims live date availability).
6. **Step 06 — Requested Service Preference (`We'll make it work for your occasion.`)**: `Venue Delivery & Setup`, `Delivery Only`, `Collection`, or `Not Sure Yet`, explicitly framed as a requested preference subject to catering provider confirmation.
7. **Step 07 — Dietary & Allergies (`Everyone deserves a delicious experience.`)**: Dietary chips (`Vegetarian`, `Vegan`, `Halal requirements`, `Mild spice preference`, `Other dietary requirements`, `No special preferences`), optional dietary notes, a **separate required allergy question** (`Yes` / `No` / `Not sure yet` revealing an allergy details textarea on `Yes`), and the exact UK allergen guidance notice from `src/config/client.config.json`.
8. **Step 08 — Contact Details (`We're almost ready to plan your feast.`)**: Full name, email address, UK telephone/mobile number validation, and optional additional notes (privacy note: contact details and allergy notes stay in memory only and are never written to `sessionStorage` or `localStorage`).
9. **Step 09 — Review & Enquire (`Your feast awaits.`)**: Displays all 8 steps with working **Edit** jump buttons (`8` edit links verified jumping back to the target step while preserving all entered state), selected dish thumbnails, UK allergen notice, `Request My Catering Quote` (opens honest **Demo Preview Confirmation** stating no booking/payment/email transmission occurred), and `Send Enquiry via WhatsApp` (copyable structured payload including dietary and allergy declarations).
