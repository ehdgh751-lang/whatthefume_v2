One-line: Text input with a mono-caps label and wine focus ring; use for forms, sign-up, checkout, search.

```jsx
<Input label="Email" type="email" placeholder="you@domain.com" />
<Input label="Coupon" hint="Applied at checkout" />
<Input label="Password" invalid hint="Too short" />
```

The label auto-generates the `id`/`htmlFor` link from its text. Pass `invalid` for the error state.
