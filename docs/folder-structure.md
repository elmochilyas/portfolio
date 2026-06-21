# Project folder conventions

These conventions keep the portfolio foundation stable. Later section proposals should extend this structure instead of reorganizing it.

```
ilyas-portfolio/
├── app/                 # Next.js App Router routes and root layout
│   ├── layout.tsx       # Global shell, fonts, metadata
│   ├── page.tsx         # One-page route skeleton (placeholders only)
│   └── favicon.ico      # Site icon
├── components/          # Shared React components
│   ├── ui/              # shadcn/ui + Radix primitives
│   └── sections/        # Reserved for future section components
├── content/             # Reserved for controlled content packets
├── docs/                # Project source-of-truth and workflow docs
├── lib/                 # Utilities (cn helper, etc.)
├── node_modules/        # Dependencies — no unapproved packages
├── openspec/            # OpenSpec changes and config
├── public/              # Static assets
├── scripts/             # Local verification scripts
├── styles/              # Global CSS and design tokens
│   └── globals.css      # Tailwind entry + CSS custom properties
├── tokens/              # Token documentation and helpers
├── next.config.ts       # Next.js configuration
├── package.json         # Confirmed stack only
├── postcss.config.mjs   # Tailwind PostCSS plugin
└── tsconfig.json        # Path aliases (`@/*`)
```

## Rules

- **Add, don't reorganize.** New sections go in `components/sections/` and are wired into `app/page.tsx`. Do not move the existing folders.
- **Content stays in `content/`.** Approved content packets live here and are imported by section components. No CV-derived copy is hardcoded in UI files.
- **Tokens live in `styles/globals.css`.** `components.json` points to this file. Any color, spacing, radius, or elevation change starts there.
- **Utilities live in `lib/`.** Shared helpers and type-safe data utilities go here.
- **Scripts are local and dependency-free.** Anything in `scripts/` uses only Node.js built-ins.
- **No unapproved packages.** Anything added to `package.json` requires an approved proposal.

## Anti-template guardrails

- No neon overload, random particles, childish hover shakes, or fake "AI portfolio" visuals.
- No unmodified generic SaaS template layouts.
- Backend/system motifs are allowed only when they communicate real meaning.
- Mobile is designed first, not compressed desktop.
