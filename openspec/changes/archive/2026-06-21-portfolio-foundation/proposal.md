## Why

The portfolio has no foundation yet: no design system, no app shell, no shared rules for typography, spacing, responsive behavior, accessibility, or performance. Every future section (Hero, Projects, Skills, Contact, etc.) depends on these primitives. Establishing them now — before any section content exists — prevents inconsistent, template-looking output and gives every later proposal a stable contract to build on. This proposal defines that foundation only; it deliberately ships no UI sections and no final content.

## What Changes

- Introduce a global app shell and root layout for the one-page portfolio (structure only, no section content).
- Establish a design-system direction: color, typography, spacing, radius, elevation tokens, and the dark editorial visual identity.
- Define responsive design principles (mobile-first, intentionally designed mobile — not compressed desktop) and the breakpoint strategy.
- Define accessibility expectations and reduced-motion behavior.
- Define file/folder organization conventions for the portfolio source.
- Define a performance budget and package discipline (no unapproved packages, no React Three Fiber, no GSAP).
- Introduce guardrails that prevent generic AI/SaaS template output (no neon overload, no random particles, no childish hover shakes, no fake "AI portfolio" visuals).
- No final section content, no CV-derived copy, no project or case-study content. Unknowns marked TODO.

## Capabilities

### New Capabilities

- `app-shell`: Global root layout, one-page structural skeleton, and file/folder organization conventions for the portfolio source.
- `design-system`: Design tokens (color, typography, spacing, radius, elevation), dark editorial visual identity direction, and anti-template quality guardrails.
- `responsive-design`: Responsive design principles, breakpoint strategy, and intentionally-designed mobile behavior.
- `accessibility-motion`: Accessibility expectations (semantic structure, focus, color contrast) and reduced-motion behavior.
- `performance-budget`: Performance constraints, asset discipline, and package-installation guardrails.

### Modified Capabilities

None. No existing specs live in `openspec/specs/` yet; this proposal creates the first capabilities.

## Impact

- **Code:** Adds the root layout / app-shell scaffolding and a design-token layer (Tailwind config + CSS variables). No section components and no final UI are produced in this proposal.
- **Dependencies:** No new packages. Reuses only the confirmed stack (Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui with Radix, Lucide / Geist preset). Motion, React Three Fiber, and GSAP are NOT introduced here.
- **Specs:** Creates five new capability specs under `openspec/changes/portfolio-foundation/specs/`.
- **Content:** None. No CV-derived copy, no project content, no metrics. All content is deferred to later proposals with controlled content packets.
- **Future proposals:** Every later section proposal (Hero, Projects, Skills, Contact, etc.) depends on this foundation.

## Non-goals

- No UI section implementation (Hero, About, Featured projects, Backend systems thinking, Skills, Development workflow, Contact).
- No modification of the real portfolio page beyond the foundation shell and token layer.
- No final CV, project, or case-study content. The CV is not read or rewritten here.
- No new packages (no Motion, no React Three Fiber, no GSAP, no animation libraries).
- No advanced animations or motion implementation — motion is a later proposal.
- No backend systems-thinking visuals (API routes, database shapes, validation flows, queues, specs, deployment pipelines) beyond token-level motifs; those belong to later section proposals.
- No deployment, domain, or hosting configuration changes.
- No content packets; content authority stays with later proposals.
