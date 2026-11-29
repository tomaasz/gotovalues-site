# Roadmap: gotovalues-site

## Overview

Milestone v1 (legacy production-focused positioning, archived below) was superseded on 2026-11-27–29 by **Milestone v1.5: Brand-First 4-Pillar Architecture, Privacy & Plain-Polish UX**, which is now fully implemented, verified, and live on `https://gotovalues.com/`.

---

## Completed Milestones

### Milestone v1 (2026-11-25 – 2026-11-27) — Archived / Superseded
- [x] **Phase 1: Homepage positioning and trust** (2/2 plans)
- [x] **Phase 2: Contact conversion** (2/2 plans)
- [x] **Phase 3: Brand and product proof** (2/2 plans)
- [x] **Phase 4: Production acquisition** (2/2 plans; `/dla-produkcji` later retired via `308 → /automatyzacja`)

### Milestone v1.5: 4-Pillar Redesign, Privacy, Plain Polish & UX Polish (2026-11-27 – 2026-11-29) — COMPLETE & LIVE
- [x] **Phase 5: Content audit & offer refocus** (`658f180`, `a865bbf`) — 5-agent audit (`docs/content-audit/00`–`14`), retirement of legacy routes, opening offer to businesses and individuals.
- [x] **Phase 6: Strict owner privacy & single contact funnel** (`7f2baae`, `8cb79af`) — `OwnerReveal` + `PhoneReveal`, `noindex` on `/polityka-prywatnosci`, single contact form on `/`, hardware/servers/NAS/PCs included in IT support.
- [x] **Phase 7: 4-pillar architecture, P0 SEO/security & blog/analytics cleanup** (`5daa30a`, `21f425a`) — 14-point audit (`docs/content-audit/15`–`19`), 4 dedicated service pages (`/automatyzacja`, `/dane-i-analityka` with Power Query/Power Pivot/Power BI/VBA/Access/SQL, `/aplikacje`, `/wsparcie-it`), `www→apex 308`, `/jak-pracuje` `200 OK`, CSP in `next.config.ts`, clean `sitemap.xml`, 15 clean blog posts, PostHog/GA4 conversion events (Clarity removed).
- [x] **Phase 8: Plain-Polish copy, desktop/mobile UX polish & GSD/docs sync** (`71015a1` + current commit) — non-technical copy pass across `/` and service pages, Playwright visual audit fixes (hero H1 scale above the fold, 3-col service grids, table link & revision header spacing, idle-loaded `ContactFormLazy`, dead `TitleBlockForm` removed), full `.planning/` and repo docs sync.

---

## Candidate Next Milestone (v2 — Optional, Awaiting Owner Direction)

- [ ] **Phase 9 (Optional): Content & SEO expansion** — 1–2 plain-Polish articles for the IT support/hardware/backup/NAS and Excel/Power Query/Power BI pillars + authoritative external citations in existing blog posts.
- [ ] **Phase 10 (Optional): External search hygiene** — Google Search Console re-indexing / outdated content removal for old snippets containing personal name; clean `cavi.gotova.pl/polityka-prywatnosci` in separate repo if portfolio links are ever revisited.

## Progress

| Milestone / Phase | Status | Completed |
|-------------------|--------|-----------|
| Milestone v1 (Phases 1–4) | Complete (archived) | 2026-11-27 |
| Phase 5: Content audit & refocus | Complete | 2026-11-27 |
| Phase 6: Owner privacy & single form | Complete | 2026-11-27 |
| Phase 7: 4 pillars, P0 SEO/CSP & Excel/BI | Complete | 2026-11-29 |
| Phase 8: Plain Polish, UX polish & sync | Complete | 2026-11-29 |
