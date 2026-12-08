# Cinematic Video 03 (Desktop): Weddings & Private Events — Continuous Architectural Reveal

## Metadata & Website Integration

| Field | Specification |
| :--- | :--- |
| **Asset ID** | `VID-03-EVENTS-DESKTOP` |
| **Exact Output Filename** | `events-desktop.mp4` |
| **Destination Path** | `public/assets/videos/events-desktop.mp4` |
| **Aspect Ratio** | `16:9` (`1920 × 1080` or `3840 × 2160`, `24 fps`) |
| **Duration** | `9.5 seconds` (target window `8–10s`) |
| **Poster Image** | `public/assets/images/events/events-desktop.png` *(or `scene-04-final-reveal.png`)* |
| **Website Integration Hook** | `WeddingsEventsSection` → `<ScrollVideo />` (Desktop `16:9` scroll-scrubbed architectural showcase) |

---

## Reference Image Chain (Image-to-Video / Multi-Keyframe Conditioning)

1. **Starting Reference Image (`0.0s`):** `public/assets/images/events/scene-01-table-setting.png` — Intimate candlelit guest place setting (matte Porcelain White `#F7F6F2` dinner plate, Stone `#B9B9AF` side plate & folded linen napkin with olive sprig, matte-black cutlery, crystal glassware, lit `3800K` ivory beeswax taper candles on smoked oak `#232623`).
2. **Intermediate Reference Image 1 (`3.0s`):** `public/assets/images/events/scene-02-buffet.png` — Sculpted limestone-and-oak Sri Lankan catering buffet console lined with matte obsidian stoneware platters of golden yellow rice (*kaha bath*), steaming mahogany-black Sri Lankan curry, tempered golden *parippu*, *brinjal moju*, *seeni sambol*, *pol sambol*, and crisp short-eats.
3. **Intermediate Reference Image 2 (`6.2s`):** `public/assets/images/events/scene-03-event-space.png` — Mid-wide rectilinear view of the restored English Georgian stone-and-steel orangery with twin parallel candlelit banquet tables and tall arched twilight windows on the left (`4200K`).
4. **Final Reference Image (`9.5s`):** `public/assets/images/events/scene-04-final-reveal.png` — Elevated sweeping hero reveal of the complete candlelit Sri Lankan sharing feast laid across the main banquet table and glowing north buffet console ready for guests.

---

## Full Copy-Paste Video Prompt (Desktop 16:9, 9.5s)

```text
Cinematic 16:9 luxury hospitality and architectural sequence shot at 24fps inside a restored contemporary English Georgian stone-and-steel orangery at twilight, bathed in calm 4200K English dusk light through tall arched matte-graphite steel mullioned windows on the left and warm 3800K golden glow from rows of real lit ivory beeswax taper candles and architectural pin-spots. One continuous, velvety, Steadicam-smooth camera journey with strict spatial continuity and zero jump cuts:
[0.0s–2.6s] Opening low at a 25-degree oblique angle on a 50mm lens, the camera glides slowly forward and slightly upward past an intimate guest place setting on the smoked-oak banquet table (#232623): matte porcelain-white (#F7F6F2) ceramic dinner plate, stone-grey (#B9B9AF) side plate, folded washed stone-grey linen napkin with a single olive sprig, brushed matte-black cutlery, and thin-stemmed crystal wine glasses catching gentle dancing reflections from lit 28 cm ivory beeswax taper candles.
[2.6s–5.6s] Smoothly transitioning in an unbroken lateral-forward sweep onto the sculpted 3.2-metre limestone and smoked-oak Sri Lankan banquet buffet console, the camera tracks gracefully left-to-right across bespoke matte obsidian stoneware platters: fragrant golden Sri Lankan yellow rice (kaha bath) studded with roasted cashews and curry leaves, glistening mahogany-black Sri Lankan dark-roasted curry releasing delicate luminous wisps of real warm steam, velvety golden tempered parippu (red lentil dhal), matte stone-grey condiment bowls of brinjal moju, seeni sambol, and pol sambol, and a tiered slate platter of crisp golden Sri Lankan short-eats.
[5.6s–7.8s] Pulling smoothly backward and rising gracefully to 1.65 metres on a clean rectilinear wide view, the camera reveals the full architectural symmetry of the Georgian stone orangery: twin parallel 6-metre candlelit smoked-oak banquet tables, charcoal spindle-back chairs, low white ranunculus and olive floral bowls, soaring twilight arched windows along the left wall, and the warmly pin-spotted Sri Lankan buffet console anchoring the north wall.
[7.8s–9.5s] Rising gently to 1.85 metres and centring into a poised, dead-smooth settle along the main banquet table axis, the final frame reveals the complete candlelit Sri Lankan celebration feast—glistening stoneware platters, porcelain watalappan custard ramekins, delicate rising steam, and dozens of softly flickering 3800K beeswax taper flames glowing serenely against twilight limestone architecture. Editorial Kinfolk / Vogue Living UK film grade, rich obsidian shadows, subtle 35mm grain, zero morphing glitches, zero people, zero text.
```

---

## Timestamped Camera Path & Motion Physics

| Timestamp | Camera Move | Focal / Elevation | Subject & Atmospheric Physics | ScrollVideo Sync (`WeddingsEventsSection`) |
| :--- | :--- | :--- | :--- | :--- |
| `0.0s – 2.6s` | Slow forward dolly-glide (`22 cm/s`) along table edge | `50mm`, `0.95 m` height | Micro-flicker of real beeswax candle flames (`3800K`); soft specular shimmer sliding smoothly across crystal wine glass rims. | `0% – 27%` scroll: Intimate Table Craft |
| `2.6s – 5.6s` | Silky lateral truck left-to-right (`35 cm/s`) across buffet console | `40mm`, `1.15 m` height | Delicate laminar steam wisps rising naturally at `15 cm/s` from dark-roasted curry and *parippu*; zero boiling turbulence; crisp oil sheen. | `27% – 58%` scroll: Authentic Sri Lankan Banquet |
| `5.6s – 7.8s` | Fluid crane pullback & elevation (`1.15 m → 1.65 m`) | `28mm`, rectilinear | Gentle ambient dusk light breathing through tall arched windows; candle flames remain calm and upright with minimal air draft. | `58% – 82%` scroll: Contemporary English Venue |
| `7.8s – 9.5s` | Poised forward-elevated settle (`1.65 m → 1.85 m`) with smooth ease-out | `24mm`, rectilinear | Complete feast settles in calm symmetrical stillness; soft living steam and warm candlelight hold until `9.5s`. | `82% – 100%` scroll: The Grand Celebration Reveal |

---

## Object Permanence & Continuity Rules

- **Architecture Lock:** The arched matte-graphite steel-framed mullioned windows remain strictly on the left (`-X`) elevation; the limestone plaster walls and wide-plank dark smoked-oak floor never shift material or colour.
- **Tableware Lock:** All dinner plates remain matte Porcelain White (`#F7F6F2`), all linen runners and napkins remain heavyweight washed Stone (`#B9B9AF`), and all banquet serving platters remain matte Obsidian-Graphite stoneware (`#232623`)—never morphing into white trays or chrome chafers.
- **Scroll Scrubbing Discipline:** Continuous, monotonic, Steadicam-fluid motion with zero cuts or rapid whip turns so both forward and reverse GSAP ScrollTrigger scrubbing feels architectural and effortless.

---

## Explicit Negative Instructions

```text
NO jump cuts, NO whip pans, NO handheld camera jitter, NO chrome hotel chafing dishes, NO stainless steel buffet trays, NO plastic sneeze guards, NO crowds or servers walking into frame, NO white satin chair covers, NO purple/pink/blue DJ uplighting, NO neon green #C6F36B lighting, NO fairy light curtains, NO naan or tikka masala, NO garbled text on menus or signs, NO watermarks, NO logos.
```
