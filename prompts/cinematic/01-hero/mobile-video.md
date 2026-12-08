# Hero Mobile Scroll Video Prompt (`9:16` Vertical)

| Field | Specification |
|---|---|
| **Asset ID** | `hero-mobile-video` |
| **Output Filename** | `hero-mobile.mp4` |
| **Destination Path** | `public/assets/videos/hero-mobile.mp4` |
| **Optional Frame Sequence** | `public/assets/sequences/hero-mobile/frame-%04d.webp` |
| **Aspect Ratio** | `9:16` (Vertical Portrait Mobile) |
| **Resolution & Frame Rate** | `1080x1920`, `24fps`, muted (`-an`), dense keyframes (`-g 4 -bf 0`) |
| **Duration** | `10 seconds` (continuous unbroken vertical motion-control crane arc) |
| **Website Integration Hook** | `HeroSection` -> `ScrollVideo` (`mobileSrc="/assets/videos/hero-mobile.mp4"`, `mobilePoster="/assets/images/hero/hero-mobile.webp"`, pinned `160vh` on viewports `< 768px`) |

---

## 1. Reference Image Chain

1. **Start Reference Frame (`0.0s`):** `public/assets/images/hero/scene-01-opening-mobile.png` (or `hero-mobile.webp` master)
2. **Intermediate Keyframe A (`3.5s`):** `public/assets/images/hero/scene-02-flavour-reveal.png` (vertical `9:16` central crop)
3. **Intermediate Keyframe B (`7.0s`):** `public/assets/images/hero/scene-03-overhead-reveal.png` (vertical `9:16` central crop)
4. **End Reference Frame (`10.0s`):** `public/assets/images/hero/scene-04-final-composition.png` (vertical `9:16` central crop)

---

## 2. Copy-Paste Video Prompt (Veo 2 / Runway Gen-3/Gen-4 / Kling)

```text
Single continuous, silky-smooth 10-second vertical 9:16 studio cinema camera shot of an authentic Sri Lankan feast arranged on a monolithic honed dark matte basalt slate table (#141514), progressing smoothly from a low 26-degree vertical opening perspective (scene-01-opening-mobile.png) up to a balanced 90-degree dead-overhead vertical flat-lay.

CAMERA PATH (50mm full-frame cinema prime, vertical 9:16 portrait composition, constant unhurried crane arc, zero cuts, zero jitter):
- 0.0s to 3.0s: Open at 26-degree low elevation facing the central 28cm hand-thrown matte Obsidian charcoal stoneware platter of turmeric-golden Sri Lankan yellow rice (kaha bath) studded with fried golden cashews, sultanas, and crisp curry leaves. In the foreground lower-left sit two thin Ceylon cinnamon quills, green cardamom pods, fresh curry leaves, and the 12cm matte Stone bowl of terracotta-red freshly grated pol sambol. Delicate translucent steam rises from the 20cm unglazed clay chatti pot of dark roasted Sri Lankan chicken curry at upper-left into the dark unobstructed top 28% of the frame.
- 3.0s to 6.5s: Arc smoothly upward along a controlled vertical jib path through 40–65 degrees, bringing the rich roasted mahogany chicken curry (10 o'clock), velvety golden tempered Sri Lankan parippu dhal curry in the 16cm Graphite bowl (2 o'clock), glossy caramelised brinjal moju (12 o'clock), and dark roasted black pork curry (4 o'clock) clearly into the central 54% vertical safe band.
- 6.5s to 10.0s: Complete the smooth rise into a locked 90-degree dead-overhead vertical composition, centring the circular Sri Lankan feast cleanly in the middle band while preserving the top 26% and bottom 20% as uninterrupted dark matte basalt slate (#101110) for mobile Space Grotesk headlines and scroll-cue legibility.

SUBJECT, STEAM & LIGHTING PHYSICS:
- Only the camera and delicate natural backlit wisps of translucent steam move. Every vessel, rice grain, cashew, curry leaf, and spice pod stays completely stationary with strict object permanence.
- Warm 4000K silk-diffused directional studio key light locked at upper-left with a gentle 3600K rim light catching natural steam and curry oil highlights.
- Depth of field opens smoothly from T2.2 shallow foreground focus at 0.0s to T4.0 crisp overhead sharpness at 10.0s. Natural Kodak Vision3 250D film emulation, rich authentic spice tones, zero artificial gloss.
```

---

## 3. Mobile-Specific Framing & Performance Notes

- **Typography Safe Bands:** Unlike desktop (`16:9`), mobile users read stacked hero copy in the **top 26%** and interact with the CTA/scroll prompt in the **bottom 20%**. Never allow bright yellow rice or pale papadam edges to drift into those two bands.
- **File Budget:** Target **`<= 3.5MB`** final encoded size so mobile cellular connections stream cleanly without delaying `HeroSection` interactivity.

---

## 4. Explicit Negative Instructions

```text
No jump cuts, no cross-dissolves, no morphing dishes, no shifting bowls, no hands entering frame, no moving cutlery, no falling garnishes, no text, no logos, no watermarks, no South Indian thali, no naan bread, no butter chicken, no neon or Fresh Lime tint, no heavy dry-ice smoke, no exposure flicker, no portrait crop cutting dishes awkwardly in half at the top or bottom headline zones.
```

---

## 5. Post-Generation Encoding & Integration

Encode with dense keyframes before saving to `public/assets/videos/hero-mobile.mp4`:

```bash
ffmpeg -i raw-hero-mobile.mp4 \
  -an -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=24" \
  -c:v libx264 -profile:v main -level 4.0 -pix_fmt yuv420p \
  -g 4 -keyint_min 4 -sc_threshold 0 -bf 0 -crf 24 -movflags +faststart \
  public/assets/videos/hero-mobile.mp4
```
