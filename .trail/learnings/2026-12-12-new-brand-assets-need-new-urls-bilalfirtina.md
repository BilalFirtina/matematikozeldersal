---
title: New brand assets need new URLs to beat caches
author: BilalFirtina
date: 2026-12-12
branch: main
id: l-a0d7f9f4
scope: repo
status: active
src: agent
touches:
  - README.md
  - public/_headers
  - public/images/README.md
  - public/site.webmanifest
  - src/components/Footer.astro
  - src/components/Header.astro
  - src/components/SEO.astro
  - src/data/site.ts
  - src/layouts/BaseLayout.astro
  - src/lib/schema.ts
---

## Decided
- Header and footer use a cropped DF emblem from the supplied q1ho image; tab/PWA icons use a tighter crop of the same logo; the social card uses the supplied MATHEMATICS image at /og-matematik.jpg (1200x630 JPEG).
- Give the new OG image a new URL instead of overwriting /og-default.png, so WhatsApp, Facebook and LinkedIn fetch the new card instead of showing a cached old one.
## Tried and ruled out
- Reusing /og-default.png: social crawlers cache by URL, so old shares would keep the old card.
- Putting the full logo with the "DILBER FIRTINA" wordmark into the 40px header mark: the name is unreadable at that size; use the DF emblem and keep the adjacent brand text.
## Watch out
- Favicon/PWA files are regenerated from the source with sharp; keep favicon.ico, favicon-32/48, apple-touch-icon, icon-192/512 and logo-mark.png in sync.
- The header logo is decorative (alt="" + aria-hidden) because the link already contains the brand text; the Organization schema carries the logo URL.
- After deploy, social platforms may still need a manual re-scrape (Facebook Sharing Debugger / LinkedIn Post Inspector).
## In the code
- src/data/site.ts (logo, defaultOgImage), src/components/Header.astro, Footer.astro, src/layouts/BaseLayout.astro, src/components/SEO.astro, src/lib/schema.ts, public/site.webmanifest, public/_headers
