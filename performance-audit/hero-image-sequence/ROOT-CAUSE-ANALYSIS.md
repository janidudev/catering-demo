# Root Cause Analysis — Ceylon Table Hero Video Seeking vs. Canvas WebP Sequence

## Confirmed Mechanism in Live Production (`https://ceylon-table.vercel.app/`)
Inspecting `src/components/animation/CinematicHeroEngine.tsx` and the live DOM confirmed that the deployed hero rendered an HTML5 `<video>` element (`hero-desktop.v2.mp4` at 1280×720 / `hero-mobile.v2.mp4` at 640×1138) driven by GSAP `ScrollTrigger` mutating `videoEl.currentTime = clamped` on every scroll step.

## Root Causes of Seeking Lag & Visual Softness
1. **Decoder Pipeline Latency on `currentTime` Seeking:** Even with zero-B-frame dense-keyframe H.264 (`-g 4 -bf 0`), mutating `video.currentTime` forces the browser media pipeline to flush the decoder, seek to the nearest IDR keyframe, and decode forward to the target PTS. On live Vercel desktop (`1440×900`), forward+reverse scrubbing triggered `201` `seeked` events with `maxSeekMs: 18.8 ms` (exceeding the 16.67 ms 60fps and 8.33 ms 120fps frame budgets).
2. **Resolution & Compression Softness:** To keep the H.264 MP4 small enough for web delivery, `hero-desktop.v2.mp4` had to be downscaled from the `1920×1080` master to `1280×720` (CRF 26), noticeably softening fine spice/food textures on 1440p and 4K displays.
3. **Asymmetric Reverse-Scrub Behavior:** Browser hardware video decoders optimize for sequential forward playback; rapid reverse scrolling forces repeated GOP restarts.

## Architectural Fix
Replaced `<video>` `currentTime` seeking in `#hero` with an imperative HTML5 Canvas WebP Image Sequence (`HeroFrameSequence.tsx` + `useFrameSequence.ts` + `BoundedFrameCache` + `ProgressiveFrameLoader` + `CanvasFrameRenderer`), decoding native full-resolution `1920×1080` desktop / `1280×720` tablet / `720×1280` mobile WebP frames via `createImageBitmap` with zero React re-renders during scroll.
