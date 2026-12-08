# Root Cause Analysis — Ceylon Table Production Audit

Audited live on `https://ceylon-table.vercel.app/` via Chrome DevTools MCP, HTTP header inspection, Lighthouse, and FFprobe.

## 1. Oversized Hero Video Payloads & Peak Seek Spike (`maxSeekMs: 87 ms`)
- **Finding:** `hero-desktop.v1.mp4` (4.64 MB, 1440×810, `-g 6`, 40 keyframes) and `hero-mobile.v1.mp4` (3.64 MB, 720×1280, `-g 6`, 40 keyframes) were ~45% heavier than necessary for a 10-second web hero. On desktop scrubbing, seek latency spiked to `87 ms` (1 frame > 33.3 ms), and on cold 4G mobile loads downloading 3.64 MB delayed full scrub readiness.
- **Root Cause:** 1440w/720w CRF 24 encoding with 6-frame GOP (`0.25 s` between keyframes) balanced file size poorly against random-access seek cost.

## 2. Artificial 60 ms Video Attachment Delay & Unclamped Cold-Buffer Seeks
- **Finding:** `src/components/animation/CinematicHeroEngine.tsx` delayed attaching `videoSrc` by `60 ms` via `setTimeout`, and `flushSeek()` allowed `videoEl.currentTime = desiredTime` beyond `videoEl.buffered` when `readyState < 4`.
- **Root Cause:** Early scrolling on cold mobile connections could request unbuffered byte ranges, cancelling in-flight HTTP 206 transfers and causing stalls.

## 3. Hero Poster Discovery Delay in Critical Path
- **Finding:** The responsive `<picture>` first-frame WebP poster rendered in React DOM without a `<head>` `<link rel="preload" as="image">`, adding avoidable render delay (`272 ms` on live desktop).

## 4. Production SEO Regression (`robots.ts` Blocking All Crawlers)
- **Finding:** Live Vercel Lighthouse SEO scored **66/100** due to `is-crawlable` failure.
- **Root Cause:** `src/app/robots.ts` still hardcoded `disallow: "/"` from the earlier private preview phase, ignoring `siteConfig.meta.noindex: false`.

## 5. Accessibility Audit Mismatch on Hero Scroll Button
- **Finding:** Lighthouse reported 1 failed accessibility audit (`label-content-name-mismatch`) on `src/components/sections/HeroSection.tsx`: visible text `"Begin journey"` did not appear in `aria-label="Scroll to Our Story"`.

## 6. Duplicate `Accept-Ranges` Response Header on Vercel
- **Finding:** Probing `https://ceylon-table.vercel.app/assets/videos/opt/hero-desktop.v1.mp4` returned two `Accept-Ranges: bytes` headers because `next.config.ts` added one on top of Vercel Edge's built-in header.
