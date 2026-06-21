## Context

The Ilyas El Moch portfolio is a greenfield, premium one-page backend developer portfolio. No design system, app shell, or shared front-end primitives exist yet. The confirmed stack is fixed: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui with Radix, Lucide / Geist preset. No packages may be added without an approved proposal, and React Three Fiber / GSAP are explicitly excluded. This design defines HOW the foundation (shell + tokens + responsive + accessibility + performance rules) is structured so every later section proposal builds on the same contract. No section content, no CV-derived copy, and no motion library are in scope.

## Goals / Non-Goals

**Goals:**
- Establish a single source of truth for design tokens (color, typography, spacing, radius, elevation) that later sections consume without redefinition.
- Define the dark editorial visual identity direction and the anti-template guardrails that keep output off the generic SaaS/template path.
- Define the global app shell: root layout, semantic landmark skeleton, and one-page route structure (placeholders only).
- Define file/folder organization conventions so later proposals extend rather than reorganize.
- Define responsive, accessibility, and reduced-motion expectations as testable rules.
- Define a performance budget framework and package discipline.

**Non-Goals:**
- No UI section implementation (Hero, About, Featured projects, Skills, Development workflow, Contact).
- No final CV, project, or case-study content; the CV is not read here.
- No new packages; no Motion, React Three Fiber, or GSAP.
- No advanced motion implementation — motion is a later proposal.
- No deployment, domain, or hosting configuration.
- No light theme; the foundation ships a dark editorial default only.

## Decisions

### Decision 1: Token architecture = CSS custom properties mapped into Tailwind config
Tokens live as CSS custom properties in the global stylesheet and are mapped into the Tailwind theme so utilities resolve to variables. Components consume tokens via Tailwind utilities or `var(--token)`, never hardcoded values.

**Why over alternatives:**
- *Tailwind theme only (no CSS variables):* rejected — harder to theme at runtime and to keep a single source of truth.
- *A token-pipeline package (Style Dictionary):* rejected — adds a dependency and build step with no benefit at foundation scale; violates the no-new-packages rule.
- *Inline theme objects:* rejected — scatters truth across components.

### Decision 2: Dark editorial palette as the default and only theme in the foundation
Deep neutral backgrounds, high-contrast editorial foreground, at most one restrained accent. No light theme in the foundation.

**Why over alternatives:**
- *Light + dark from day one:* rejected — doubles token validation and contrast work for a portfolio that is intentionally dark editorial; can be added later because tokens are variable-driven.
- *Neon/system-dark variants:* rejected — conflicts with the dark editorial and anti-template guardrails.

### Decision 3: Geist via next/font, self-hosted, no external render-blocking request
Geist Sans is the prose face; Geist Mono is reserved for system/code motifs (API route labels, database shapes, spec snippets). Loaded through Next.js font optimization.

**Why over alternatives:**
- *External CDN fonts:* rejected — render-blocking, privacy, and performance cost; conflicts with asset discipline.
- *System font stack only:* rejected — loses the editorial identity direction confirmed in the stack (Geist preset).
- *A second paid display face:* rejected — adds cost and a package/asset dependency for no foundation-level benefit.

### Decision 4: Mobile-first with Tailwind default breakpoints
Base styles target mobile; `sm`/`md`/`lg`/`xl` prefixes add enhancements. No custom breakpoints in the foundation.

**Why over alternatives:**
- *Desktop-first then scaled down:* rejected — produces "compressed desktop" mobile, explicitly forbidden.
- *Custom breakpoint set:* rejected — diverges from Tailwind defaults without justification at foundation scale; adds maintenance cost.

### Decision 5: Server components by default; `"use client"` only when interactivity requires it
The shell, landmark skeleton, and token-driven layout are server-rendered. No global client scripts beyond what the shell requires.

**Why over alternatives:**
- *Client-first:* rejected — increases client JS and conflicts with the performance budget and bundle discipline.
- *Everything server with no client islands at all:* acceptable as a baseline; client islands arrive only when a later interactive section needs them.

### Decision 6: Defer all animation libraries (Motion, R3F, GSAP) to a later proposal
The foundation contains no animation library. Any motion in the foundation is CSS-only, purposeful, and suppressed under `prefers-reduced-motion`.

**Why over alternatives:**
- *Add Motion now:* rejected — motion is out of scope and requires its own approved proposal.
- *CSS animations everywhere as a substitute:* rejected — risks decorative motion; the foundation only allows purposeful CSS motion that conveys state.

### Decision 7: File/folder organization
A documented structure separates concerns: `app/` for routes and the root layout, a shared components directory, a tokens directory for the design-token layer, a styles directory for global CSS, a lib directory for utilities, and a reserved content area for future controlled content packets.

**Why over alternatives:**
- *Flat structure:* rejected — collapses concerns and forces reorganization later.
- *Section-based folders before sections exist:* rejected — premature; sections arrive in later proposals and slot into the shared-components directory.

### Decision 8: Reuse shadcn/ui + Radix primitives; do not add new UI packages
The confirmed stack already provides accessible primitives. The foundation reuses them and does not introduce a new component library.

**Why over alternatives:**
- *A different component library:* rejected — violates the no-new-packages rule and the confirmed stack.
- *Hand-rolled primitives:* rejected — unnecessary accessibility burden when Radix-based primitives already exist.

### Decision 9: Performance budget framework with exact numbers marked TODO
The foundation defines the budget categories (first load, client JS, CLS, no layout shift from the token/shell layer) but marks exact numeric targets TODO until they can be measured on the deployed shell.

**Why over alternatives:**
- *Pick arbitrary numbers now:* rejected — risks fake targets not grounded in measurement.
- *No budget at all:* rejected — leaves no contract for later sections to respect.

## Risks / Trade-offs

- **[Token layer adds upfront work before any visible UI]** → Mitigation: this is the foundation's purpose; later sections inherit the contract and avoid rework.
- **[Geist as the sole typeface may feel familiar/generic]** → Mitigation: differentiate through editorial hierarchy, restrained accent, and purposeful backend/system motifs rather than typeface novelty.
- **[No light theme in the foundation may require rework if a light mode is later requested]** → Mitigation: tokens are CSS-variable-driven, so a light theme can be added later without restructuring the token API.
- **[Deferring motion may make the foundation feel static]** → Mitigation: acceptable; motion is a separate concern with its own proposal.
- **[Performance budget numbers are TODO]** → Mitigation: placeholders are explicit and marked TODO; numbers are set once the shell is measurable.
- **[Anti-template guardrails are review-enforced, not machine-enforced]** → Mitigation: codify them in the design-system spec so review has a concrete checklist.

## Migration Plan

Not applicable. This is a greenfield foundation; no existing system is being migrated. Rollback is simply removing the change directory — no code is deployed by this proposal, and implementation is deferred until the proposal is reviewed and approved.

## Open Questions

- Exact accent hue and saturation for the dark editorial palette — TODO, confirm during implementation against AA contrast.
- Exact numeric performance budget targets (first load, client JS, CLS) — TODO, pending measurement on the deployed shell.
- Minimum touch-target size baseline (for example 44x44 vs 40x40) — TODO, confirm against the chosen accessibility baseline during implementation.
- Whether Geist Mono is loaded in the foundation or only when the first system motif is built — implementation choice, keep payload minimal.
- Whether a light theme will ever be required — assumed no for now; revisit if requested.
