# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Polish small businesses, JDG, SMEs (MŚP), and private individuals — including non-technical visitors — who want to cut repetitive manual work between email and spreadsheets, automate Excel/Power BI/Access reports, build a lightweight custom web app, or get planned help with computers, servers/NAS, Wi-Fi, email, and backups.

Secondary: visitors reading the blog (`/blog`) or working-model page (`/jak-pracuje`) and AI assistants reading `/llms.txt` and `/ai.txt`.

## Product Purpose

`gotovalues` (`https://gotovalues.com/`) communicates a plain-Polish, four-pillar technology offer, separates business and individual/IT paths clearly, explains the diagnosis-first working model, and converts visitors through a single contact form per page (`/api/contact` via Resend) plus click-to-reveal contact controls (`PhoneReveal`, `OwnerReveal`).

Active public routes: `/`, `/automatyzacja`, `/dane-i-analityka`, `/aplikacje`, `/wsparcie-it`, `/jak-pracuje`, `/blog`, `/blog/[slug]`, `/polityka-prywatnosci` (`noindex, nofollow`), plus technical/AI routes (`/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/ai.txt`, `/ai/*`, `/feed.xml`). Legacy routes (`/supportflow`, `/triageflow`, `/dla-produkcji`, `/dla-logistyki` → `/automatyzacja`; `/kalkulator-roi` → `/dane-i-analityka`; `/vs-freelancer-automatyzator` → `/jak-pracuje`; `/produkty`, `/support-ai` → `/`) permanently redirect (`308`).

## Positioning

Independent practitioner speaking in the first person singular (`ja`) under the lowercase `gotovalues` brand, working remotely across Poland and locally by appointment (Zabrodzie, powiat wyszkowski):

1. **Automatyzacja i integracje** (`/automatyzacja`) — connecting email, Excel, and tools, organizing document/order/ticket workflows, OCR/AI document extraction with human review.
2. **Dane i analityka** (`/dane-i-analityka`) — Excel (Power Query, Power Pivot, VBA macros), Power BI, MS Access, and SQL databases/reports that refresh with one click.
3. **Aplikacje i oprogramowanie** (`/aplikacje`) — lightweight custom browser tools, internal panels, search/data apps, and clean business websites.
4. **Infrastruktura i wsparcie IT** (`/wsparcie-it`) — remote IT support across Poland plus hardware, computers, servers/NAS, Wi-Fi/networks, domain email, and automated backups locally by appointment.

Hard operational & privacy boundaries: **planned work by appointment (no 24/7 emergency SLA, no guaranteed unscheduled dispatch), no VAT-invoicing claims, no unverified absolutes (`24h`, `od ręki`, `zawsze`, `bez ukrytych kosztów`), and zero personal surname/LinkedIn/phone exposure in SSR HTML, `<meta>`, JSON-LD, `llms.txt`, or `sitemap.xml`.**

## Brand Commitments

- Name always lowercase: `gotovalues`, including headings.
- Logo "Trasa do wartości" (route to value): geometric single-line "g" ending in a sage stop-dot (`#2A2623` ink, `#4E8B76` sage, `#FAF8F5` paper).
- Voice: direct, warm, concrete, first person singular, plain Polish approachable for non-technical readers while keeping real tool names as clear examples.
- **No public product/implementation examples on the website** (owner decision `PF-2`, 2026-11-27): `Cavi`, `Akta`, and private deployments are not publicly displayed on `/` or `/llms.txt`.
- **Zero fabrication:** never invent client case studies, metrics, testimonials, certifications, or real-client claims. Model/calculation articles on the blog must be explicitly labeled as illustrative scenarios.
- **Privacy-by-default contact:** `OwnerReveal` and `PhoneReveal` keep personal identity/LinkedIn and phone digits strictly behind client click interaction.

## Capabilities and Constraints

- Stack: Next.js 16 App Router (`typedRoutes: true`), React 19, TypeScript strict, Tailwind CSS v4, shared `@hermes/design-tokens` and `@hermes/ui`, Vercel hosting.
- Content sources of truth: `src/content/site.ts`, `src/content/faq.ts`, `src/content/blog.ts`.
- Visual contract: `DESIGN.md` ("The Working Drawing" — ISO 128 technical drawing aesthetic).
- Security & SEO: CSP, HSTS, `X-Frame-Options`, `Permissions-Policy`, and `www → apex 308` configured in `next.config.ts`.
- Analytics: PostHog (via `/r9f3c0/*` proxy) + GA4 consent-gated via `src/lib/analytics.ts` (Microsoft Clarity removed).
