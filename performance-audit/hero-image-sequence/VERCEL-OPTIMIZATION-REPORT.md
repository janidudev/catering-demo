# Vercel CDN & Deployment Optimization Report

## Static Asset Delivery Architecture
- **Direct Static Serving (Zero Dynamic Image Optimizer Overhead):** All WebP frames live under `public/media/hero-sequence/{desktop,tablet,mobile}/frame_XXXXXX.webp` and are fetched directly as static CDN assets — bypassing `/_next/image` so zero Vercel Image Optimization quota is consumed.
- **Immutable Edge Caching (`next.config.ts`):**
  - `/media/hero-sequence/:variant(desktop|tablet|mobile)/:frame*` -> `Cache-Control: public, max-age=31536000, immutable`
  - `/media/hero-sequence/:file(manifest.json|poster.webp|poster-mobile.webp)` -> `Cache-Control: public, max-age=86400, stale-while-revalidate=604800`
- **No Paid External Storage Required:** Total added static sequence footprint across all 3 variants is **49.50 MB** (720 WebP files + manifest + posters), well within standard Vercel static asset limits.

## Network Cost Trade-off (Honest Comparison)
| Aspect | Optimized H.264 MP4 (`v2`) | WebP Image Sequence |
| :--- | :--- | :--- |
| Full-Sequence Transfer (Desktop) | 2.58 MB (1280×720) | 24.03 MB (1920×1080) — only fetched progressively as scrolled |
| Full-Sequence Transfer (Mobile) | 1.94 MB (640×1138) | 12.69 MB (720×1280) — only ~0.92 MB on initial load |
| Initial Hero Arrival Payload | 1.94–2.58 MB + poster | **~0.92 MB (mobile) / ~2.5 MB (desktop)** + poster |
| Seek Latency & Sharpness | Up to 18.8 ms seek spikes, 720p softness | **0 ms video seek**, native 1080p sharpness, deterministic 60fps |
| Warm-Cache Repeat Visit | Range-cached | 100% browser HTTP `force-cache` + Edge immutable HIT |

## Remaining Sections Audit
Audited `ScrollVideo.tsx` (used in `CulinaryPrepSection` and `WeddingsEventsSection`). Both sections are below the fold, lazy-loaded 900px ahead via `IntersectionObserver`, and use compact `1.86–2.49 MB` zero-B-frame MP4s. Added buffered-range seek clamping to `ScrollVideo.tsx` without converting them to image sequences to avoid adding unnecessary static bundle weight.
