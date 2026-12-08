# Frame Quality Comparison

| Dimension | Previous Video (`hero-desktop.v2.mp4` / `hero-mobile.v2.mp4`) | New WebP Sequence (`desktop` / `mobile`) | Visual Impact |
| :--- | :--- | :--- | :--- |
| Desktop Resolution | 1280 × 720 (downscaled 44% fewer pixels) | **1920 × 1080** (100% native master resolution) | Restores crisp spice, ceramic, and banana-leaf detail on 1080p/1440p/4K displays |
| Mobile Resolution | 640 × 1138 | **720 × 1280** (+26% pixels, exact 9:16 portrait) | Sharper portrait food highlights & zero temporal motion-blur smearing |
| Compression Type | Inter-frame P-frame H.264 (CRF 26, bitrate cap 2.4 Mbps) | Intra-frame `libwebp` q=84/80/78 (`-preset picture`) | Eliminates inter-frame macroblocking and keyframe pumping when scrubbing |
| Frame Accuracy | Approximate PTS seek (subject to decoder latency) | Exact 1:1 frame index (`0` to `239`) | Deterministic 0%, 25%, 50%, 75%, 100% frame lock on forward & reverse scroll |

## Archived Visual Evidence
- Before screenshots: `performance-audit/hero-image-sequence/before/screenshots/`
- After screenshots (0%, 25%, 50%, 75%, 100%): `performance-audit/hero-image-sequence/after/screenshots/`
- Side-by-side comparison videos: `performance-audit/hero-image-sequence/comparison/before-after-desktop.mp4` & `before-after-mobile.mp4`
