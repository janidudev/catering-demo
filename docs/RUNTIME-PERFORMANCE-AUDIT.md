# Ceylon Table — Runtime Performance Audit (Restored Design-Lock Baseline)

> **Test Environment Note:** All runtime metrics below were measured locally against a production Next.js `16.5.1` build (`npx next start -p 3060`) using headless Chromium across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844` with `--enable-precise-memory-info`). No live Vercel deployment URL was provided in this session, so results reflect local production serving rather than edge CDN/network latency.

---

## 1. Design-Lock Architecture & Internal Performance Optimisations

The original visual design and scroll choreography of **The Culinary Journey · Five Chapters** (`FlavourJourneySection`, `FoodChapter`, `FloatingFoodStage`) and **Short Eats & Savoury Platters** (`ShortEatsShowcase`) are preserved alongside internal performance optimisations and the **Plan Your Feast** 9-step interactive planner modal:

1. **Pure Native Scrolling (`src/lib/gsap.ts`, `SmoothScrollInit.tsx`)**:
   - Lenis was removed completely (`html.lenis` absent) in favour of pure native browser scrolling with `ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true })` and `document.visibilitychange` ticker pause/resume (`gsap.ticker.sleep()` / `wake()`).
2. **Restored 5-Chapter Culinary Journey (`FlavourJourneySection`, `FoodChapter`, `FloatingFoodStage`)**:
   - Preserves all 5 stacked chapters (`chapter-1-rice`, `chapter-2-curries`, `chapter-3-accompaniments`, `chapter-4-street-food`, `chapter-5-desserts`), 3-column desktop grid (`2` columns tablet, `1` column mobile), sticky left editorial column, staggered card entrance, and alternating column drift (`data-float-drift="even" | "odd"`).
   - Internally optimised by separating entrance and drift wrapper layers (`0` competing `y` tweens), consolidating animations into `1` ScrollTrigger timeline per chapter (instead of `6` per chapter), applying `React.memo` on `FoodChapter` and `FloatingDishCard`, `force3D: true`, and `400w` WebP thumbnails (`resolveCardThumbPath`).
3. **Restored Pinned Horizontal Short Eats Track (`ShortEatsShowcase`, `ShortEatCard`)**:
   - Preserves the desktop (`lg+`) pinned horizontal scroll-driven track across all `8` featured `ShortEatCard`s (`snap-x snap-mandatory` on tablet/mobile) with Whole ↔ Cut-Open opacity crossfading (`preloadCutOpen`).
   - Internally optimised with direct `scrub: true` (removing `scrub: 0.7` lag), `anticipatePin: 1`, `force3D: true`, cached horizontal shift calculation (`invalidateOnRefresh: true`), `React.memo`, and `400w` WebP thumbnails.
4. **400w Card Thumbnails & Lazy Below-the-Fold Mounting (`ProgressiveSections.tsx`, `PlannerModalHost.tsx`)**:
   - **117** `400w` WebP card thumbnails (`1.72 MB` total under `public/assets/images-opt/thumb/`) served to dish and planner cards.
   - `PlanYourFeastModal` is dynamically imported (`ssr: false`) only when `plannerOpen === true`, leaving zero modal DOM/JS mounted while closed.

---

## 2. Measured Production Runtime Metrics (`next start -p 3060`)

### Build & Static Asset Checks
- `npm run media:validate`: **PASS** (8 hero posters, 9 optimised scrubbable `.mp4` videos, 146 WebP derivatives totaling `9.39 MB`).
- `npm run assets:check`: **PASS** (`160/160` Integrated: `148` images, `5` SVGs, `7` videos; `0` fallback; `164` prompt `.md` files).
- `npx tsc --noEmit`: **PASS** (`0` errors).
- `npm run lint`: **PASS** (`0` errors, `0` warnings).
- `npm run build`: **PASS** (`Next.js 16.5.1` Turbopack static build).

### Desktop (`1440×900`) Measurements
| Metric | Measured Result |
| :--- | :--- |
| **Restored Culinary Journey** | `5` stacked `data-chapter-id` chapters, `3` desktop columns, `position: sticky` left column, `30` dish cards (`100%` `400w` WebP thumbnails) |
| **Restored Short Eats Showcase** | `8` featured `ShortEatCard`s, pinned horizontal scrub (`translate3d` `-426.48px`), Whole ↔ Cut-Open opacity swap verified |
| **Continuous Scroll Avg Frame Time** | `20.47 ms` (`205` frames sampled across full-page forward & reverse scroll; earlier sweep `19.06 ms` across `213` frames) |
| **Continuous Scroll P95 / Max Frame** | `50.0 ms` P95 / `66.7 ms` max (`1` frame `> 50 ms`; `33.4 ms` P95 in `213`-frame sweep) |
| **Long Tasks (`> 50 ms`)** | `0` (`PerformanceObserver` `longtask`) |
| **DOM Node Count** | `1,389` nodes |
| **JS Heap (`performance.memory`)** | `6.01 MB` used (`8.56 MB` total allocated) |
| **Plan Your Feast Modal** | Opens cleanly from `#contact` (`Start Planning`), closes cleanly via `Escape` |
| **Rendered Images / Broken** | `99` rendered `<img>` elements / `0` broken (`naturalWidth > 0`) |
| **Console / Network Errors** | `0` console errors, `0` warnings, `0` uncaught exceptions, `0` HTTP `>= 400` |
| **Horizontal Overflow** | `0 px` (`scrollWidth: 1430` <= `innerWidth: 1440`) |

### Tablet (`768×1024`) Measurements
| Metric | Measured Result |
| :--- | :--- |
| **Culinary Journey Layout** | `5` `data-chapter-id` chapters, `2`-column dish grid |
| **Short Eats Showcase** | `8` featured cards (`snap-x` horizontal scroll) |
| **Rendered Images / Broken** | `0` broken `<img>` elements |
| **Console / Network Errors** | `0` console errors, `0` warnings, `0` uncaught exceptions, `0` HTTP `>= 400` |
| **Horizontal Overflow** | `0 px` (`scrollWidth: 758` <= `innerWidth: 768`) |

### Mobile (`390×844`) Measurements
| Metric | Measured Result |
| :--- | :--- |
| **Culinary Journey & Short Eats** | `5` chapters (`1`-column dish grid), `8` Short Eats cards in native `snap-x` horizontal scroll |
| **Continuous Scroll Avg Frame Time** | `17.36 ms` (`161` frames sampled; `16.84 ms` in prior `163`-frame sweep) |
| **Continuous Scroll P95 / Drops** | `16.7 ms` P95, `2` frames `> 33.3 ms`, `1` frame `> 50 ms` |
| **Long Tasks / DOM / Heap** | `1` Long Task during dynamic scroll hydration, `948` DOM nodes, `13.77 MB` used JS heap (`27.96 MB` total) |
| **Plan Your Feast Modal** | Opens cleanly from `#contact`, closes cleanly via modal close button |
| **Console / Network Errors** | `0` console errors, `0` warnings, `0` uncaught exceptions, `0` HTTP `>= 400` |
| **Horizontal Overflow** | `0 px` (`scrollWidth: 390` <= `innerWidth: 390`) |
