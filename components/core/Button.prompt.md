One-line: The brand's pill-shaped action button; use `wine` for the signature CTA, `primary` (ink) for the default, `outline`/`ghost` for secondary moments.

```jsx
<Button variant="wine" size="lg">Feel it</Button>
<Button variant="primary">Add to cart</Button>
<Button variant="outline">Learn more</Button>
<Button variant="ghost" size="sm">Cancel</Button>
```

Variants: `primary` (black #000000), `wine` (oxblood #7c1836 — hero CTA, gets a wine shadow on hover), `outline` (black border, inverts on hover), `ghost` (text only). Sizes: `sm` · `md` (default) · `lg`. Pass `block` for full width, `as="a"` to render a link.
