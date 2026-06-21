# Performance budget

The portfolio targets premium, fast-loading quality on Vercel. Exact numeric targets are marked **TODO** until they can be measured on the deployed foundation shell.

## Categories

| Category          | Target (TODO)              | Notes                                                       |
|-------------------|----------------------------|-------------------------------------------------------------|
| First Contentful Paint | TODO pending measurement | Measured on the deployed `/` route with no section content. |
| Largest Contentful Paint | TODO pending measurement | Should be dominated by the font + shell.                    |
| Time to Interactive | TODO pending measurement   | Foundation has minimal client JS.                           |
| Total Blocking Time | TODO pending measurement   | Server-first foundation should be near zero.                |
| Cumulative Layout Shift | TODO pending measurement | Font and shell must produce zero layout shift.              |
| First JS bundle   | TODO pending measurement   | Only Next.js runtime + token/shell CSS.                     |

## Constraints

- No unapproved packages may be installed.
- React Three Fiber, GSAP, and other 3D/animation libraries are forbidden without a separate approved proposal.
- Motion is already present in the confirmed stack but is not used in the foundation.
- Fonts must be loaded via `next/font` (self-hosted, no render-blocking external request).
- Images must use Next.js image optimization or SVG.
- Components are server components by default; `"use client"` only where interactivity requires it.
- No unoptimized raster assets may be shipped.

## Measurement plan

1. Deploy the foundation shell to Vercel.
2. Run Lighthouse / WebPageTest on the `/` route.
3. Fill in the TODO targets above.
4. Future section proposals must keep the page within the adopted budget.
