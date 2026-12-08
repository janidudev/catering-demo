# Cinematic Video 02: Preparation — Continuous Craft Sequence (Desktop & Mobile)

## Metadata & Website Integration

| Field | Desktop Specification | Mobile Specification |
| :--- | :--- | :--- |
| **Asset ID** | `VID-02-PREP-DESKTOP` | `VID-02-PREP-MOBILE` |
| **Exact Output Filename** | `preparation-desktop.mp4` | `preparation-mobile.mp4` |
| **Destination Path** | `public/assets/videos/preparation-desktop.mp4` | `public/assets/videos/preparation-mobile.mp4` |
| **Aspect Ratio** | `16:9` (`1920 × 1080` or `3840 × 2160`, `24 fps`) | `9:16` (`1080 × 1920`, `24 fps`) |
| **Duration** | `9.0 seconds` (target window `8–10s`) | `9.0 seconds` (target window `8–10s`) |
| **Poster Image** | `public/assets/images/preparation/scene-03-cooking.png` *(compatible with `cooking-vessel.png`)* | `public/assets/images/preparation/scene-03-cooking.png` |
| **Website Integration Hook** | `PreparationSection` → `<ScrollVideo />` scrubbed via GSAP ScrollTrigger + synchronised `<IngredientReveal />` chapter overlays | `PreparationSection` → `<ScrollVideo />` vertical mobile source + synchronised `<IngredientReveal />` |

---

## Reference Image Chain (Image-to-Video / Multi-Keyframe Conditioning)

1. **Starting Reference Image (`0.0s`):** `public/assets/images/preparation/scene-01-ingredients.png` — Whole Ceylon cinnamon quills, curry leaves (*karapincha*), pandan (*rampe*), cardamom, cloves, goraka, and three matte Stone-grey (`#B9B9AF`) stoneware pinch bowls on honed obsidian basalt (`#101110`).
2. **Intermediate Reference Image 1 (`3.0s`):** `public/assets/images/preparation/scene-02-preparation.png` — Aromatics tempering in shimmering coconut oil inside the `26 cm` seasoned dark clay *chatti* pot, stirred by a chef's hand holding the carved coconut-shell ladle (*pol katu handa*).
3. **Intermediate Reference Image 2 (`6.0s`):** `public/assets/images/preparation/scene-03-cooking.png` — Slow-simmering dark-roasted Sri Lankan chicken curry bubbling gently in the clay *chatti* with luminous backlit steam wisps.
4. **Final Reference Image (`9.0s`):** `public/assets/images/preparation/scene-04-finished-dish.png` — Finished dark-roasted Sri Lankan chicken curry plated in the matte Porcelain White (`#F7F6F2`) stoneware bowl beside steamed *samba* rice on the same obsidian basalt worktop.

---

## Full Copy-Paste Video Prompt — Desktop (`preparation-desktop.mp4`, 16:9, 9s)

```text
Cinematic 16:9 luxury culinary craft sequence shot at 24fps on a 50mm-to-65mm cinema prime lens in a quiet, dark contemporary atelier kitchen on a continuous monolithic honed obsidian-black basalt worktop (#101110) bathed in warm 3900K upper-left directional diffused light and a crisp 4100K rear-right steam backlight. Seamless fluid camera progression across four continuous stages with strict object permanence and natural real-time physics:
[0.0s–2.2s] Starting from a 45-degree three-quarter overhead glide over whole Sri Lankan aromatics resting on the dark basalt stone—fragile multi-layered tan true Ceylon cinnamon quills, glossy deep-green curry leaf sprigs, knotted pandan ribbons, green cardamom, cloves, goraka, and three matte stone-grey (#B9B9AF) stoneware pinch bowls of dark-roasted Sri Lankan curry powder, crushed chilli, and sliced shallots—the camera executes a slow, velvety forward dolly-in and gentle 10-degree pitch-down.
[2.2s–4.8s] The camera smoothly glides onto the seasoned 26 cm matte dark-fired Sri Lankan clay chatti pot centred on its matte-black cast-iron trivet. Inside, shallots, curry leaves, pandan, and Ceylon cinnamon sizzle delicately in warm amber coconut oil with tiny realistic micro-bubbles and thin aromatic steam curls. A Sri Lankan chef's hand in a matte charcoal linen sleeve enters calmly from the right, gently folding the blooming aromatics with a hand-carved coconut-shell ladle (pol katu handa) in a slow, unhurried circular motion.
[4.8s–7.2s] Continuing in one unbroken silky arc as the camera lowers slightly to a 28-degree sculptural hero angle, the dark clay pot now holds rich, glossy, deep mahogany-brown dark-roasted Sri Lankan chicken curry simmering lazily with slow surface bubbles and fine, luminous translucent steam plumes rising cleanly against the dark graphite plaster background (#232623). The coconut-shell ladle rests naturally along the right clay rim.
[7.2s–9.0s] The camera glides smoothly forward-left and settles into a poised 35-degree editorial reveal of the finished dark-roasted Sri Lankan chicken curry freshly plated in a hand-thrown matte porcelain-white (#F7F6F2) stoneware bowl, garnished with one crisp tempered curry-leaf sprig, paired at 2 o'clock with a matte stone-grey stoneware bowl of fluffy white short-grain samba rice, while the folded stone-grey linen cloth stays anchored at the right edge. Gentle real steam lingers softly as the camera comes to a silky, dead-smooth settle. Film-grade organic colour, rich obsidian blacks, subtle 35mm grain, zero abrupt cuts, zero morphing artefacts.
```

---

## Full Copy-Paste Video Prompt — Mobile (`preparation-mobile.mp4`, 9:16, 9s)

```text
Vertical 9:16 cinematic luxury culinary craft sequence shot at 24fps on a 50mm-to-65mm cinema prime lens, matching the exact lighting, dark obsidian-black basalt worktop (#101110), warm 3900K upper-left key light, and 4100K rear steam rim light of the desktop master, reframed specifically for vertical mobile ScrollVideo playback with generous uncluttered dark negative space in the upper 25% and lower 20% for typography overlays.
[0.0s–2.2s] Smooth vertical overhead-tilted glide over tightly grouped whole Sri Lankan spices—true papery Ceylon cinnamon quills, deep-green curry leaf sprigs, knotted pandan leaf, cardamom, cloves, goraka, and three matte stone-grey (#B9B9AF) stoneware pinch bowls centred in the middle third of the 9:16 frame.
[2.2s–4.8s] Slow, fluid vertical push-in onto the centred 26 cm dark Sri Lankan clay chatti pot as shallots, curry leaves, and whole spices sizzle gently in shimmering coconut oil; a chef's hand in a charcoal linen sleeve calmly stirs once with a carved coconut-shell ladle (pol katu handa) from the right margin while delicate backlit steam rises into the clean upper dark space.
[4.8s–7.2s] Camera dips smoothly to a 28-degree sculptural hero angle on the dark clay pot simmering with glossy deep mahogany Sri Lankan chicken curry, lazy natural simmer bubbles breaking softly and feathery luminous steam drifting upward through the top 40% of the vertical frame.
[7.2s–9.0s] Silky camera settle onto the finished dark-roasted Sri Lankan chicken curry plated in the contrasting matte porcelain-white (#F7F6F2) stoneware bowl in the lower-centre, with the matte stone-grey stoneware bowl of steamed samba rice directly behind at upper-right and gentle warm steam drifting upward. Rich obsidian shadows, natural filmic grain, zero abrupt cuts, zero morphing.
```

---

## Timestamped Camera Path & Motion Physics

| Timestamp | Camera Move | Lens / Angle | Subject & Steam Physics | ScrollVideo Sync (`PreparationSection`) |
| :--- | :--- | :--- | :--- | :--- |
| `0.0s – 2.2s` | Smooth forward dolly-in (`18 cm/s`) + `10°` gentle pitch-down | `50mm`, `45° → 35°` | Static crisp whole spices; micro-dust of roasted *thuna paha* stays grounded; subtle specular shimmer across glossy curry leaves. | `0% – 25%` scroll: Chapter 01 — Whole Ceylon Aromatics |
| `2.2s – 4.8s` | Gentle arc right-to-centre (`8°` orbital sweep) | `50mm`, `35°` | Real micro-effervescence in hot coconut oil; slow, unhurried circular stir (`0.4 rev/sec`) with coconut-shell ladle; fine translucent steam wisps drifting upward at `15–20 cm/s`. | `25% – 55%` scroll: Chapter 02 — Tempering & Blooming |
| `4.8s – 7.2s` | Slow descent + slight push-in (`12 cm/s`) | `65mm`, `35° → 28°` | Viscous slow-simmer bubbles (1–2 bubbles every 0.8s) breaking naturally on dark mahogany gravy; steady vertical laminar steam curling softly left-to-right in 4100K backlight. | `55% – 80%` scroll: Chapter 03 — Slow Clay-Pot Simmer |
| `7.2s – 9.0s` | Silky lateral glide + ease-out settle to full stop | `65mm`, `28° → 35°` | Delicate residual heat vapour rising off freshly plated porcelain bowl; zero camera shake, zero jitter on final settle. | `80% – 100%` scroll: Chapter 04 — Plated to Serve |

---

## Object Permanence & Continuity Rules

- **Worktop Lock:** The honed obsidian-black basalt slab (`#101110`) remains unbroken and identical in texture from `0.0s` to `9.0s`.
- **Vessel Lock:** The `26 cm` dark-fired Sri Lankan clay *chatti* retains its exact charred-graphite matte finish, rim thickness, and `20 cm` cast-iron trivet throughout `2.2s–7.2s`.
- **Prop Lock:** The three matte Stone-grey (`#B9B9AF`) stoneware pinch bowls, the folded Stone-grey linen cloth at `3 o'clock`, and the carved dark coconut-shell ladle (*pol katu handa*) never change material, colour, or scale.
- **Scrubbing Integrity:** Because `ScrollVideo` scrubs both forward and backward with user scroll, all motion must be **slow, continuous, monotonic, and free of jump cuts, whip pans, or rapid hand flicks** so reverse scrubbing looks equally poetic.

---

## Explicit Negative Instructions

```text
NO jump cuts, NO cross-dissolves that look like AI morphing glitches, NO whip pans, NO handheld camera shake, NO fast time-lapse jitter, NO roaring fireballs, NO dense artificial dry-ice smoke, NO bright orange tikka masala or yellow curry, NO thick cassia bark, NO cilantro, NO copper Indian pots, NO white marble countertops, NO neon green #C6F36B lighting, NO deformed chef hands or extra fingers, NO text overlays, NO watermarks, NO logos.
```
