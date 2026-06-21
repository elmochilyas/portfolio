## 1. Foundation setup and folder structure

- [x] 1.1 Create the documented folder structure (`app/`, shared components, tokens, styles, lib, and a reserved content area) without adding files to the reserved content area
- [x] 1.2 Record the folder organization conventions so later section proposals extend the structure instead of reorganizing it
- [x] 1.3 Confirm `package.json` contains only the confirmed stack; no new packages are added

## 2. Design-token layer

- [x] 2.1 Create the global stylesheet that defines CSS custom properties for color, typography, spacing, radius, and elevation
- [x] 2.2 Map the CSS variables into the Tailwind configuration so utilities resolve to tokens
- [x] 2.3 Add a check that component styles reference tokens (no hardcoded hex or px values) — TODO: define the enforcement mechanism during implementation

## 3. Dark editorial palette and typography

- [x] 3.1 Define the dark editorial palette tokens (deep neutral background, high-contrast foreground, at most one restrained accent) — TODO: exact accent hue pending AA validation
- [x] 3.2 Validate palette tokens meet WCAG AA contrast (4.5:1 body text, 3:1 large text and UI)
- [x] 3.3 Load Geist Sans via `next/font` (self-hosted, no render-blocking external request)
- [x] 3.4 Reserve Geist Mono for system/code motifs — TODO: confirm whether to load it now or defer to the first system motif to keep payload minimal
- [x] 3.5 Define the limited type scale, heading hierarchy, and readable measure for editorial copy
- [x] 3.6 Define the spacing scale on a single base unit and apply it to vertical rhythm and section separation

## 4. Global app shell and root layout

- [x] 4.1 Create the root App Router layout rendering `<html lang="...">` and `<body>` with the dark editorial theme applied and a single global shell wrapper around children
- [x] 4.2 Set base metadata only — TODO: final copy/metadata deferred, no CV-derived content
- [x] 4.3 Create the single page route (`/`) with semantic landmarks (`header`, `main`, `footer`)
- [x] 4.4 Add reserved, empty section placeholders for the planned sections, each visibly marked TODO with no final content
- [x] 4.5 Confirm no section content (Hero, About, Featured projects, Skills, Development workflow, Contact) is implemented

## 5. Responsive and mobile-first baseline

- [x] 5.1 Confirm styles are mobile-first (base targets mobile; `sm`/`md`/`lg`/`xl` add enhancements) using Tailwind default breakpoints
- [x] 5.2 Verify no horizontal overflow appears at a 320px viewport width
- [x] 5.3 Define and apply the minimum touch-target size for interactive elements on mobile — TODO: confirm exact size (44x44 vs 40x40) against the chosen accessibility baseline

## 6. Accessibility and reduced-motion baseline

- [x] 6.1 Verify semantic landmarks (`header`, `main`, `footer`, `nav` where applicable) and heading hierarchy (a single `h1` followed by ordered sub-headings)
- [x] 6.2 Verify all interactive elements are keyboard reachable with a visible focus indicator in document order
- [x] 6.3 Add the `prefers-reduced-motion: reduce` media query that suppresses non-essential CSS motion
- [x] 6.4 Confirm Motion is present in the confirmed stack but not used in foundation code; confirm React Three Fiber and GSAP are not installed

## 7. Performance budget and bundle discipline

- [x] 7.1 Define the performance budget categories (first load, client JS, CLS) with exact numeric targets marked TODO pending measurement on the deployed shell
- [x] 7.2 Confirm foundation components are server components by default and `"use client"` is used only where interactivity requires it
- [x] 7.3 Confirm fonts use `next/font` optimization and no unoptimized raster assets are shipped

## 8. Verification

- [x] 8.1 Run lint and resolve any issues
- [x] 8.2 Run typecheck and resolve any type errors
- [x] 8.3 Run build and confirm the foundation shell compiles with no section content
- [x] 8.4 Review the rendered shell against the anti-template guardrails (no neon, no random particles, no childish hover shake, no fake AI portfolio visuals, no generic SaaS template layout)
- [x] 8.5 Run `openspec validate portfolio-foundation --strict` and resolve any reported issues
