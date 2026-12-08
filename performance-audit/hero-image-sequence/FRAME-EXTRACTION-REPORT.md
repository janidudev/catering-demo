# Frame Extraction Report

All frames were extracted directly from the untouched original highest-quality master videos in `_originals/videos/` using `scripts/generate-hero-frames.mjs` (`ffmpeg` + `libwebp`, `-fps_mode passthrough`, zero frame interpolation, zero upscaling).

## Untouched Source Master Metadata (`ffprobe`)

| Property | Desktop Master (`New-Hero-Lg.mp4`) | Mobile Master (`New-Hero-Sm.mp4`) |
| :--- | :--- | :--- |
| File Size | 9.15 MB (`9,592,353` bytes) | 9.83 MB (`10,310,476` bytes) |
| Codec / Profile | H.264 (`h264`), High | H.264 (`h264`), High |
| Resolution | 1920 × 1080 (16:9) | 1080 × 1920 (9:16) |
| Frame Rate | 24 fps | 24 fps |
| Duration | 10.000 s | 10.000 s |
| Native Frame Count | **240** | **240** |
| Pixel Format / Colour Space | `yuv420p` / `smpte170m` | `yuv420p` / `smpte170m` |
| Source Bitrate | 7,516 kbps | 8,090 kbps |

## Extracted Responsive WebP Sequences (`public/media/hero-sequence/`)

| Variant | Resolution | WebP Quality | Frame Count | Total Size | Avg Frame | Min / Max Frame | Target Devices |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `desktop` | **1920 × 1080** | q=84 (`preset picture`) | 240 (`frame_000001.webp`–`frame_000240.webp`) | **24.03 MB** | **102.5 KB** | 43.9 KB / 190.5 KB | Desktop / 1440p / 4K (`>= 1280px`) |
| `tablet` | **1280 × 720** | q=80 (`preset picture`) | 240 (`frame_000001.webp`–`frame_000240.webp`) | **12.78 MB** | **54.5 KB** | 22.1 KB / 102.1 KB | Laptop / Tablet / Low-RAM / 3G (`768–1279px`) |
| `mobile` | **720 × 1280** | q=78 (`preset picture`) | 240 (`frame_000001.webp`–`frame_000240.webp`) | **12.69 MB** | **54.2 KB** | 21.5 KB / 95.6 KB | Portrait Mobile (`< 768px`, preserves 9:16 crop) |

- **Manifest:** `public/media/hero-sequence/manifest.json`
- **Immediate Posters:** `public/media/hero-sequence/poster.webp` & `poster-mobile.webp` (plus SSR responsive WebP posters in `public/assets/images/hero/`).
- **Originals Preserved:** `_originals/videos/New-Hero-Lg.mp4` and `New-Hero-Sm.mp4` remain untouched.
