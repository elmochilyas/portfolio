# OpenSpec Workflow — Ilyas El Moch Portfolio

This project is spec-driven via OpenSpec. Work happens **one proposal at a
time**. The source of truth is `openspec/config.yaml`, with long-form guidance
in `docs/portfolio-source-of-truth.md`.

## Process

1. **One proposal at a time.** Never create multiple proposals in parallel.
2. **No implementation before approval.** A proposal must be reviewed and
   approved before any specs, design, tasks, or code are produced.
3. **Artifact order (spec-driven schema):**
   `proposal` → `specs` → `design` → `tasks` → `apply`.
4. **Respect the source of truth.** Every artifact must obey
   `openspec/config.yaml` and `docs/portfolio-source-of-truth.md`.
5. **Content discipline.** Do not invent facts, metrics, clients, employment,
   or seniority. Mark missing facts as `TODO`. The CV is a raw source only.
6. **Stack discipline.** Do not add packages, React Three Fiber, or GSAP
   unless explicitly approved in a proposal.
7. **Verify.** Run lint/typecheck/build tasks where relevant before declaring
   work done.

## Common commands

- List changes: `openspec list`
- List specs: `openspec list --specs`
- Validate everything: `openspec validate --all`
- View artifact instructions: `openspec instructions <artifact>`

## Next recommended proposal

`portfolio-foundation` — do not start until the source-of-truth configuration
is approved.
