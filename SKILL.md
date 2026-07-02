---
name: whatthefume-design
description: Use this skill to generate well-branded interfaces and assets for WHAT THE FUME (왓더퓸, "WTF") — a Seoul niche fragrance house — for production or throwaway prototypes/mocks/posters/SNS images. Contains the brand's design guidelines, colors, type, fonts, assets, components, and UI kit.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, SNS/poster images, throwaway prototypes,
etc), copy assets out and create static HTML files for the user to view. If working on
production code, copy assets and read the rules here to become an expert in designing
with this brand.

If the user invokes this skill without any other guidance, ask them what they want to
build or design, ask some questions, and act as an expert designer who outputs HTML
artifacts _or_ production code, depending on the need.

## What this brand is (in one breath)
WHAT THE FUME makes "precise situations, not good smells." Dark, sensual, editorial.
**Palette is exactly three colors: wine `#7c1836` + white `#ffffff` + black `#000000`.**
Wine is the single brand color — **no warm neutrals, no secondary, no accent**; grays
are pure achromatic (tints of black) for text/borders only. Type: **DIN Condensed
Bold** (main English display + labels, UPPERCASE), **Forevs Medium** (secondary English
— editorial serif accent lines), **SUIT + Noto Sans KR** (Korean & body/UI). Oversized
serif quotation mark (Forevs) is the signature graphic. Slow, quiet motion. No emoji.
Tagline: **FEEL IT? FUME IT.**

## Where things are
- `styles.css` — link this one file for tokens + fonts + `.wtf-*` classes.
- `tokens/`, `styles/` — the CSS foundations (custom properties + component classes).
- `components/` — React primitives (`window.WHATTHEFUMEDESIGNV1_f4d113`: Button, Tag,
  Card, Input, Eyebrow, ProductCard, ScentNote/ScentPyramid, StoryBlock, QuoteHero,
  Marquee, Navbar). Each has a `.prompt.md` with usage.
- `foundations/` — token specimen cards.
- `brand/` — `brand-story.md` (positioning, voice, framework) & `product-catalog.md`
  (all 8 scenes with EN/KR names, notes, prices, and copy-voice rules). Read these
  before writing any product/scene copy.
- `ui_kits/storefront/` — a click-through shop recreation.
- `templates/` — fixed-canvas IG post / poster / story starting points (the primary use).
- `assets/` — `logos/` official logo PNGs (wordmark / monogram / bubble), `fonts/`
  (DIN Condensed Bold, Forevs Medium), `reference/` brand imagery + Brand Bible PDF.

## Rules of thumb
Use tokens, never invent colors or fonts. The palette is **wine `#7c1836` + white +
black, only** — no warm neutrals, no secondary/accent. Wine is the hero; commit to it
on large surfaces and CTAs. Alternate **white ↔ wine ↔ black** grounds like magazine
spreads. Scene names go in quotes + DIN condensed caps. Keep copy short, precise,
bilingual (EN scene title / KR emotion). Generous whitespace, small radii, soft low
shadows, no bounce. Photography: low-key, restrained (bottle on wine or black seamless).
