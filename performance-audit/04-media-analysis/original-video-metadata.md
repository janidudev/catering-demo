# Original Hero Video Metadata (Untouched Masters)

All original video masters are preserved untouched under `_originals/videos/` and excluded from the public Vercel bundle via `.gitignore`.

| Metric | Desktop Master (`_originals/videos/New-Hero-Lg.mp4`) | Mobile Master (`_originals/videos/New-Hero-Sm.mp4`) |
| :--- | :--- | :--- |
| File Size | 9.15 MB | 9.83 MB |
| Codec / Profile | H.264 (`h264`), High | H.264 (`h264`), High |
| Resolution | 1920 × 1080 | 1080 × 1920 |
| Frame Rate | 24 fps (`24/1`) | 24 fps (`24/1`) |
| Duration / Frames | 10.00 s (240 frames) | 10.00 s (240 frames) |
| Video Bitrate | 7,516 kbps | 8,090 kbps |
| Pixel Format | `yuv420p` | `yuv420p` |
| B-Frames (`has_b_frames`) | 2 | 2 |
| Keyframes (I-frames) | **3** (avg 3.33 s GOP) | **1** (10.00 s GOP) |

## Scrubbing Implication
With only 1–3 keyframes across 10 seconds and bidirectional B-frames (`has_b_frames=2`), seeking backward or forward on scroll requires the browser decoder to decode up to 240 frames per seek, making raw masters unsuitable for scroll-linked playback.
