# 01 — Brand Identity & Visual System: Ceylon Table

**Brand Name:** Ceylon Table (wordmark rendered in lowercase editorial style: `ceylon table.`)  
**Descriptor:** Authentic Sri Lankan Catering in England  
**Studio Attribution:** Website concept by JaniduDev Studio (portfolio showcase — fictional brand)

---

## 1. Brand Essence & Positioning

**Ceylon Table** represents a modern, hospitality-first Sri Lankan catering house serving weddings, milestone birthdays, private family gatherings, corporate dining, and community celebrations across England.

- **Cultural Bridge:** Speaks fluently to **two audiences simultaneously** — Sri Lankan families in the UK who immediately recognise authentic *ambul thiyal*, *polos*, *lamprais*, and *malu paan*, and British/international hosts discovering Sri Lankan cuisine who appreciate clear, inviting British English descriptions without culinary gatekeeping.
- **Honest Portfolio Discipline:** Because Ceylon Table is a curated JaniduDev Studio flagship concept, all visuals and copy avoid fabricated street addresses, fake phone numbers, invented prices, fictional testimonials, or false Food Hygiene ratings. All imagery must remain completely free of embedded logos, signage text, or printed menu pricing.

---

## 2. Core Design Tokens

| Token Name | Hex Code | Role in Digital UI | Role in Photography & Video |
|---|---|---|---|
| **Obsidian Black** | `#101110` | Primary dark section canvas, dark typography on porcelain | Deep shadow floor, matte black slate tabletops, negative space for light headlines |
| **Graphite** | `#232623` | Elevated dark cards, secondary dark surfaces | Honed charcoal ceramic bowls, dark clay vessels, subtle tonal gradients |
| **Porcelain White** | `#F7F6F2` | Primary light editorial canvas, crisp typography on dark | Matte warm-white linen, off-white stoneware plates, studio isolation sweeps |
| **Stone** | `#B9B9AF` | Muted metadata, hairline borders, secondary captions | Natural limestone, concrete plaster walls, weathered oak & neutral textiles |
| **Fresh Lime** | `#C6F36B` | Primary CTAs (`Get a Quote`), active filters, WhatsApp bento card | **UI ONLY — strictly excluded from food photography and video lighting** |

---

## 3. Typography & Text-Safe Composition Rules

- **Display Font:** `Space Grotesk` (architectural, geometric, clean negative space, tight letter-spacing)
- **Body Font:** `Manrope` (warm humanist sans-serif, high legibility across desktop and mobile)
- **Wordmark:** `ceylon table.` / Monogram `ct.` (minimal geometric typography — never accompanied by chef hats, forks, spoons, elephants, or palm silhouettes)

### Headline Safe-Zone Contract for Prompts
Because Space Grotesk headlines and Manrope subcopy overlay cinematic sections (Hero, Preparation, Weddings & Events), stills and videos MUST preserve intentional **negative space**:
- **Desktop (`16:9`):** Keep either the **upper-left quadrant** (`x: 0%–45%, y: 0%–45%`) or the **upper third** (`y: 0%–35%`) calm, low-contrast, and free of bright specular highlights or busy cutlery so Porcelain `#F7F6F2` text maintains effortless `>= 7:1` WCAG AAA contrast.
- **Mobile (`9:16`):** Keep the **top 28%** and **bottom 18%** calm and softly vignetted/darkened naturally by lighting fall-off, concentrating hero culinary geometry cleanly within the **central 54% vertical band**.

---

## 4. Brand Voice in Visual Storytelling

| Trait | What It Looks Like on Camera | What It Never Looks Like |
|---|---|---|
| **Warm & Generous** | Abundant yet neatly composed platters, warm 3800K–4200K candlelight/directional glow, natural steam | Cold sterile minimalism with three tiny dots of sauce on an empty plate |
| **Culturally Proud** | Traditional clay *chatti*, wilted banana leaf, unpolished Ceylon cinnamon bark, freshly scraped coconut | Generic "pan-Asian" bamboo steamers, chopsticks, or Westernised Indian restaurant copper balti bowls |
| **Contemporary British** | Modern English architectural venues, stoneware, linen, brushed matte cutlery, understated seasonal foliage | Dated hotel banquet halls, red velvet curtains, foil catering trays, plastic buffet risers |
| **Restrained & Editorial** | Purposeful shadows, matte textures, honest natural food sheen | Over-saturated HDR, artificial smoke machines, lens flares, neon rims |

---

## 5. Brand Assets Reference

The vector brand assets live in `public/assets/brand/`:
- `wordmark-light.svg` — Porcelain `#F7F6F2` wordmark for Obsidian `#101110` sections
- `wordmark-dark.svg` — Obsidian `#101110` wordmark for Porcelain `#F7F6F2` sections
- `monogram.svg` — Compact `ct.` mark
- `favicon.svg` — Browser tab icon
- `og-preview.svg` — `1200x630` Open Graph preview card

Never ask an AI image generator to render the `ceylon table.` wordmark or `ct.` logo inside photographs or videos; all branding is composited crisply in the Next.js UI layer.
