---
title: UI changes must be checked against SEO and GEO
author: BilalFirtina
date: 2026-12-12
branch: main
id: l-a4dda17e
scope: repo
status: active
src: agent
touches:
  - src/components/SEO.astro
  - src/lib/schema.ts
  - src/pages/index.astro
---

## Decided
- Before shipping a UI/UX change, verify the built site still preserves SEO and GEO: title, meta description, H1, canonical, robots, JSON-LD, llms.txt, sitemap, internal links, and server-rendered copy.
- Treat the check as part of the design work, not a separate afterthought.
## Tried and ruled out
- Reviewing screenshots only: a visual pass missed a duplicate Service @id on the home page and a duplicate theme-color, both of which would have shipped.
## Watch out
- Theme color lives in BaseLayout, not SEO.astro; a second one creates conflicting browser chrome signals.
- Home has two Service entities; they need separate @id values even though both use path "/".
## In the code
- src/components/SEO.astro, src/layouts/BaseLayout.astro, src/lib/schema.ts, src/pages/index.astro, src/pages/llms.txt.ts, src/pages/robots.txt.ts
- Audit the built HTML after npm run build, then run Lighthouse and axe.
