One-line: The signature product tile — a scene name in quotes over notes + price; use it in shop grids, lookbooks, and "best sellers".

```jsx
<ProductCard
  scene="DO NOT DISTURB"
  type="EXTRAIT DE PARFUM · 50ML"
  notes="Smoked oud · leather · warm amber"
  price="84,000"
  rank="BEST 01"
  image="/bottle.jpg"
/>
```

Scene name is auto-wrapped in quotes and mono caps. Without `image` it shows a paper-gradient placeholder with a serif "WTF". Composes `Tag` for the rank ribbon.
