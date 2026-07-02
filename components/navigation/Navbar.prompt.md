One-line: The site header — lowercase `whatthefume` wordmark, mono-caps links, optional CTA slot.

```jsx
<Navbar
  brand="whatthefume"
  links={[{ label: "Shop" }, { label: "Scenes" }, { label: "Story" }]}
  cta={<Button variant="wine" size="sm">Feel it</Button>}
/>
```

Minimal and editorial. Put it inside a `.wtf-container`. Works on white or (with `data-theme="dark"`) on black grounds.
