# Asset Size Comparison (Original -> v1 Live Baseline -> v2 Optimized)

| Asset | Original Master | Live Vercel Baseline (`v1`) | Optimized Branch (`v2`) | Reduction vs `v1` | Reduction vs Original |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero Desktop Video | 9.15 MB (3 keyframes) | 4.64 MB (40 keyframes) | **2.58 MB (60 keyframes)** | **-44.4%** | **-71.8%** |
| Hero Mobile Video | 9.83 MB (1 keyframe) | 3.64 MB (40 keyframes) | **1.94 MB (60 keyframes)** | **-46.7%** | **-80.3%** |
| Hero Desktop Poster (1600w WebP) | — | 30.2 KB | 30.2 KB (now `<link rel="preload">`) | — | — |
| Hero Mobile Poster (720w WebP) | — | 23.5 KB | 23.5 KB (now `<link rel="preload">`) | — | — |
| 146 Manifest Images (WebP) | 316.18 MB (PNG) | 9.39 MB (WebP) | 9.39 MB (WebP) | Maintained | **-97.0%** |
| 117 Card Thumbnails (400w WebP) | — | 1.72 MB | 1.72 MB | Maintained | — |

## Unused `v1` Cleanup
Removing superseded `hero-desktop.v1.mp4` (4.64 MB) and `hero-mobile.v1.mp4` (3.64 MB) from `public/assets/videos/opt/` trims **8.28 MB** from the deployed static bundle while retaining all originals in `_originals/videos/` and `v1` in `main` git history.
