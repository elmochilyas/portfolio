# Purpose

Defines performance constraints, asset discipline, package-installation guardrails, and the performance budget framework for the portfolio foundation.

## Requirements

### Requirement: No unapproved packages
The foundation SHALL NOT install any package outside the confirmed stack (Next.js, TypeScript, Tailwind CSS, shadcn/ui with Radix, Lucide / Geist preset). New packages MUST be approved in a separate proposal before installation.

#### Scenario: Unauthorized package is attempted
- **WHEN** a task attempts to install a package outside the confirmed stack
- **THEN** it is rejected and requires an approved proposal first

### Requirement: No React Three Fiber or GSAP
The foundation MUST NOT install React Three Fiber, GSAP, or any 3D/animation library. These require a separate approved proposal.

#### Scenario: R3F or GSAP dependency is detected
- **WHEN** package manifests are inspected
- **THEN** React Three Fiber, GSAP, and related 3D/animation libraries are absent

### Requirement: Asset discipline
Fonts and images SHALL be loaded through Next.js font optimization and image optimization respectively. The foundation MUST NOT ship unoptimized raster assets or render-blocking external web font requests.

#### Scenario: Fonts are optimized
- **WHEN** the foundation loads Geist or other fonts
- **THEN** they are loaded via Next.js font optimization (self-hosted, no render-blocking external request)

#### Scenario: No unoptimized raster assets
- **WHEN** an image is used by the foundation
- **THEN** it is served through Next.js image optimization or as SVG, with no unoptimized large raster shipped

### Requirement: Performance budget targets
The foundation SHALL define a performance budget consistent with premium Vercel-hosted sites: fast first load of the shell, minimal client JS, and no layout shift introduced by the token or shell layer. Exact numeric targets MUST be marked TODO until measured on the deployed shell.

#### Scenario: Budget is defined before sections are built
- **WHEN** the foundation is validated
- **THEN** a performance budget exists for first load, client JS, and CLS, with exact numeric targets marked TODO pending measurement

### Requirement: Bundle discipline
The foundation SHALL keep the client bundle minimal: components are server components by default and only opt into `"use client"` when interactivity requires it. No global client-side scripts SHALL be added beyond what the shell requires.

#### Scenario: Server-first by default
- **WHEN** a foundation component is authored
- **THEN** it is a server component by default and only opts into `"use client"` when interactivity requires it
