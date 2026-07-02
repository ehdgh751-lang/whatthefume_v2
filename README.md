# WHAT THE FUME · Design System

> 감정의 새로운 언어 · **A New Language of Emotion**
> **FEEL IT? FUME IT.**

The brand DNA of **WHAT THE FUME (왓더퓸, "WTF")** translated into code — design
tokens, components, UI kits, and fixed-canvas templates. Consumers link one file
(`styles.css`) and pull components from `window.WHATTHEFUMEDESIGNV1_f4d113`.

---

## 1. Brand context

WHAT THE FUME is a Seoul **niche fragrance house** operated by **ORRAK COMPANY
(주식회사 오르락컴퍼니)**. It launched officially 2026-02-02 after a Seongsu "THE NEXT
WAVE" pre-launch, and sells through Galleria Luxury Hall WEST, The Hyundai Seoul
(BECLEAN), pop-ups, W Concept, and its own store.

The core idea: the brand makes **"precise situations, not good smells."** Emotions
blur the moment you name them, so WTF names the **scene** instead — the day you said
you were fine but it lingered; the tension right before the guests arrive. Scent is
slower and quieter than words, but it stays more precisely.

**Products** — Extrait de Parfum (50ml · 84,000₩) and Space Perfume / Reed Diffuser
(200ml · 54,000₩). Scenes: `"DO NOT DISTURB"`, `"GUESTS ARE COMING"`, `"FIRST DATE
PREP"`, `"EX'S WEDDING INVITE"`, `"BE MY MUSE"`, `"EVERYONE'S CRUSH"`.

**Primary use of this system:** branding / SNS / poster **image generation** (fixed
canvas) — *not* website building. Tokens, typography, and photo specs are the core;
the React components are helpers. See `templates/` for the fixed-canvas starting points.

### Sources
Built from the brand's own design-system repo and public research (you may not have
access — recorded here in case you do):
- **GitHub:** https://github.com/ehdgh751-lang/whatthefume-design-system — the source
  of the tokens, component API, brand docs, logos, and compressed reference imagery
  imported here. Explore it to build higher-fidelity WTF work.
- Official store: https://whatthefume.com/ · Instagram: https://www.instagram.com/whatthefume/
- Brand analysis lives in `assets/reference/` (compressed IG / storefront / detail-page
  references) — drag these into a project as photo-matching context.
- **WTF Brand Bible** (`assets/reference/WTFUME_Brand-Bible.pdf`, Oct 2025) — the early
  brand-development document. Not adopted in production, but its story, positioning,
  voice, framework, and packaging language remain valid reference. Distilled in
  `brand/brand-story.md`. Note: its fonts and secondary/accent colors were **superseded**.

---

## 2. Content fundamentals — how the brand writes

**Voice:** witty, editorial, understated, **precise**. Confident but never loud. The
"WTF" double meaning is the wink; restraint is the luxury.

- **Bilingual by role.** English = the *scene title* (the situation). Korean = the
  *emotional description*. e.g. `"EX'S WEDDING INVITE" — 괜찮다고 말했지만 오래 남는 날.`
- **Show the situation, don't explain the feeling.** Name the moment; let the reader
  supply the emotion. Avoid sweet clichés and exclamation spam.
- **Short, clipped lines.** One precise sentence beats a paragraph.
- **Casing:** scene / product names are **UPPERCASE, in quotes, mono** — always
  (`"DO NOT DISTURB"`). The wordmark `whatthefume` appears lowercase in UI chrome;
  `WHAT THE FUME` (with a small "THE") in the serif logo lockup. Tagline
  `FEEL IT? FUME IT.` is mono, wide-tracked.
- **Emoji:** none. This is an editorial, grown-up brand — no emoji, no unicode
  decoration. Ornament comes from the oversized serif quotation mark, not icons.
- **Person:** speaks *to* the reader implicitly ("for the day you…") and *as* the brand
  ("우리는 좋은 냄새보다 정확한 상황을 만듭니다.") — first-person plural for the manifesto voice.

**Copy samples (short public excerpts):** "FEEL IT? FUME IT." · "감정의 새로운 언어" ·
"우리는 좋은 냄새보다 정확한 상황을 만듭니다." · "Don't say it. Spray it." · "말하지 않아도
알아봐줬으면 하는 날을 위해." Full copy is brand-owned — get permission for commercial use.

---

## 3. Visual foundations

**Colors.** The palette is exactly **three colors: wine `#7c1836` + white `#ffffff`
+ black `#000000`.** Wine (`--wtf-wine-700`) is the single brand color, used boldly
on large surfaces, CTAs, and accents. Two moods:
- **Light:** pure white `#ffffff` (`--wtf-bg`) + black `#000000` text, with wine accents.
- **Dark:** pure black `#000000` grounds + white type + wine accent
  (`data-theme="dark"` / `.wtf-dark`).

**Wine + white + black only (per brand owner).** There are **NO warm neutrals** (no
ivory / taupe), **no Secondary color, and no Accent color.** The neutral steps
(`--wtf-smoke-*`) are **pure achromatic grays** — tints of black for text hierarchy,
borders, and fills only. Other wine steps (`--wtf-wine-50…950`) exist solely as
hover/press/soft states of the one brand color. **Blush** (`--wtf-blush-*`) and
**Slate** (`--wtf-slate-*`) ramps are **legacy — do not use.** Functional hues
(success/warning/danger/info) are for status feedback only, not brand color. See
`brand/brand-story.md`.

**Type.** Official brand faces (owner-confirmed), four strict roles:
- **Display** — **DIN Condensed Bold** (main English). Big, condensed, UPPERCASE
  headlines. Latin only; Korean headlines fall back to SUIT&nbsp;Heavy / Noto&nbsp;Sans&nbsp;KR.
- **Secondary** — **Forevs Medium** (an editorial serif). Emotional accent lines,
  pull-quotes, and the oversized quotation-mark graphic.
- **Body & UI** — **SUIT** + **Noto Sans KR** (KR/EN workhorse).
- **Labels / tags / prices / scene names** — **DIN Condensed Bold**, UPPERCASE,
  letter-spaced (the `--wtf-font-mono` slot; it is a condensed caps face, not monospace).

CSS variable names are stable: `--wtf-font-display` (DIN), `--wtf-font-secondary`
(Forevs), `--wtf-font-sans` (SUIT/Noto), `--wtf-font-mono` (DIN caps). **All four
faces are self-hosted** in `assets/fonts/` (DIN Condensed Bold + Forevs Medium as
`.ttf`; SUIT & Noto Sans KR as `.otf` weight files). *(Supersedes the earlier
Fraunces / Pretendard / Space Mono placeholders.)*

**Spacing & layout.** 0.25rem base scale; section rhythm 96px (`--wtf-space-24`),
grid gap 24px. Container 1200px; editorial reading width 760px. Generous whitespace
is a core value — "don't fear the empty space."

**Backgrounds.** Full-bleed **color fields** — **white, black, or wine** — that
alternate section to section like magazine spreads (white ↔ wine ↔ black rhythm).
A subtle **grain overlay** (`.wtf-grain`) adds editorial texture. Brand gradients —
`fume` (black→wine), `wine`, `paper` (white→light-gray) — for atmospheric wells;
never rainbow/purple gradients. (`blush` gradient is legacy.)

**Corner radii.** Small by intent: `sm 4px` / `md 8px` are the defaults, `lg 12px`
for cards. `xl 20px`+ is special-use only. Buttons and tags/chips use the **pill**
radius. Restraint over roundness.

**Cards.** Raised surface (`--wtf-bg-raised`), a **hairline border**
(`--wtf-border`), `radius-lg`, and a **soft, low shadow**. On hover they lift ~3–4px
and deepen the shadow. No colored left-border accents, no heavy drop shadows.

**Shadows.** Soft and low (`--wtf-shadow-sm…xl`), warm-tinted (rgba of the ink). One
special **wine glow** (`--wtf-shadow-wine`) appears on the signature CTA hover.

**Motion.** Slow and quiet — base **200ms**, slow 320ms, ambient drift 900ms, easing
`--wtf-ease-standard` (`cubic-bezier(0.22,0.61,0.36,1)`). **No bounce.** The
"FEEL IT? FUME IT." marquee drifts on a 24s loop. All durations collapse to 0 under
`prefers-reduced-motion`.

**Hover / press.** Hover = a darker shade of the same color (wine→wine-800,
ink→smoke-700) or a subtle sunken fill for ghost; the wine CTA also gains its glow.
Press = a 1px downward nudge (`translateY(1px)`) — no scale-shrink.

**Transparency & blur.** Used sparingly: a wine overlay (`--wtf-overlay`) behind
modals/drawers, a `--wtf-blur-veil` (16px) and a radial `--wtf-gradient-veil` for
atmospheric depth. Not a glassmorphism system.

**Imagery vibe.** Low-key and restrained: rich shadows, controlled highlights, neutral
white balance. Bottle shots: clear glass + wine cap on a **wine or black seamless**.
Model shots: intimate, restrained gaze, natural skin — but the **graphic palette stays
wine + white + black** (imagery is never tinted to introduce a new brand color).

**Layout rules.** Fixed sticky header on the store; fixed-canvas artworks keep an
~8–10% safe margin, a small corner wordmark, and one focal image. The oversized serif
quote-mark is the recurring signature graphic across heroes and message blocks.

---

## 4. Iconography

WTF is **almost icon-free** — its ornament is *typographic*, not iconographic:
- The **oversized serif quotation mark** (`"`, `.wtf-quote-mark`) is the brand's
  signature graphic. Big, medium-weight **Forevs** serif, wine or white. Use it in
  heroes and message blocks instead of decorative icons.
- **No icon font / SVG icon set** ships in the source. Interface affordances are
  handled with text (mono labels, "→" arrows, "✕" close) rather than glyphs.
- **No emoji, no unicode-symbol decoration.**
- Brand marks live in `assets/logos/` (official, transparent PNGs): the **wordmark**
  (`wtf-wordmark-*.png` — DIN-condensed `WHAT THE FUME` caps), the **WTF monogram**
  (`wtf-monogram-*.png` — stacked W/T/F ligature), and the signature **speech-bubble
  mark** (`wtf-bubble-*.png` — hand-drawn bubble around the monogram, echoing “what
  the…”). Each comes in `-wine` (on light), `-white` (on dark), and `-white-on-wine`
  (pre-composited) variants. Use these; do not redraw them.
- **If a project genuinely needs UI icons** (e.g. a settings screen), use a thin,
  minimal line set — **Lucide** (CDN, 1.5–2px stroke) is the closest match to the
  brand's restraint. Flag it as a substitution, since it is **not** part of the source
  system. Prefer text affordances first.

---

## 5. Index — what's in this system

**Foundations (root):**
- `styles.css` — the single entry point consumers link (only `@import`s).
- `tokens/` — `fonts.css` (webfont loading), `colors.css`, `typography.css`,
  `spacing.css`, `effects.css` (shadow / motion / gradients / z-index).
- `styles/` — `base.css` (reset + element + utility classes), `components.css`
  (framework-free `.wtf-*` classes mirroring the React components).
- `foundations/` — Design System specimen cards (Colors, Type, Spacing, Brand).
- `assets/` — `logos/` official logo PNGs, `fonts/` self-hosted brand fonts, and
  `reference/` brand imagery + Brand Bible PDF.
- `brand/` — `brand-story.md` (positioning, voice, framework, packaging) and
  `product-catalog.md` (all 8 scenes: EN/KR names, notes, prices, copy voice).

**Components** (`components/`, exported on `window.WHATTHEFUMEDESIGNV1_f4d113`):
- `core/` — **Button**, **Tag**, **Card**, **Input**, **Eyebrow**
- `commerce/` — **ProductCard**, **ScentNote** / **ScentPyramid**
- `editorial/` — **StoryBlock**, **QuoteHero**, **Marquee**
- `navigation/` — **Navbar**

**UI kit** (`ui_kits/`):
- `storefront/` — click-through WHAT THE FUME shop (home → product → cart).

**Templates** (`templates/`, fixed-canvas image starting points — the primary use):
- `ig-post/` — Instagram 1080² key visual
- `poster/` — Poster / KV 1080×1350
- `story/` — Story / Reel 1080×1920

**Guidelines:** this README, `brand/brand-story.md` (positioning, voice, framework,
packaging language distilled from the Brand Bible), `brand/product-catalog.md` (the
full scene list + notes + prices + copy-voice rules), and each component's `.prompt.md`.
`SKILL.md` makes the whole system usable as a downloadable Agent Skill.

---

## Quick start

```html
<!-- one file gives you tokens + fonts + utility/component classes -->
<link rel="stylesheet" href="styles.css" />
<button class="wtf-btn wtf-btn--wine">Feel it</button>
```

```jsx
// React — components read from the window namespace
const { Button, ProductCard, QuoteHero } = window.WHATTHEFUMEDESIGNV1_f4d113;
<ProductCard scene="DO NOT DISTURB" type="EXTRAIT DE PARFUM · 50ML" price="84,000" rank="BEST 01" />
<Button variant="wine" size="lg">Feel it</Button>
```

> **Ownership:** the brand name, copy, logos, and other brand assets belong to
> **ORRAK COMPANY (WHAT THE FUME)**. Follow official guidelines / permission for
> commercial use.
