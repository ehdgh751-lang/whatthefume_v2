One-line: The olfactory-pyramid row (tier + note); use `ScentPyramid` to render the full TOP/HEART/BASE stack on product detail pages.

```jsx
<ScentPyramid notes={[
  { tier: "TOP",   name: "Bergamot · Pink pepper" },
  { tier: "HEART", name: "Rose · Saffron" },
  { tier: "BASE",  name: "Smoked oud · Amber · Leather" },
]} />

<ScentNote tier="BASE" name="Warm amber" />
```

Each row is a hairline-separated line with a fixed-width mono tier column.
