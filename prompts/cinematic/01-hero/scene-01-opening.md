# Hero Scene 01 — Opening Frame (Intimate Low-Angle Approach)

| Field | Specification |
|---|---|
| **Asset ID** | `hero-scene-01-opening` |
| **Sequence** | `cinematic/01-hero` (Frame 1 of 4 — Start Reference for `hero-desktop.mp4` & `hero-mobile.mp4`) |
| **Output Filename (Desktop)** | `scene-01-opening.png` (also compatible master for `hero-desktop.webp` poster) |
| **Output Filename (Mobile)** | `scene-01-opening-mobile.png` (also compatible master for `hero-mobile.webp` poster) |
| **Destination Folder** | `public/assets/images/hero/` |
| **Aspect Ratio** | `16:9` (Desktop) / `9:16` (Mobile) |
| **Target Resolution** | `2560x1440` (Desktop master) / `1080x1920` (Mobile master) |
| **Website Section** | `HeroSection` (`ScrollVideo` start frame & initial poster state) |

---

## 1. Copy-Paste Prompt — Desktop (`16:9`)

```text
Ultra-photorealistic luxury culinary editorial photograph, opening cinema still of an authentic Sri Lankan feast arranged on a monolithic slab of honed dark matte basalt slate (#141514). Shot at an intimate low 24-degree table-level perspective on a 50mm full-frame cinema prime lens at T2.2 with shallow cinematic depth of field. In the soft foreground at lower-left sit two thin papery rolled Ceylon cinnamon quills, three green cardamom pods, four cloves, and a fresh glossy sprig of green curry leaves (karapincha) resting directly on the dark stone. Just beyond them in crisp central focus sits a 28cm hand-thrown matte Obsidian charcoal stoneware platter holding fluffed turmeric-golden Sri Lankan yellow rice (kaha bath) made with short-grain samba rice studded with lightly fried golden cashews, plump sultanas, caramelised shallots, and two crisp tempered curry leaves. At upper-left (10 o'clock) sits a 20cm unglazed dark burnished clay chatti pot filled with rich dark-amber roasted Sri Lankan chicken curry with delicate wisps of real translucent steam rising gently upward. At upper-right (2 o'clock) sits a 16cm matte Graphite stoneware bowl of velvety golden Sri Lankan parippu (dhal curry) topped with dark tempered mustard seeds, shallots, and fried curry leaves. Partially visible at lower-left (8 o'clock) is a 12cm matte Stone ceramic bowl of vibrant terracotta-red freshly grated pol sambol, and at lower-right (4 o'clock) a 17cm matte Obsidian bowl of dark roasted Sri Lankan black pork curry. A folded raw charcoal-stone linen napkin with a single brushed antique brass serving spoon rests neatly at the far lower-right edge. The upper-left third of the frame falls into calm, unobstructed obsidian darkness (#101110) providing clean negative space for typography. Illuminated by warm 4000K silk-diffused directional side-back studio lighting from upper-left with a gentle 3600K rim light catching the rising steam and natural curry oil highlights. Natural editorial film grain (Kodak Vision3 250D), rich authentic spice colours, deep sculpted shadows, zero artificial gloss.
```

---

## 2. Copy-Paste Prompt — Mobile Framing (`9:16` Vertical)

```text
Ultra-photorealistic luxury culinary editorial photograph, vertical 9:16 opening cinema still of an authentic Sri Lankan feast arranged on a monolithic slab of honed dark matte basalt slate (#141514). Shot at an intimate low 26-degree table-level perspective on a 50mm cinema prime lens at T2.2. Keep the top 28% and bottom 20% of the vertical frame as calm, softly shadowed dark basalt slate (#101110) for clean mobile headline and scroll-cue negative space. Concentrated cleanly within the central vertical band: in the crisp midground centre is a 28cm hand-thrown matte Obsidian charcoal stoneware platter of fluffed turmeric-golden Sri Lankan yellow rice (kaha bath) with short-grain samba rice, fried cashews, sultanas, and crisp curry leaves. Immediately behind-left (10 o'clock) sits a 20cm unglazed dark clay chatti pot of rich roasted dark-amber Sri Lankan chicken curry with delicate translucent wisps of real steam rising into the dark upper space. Behind-right (2 o'clock) sits a 16cm matte Graphite bowl of golden Sri Lankan parippu (dhal curry) with dark mustard-seed and curry-leaf tempering. Just in front-left rest a 12cm matte Stone bowl of terracotta-red freshly grated pol sambol, two thin papery Ceylon cinnamon quills, green cardamom pods, and a fresh curry leaf sprig. Warm 4000K silk-diffused directional lighting from upper-left with a 3600K backlight catching natural steam, authentic matte stoneware textures, Kodak Vision3 250D colour grading, zero artificial sheen.
```

---

## 3. Continuity & Framing Notes

- **Locked Anchor:** This frame establishes the exact glaze colour, rim thickness, basalt stone texture, and dish positions for `scene-02`, `scene-03`, and `scene-04`.
- **Steam Restraint:** Steam must remain delicate and translucent — never obscure the yellow rice or clay *chatti* rim.
- **Negative Space:** Ensure the upper-left area (desktop) and upper 28% (mobile) stay deep neutral charcoal-black (`#101110`–`#181A18`) so Porcelain `#F7F6F2` Space Grotesk headlines sit with crisp contrast.

---

## 4. Explicit Negative Prompt

```text
No text, no logos, no watermarks, no hands, no people, no dining chairs, no bright windows, no South Indian thali metal katori bowls, no naan bread, no chapati, no butter chicken, no orange cream sauce, no raw coriander garnish piles, no chopsticks, no Thai basil, no carved elephants, no neon or green lighting, no Fresh Lime tint, no plastic gloss, no heavy dry-ice smoke, no HDR oversharpening, no lens flare, no split-tone teal and orange.
```
