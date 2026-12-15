---
title: "GBP and citations must match site facts (hours, years, price)"
author: BilalFirtina
date: 2026-12-15
branch: main
cost: { minutes: 21, tokens: 230460 }
id: l-de58dbf3
scope: repo
status: active
src: agent
touches:
  - public/6142e8dd90bf7795ed356a7bf1872e8d.txt
  - src/lib/schema.ts
  - src/pages/blog/index.astro
  - src/pages/hakkimda.astro
---

## Decided
- GBP (place_id ChIJIX67SEWJKBUR-o-YBAS2qFk) is the source of truth for hours: weekdays 10:00-20:00, weekend 10:00-18:00; site.ts hours and schema openingHours must match it.
- 2026-12-16: removed the secondary "Erişim" (access) hours (09:00-17:00) and the category "Öğrenci Danışma ve Kariyer Ofisi"; deleted the AI-generated "MATH" stock photo. Student photos stay: the user says parent permission exists.
- IndexNow key file is public/6142e8dd90bf7795ed356a7bf1872e8d.txt; after deploy, POST the sitemap URLs to api.indexnow.org and yandex.com/indexnow.
## Watch out
- Superprof has two old Dilber profiles ("4 yıl", 149 TL and 250 TL/saat) that contradict "10 yıl" and the no-price policy; Yandex Maps has a separate 4.3 listing. Off-site citations, not the code, are the main consistency risk.
- GBP edit dialogs live in a cross-origin iframe: file uploads cannot be automated from the browser extension.
