# Memory Optimization Report

Decoding all 240 uncompressed RGBA32 `1920×1080` frames simultaneously would consume `240 × 1920 × 1080 × 4 bytes ≈ 1.90 GB` of GPU/RAM memory. Our 4-stage progressive engine strictly bounds decoded memory via `BoundedFrameCache` (`src/lib/frame-sequence/frame-cache.ts`).

## Memory Architecture
- **Stage A (Immediate Poster):** SSR `<picture>` first-frame WebP paints immediately; Frame 0 is pinned in cache so returning to top never flashes or re-fetches.
- **Stage B (Initial Buffer):** Only `25` frames load on desktop arrival (`~2.5 MB` compressed) and `17` frames on mobile (`~0.9 MB` compressed).
- **Stage C (Directional Streaming + Abort):** Prioritizes frames in active scroll direction (`+1` or `-1`), caps concurrent fetches (`6` desktop / `4` mobile), and aborts stale far-away in-flight requests via `AbortController` (`6` aborted on desktop flick, `49` aborted on mobile fast scrub).
- **Stage D (Strict LRU + `ImageBitmap.close()`):** Evicts least-recently-used non-pinned frames and immediately invokes `bitmap.close()` to release GPU texture backing memory.

## Measured Memory Telemetry (Chrome DevTools MCP)

| Device Profile | Max LRU Capacity | Peak Cached Frames | Peak Decoded Bitmap Footprint | JS Heap (`usedJSHeapSize`) | Decode Errors |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Desktop (`1440×900`, `1920×1080` frames) | 60 frames | **60 / 60** | **474.61 MB** (vs 1,898 MB unbounded, **-75%**) | **5.44 MB** | **0** |
| Mobile (`390×844`, `720×1280` frames, 4× CPU) | 30 frames | **27 / 30** | **94.92 MB** (vs 843 MB unbounded, **-89%**) | **4.64 MB** | **0** |
| Reduced Motion / `saveData` | 0 frames | **0** | **0 MB** (stays on SSR poster) | — | **0** |
