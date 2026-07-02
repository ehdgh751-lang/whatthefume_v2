# Storefront — WHAT THE FUME UI kit

A high-fidelity, click-through recreation of the WHAT THE FUME storefront, built
entirely from the design system's own components (`window.WHATTHEFUMEDESIGNV1_f4d113`).

## Screens
- **Home** — black hero ("Don't say it. Spray it."), the "FEEL IT? FUME IT."
  drifting marquee, a best-sellers grid of `ProductCard`s, an oversized quote-mark
  editorial block on oxblood, and a scene-imagery strip.
- **Product detail** — `QuoteHero` (wine) → buy row with price + `Tag`s → `ScentPyramid`
  notes → a white-serif message block on wine. Follows the official detail-page recipe
  (alternating white ↔ wine ↔ black rhythm).
- **Cart drawer** — slide-in cart with running total and checkout CTA.

## Interactions
Click any product to open its detail page · "Add to cart" opens the drawer · remove
items · "Back to shop" returns home.

## Files
- `index.html` — mounts the app (loads the bundle + `screens.jsx`).
- `screens.jsx` — `Header`, `Home`, `Product`, `Footer`, `CartDrawer`, and the product data.

## Notes
Product photography uses the compressed brand references in `assets/reference/`.
This is a visual recreation — not production commerce code.
