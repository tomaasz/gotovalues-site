# Roadmap: gotovalues-site

## Overview

**Milestone v2.0: SEO, Content Pillars & Local/GEO Growth** expands `gotovalues.com` into an organic acquisition engine across all four pillars — upgrading technical SEO and internal linking first, then filling the two biggest content gaps (Excel/Power BI/VBA/Access/SQL and local IT support/NAS/backups for Zabrodzie & Wyszków), and finishing with AI search (GEO) citations plus Google Search Console / Google Business Profile operational readiness.

---

## Completed Milestones

- [x] **Milestone v1 (Phases 1–4)** — Archived 2026-11-27
- [x] **Milestone v1.5 (Phases 5–9)** — Complete & Archived 2026-11-29 ([full snapshot](milestones/v1.5-ROADMAP.md))

---

## Milestone v2.0: SEO, Content Pillars & Local/GEO Growth

### Phase 10: Technical SEO, Internal Linking & Structured Data
**Goal:** Strengthen crawlability, Google CTR metadata, structured data (`BreadcrumbList`, rich `Service`, `FAQPage`, `BlogPosting`), and bidirectional internal linking between the blog, homepage, and all 4 service pillars.
**Depends on:** None
**Requirements:** SEO-01, SEO-02, SEO-03, SEO-04
**Success Criteria:**
1. Every indexable route has distinct, CTR-focused Polish `<title>`, `meta description`, canonical URL, and verified `og:image`.
2. Every blog post links to its relevant service pillar and 2–3 related articles; every service page links to relevant blog posts; `/blog` allows easy topic/pillar browsing.
3. Valid `BreadcrumbList` and enriched `Service`/`BlogPosting` JSON-LD render on all target routes with zero personal data leaks.
4. `sitemap.xml` carries accurate `lastModified` dates and automated tests enforce all SEO + privacy invariants.

### Phase 11: Content Cluster — Excel, Power Query, Power BI, VBA, Access & SQL
**Goal:** Capture high-intent Polish business search traffic for the `/dane-i-analityka` pillar with 4 plain-Polish, practical blog guides (automatically distributed to Facebook via the active RSS sync).
**Depends on:** Phase 10
**Requirements:** DATA-01, DATA-02, DATA-03, DATA-04
**Success Criteria:**
1. Four new articles published in `src/content/blog.ts`: Power Query/Power Pivot Excel automation, Excel vs Power BI decision guide, VBA/MS Access modernization, and unifying scattered business data.
2. Every article uses approachable plain Polish, concrete realistic scenarios (zero fabricated claims), internal links to `/dane-i-analityka`, and static `1200 × 630` Open Graph cards.
3. All four articles appear in `sitemap.xml` and `/feed.xml` and pass unit tests, ESLint, and Next.js build.

### Phase 12: Local SEO & Content Cluster — IT Support, Hardware, NAS & Backups
**Goal:** Capture local search demand in Zabrodzie, Wyszków, and powiat wyszkowski plus nationwide remote IT queries through dedicated local landing coverage and 4 practical IT/hardware/backup/email articles.
**Depends on:** Phase 10
**Requirements:** LOC-01, LOC-02, LOC-03, LOC-04
**Success Criteria:**
1. Dedicated local landing route(s) for Wyszków / Zabrodzie / powiat wyszkowski live, linked cleanly from `/wsparcie-it` and `sitemap.xml`, respecting strict privacy (no home street address, surname, raw phone, or 24/7 SLA).
2. Three new plain-Polish blog guides published (3-2-1 backup & NAS, speeding up slow PCs & Wi-Fi, business domain email SPF/DKIM/DMARC) with static OG cards and internal links to `/wsparcie-it`.
3. Visual desktop + mobile inspection confirms clean "The Working Drawing" typography and layout across all new routes.

### Phase 13: AI Search (GEO), Authoritative Citations & Google Launch Pack
**Goal:** Maximize citations in ChatGPT, Perplexity, and Google AI Overviews and deliver an actionable Google Search Console + Google Business Profile launch checklist, followed by full production verification.
**Depends on:** Phase 11, Phase 12
**Requirements:** GEO-01, GEO-02, GEO-03, GEO-04
**Success Criteria:**
1. Key articles include concise answer-first summaries and verified authoritative external citations (official vendor/CERT Polska/RFC docs — zero fabricated URLs).
2. `llms.txt`, `ai.txt`, and `/ai/*.json` reflect all v2.0 content clusters and local coverage while passing strict privacy tests.
3. `docs/seo-launch-pack.md` provides clear step-by-step instructions for Google Search Console indexing/cleanup and privacy-safe Google Business Profile setup.
4. Full test suite, ESLint, production build, and live smoke checks on `https://gotovalues.com/` pass 100%.

---

## Progress

| Phase | Milestone | Plans Complete | Status | Completed |
|---|---|---|---|---|
| 10. Technical SEO, Internal Linking & Structured Data | v2.0 | 0/? | Not started | — |
| 11. Content Cluster — Excel, Power BI, VBA & SQL | v2.0 | 0/? | Not started | — |
| 12. Local SEO & IT/NAS/Backup Content Cluster | v2.0 | 0/? | Not started | — |
| 13. AI Search (GEO), Citations & Google Launch Pack | v2.0 | 0/? | Not started | — |
