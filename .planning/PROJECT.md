# gotovalues-site

## What This Is

`gotovalues-site` is the public website for **gotovalues** (`https://gotovalues.com/`), offering plain-Polish, practical technology help for both Polish businesses (JDG / MŚP) and private individuals across four pillars:

1. **Automatyzacja i integracje** (`/automatyzacja`) — connecting email, Excel, and tools, document workflows, OCR/AI with human review.
2. **Dane i analityka** (`/dane-i-analityka`) — Excel, Power Query, Power Pivot, Power BI, VBA macros, MS Access, and SQL databases/reports.
3. **Aplikacje i oprogramowanie** (`/aplikacje`) — lightweight custom web apps, internal panels, and clean business websites.
4. **Infrastruktura i wsparcie IT** (`/wsparcie-it`) — remote IT support across Poland plus hardware, computers, servers/NAS, Wi-Fi/networks, and backups locally by appointment (Zabrodzie, powiat wyszkowski).

## Core Value

Both technical and non-technical visitors (businesses and individuals) can immediately understand how `gotovalues` solves everyday spreadsheet, process, software, or IT/hardware problems and send a low-friction inquiry through a single contact path.

## Current Milestone: v2.0 SEO, Content Pillars & Local/GEO Growth

**Goal:** Increase qualified organic traffic from Google (nationwide Polish B2B + local Zabrodzie / Wyszków / powiat wyszkowski) and visibility in AI search engines (ChatGPT, Perplexity, Google AI Overviews) across all four pillars while strictly upholding owner privacy and plain-Polish honesty.

**Target features:**
- Technical SEO audit & upgrades: CTR-optimized titles/meta, structured internal linking (`/` ↔ 4 pillars ↔ blog), `BreadcrumbList` and expanded `Service` / `FAQPage` / `BlogPosting` JSON-LD, sitemap & performance polish.
- Excel / Power Query / Power Pivot / Power BI / VBA / MS Access / SQL content cluster (3–4 plain-Polish, high-intent blog articles — auto-distributed to Facebook via active RSS sync).
- Local SEO & IT/NAS/backup content cluster for Zabrodzie, Wyszków, and powiat wyszkowski (dedicated local landing(s)/sections + 3–4 practical articles for businesses and private individuals).
- AI Search (GEO) optimization (authoritative citations, concise answer-first summaries, refreshed `llms.txt` & `/ai/*`) plus an operational launch checklist for Google Search Console & Google Business Profile.

## Business Context

- **Audience:** Polish small businesses, JDG, MŚP, and private individuals (remote across Poland; local hardware/installations by appointment in Zabrodzie / powiat wyszkowski).
- **Working model:** Planned work in small, clear stages with upfront scope and pricing. No 24/7 emergency SLA, no guaranteed unscheduled on-site dispatch, and no VAT-invoicing claims until business registration.
- **Success metric:** Visitors discover relevant service/blog pages through Google or AI search and submit a concrete inquiry via `/api/contact` or reveal contact details via `PhoneReveal` / `OwnerReveal` (tracked via PostHog + GA4 consent-gated events).

## Requirements

### Validated (Shipped to Production in v1 / v1.5)

- [x] **4-pillar architecture & dedicated service landings:** `/automatyzacja`, `/dane-i-analityka` (including Power Query, Power Pivot, Power BI, VBA, MS Access, SQL), `/aplikacje`, `/wsparcie-it`.
- [x] **Plain-Polish, non-technical communication:** approachable homepage (`/`), service pages, interactive `ProcessDrawing`, FAQ, and cookie/privacy copy for both businesses and private individuals.
- [x] **Single contact funnel:** one contact form on `/` (`ContactSheet` `#kontakt`) and one per service page, with stable 4-field `/api/contact` payload (`name`, `email`, `company`, `message` + `bot_field`).
- [x] **Strict owner privacy & brand-first positioning:** lowercase `gotovalues` brand promoted everywhere; personal identity/LinkedIn (`OwnerReveal`) and phone (`PhoneReveal`) stay behind client click-to-reveal (zero exposure in SSR HTML, `<meta>`, JSON-LD, `llms.txt`, `sitemap.xml`, `feed.xml`); `/polityka-prywatnosci` set to `noindex, nofollow`.
- [x] **SEO, redirect, security, and analytics hygiene:** `www` → apex `308`, `/jak-pracuje` direct `200 OK` (self-canonical), retired legacy routes `308` to matching service pillars, CSP + HSTS + security headers in `next.config.ts`, clean 22-URL `sitemap.xml`, 15 clean blog posts, PostHog + GA4 conversion events (Clarity removed).
- [x] **Desktop & mobile visual polish:** balanced service-page hero typography above the fold, 3-column `Przebieg` and `Inne usługi` grids, clean table link wrapping and revision header spacing, idle-hydrated `ContactFormLazy`, dead `TitleBlockForm` removed.
- [x] **Blog ↔ Facebook integration & organic GitHub Radar distribution:** refreshed `public/images/og.png` + static per-post `opengraph-image.tsx` cards (`1200 × 630`), MRSS-enhanced `/feed.xml`, cookie-free `BlogShareBar` + Facebook/RSS links in `/blog` and footer, live Meta Graph API v22.0 profile makeover on `facebook.com/gotovalues`, hourly RSS-to-Facebook sync (`scripts/sync-blog-to-facebook.mjs`), and twice-weekly **GitHub Radar** open-source series (`scripts/publish-github-radar.mjs`, 20 curated projects, link in 1st comment) plus 3 local group posts.

### Active (Milestone v2.0)

- [ ] See `.planning/REQUIREMENTS.md` (`SEO-01..04`, `DATA-01..04`, `LOC-01..04`, `GEO-01..04`).

### Out of Scope / Standing Constraints

- **No public portfolio (`PF-2`):** `Cavi`, `Akta`, and private deployment cards remain hidden from `/` and `/llms.txt` unless owner explicitly approves re-enabling (and `cavi.gotova.pl/polityka-prywatnosci` is scrubbed of personal data first).
- **Zero fabricated claims:** no invented clients, testimonials, metrics, or unverified absolutes (`24h`, `od ręki`, `zawsze`, `bez ukrytych kosztów`).
- **No 24/7 emergency IT SLA** and no unverified VAT-invoicing claims.
- **No Meta tracking pixels / third-party social cookies** on `gotovalues.com`.

## Context

- Stack: Next.js 16 App Router (`typedRoutes: true`), React 19, TypeScript strict, Tailwind CSS v4 ("The Working Drawing" ISO 128 visual world in `DESIGN.md`), `@hermes/design-tokens`, `@hermes/ui`, Resend (`/api/contact`), Zod, Sentry, PostHog + GA4 (consent-gated), Vercel production hosting.
- Content sources of truth: `src/content/site.ts`, `src/content/faq.ts`, `src/content/blog.ts`.
- Audit archive: `docs/content-audit/00`–`19` plus `.planning/intel/content-audit-2026-11-27.md` and `.planning/intel/redesign-audit-2026-11-27.md`.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| 4-pillar offer + 4 dedicated service pages (`/automatyzacja`, `/dane-i-analityka`, `/aplikacje`, `/wsparcie-it`) | Clear separation for businesses and private individuals + clean SEO intent | ✓ Shipped & live |
| Brand-first `gotovalues` + click-to-reveal `OwnerReveal` & `PhoneReveal` | Keep owner's personal data out of search engines while preserving transparent contact on click | ✓ Shipped & verified live |
| Hide public portfolio (`PF-2`: no `Cavi`/`Akta` links) | Owner decision + personal data present on external `cavi.gotova.pl/polityka-prywatnosci` | ✓ Enforced by tests |
| Single contact form on `/` (`ContactSheet`), remove `TitleBlockForm` | Eliminates form duplication and visual clutter in first viewport | ✓ Shipped & cleaned |
| Plain-Polish copy + Excel/Power Query/Power Pivot/Power BI/VBA/Access coverage | Speaks clearly to non-technical visitors while naming concrete tools buyers search for | ✓ Shipped & live |
| Cookie-free Facebook integration + automated RSS sync & GitHub Radar (`cron` on `debianovh`) | Builds organic reach with bespoke technical-drawing cards and links in 1st comment without Meta tracking cookies or repo secrets | ✓ Shipped & live |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `$gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `$gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-11-29 after starting Milestone v2.0 (SEO, Content Pillars & Local/GEO Growth).*
