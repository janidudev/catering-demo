# 03 — Asset Generation Workflow: Ceylon Table

This operational guide defines the exact end-to-end pipeline for generating, reviewing, isolating, encoding, and validating every image and video asset in the **Ceylon Table** prompt library.

---

## 1. Production Priority Order

Always generate assets in the four production waves defined in `ASSET-CHECKLIST.md` so the flagship above-the-fold experience is live first:

1. **Priority 1 (P1 — Flagship Core):**
   - Hero sequence stills (`01-hero/scene-01` through `scene-04`) + Desktop/Mobile poster frames + Hero videos
   - Featured Lamprais sequence (`lamprais-01` through `lamprais-04`) + Lamprais reveal video
   - Culinary Story editorial frames (`hands-preparing`, `fresh-spices`)
2. **Priority 2 (P2 — Interactive Highlights):**
   - Flavour Journey hero dishes (4–6 overhead dishes per chapter across Rice, Curries, Accompaniments, Street Food, Desserts)
   - 8–10 Signature Short Eats whole + cut-open matched pairs
3. **Priority 3 (P3 — Secondary Cinematics & Editorial):**
   - Preparation Craft sequence (`02-preparation`) + video
   - Weddings & Events finale sequence (`03-events`) + desktop/mobile posters + videos
   - 7 Catering Services bento cards + 14 Gallery frames
4. **Priority 4 (P4 — Full Menu Catalogue):**
   - Remaining individual menu dish stills across all 105+ authentic Sri Lankan dishes

---

## 2. Still Image Generation Workflow (Gemini / Imagen / Midjourney)

### Step A — Keyframe-First Continuity Lock
For any multi-scene sequence (`01-hero`, `02-preparation`, `03-events`, `featured-lamprais`):
1. Read that folder's `CONTINUITY-GUIDE.md` first.
2. Generate **Scene 01** (or the Hero Anchor frame) first and verify every vessel diameter, tabletop material, lighting direction (`3800K–4200K`), and spatial coordinate.
3. Upload the approved **Scene 01** image as a **visual reference / image-to-image anchor** when generating **Scene 02**, **Scene 03**, and **Scene 04** in Google Gemini / Imagen / Midjourney (`--sref` / reference image slot).
4. Visually A/B-compare each new scene side-by-side against Scene 01 before moving on:
   - Did the tabletop stone grain or colour shift?
   - Did any bowl change colour, rim thickness, or clock position?
   - Did any food item morph into a different dish?
   - Is headline negative space preserved?

### Step B — Matched Pair Generation (Short Eats Whole vs Cut-Open)
For every signature Short Eat (`fish-rolls`, `malu-paan`, `fish-cutlets`, `elavalu-roti`, `fish-roti`, `fish-patties`, `seeni-sambol-buns`, etc.):
1. Generate the **whole product** image first using `prompts/food/short-eats/whole-products/<dish>.md`.
2. Pass the approved whole-product image as a direct visual reference into the matching `prompts/food/short-eats/cut-open-products/<dish>.md` prompt.
3. Verify that camera elevation (`35°–40°`), plate diameter, shadow direction, and crust texture match identically so toggling between whole and cut-open on the website feels like a real studio stop-motion cut.

### Step C — Clean Background Isolation (Flavour Journey Floating Assets)
The `FloatingFoodStage` component renders overhead dishes floating cleanly over dark Obsidian/Graphite backgrounds.
1. **Never ask an AI generator to draw a "transparent PNG checkerboard"** — generators literally paint grey-and-white squares into the image.
2. Instead, generate every overhead dish on a **uniform, matte solid background** (`#141514` dark charcoal or `#F7F6F2` neutral porcelain as specified in each prompt) with crisp rim contrast.
3. Run clean alpha extraction (Photoshop Select Subject / Remove.bg / Photoroom / `bria-rmbg` / `rembg`) preserving natural soft rim anti-aliasing and discarding harsh background fringes.
4. Export as **32-bit RGBA PNG** (master) and lossless/high-quality **transparent WebP** (`1200x1200` or `1600x1600`) for web delivery.

---

## 3. Cinematic Video Generation Workflow (Veo 2 / Runway / Kling)

Every scroll-driven video on Ceylon Table is built from **locked start/end reference stills**, never unguided text-to-video alone.

1. **Prepare Verified Keyframes:** Ensure Scene 01 (Start Frame), intermediate scenes (Mid Keyframes), and Scene 04 (End Frame) are approved and share exact pixel dimensions (`1920x1080` for desktop `16:9`, `1080x1920` for mobile `9:16`).
2. **First-Frame + Last-Frame Guided Generation:**
   - Load `scene-01` as the **Start Frame** and `scene-04` (or `scene-02` for segmented stitches) as the **End Frame** in Veo / Kling / Runway.
   - Paste the exact timestamped prompt from `desktop-video.md` or `mobile-video.md`, including all **Object Permanence** and **Negative Instructions**.
3. **Segment Stitching (When 10–12s Exceeds Single-Shot Limits):**
   - If your video platform peaks at 5–6 seconds per generation, generate **Segment A** (`scene-01` -> `scene-02`/`scene-03`, 5s) and **Segment B** (`scene-03` -> `scene-04`, 5s) using the exact last frame of Segment A as the first frame of Segment B, then concatenate seamlessly in FFmpeg/DaVinci Resolve with zero cross-dissolve jump.
4. **Critical Scroll-Scrubbing Encoding Rule:**
   - Standard streaming MP4s place keyframes (I-frames) every 2–5 seconds, which makes GSAP `ScrollTrigger` video scrubbing stutter badly in browsers.
   - **Always re-encode every scroll video with dense keyframes (`-g 1` or `-g 6`, no B-frames `-bf 0`, `yuv420p`, `+faststart`, muted `-an`)** using the exact FFmpeg command in `INTEGRATION-GUIDE.md`.

---

## 4. Quality Control Gate (Before Committing Assets)

Every asset must pass this 7-point inspection before being marked `Integrated` in `src/data/assets.json`:

- [ ] **Cultural Authenticity:** Verified Sri Lankan dish appearance; zero Indian/Thai/fusion hallucinations.
- [ ] **Continuity Lock:** Matches sequence `CONTINUITY-GUIDE.md` tabletop, ceramic bowls, and dish positions.
- [ ] **Lighting & Colour:** Warm 3800K–4200K directional light; zero neon/Fresh Lime tint inside photography.
- [ ] **Text & Watermark Free:** Zero garbled text, logos, menu boards, or stock watermarks.
- [ ] **Safe Negative Space:** Hero, Preparation, and Events frames leave clean low-contrast zones for Space Grotesk headlines.
- [ ] **Resolution & Aspect Ratio:** Meets exact target dimensions (`16:9`, `9:16`, `4:5`, `4:3`, or `1:1`) with crisp focus.
- [ ] **File Weight & Format:** Images optimised as `.webp`/`.png` (target `< 250KB` for cards, `< 450KB` for full-bleed hero posters); scroll videos `< 6MB` desktop / `< 3.5MB` mobile with dense I-frames and zero audio track.
