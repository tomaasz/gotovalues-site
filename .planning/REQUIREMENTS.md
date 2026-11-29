# Requirements: gotovalues-site — Milestone v2.0

**Defined:** 2026-11-29  
**Milestone:** v2.0 — SEO, Content Pillars & Local/GEO Growth  
**Core Value:** Both technical and non-technical visitors (businesses and private individuals) discover `gotovalues` organically in Google and AI search, immediately understand how `gotovalues` solves their problem, and convert through a single low-friction contact path — with zero owner-privacy leaks.

---

## v2.0 Requirements

### Technical SEO, Internal Linking & Structured Data (Phase 10)

- [x] **SEO-01**: Audit and refine `<title>`, `meta description`, and Open Graph metadata across `/`, all 4 service pages, `/jak-pracuje`, `/blog`, and `/blog/[slug]` for high Google CTR, accurate Polish search intent, and zero truncation/duplication.
- [x] **SEO-02**: Build systematic bidirectional internal linking across the site: each blog post links clearly to its matching service pillar(s) and related articles; each service landing page surfaces curated related blog posts; `/blog` provides pillar/topic filtering or clear pillar grouping.
- [x] **SEO-03**: Add complete, valid JSON-LD structured data: `BreadcrumbList` on all subpages and blog posts, rich `Service` schema per service pillar (with `areaServed` and `offers`/`serviceType` without fabricated pricing or personal data), and `FAQPage` / enhanced `BlogPosting` (`dateModified`, `wordCount`, `articleSection`, `image`).
- [x] **SEO-04**: Verify crawlability, canonical tags, `sitemap.xml` completeness (`lastModified` per post/route), Core Web Vitals / static generation, and automated tests guarding SEO + privacy invariants.

### Content Cluster: Excel, Power Query, Power BI, VBA, Access & SQL (Phase 11)

- [x] **DATA-01**: Publish a plain-Polish pillar guide on automating repetitive Excel reporting with Power Query & Power Pivot (targeting JDG/MŚP queries, concrete before/after workflow steps without fabricated client stats).
- [x] **DATA-02**: Publish a practical decision guide: *Excel vs Power BI vs dedykowany panel* — when to keep Excel, when Power BI pays off, and what real costs/maintenance look like.
- [x] **DATA-03**: Publish a guide on modernizing legacy VBA macros and MS Access databases safely (when to repair/stabilize vs migrate to SQL/web app).
- [x] **DATA-04**: Publish a practical guide on unifying scattered business data (sales, inventory, invoices, CSV/Excel exports) into one reliable reporting source — all Phase 11 posts linked to `/dane-i-analityka`, included in `sitemap.xml` & `/feed.xml` (auto-published to Facebook), with static `opengraph-image` cards verified.

### Local SEO & Content Cluster: IT Support, Hardware, NAS & Backups (Phase 12)

- [x] **LOC-01**: Create dedicated local SEO landing coverage for Zabrodzie, Wyszków, and powiat wyszkowski (e.g. `/wsparcie-it/wyszkow-zabrodzie` or focused local route(s) cleanly integrated into `/wsparcie-it` and `sitemap.xml`) targeting concrete local queries (komputery, wsparcie IT, serwery NAS, Wi-Fi, kopie zapasowe po umówieniu — zero private street address, surname, raw phone, or 24/7 SLA).
- [x] **LOC-02**: Publish a plain-Polish guide on the 3-2-1 backup rule and NAS servers (e.g. Synology / home & small-office file server) for protecting family photos and company documents.
- [x] **LOC-03**: Publish a practical guide on diagnosing and speeding up slow computers/laptops and fixing weak Wi-Fi in homes and small offices (before buying new equipment).
- [x] **LOC-04**: Publish a practical guide on business email in your own domain (SPF, DKIM, DMARC, migration, avoiding spam) — all Phase 12 posts linked to `/wsparcie-it`, included in `sitemap.xml`, `/feed.xml`, and verified visually + with unit tests.

### AI Search (GEO), Authoritative Citations & Google Launch Pack (Phase 13)

- [x] **GEO-01**: Add concise answer-first summary blocks (*„W skrócie / Odpowiedź w 30 sekund”*) and verified authoritative external citations (official Microsoft/Power Query/Power BI docs, CERT Polska / NASK, RFC/SPF/DMARC, official open-source docs — zero invented references) across key service and blog pages.
- [x] **GEO-02**: Refresh `llms.txt`, `ai.txt`, and `/ai/*.json` endpoints (`summary.json`, `service.json`, `faq.json`) to include the new Phase 11–12 content clusters, local service area scope, and clean entity facts with strict privacy tests.
- [x] **GEO-03**: Produce a concise, step-by-step operational pack in `docs/seo-launch-pack.md` for Google Search Console (sitemap submission, URL re-indexing, outdated-content removal for legacy surname snippets) and Google Business Profile (Service Area Business setup for Zabrodzie / powiat wyszkowski without exposing private home street address or surname).
- [x] **GEO-04**: Run end-to-end SEO, privacy, accessibility, Lighthouse/Playwright, and production smoke verification across all new and updated routes, then ship cleanly to `main`.

---

## Out of Scope (v2.0)

| Item | Reason |
|------|--------|
| Paid ads (Google Ads / Meta Ads) | Milestone v2.0 is strictly organic SEO + GEO |
| Public portfolio links (`Cavi` / `Akta`) | Hidden per owner decision `PF-2` until external privacy policy is cleaned |
| Exposing personal surname, raw phone, or home street address | Standing strict privacy invariant across HTML, meta, JSON-LD, sitemap, and GBP |
| Fabricated case studies, testimonials, or unverified metrics | Standing honesty & anti-hallucination invariant |
| 24/7 emergency IT SLA or VAT-invoicing claims | Must stay accurate to actual planned working model |

---

## Traceability

| Requirement | Phase | Status |
|---|---|---|
| SEO-01, SEO-02, SEO-03, SEO-04 | Phase 10 | Pending |
| DATA-01, DATA-02, DATA-03, DATA-04 | Phase 11 | Pending |
| LOC-01, LOC-02, LOC-03, LOC-04 | Phase 12 | Pending |
| GEO-01, GEO-02, GEO-03, GEO-04 | Phase 13 | Pending |

**Coverage:** 16/16 v2.0 requirements mapped across 4 phases (100%).
