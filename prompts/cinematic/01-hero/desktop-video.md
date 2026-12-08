# Hero Desktop Scroll Video Prompt (`16:9`)

| Field | Specification |
|---|---|
| **Asset ID** | `hero-desktop-video` |
| **Output Filename** | `hero-desktop.mp4` |
| **Destination Path** | `public/assets/videos/hero-desktop.mp4` |
| **Optional Frame Sequence** | `public/assets/sequences/hero-desktop/frame-%04d.webp` |
| **Aspect Ratio** | `16:9` (Landscape Desktop) |
| **Resolution & Frame Rate** | `1920x1080`, `24fps`, muted (`-an`), dense keyframes (`-g 4 -bf 0`) |
| **Duration** | `10–12 seconds` (target `11.0s` continuous unbroken move) |
| **Website Integration Hook** | `HeroSection` -> `ScrollVideo` (`src="/assets/videos/hero-desktop.mp4"`, `poster="/assets/images/hero/hero-desktop.webp"`, pinned `260vh`, GSAP ScrollTrigger `scrub: 0.6`) |

---

## 1. Reference Image Chain

1. **Start Reference Frame (`0.0s`):** `public/assets/images/hero/scene-01-opening.png`
2. **Intermediate Keyframe A (`3.5s`):** `public/assets/images/hero/scene-02-flavour-reveal.png`
3. **Intermediate Keyframe B (`7.5s`):** `public/assets/images/hero/scene-03-overhead-reveal.png`
4. **End Reference Frame (`11.0s`):** `public/assets/images/hero/scene-04-final-composition.png`

---

## 2. Copy-Paste Video Prompt (Veo 2 / Runway Gen-3/Gen-4 / Kling)

```text
Single continuous, silky-smooth 11-second studio cinema camera shot of an authentic Sri Lankan feast on a monolithic honed dark matte basalt slate table (#141514), progressing seamlessly from the low 24-degree opening frame (scene-01-opening.png) to the perpendicular 90-degree dead-overhead final composition (scene-04-final-composition.png).

CAMERA PATH (50mm full-frame cinema prime, motion-control crane arc, constant unhurried velocity, zero cuts, zero whip-pans, zero jitter):
- 0.0s to 3.0s: Begin low at 24-degree elevation just behind the foreground Ceylon cinnamon quills, green cardamom pods, cloves, and fresh curry leaves at 7 o'clock, gliding forward gently past the 28cm matte Obsidian stoneware platter of turmeric-golden Sri Lankan yellow rice (kaha bath) while delicate wisps of backlit steam curl lazily upward from the 20cm unglazed clay chatti pot of dark roasted Sri Lankan chicken curry at 10 o'clock.
- 3.0s to 6.5s: Smoothly elevate along a controlled jib arc through 38–55 degrees, gliding across the glistening roasted mahogany chicken curry, the velvety golden Sri Lankan parippu dhal curry with its dark mustard-seed tempering in the 16cm Graphite bowl at 2 o'clock, the glossy brinjal moju at 12 o'clock, the dark roasted black pork curry at 4 o'clock, and the vibrant terracotta-red freshly grated pol sambol in the 12cm Stone bowl at 8 o'clock.
- 6.5s to 9.5s: Continue rising gracefully through 68–85 degrees while subtly shifting frame composition slightly left so the complete circular feast cluster settles cleanly into the right two-thirds of the 16:9 frame, revealing the three crisp papadam wafers at 9 o'clock and the folded charcoal-stone linen napkin with the brushed antique brass serving spoon at lower-right.
- 9.5s to 11.0s: Settle smoothly with gentle ease-out into a locked 90-degree dead-overhead architectural flat-lay (matching scene-04-final-composition.png), preserving the entire left third of the frame as calm, unobstructed dark matte basalt slate (#101110) for typography.

SUBJECT, STEAM & LIGHTING PHYSICS:
- Only the camera and delicate natural translucent wisps of steam move. Every plate, bowl, rice grain, cashew, spice pod, papadam wafer, and folded linen napkin remains completely stationary with strict physical object permanence.
- Warm 4000K silk-diffused directional studio key light locked at upper-left (10:30 o'clock) with a soft 3600K backlight illuminating rising steam; shadows remain anchored and consistent throughout the crane arc.
- Depth of field transitions smoothly from T2.2 shallow foreground bokeh at 0.0s to T4.0 edge-to-edge sharpness at 11.0s. Natural Kodak Vision3 250D film grain, rich authentic spice tones, zero artificial gloss.
```

---

## 3. Object Permanence & Continuity Enforcement

- **Zero Morphing:** Yellow rice (`D1`), clay *chatti* chicken curry (`D2`), *parippu* (`D3`), black pork curry (`D4`), *pol sambol* (`D5`), *brinjal moju* (`D6`), and *papadam* (`D7`) must stay locked at their exact tabletop coordinates from `0.0s` to `11.0s`.
- **Smooth Reversibility:** Because `ScrollVideo` scrubs both **forward and backward** with page scroll, avoid sudden accelerations, cuts, or directional camera twitches. Constant crane velocity makes reverse scrolling feel equally cinematic.

---

## 4. Explicit Negative Instructions

```text
No jump cuts, no cross-dissolves, no morphing bowls, no dishes swapping positions, no hands entering frame, no spoons moving, no falling garnishes or flying spices, no text, no logos, no watermarks, no South Indian thali metal bowls, no naan bread, no butter chicken, no neon or Fresh Lime light cast, no dense white dry-ice fog, no flickering exposure, no wide-angle barrel distortion, no shaky handheld camera motion.
```

---

## 5. Post-Generation Encoding & Integration

Encode with dense keyframes before saving to `public/assets/videos/hero-desktop.mp4`:

```bash
ffmpeg -i raw-hero-desktop.mp4 \
  -an -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=24" \
  -c:v libx264 -profile:v main -level 4.0 -pix_fmt yuv420p \
  -g 4 -keyint_min 4 -sc_threshold 0 -bf 0 -crf 23 -movflags +faststart \
  public/assets/videos/hero-desktop.mp4
```
