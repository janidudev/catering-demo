# Optimized Hero Video Metadata (`v2` Production Derivatives)

Encoded via FFmpeg (`libx264`, `-profile:v main -level:v 4.0 -pix_fmt yuv420p -preset slow -crf 26 -g 4 -keyint_min 4 -sc_threshold 0 -bf 0 -an -movflags +faststart`).

| Metric | Desktop v2 (`hero-desktop.v2.mp4`) | Mobile v2 (`hero-mobile.v2.mp4`) | Desktop Low-Data (`hero-desktop-low.v1.mp4`) | Mobile Low-Data (`hero-mobile-low.v1.mp4`) |
| :--- | :--- | :--- | :--- | :--- |
| File Size | **2.58 MB** | **1.94 MB** | 1.90 MB | 1.81 MB |
| Codec / Profile | H.264, Main | H.264, Main | H.264, Main | H.264, Main |
| Resolution | 1280 × 720 | 640 × 1138 | 960 × 540 | 540 × 960 |
| Frame Rate | 24 fps (`24/1`) | 24 fps (`24/1`) | 24 fps (`24/1`) | 24 fps (`24/1`) |
| Duration / Frames | 10.00 s (240 frames) | 10.00 s (240 frames) | 10.00 s (240 frames) | 10.00 s (240 frames) |
| Video Bitrate | 2,161 kbps | 1,628 kbps | 1,596 kbps | 1,519 kbps |
| Audio Track | Stripped (`-an`) | Stripped (`-an`) | Stripped (`-an`) | Stripped (`-an`) |
| B-Frames (`has_b_frames`) | **0** | **0** | 0 | 0 |
| Keyframes (I-frames) | **60** (every 0.167 s) | **60** (every 0.167 s) | 30 (every 0.333 s) | 30 (every 0.333 s) |
| Faststart (`moov` atom) | Front (`+faststart`) | Front (`+faststart`) | Front (`+faststart`) | Front (`+faststart`) |
| Visual Quality (SSIM vs Master) | **0.9654** (14.61 dB) | **0.9527** (13.25 dB) | — | — |
