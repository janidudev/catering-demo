# Before / After Performance Comparison

> **Measurement Environment Note:**
> - **Baseline (`v1`):** Measured on the live Vercel production deployment (`https://ceylon-table.vercel.app/`) via Chrome DevTools MCP.
> - **Optimized (`v2`):** Measured on the local Next.js 16.5.1 production server (`next build && next start -p 3060`) on branch `perf/hero-production-optimization` via Chrome DevTools MCP using identical viewports, throttling presets, and scroll telemetry scripts. Live Vercel edge numbers will be confirmed once the branch is deployed.

## 1. Desktop (1440×900, 1× CPU, Unthrottled)

| Metric | Live Baseline (`v1`) | Optimized Local Prod (`v2`) | Change |
| :--- | :--- | :--- | :--- |
| Hero Video Transfer Size | 4.64 MB | **2.58 MB** | **-44.4%** |
| Keyframe Density | 40 (every 0.25 s) | **60 (every 0.167 s)** | **+50%** |
| LCP | 317 ms (TTFB 45 ms, Render 272 ms) | **110 ms** (TTFB 4 ms, Render 106 ms) | **-65.3%** (Render delay **-61.0%**) |
| CLS | 0.00 | **0.00** | Maintained |
| Hero Scrub `avgFrameMs` | 17.05 ms | **16.64 ms** | Smoother 60 fps |
| Hero Scrub `p95FrameMs` | 19.4 ms | **16.8 ms** | **-13.4%** |
| Frames > 33.3 ms | 1 | **0** | **-100%** |
| `avgSeekMs` | 4.89 ms | **2.81 ms** | **-42.5%** |
| `p95SeekMs` | 7.4 ms | **5.4 ms** | **-27.0%** |
| `maxSeekMs` | 87.0 ms | **7.9 ms** | **-90.9%** |
| Dropped Video Frames | 0 / 885 | **0 / 758** | Maintained |
| Waiting / Stalled Events | 0 / 0 | **0 / 0** | Maintained |

## 2. Mobile (390×844 @2x, Fast 4G, 4× CPU Slowdown)

| Metric | Live Baseline (`v1`) | Optimized Local Prod (`v2`) | Change |
| :--- | :--- | :--- | :--- |
| Hero Video Transfer Size | 3.64 MB | **1.94 MB** | **-46.7%** |
| Keyframe Density | 40 (every 0.25 s) | **60 (every 0.167 s)** | **+50%** |
| Hero Scrub `avgFrameMs` | 16.64 ms | **16.58 ms** | Maintained 60 fps |
| Hero Scrub `p95FrameMs` | 18.8 ms | **16.8 ms** | **-10.6%** |
| Frames > 33.3 ms | 0 | **0** | Maintained |
| `avgSeekMs` | 2.08 ms | **1.84 ms** | **-11.5%** |
| `p95SeekMs` | 8.3 ms | **3.3 ms** | **-60.2%** |
| `maxSeekMs` | 21.0 ms | **13.7 ms** | **-34.8%** |
| Dropped Video Frames | 0 | **0 / 600** | Maintained |
| Waiting / Stalled Events | 0 / 0 | **0 / 0** | Maintained |

## 3. Lighthouse Scores (Desktop & Mobile)

| Category | Live Baseline (`v1`) | Optimized Local Prod (`v2`) | Change |
| :--- | :--- | :--- | :--- |
| Accessibility | 100 (1 failed audit: `label-content-name-mismatch`) | **100 (0 failed audits)** | Fixed |
| Best Practices | 100 | **100** | Maintained |
| SEO | **66** (failed `is-crawlable` via `robots.ts`) | **100** | **+34 pts** |
| Agentic Browsing | 100 | **100** | Maintained |
| Total Audits Passed / Failed | 52 / 2 | **54 / 0** | **0 failures** |

## 4. Archived Evidence
- Baseline screenshots & recordings: `performance-audit/01-baseline/`
- Optimized screenshots & recordings: `performance-audit/02-optimized/`
- Side-by-side Mobile 4G comparison video: `performance-audit/03-comparison/video-comparison/before-after-mobile.mp4`
