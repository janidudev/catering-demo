# Cinematic Video 03 (Mobile): Weddings & Private Events — Vertical Architectural Reveal

## Metadata & Website Integration

| Field | Specification |
| :--- | :--- |
| **Asset ID** | `VID-03-EVENTS-MOBILE` |
| **Exact Output Filename** | `events-mobile.mp4` |
| **Destination Path** | `public/assets/videos/events-mobile.mp4` |
| **Aspect Ratio** | `9:16` (`1080 × 1920`, `24 fps`) |
| **Duration** | `9.5 seconds` (target window `8–10s`) |
| **Poster Image** | `public/assets/images/events/events-mobile.png` *(or vertical crop of `scene-04-final-reveal.png`)* |
| **Website Integration Hook** | `WeddingsEventsSection` → `<ScrollVideo />` (Mobile `9:16` vertical scroll-scrubbed architectural showcase) |

---

## Reference Image Chain (Vertical 9:16 Framing Variants)

1. **Starting Reference Image (`0.0s`):** `public/assets/images/events/scene-01-table-setting.png` (9:16 framing) — Vertical composition anchoring the matte Porcelain White (`#F7F6F2`) dinner plate, Stone (`#B9B9AF`) side plate & olive-crowned linen napkin in the lower-middle third, with lit `3800K` ivory beeswax taper candles and crystal stems rising into soft bokeh above.
2. **Intermediate Reference Image 1 (`3.0s`):** `public/assets/images/events/scene-02-buffet.png` (9:16 framing) — Diagonal vertical glide across the matte obsidian stoneware Sri Lankan buffet platters (golden *kaha bath* yellow rice, steaming dark-roasted curry, tempered golden *parippu*, *brinjal moju*, *seeni sambol*, *pol sambol*, short-eats).
3. **Intermediate Reference Image 2 (`6.2s`):** `public/assets/images/events/scene-03-event-space.png` (9:16 framing) — Soaring vertical architectural perspective down the candlelit smoked-oak banquet table flanked by tall arched twilight steel windows (`4200K`).
4. **Final Reference Image (`9.5s`):** `public/assets/images/events/scene-04-final-reveal.png` (9:16 framing) — Centred vertical grand reveal of the candlelit Sri Lankan sharing feast stretching down the smoked-oak table with generous dark limestone architectural space in the upper 28% for mobile headlines.

---

## Full Copy-Paste Video Prompt (Mobile 9:16, 9.5s)

```text
Vertical 9:16 cinematic luxury hospitality and architectural sequence shot at 24fps inside a restored contemporary English Georgian stone-and-steel orangery at twilight, purposefully composed for vertical mobile ScrollVideo playback with clean architectural breathing room in the upper 25% and lower 15% for editorial text overlays. Bathed in serene 4200K English twilight through soaring arched matte-graphite steel windows on the left and warm 3800K golden light from lit ivory beeswax taper candles and overhead pin-spots. One seamless, Steadicam-smooth continuous glide with zero cuts:
[0.0s–2.6s] Opening at a 25-degree oblique vertical angle on a 50mm lens, the camera glides gently upward and forward over a hero guest place setting on the smoked-oak banquet table (#232623): matte porcelain-white (#F7F6F2) ceramic dinner plate, stone-grey (#B9B9AF) side plate, folded washed stone-grey linen napkin crowned with a fresh olive sprig, brushed matte-black cutlery, and tall thin-stemmed crystal wine glasses reflecting warm flickering 3800K ivory taper flames.
[2.6s–5.6s] Flowing smoothly along a diagonal vertical push across the limestone-and-oak Sri Lankan catering buffet console, passing over bespoke matte obsidian stoneware platters: fragrant golden Sri Lankan yellow rice (kaha bath) with roasted cashews and curry leaves in the lower foreground, gliding onto glistening mahogany-black dark-roasted Sri Lankan curry releasing fine luminous steam wisps and velvety golden tempered parippu in the centre, with matte stone-grey bowls of brinjal moju, seeni sambol, pol sambol, and crisp golden short-eats softly gleaming behind.
[5.6s–7.8s] Pulling back smoothly and tilting gently upward on a clean 28mm rectilinear vertical frame to showcase the soaring height of the Georgian stone orangery—tall arched matte-graphite mullioned windows framing twilight gardens on the left, textured limestone plaster vaulting above, and the long candlelit smoked-oak banquet table leading straight toward the glowing north buffet console.
[7.8s–9.5s] Settling into a poised, symmetrical vertical hero reveal centred down the length of the candlelit smoked-oak table laden with the complete Sri Lankan sharing feast in matte charcoal stoneware platters, porcelain watalappan ramekins, delicate rising steam, and warm flickering 3800K beeswax taper candles, leaving serene twilight limestone architecture across the top 28% of the frame. Editorial Kinfolk / Vogue Living UK film grade, rich obsidian shadows, subtle 35mm grain, zero morphing artefacts, zero people, zero text.
```

---

## Timestamped Camera Path & Motion Physics

| Timestamp | Camera Move | Focal / Vertical Framing | Subject & Atmospheric Physics | ScrollVideo Sync (`WeddingsEventsSection`) |
| :--- | :--- | :--- | :--- | :--- |
| `0.0s – 2.6s` | Gentle forward-upward vertical glide (`18 cm/s`) | `50mm`, subject in lower-mid third | Calm flickering `3800K` taper flames; crystalline specular highlights drifting across wine glass stems. | `0% – 27%` scroll: Intimate Table Craft |
| `2.6s – 5.6s` | Smooth diagonal forward sweep across stoneware platters (`28 cm/s`) | `40mm`, stacked vertical culinary depth | Natural translucent steam rising vertically (`15 cm/s`) from dark curry and *parippu* against dark background; glistening oil sheen. | `27% – 58%` scroll: Authentic Sri Lankan Banquet |
| `5.6s – 7.8s` | Fluid vertical crane pullback + subtle upward tilt (`1.1 m → 1.75 m`) | `28mm`, rectilinear vertical lines | Tall arched windows reveal serene `4200K` dusk light; zero horizontal wobble or vertical distortion. | `58% – 82%` scroll: Soaring English Architecture |
| `7.8s – 9.5s` | Dead-smooth symmetrical settle down the banquet spine | `24mm`, top 28% clean twilight header zone | Living candlelight and faint wisps of feast steam hold gracefully as camera eases to complete stillness. | `82% – 100%` scroll: The Grand Celebration Reveal |

---

## Object Permanence & Continuity Rules

- **Strict Cross-Device Match:** Identical venue architecture, colour palette (`#101110`, `#232623`, `#B9B9AF`, `#F7F6F2`), lighting temperatures (`3800K` candles / `4200K` twilight), and Sri Lankan stoneware feast menu as `events-desktop.mp4`.
- **Vertical Safe Zones:** Keep critical culinary and candlelit subjects within the central `55%` vertical band (`25%` to `80%` from top) so mobile section headings and CTA buttons never collide with key focal details.
- **Reverse-Scrubbing Smoothness:** Strictly monotonic, silky Steadicam movement with zero cuts, speed ramps, or whip pans.

---

## Explicit Negative Instructions

```text
NO horizontal cropping distortion, NO awkward vertical stretch, NO jump cuts, NO whip pans, NO handheld shake, NO chrome hotel chafing dishes, NO stainless steel trays, NO people or waiters, NO white satin chair covers, NO purple/pink DJ uplighting, NO neon green #C6F36B lighting, NO fairy light curtains, NO naan or butter chicken, NO garbled menu text, NO logos, NO watermarks.
```
