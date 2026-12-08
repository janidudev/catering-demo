# Featured Lamprais Reveal Video — Continuous Unwrapping Sequence (Desktop & Mobile Framing)

## Metadata & Website Integration

| Field | Specification |
| :--- | :--- |
| **Asset ID** | `VID-FOOD-LAMPRAIS-REVEAL` |
| **Exact Output Filename** | `lamprais-reveal.mp4` |
| **Destination Path** | `public/assets/videos/lamprais-reveal.mp4` |
| **Aspect Ratio** | `16:9` Master (`1920 × 1080` or `3840 × 2160`, `24 fps`) — designed with central `9:16` safe zone + dedicated `9:16` framing adaptation below |
| **Duration** | `7.0 seconds` (target window `6–8s`) |
| **Poster Image** | `public/assets/images/food/lamprais/lamprais-closed.png` |
| **Website Integration Hook** | `LampraisFeatureSection` → `<ScrollVideo />` & `<ScrollFrameSequence />` (GSAP ScrollTrigger scrubbed parcel-unwrap reveal) |

---

## Reference Image Chain (Strict Keyframe Conditioning)

1. **Starting Reference Image (`0.0s`):** `public/assets/images/food/lamprais/lamprais-closed.png` — Closed rectangular oven-baked warm olive-sage banana-leaf lamprais parcel tied with a slender dried banana-leaf fibre strip on the `31 cm` matte Porcelain White (`#F7F6F2`) stoneware platter atop honed obsidian basalt (`#101110`).
2. **Intermediate Reference Image (`3.2s`):** `public/assets/images/food/lamprais/lamprais-partial.png` — Fibre strip untied resting at `7 o'clock`, upper baked banana-leaf flaps peeled `50%` open, releasing a luminous plume of translucent aromatic steam and revealing glimpses of stock-cooked *samba* rice, dark-mahogany mixed meat curry, and a crisp Dutch Burgher *frikkadel*.
3. **Final Reference Image (`7.0s`):** `public/assets/images/food/lamprais/lamprais-open.png` — All four supple baked banana-leaf flaps gracefully splayed open across the porcelain rim, cleanly showcasing all seven canonical Dutch Burgher lamprais components in locked clock positions with delicate lingering steam.

---

## Full Copy-Paste Video Prompt — Desktop Master (`lamprais-reveal.mp4`, 16:9, 7s)

```text
Cinematic 16:9 luxury culinary reveal sequence shot at 24fps on a 65mm cinema prime lens at a poised 40-degree three-quarter editorial angle over a monolithic honed obsidian-black basalt dining surface (#101110), bathed in warm 3900K upper-left directional diffused studio light and a focused 4100K rear-right steam backlight. Centred at X: 0, Y: 0 sits a hand-thrown matte porcelain-white (#F7F6F2) 31 cm wide rimmed stoneware platter, with a neatly folded heavyweight washed stone-grey linen napkin (#B9B9AF) and brushed matte obsidian-black fork and spoon remaining completely stationary at 3 o'clock throughout the entire 7-second shot. Strict object permanence, tactile real-world physics, zero jump cuts:
[0.0s–1.6s] Opening on the freshly oven-baked rectangular Sri Lankan Dutch Burgher lamprais parcel—supple muted olive-sage green banana leaf with caramelised olive-brown singed fold edges, tied neatly with a slender natural dried banana-leaf fibre strip—as faint wisps of warm heat rise from the seam and the camera begins a silky, almost imperceptible slow push-in (5 cm/s).
[1.6s–3.8s] Two calm, refined hands in dark matte charcoal (#232623) sleeves enter briefly and gracefully from the upper-left and upper-right edges, gently untying the slender fibre strip (laying it softly at 7 o'clock on the porcelain rim) and slowly peeling the upper two supple, ghee-glistening baked banana-leaf flaps open outward toward 10 o'clock and 2 o'clock. As the warm seal breaks, a luminous, feathery plume of real translucent aromatic steam billows softly upward through the 4100K rear backlight, revealing the central mound of glistening ivory-amber stock-and-ghee-cooked short-grain samba rice, rich dark-mahogany braised mixed meat curry, and a crisp seared Dutch Burgher frikkadel.
[3.8s–5.6s] The hands gently fold back the remaining lower-left and lower-right baked banana-leaf flaps so all four supple olive-sage leaf edges rest naturally across the 31 cm matte porcelain rim, then withdraw cleanly and completely out of frame while the camera executes a subtle, velvety 5-degree elevation glide to showcase the full interior geometry.
[5.6s–7.0s] Completely unobstructed, the camera eases to a dead-smooth editorial settle over the fully opened authentic Sri Lankan Dutch Burgher lamprais—every canonical component crisp and unmistakable: centre stock-cooked samba rice, 11 o'clock dark mixed meat curry, 1 o'clock two crisp frikkadels, 3 o'clock glossy caramelised brinjal pahi, 5 o'clock dark-spiced ash plantain curry, 7 o'clock deep-amber seeni sambol, and 9 o'clock dark-mahogany blachan—as delicate ribbons of real warm steam drift peacefully upward against the dark graphite (#232623) bokeh background. Filmic Kodak Vision3 tonal richness, deep obsidian blacks, subtle 35mm grain, zero morphing glitches, zero text.
```

### Mobile 9:16 Framing & Safe-Zone Notes (For Responsive Crop or Dedicated Vertical Render)

```text
9:16 Safe-Zone & Vertical Render Adaptation: Keep the entire 31 cm matte porcelain-white (#F7F6F2) stoneware platter and all four splayed banana-leaf flaps strictly inside the central 44% horizontal band of the 16:9 master so CSS object-cover on mobile screens never clips the parcel. If rendering a dedicated 9:16 vertical file (1080 × 1920), pull the 65mm lens back 15% vertically so the porcelain platter sits in the vertical centre (36%–68% from top), allowing the 4100K-backlit steam plume to rise cleanly into the uncluttered dark obsidian-graphite upper 32% for mobile typography overlays while hands enter and exit cleanly from the left/right edges without obscuring the upper headline zone.
```

---

## Timestamped Camera Path & Motion Physics

| Timestamp | Camera Move | Lens / Angle | Subject & Steam Physics | ScrollVideo / FrameSequence Sync |
| :--- | :--- | :--- | :--- | :--- |
| `0.0s – 1.6s` | Ultra-slow forward dolly-in (`5 cm/s`) | `65mm`, `40°` | Closed baked parcel rests still; faint hairline heat vapour rises from tucked seam (`10 cm/s`). | `0% – 22%` scroll: The Sealed Parcel |
| `1.6s – 3.8s` | Continuous micro push-in (`4 cm/s`) | `65mm`, `40°` | Calm, unhurried hand gesture unties fibre strip and peels upper flaps `50%` back; realistic warm steam plume blooms upward (`22 cm/s`) and dissipates organically in `4100K` backlight; supple leaf bends with genuine moist-fibre weight (no stiff paper snapping). | `22% – 54%` scroll: Breaking the Baked Seal |
| `3.8s – 5.6s` | Gentle `5°` elevation arc (`40° → 45°`) as hands withdraw completely | `65mm`, `40° → 45°` | Remaining lower leaf flaps settle softly onto the porcelain rim; steam softens from initial burst into delicate rhythmic ribbons; hands exit frame cleanly by `5.4s`. | `54% – 80%` scroll: The Seven Layers Revealed |
| `5.6s – 7.0s` | Silky ease-out settle to complete tripod stillness | `65mm`, `45°` | Zero hands in frame; all 7 canonical Dutch Burgher components hold crisp, glistening, motionless perfection while whisper-thin steam lingers gently. | `80% – 100%` scroll: Authentic Burgher Heritage |

---

## Object Permanence & Continuity Rules

- **Stationary Anchors:** The `31 cm` matte Porcelain White (`#F7F6F2`) platter, honed obsidian basalt surface (`#101110`), folded Stone-grey (`#B9B9AF`) linen napkin, and brushed matte-black cutlery at `3 o'clock` must remain 100% motionless from `0.0s` to `7.0s`.
- **Leaf Material Continuity:** The banana leaf stays consistently **oven-baked muted olive-sage with caramelised brown-olive singed edges**—never shifting to bright raw neon green as it opens.
- **7-Component Spatial Permanence:** Once revealed between `2.5s` and `5.6s`, every dish stays locked in its exact clock position (rice centre, mixed meat curry `11`, two *frikkadels* `1`, *brinjal pahi* `3`, ash plantain curry `5`, *seeni sambol* `7`, *blachan* `9`) without morphing, multiplying, or sliding.
- **Bidirectional Scroll Scrubbing:** Because `ScrollVideo` and `ScrollFrameSequence` scrub both forward (unwrapping) and backward (re-wrapping), hand motion must be slow, symmetrical, and free of rapid flicks or motion-blur smears.

---

## Explicit Negative Instructions

```text
NO jump cuts, NO time-lapse jitter, NO hands lingering inside the final 5.6s–7.0s reveal, NO deformed fingers or extra digits, NO raw bright neon-green banana leaf, NO aluminium foil or parchment paper, NO South Indian thali/sambar/rasam/dosa/naan/papadum, NO bright orange tikka masala, NO plain white rice or yellow biryani, NO dense artificial dry-ice smoke, NO neon green #C6F36B lighting, NO camera shake, NO text overlays, NO logos, NO watermarks.
```
