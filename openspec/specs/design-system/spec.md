# Purpose

Defines the design-system direction, token architecture, dark editorial visual identity, typography and spacing principles, and anti-template guardrails for the portfolio.

## Requirements

### Requirement: Design tokens are the single source of truth
The design system SHALL expose design tokens for color, typography, spacing, radius, and elevation as CSS custom properties mapped into the Tailwind configuration. UI components MUST consume tokens rather than hardcoded values.

#### Scenario: Component uses tokens not hardcoded values
- **WHEN** a component applies color, spacing, radius, or typography
- **THEN** it references a design token via Tailwind utility or CSS variable, and no raw hex or px values are hardcoded in component source

#### Scenario: Tokens are themed from CSS variables
- **WHEN** the token layer is loaded
- **THEN** Tailwind utilities resolve to CSS custom properties defined in the global stylesheet, so the palette can be changed in one place

### Requirement: Dark editorial visual identity
The default palette SHALL be a dark editorial palette: deep neutral backgrounds, restrained high-contrast foreground text, and at most one purposeful accent for emphasis. The palette MUST NOT use neon saturation, cyberpunk hues, or rainbow gradients.

#### Scenario: Default palette is dark editorial
- **WHEN** the default theme is applied
- **THEN** backgrounds are deep neutral darks, text is high-contrast editorial foreground, and at most one restrained accent is used for emphasis

#### Scenario: Neon and cyberpunk palettes are rejected
- **WHEN** a proposed palette relies on neon saturation, cyberpunk hues, or rainbow gradients
- **THEN** it is rejected as out of scope for the visual identity

### Requirement: Typography principles
The design system SHALL define a limited type scale using the Geist typeface direction (Geist Sans for prose, with Geist Mono reserved for system/code motifs), a readable measure (line length) for editorial copy, and a clear heading hierarchy. Body copy MUST meet a defined minimum readable size on mobile.

#### Scenario: Body copy is readable on mobile
- **WHEN** body copy is rendered on a mobile viewport
- **THEN** the font size is at least the defined mobile minimum and the line length stays within the defined measure

#### Scenario: Mono is reserved for system motifs
- **WHEN** a system or code motif is rendered (for example an API route label, a database shape, or a spec snippet)
- **THEN** it uses the mono face, while prose uses the sans face

### Requirement: Spacing principles
The design system SHALL define a spacing scale on a single base unit and apply it consistently for vertical rhythm and section separation. Spacing MUST be token-driven.

#### Scenario: Vertical rhythm uses the scale
- **WHEN** section spacing or component padding is applied
- **THEN** the values come from the spacing scale tokens, producing consistent vertical rhythm across the page

### Requirement: Anti-template quality guardrails
The design system SHALL enforce a quality bar that forbids generic AI/SaaS template output: no neon overload, no random particle backgrounds, no childish hover-shake effects, no fake "AI portfolio" visuals, and no unmodified SaaS template layouts. Visual decisions MUST serve the backend/system positioning.

#### Scenario: Forbidden visual pattern is detected
- **WHEN** a UI introduces random particles, neon overload, childish hover shake, or fake AI portfolio visuals
- **THEN** it is rejected by review against the guardrails

#### Scenario: Generic template layout is rejected
- **WHEN** a proposed layout is an unmodified generic SaaS template
- **THEN** it is rejected and must be reworked toward the dark editorial direction

### Requirement: Backend/system motifs are purposeful only
Backend/system motifs (API route shapes, database shapes, validation flows, queues, specs, deployment pipelines) MAY be used only when they convey meaning relevant to the backend developer positioning. Decorative motifs without meaning MUST NOT be used.

#### Scenario: Meaningful motif is allowed
- **WHEN** a motif represents a real backend concept being communicated
- **THEN** it may be rendered using the mono face and the design tokens

#### Scenario: Decorative motif is rejected
- **WHEN** a motif is purely decorative with no system meaning
- **THEN** it is rejected
