# QA Verification Checklist — Ceylon Table Optimization

- [x] **Visual Design Lock:** Hero, typography, colours, spacing, and scroll choreography unchanged across desktop (`1440×900`) and mobile (`390×844`).
- [x] **Asset Integrity (`npm run media:validate` & `npm run assets:check`):** 160/160 manifest assets integrated, 0 fallbacks, 8/8 hero WebP posters verified, 9/9 optimised videos verified, 146/146 WebP image derivatives verified.
- [x] **TypeScript (`npx tsc --noEmit`):** 0 errors.
- [x] **ESLint (`npm run lint`):** 0 errors, 0 warnings.
- [x] **Production Build (`npm run build`):** Next.js 16.5.1 Turbopack static build passed cleanly.
- [x] **Console Errors:** 0 console errors or warnings in Chrome DevTools MCP.
- [x] **Desktop Hero Scrub (`1440×900`):** `avgFrameMs: 16.64`, `p95FrameMs: 16.8`, `framesOver33ms: 0`, `avgSeekMs: 2.81`, `maxSeekMs: 7.9`, `droppedVideoFrames: 0`.
- [x] **Mobile Hero Scrub (`390×844`, Fast 4G, 4× CPU):** `avgFrameMs: 16.58`, `p95FrameMs: 16.8`, `framesOver33ms: 0`, `avgSeekMs: 1.84`, `p95SeekMs: 3.3`, `maxSeekMs: 13.7`, `waitingCount: 0`, `stalledCount: 0`, `droppedVideoFrames: 0`.
- [x] **Desktop Lighthouse:** Accessibility `100`, Best Practices `100`, SEO `100`, Agentic Browsing `100` (54 passed, 0 failed).
- [x] **Mobile Lighthouse:** Accessibility `100`, Best Practices `100`, SEO `100`, Agentic Browsing `100` (54 passed, 0 failed).
- [x] **Original Masters Preserved:** `_originals/videos/New-Hero-Lg.mp4` and `New-Hero-Sm.mp4` untouched.
- [x] **Production Deployment Safety:** Changes isolated on branch `perf/hero-production-optimization`; live `main` deployment not overwritten without user approval.
