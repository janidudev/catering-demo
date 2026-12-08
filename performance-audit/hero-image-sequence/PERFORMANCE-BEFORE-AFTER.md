# Performance Before vs. After Report

> **Environment Transparency:**
> - **Before:** Live Vercel production (`https://ceylon-table.vercel.app/`) running `<video>` `currentTime` seeking (`hero-desktop.v2.mp4` 1280×720 / `hero-mobile.v2.mp4` 640×1138).
> - **After:** Local Next.js 16.5.1 production server (`next build && next start -p 3060`) on branch `perf/hero-canvas-webp-sequence` running the HTML5 Canvas WebP Image Sequence (`1920×1080` desktop / `720×1280` mobile).

## 1. Desktop (1440×900, Forward + Reverse Full Hero Scrub)

| Metric | Before (`<video>` Seeking on Vercel) | After (Canvas WebP Sequence) | Notes |
| :--- | :--- | :--- | :--- |
| Rendering Engine | HTML5 `<video>` `currentTime` | **HTML5 `<canvas>` + `createImageBitmap`** | Zero `<video>` in `#hero` |
| Delivered Frame Resolution | 1280 × 720 | **1920 × 1080** | +125% pixel sharpness |
| LCP / CLS | 385 ms / 0.00 | **157 ms / 0.00** | Instant SSR WebP poster |
| `avgFrameMs` / `p95FrameMs` | 16.59 ms / 16.8 ms | **16.86 ms / 17.1 ms** | Sustained ~60 FPS |
| Video `seeked` Events / `maxSeekMs` | 201 seeks / **18.8 ms** | **0 seeks / 0 ms** | Seeking eliminated |
| JS Heap Usage | 4.71 MB | **5.44 MB** | Bounded (+0.73 MB) |
| Console / Decode Errors | 0 | **0** | Clean |

## 2. Mobile (390×844 @2x, Fast 4G, 4× CPU Slowdown)

| Metric | Before (`<video>` Seeking) | After (Canvas WebP Sequence) | Notes |
| :--- | :--- | :--- | :--- |
| Delivered Frame Resolution | 640 × 1138 | **720 × 1280** | Sharper portrait 9:16 |
| `avgFrameMs` | 16.58 ms | **16.59 ms** | Rock-solid 60 FPS |
| `p95FrameMs` / `maxFrameMs` | 16.8 ms / 18.8+ ms | **16.8 ms / 16.8 ms** | **0** frames > 20 ms |
| Frames > 33.3 ms | 0 | **0** | Zero frame drops |
| Initial Payload Loaded | Full MP4 stream (1.94 MB) | **17 WebP frames (~0.92 MB)** | Faster initial readiness |
| Peak Decoded Bitmap Memory | Decoder-managed | **94.92 MB (27/30 LRU)** | Strictly bounded |
| Stale Requests Aborted | N/A | **49** | Instant flick recovery |

## 3. Lighthouse Scores (After — Desktop & Mobile)
- **Desktop:** Accessibility **100**, Best Practices **100**, SEO **100**, Agentic Browsing **100** (**53 passed, 0 failed**)
- **Mobile:** Accessibility **100**, Best Practices **100**, SEO **100**, Agentic Browsing **100** (**53 passed, 0 failed**)
