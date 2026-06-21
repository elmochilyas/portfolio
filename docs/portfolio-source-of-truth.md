# Portfolio Source of Truth — Ilyas El Moch

> This document is the long-form source of truth for the Ilyas El Moch portfolio
> project. The central entry point is `openspec/config.yaml`, which references
> this file. Every OpenSpec artifact (proposal, specs, design, tasks) MUST
> respect the rules below. If anything conflicts, `openspec/config.yaml` and
> this document override ad-hoc decisions.

## 1. Project identity

- **Owner:** Ilyas El Moch
- **Project type:** Premium one-page backend developer portfolio
- **Hosting target:** Vercel
- **Domain target:** `elmochilyas.xyz` (registered at Namecheap)
- **Workflow:** Spec-driven via OpenSpec; one proposal at a time

## 2. Confirmed stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui initialized with Radix
- Nova — Lucide / Geist preset
- Motion (planned for later, purposeful UI animations only)
- React Three Fiber and GSAP are **not allowed** unless approved in a later proposal
- No new packages may be installed without an approved proposal

## 3. Positioning

Ilyas El Moch is a backend Laravel/PHP developer focused on:

- Reliable systems
- APIs
- Dashboards
- Databases
- Validation
- Testing
- AI-assisted workflows
- Specification-driven development

## 4. Content authority (non-negotiable)

- The CV is a **raw source only**. The coding agent must not freely rewrite or
  invent portfolio content from the CV.
- Approved content will be supplied later as **controlled content packets**.
- Missing facts MUST be marked as **TODO**.
- No fake metrics.
- No exaggerated experience.
- No fake employment, fake clients, fake results, or fake seniority.
- No generic filler text such as "passionate developer who loves technology."

## 5. Design authority

- Premium, clean, backend/system-inspired.
- Dark editorial interface.
- Inspired by Linear, Vercel, OpenAI, and Stripe-quality design — **not copied**.
- Avoid generic SaaS template output.
- Avoid cyberpunk, neon overload, random particles, childish hover shake
  effects, and fake "AI portfolio" visuals.
- Animations must have purpose and improve understanding.
- Mobile must feel intentionally designed, not like compressed desktop.

## 6. Workflow

- Development is OpenSpec/spec-driven.
- Work happens **one proposal at a time**.
- Do not create multiple proposals at once.
- Do not start implementation before the proposal is reviewed and approved.
- `openspec/config.yaml` is the source of truth; this document holds the
  long-form guidance.
- See `docs/workflow.md` for the step-by-step process.

## 7. Planned portfolio sections (context only)

These are expected future sections for context only. They are not a mandate to
build now, and no content exists for them yet.

1. Hero
2. Credibility / proof strip
3. About
4. Featured projects
5. Backend systems thinking
6. Skills
7. Development workflow
8. Contact

## 8. Known project candidates (context only)

These are known future project candidates for context only. They are **not
confirmed content**; do not invent details, metrics, or outcomes for them.

- LaraSkills
- Multi-Modal Evidence Review Agent / HackerRank Orchestrate
- TyebLiya
- Assistant Dépenses
- FootTech / Atlas Crowd Shield

## 9. Artifact rules (summary)

The full per-artifact rules live in `openspec/config.yaml` under `rules:`. In
short:

- **proposal:** one at a time, no invented facts, include Non-goals, no
  R3F/GSAP or new packages without approval.
- **specs:** SHALL/MUST requirements, every requirement has a scenario,
  scenarios use exactly `####` with WHEN/THEN, no fake content.
- **design:** justify choices, respect the stack, premium dark editorial
  quality, purposeful animations, include Non-goals and Open Questions.
- **tasks:** small verifiable checkboxes ordered by dependency, no fake content
  or unapproved packages, include verification tasks.

## 10. Next recommended proposal

The next proposal should establish the foundation of the portfolio before any
section is built: design system, layout shell, theming, and the base
one-page structure. Suggested name:

**`portfolio-foundation`**

Do not start this proposal until the current source-of-truth configuration is
approved.
