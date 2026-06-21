# Design tokens

The single source of truth for design tokens is `styles/globals.css`. It defines CSS custom properties for color, typography, spacing, radius, and elevation, and maps them into Tailwind via the `@theme inline` block.

## Consuming tokens

Use Tailwind utilities:

```tsx
<div className="bg-background text-foreground p-6 rounded-lg shadow-elevation-1" />
```

Or reference the CSS variable directly when necessary:

```css
.my-component {
  color: var(--muted-foreground);
}
```

## Rules

- Do not hardcode hex, rgb, or hsl values in component source.
- Do not invent new spacing scales; use the existing token scale or the Tailwind default scale.
- Do not add new shadow styles without design justification.
- Any new token must be added to `styles/globals.css` and mapped in `@theme inline`.

## Token categories

- **Color:** `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--border`, `--input`, `--ring`, `--destructive`.
- **Typography:** `--font-family-sans` (Geist Sans), `--font-family-mono` (Geist Mono).
- **Spacing:** `--section-sm`, `--section-md`, `--section-lg`, `--touch-target`.
- **Radius:** `--radius` (base), with derived `sm`, `md`, `lg`, `xl` values.
- **Elevation:** `--elevation-1`, `--elevation-2`, `--elevation-3`.

## Validation

- Run `npm run check:tokens` to scan for hardcoded colors in `app/` and `components/`.
- Run `npm run validate:contrast` to check WCAG AA contrast ratios.
