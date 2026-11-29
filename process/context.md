# process/context.md — Durable Project Context for AI Agents

> **Contract:** Agents should consult this file before starting complex tasks to maintain accurate mental models of the project.
> Last updated: 2026-11-29

---

## 1. System Overview & Core Purpose

`gotovalues.com` is the brand-first web presence for **gotovalues**, aimed at Polish businesses (JDG, MŚP) and private individuals — written in plain, approachable Polish for both non-technical and technical visitors across four pillars:

1. **Automatyzacja i integracje** (`/automatyzacja`) — connecting email, Excel, and business apps, document workflows, OCR/AI with human control.
2. **Dane i analityka** (`/dane-i-analityka`) — Excel (Power Query, Power Pivot, VBA macros), Power BI, MS Access, and SQL databases/reports.
3. **Aplikacje i oprogramowanie** (`/aplikacje`) — lightweight browser apps, internal panels, and clean business websites.
4. **Infrastruktura i wsparcie IT** (`/wsparcie-it`) — remote IT support across Poland + hardware, computers, servers/NAS, Wi-Fi/networks, domain email, and automated backups locally by appointment (Zabrodzie, powiat wyszkowski; no 24/7 emergency SLA).

Primary conversion funnel: single contact form per page (`ContactForm` / `ContactFormLazy` → `/api/contact` via Resend), plus click-to-reveal `PhoneReveal` and `OwnerReveal` (zero raw phone digits, personal surname, or personal LinkedIn URL in SSR HTML, `<meta>`, JSON-LD, `llms.txt`, or `sitemap.xml`). Public product/implementation examples (`Cavi`, `Akta`) remain intentionally omitted per owner decision (`PF-2`).

---

## 2. Technical Stack

| Layer                   | Technology              | Details                                                           |
| ----------------------- | ----------------------- | ----------------------------------------------------------------- |
| **Framework**           | Next.js 16              | App Router, `typedRoutes: true`, CSP/HSTS/`308` in `next.config.ts` |
| **UI Library**          | React 19                | Server Components default, Client Components at leaves            |
| **Language**            | TypeScript (strict)     | Zod validation schemas (`src/lib/contact.ts`)                     |
| **Styling**             | Tailwind CSS v4         | "The Working Drawing" (ISO 128 light paper/ink/sage, `DESIGN.md`) |
| **Component Workspace** | Hermes UI               | `packages/design-tokens`, `packages/ui`                           |
| **Email & Delivery**    | Resend                  | Contact form submission at `/api/contact`                         |
| **Observability**       | Sentry                  | Client/server error tracking                                      |
| **Analytics**           | PostHog, GA4            | Consent-gated (`src/lib/analytics.ts`, PostHog `/r9f3c0/*` proxy); Clarity removed |
| **Testing**             | Node Test Runner        | `npx tsx --test tests/*.test.ts tests/*.test.tsx`                 |
| **CI / Hosting**        | GitHub Actions / Vercel | Vercel Git integration on `main` / manual 1Password fallback      |

---

## 3. Directory Layout

```text
src/
├── app/                              # Next.js App Router
│   ├── api/contact/route.ts          # Contact form endpoint (Resend + rate limit)
│   ├── automatyzacja/                # Service landing: automation & integrations
│   ├── dane-i-analityka/             # Service landing: Excel, Power Query/Pivot/BI, VBA, Access, SQL
│   ├── aplikacje/                    # Service landing: custom web apps & websites
│   ├── wsparcie-it/                  # Service landing: IT support, hardware, NAS, networks, backups
│   ├── jak-pracuje/                  # Direct 200 OK working-model page (self-canonical)
│   ├── blog/                         # Blog (`/blog` + `/blog/[slug]`, 15 active posts + static `opengraph-image.tsx`)
│   ├── feed.xml/                     # MRSS-enhanced RSS feed (`enclosure` + `media:content` + categories)
│   ├── polityka-prywatnosci/         # Plain-Polish privacy policy (`noindex, nofollow`)
│   ├── ai/, ai.txt/, llms.txt/       # AI crawler endpoints
│   ├── layout.tsx                    # Root layout (fonts, metadata, Schema.org)
│   ├── page.tsx                      # Homepage ("The Working Drawing")
│   ├── globals.css, home.css         # Styles
│   └── robots.ts, sitemap.ts         # Dynamic SEO handlers (22 active HTML URLs)
├── assets/fonts/                     # Local Archivo & JetBrains Mono TTFs for static OG image generation
├── components/                       # React components (`home/`, `service-landing`, `contact-form`, `blog-share-bar`, `owner-reveal`, `phone-reveal`)
├── content/                          # `site.ts`, `faq.ts`, `blog.ts`
└── lib/                              # Validation, analytics (`trackEvent`), `og-image.tsx`, logging, MCP catalog
brand/social/facebook/                # FB cover/avatars, GitHub Radar catalog (20 repos), card renderers, local group posts, n8n template
scripts/                              # `sync-blog-to-facebook.mjs` (hourly cron) & `publish-github-radar.mjs` (Tue/Fri 10:00 cron)
packages/
├── design-tokens/                    # Hermes design tokens
└── ui/                               # Hermes shared UI components
tests/                                # Test suite (`tsx --test`)
docs/                                 # Runbooks (`deployment.md`, `facebook-integration.md`) & `content-audit/` (`00`–`19`)
process/                              # Agent durable context, decisions, routing, plans
.planning/                            # GSD project state, archived milestones (`milestones/v1.5-ROADMAP.md`), roadmap, and intel
```

Permanent `308` redirects in `next.config.ts`:
- `www.gotovalues.com/*` → `https://gotovalues.com/*`
- `/vs-freelancer-automatyzator` → `/jak-pracuje`
- `/supportflow`, `/triageflow`, `/dla-produkcji`, `/dla-logistyki` → `/automatyzacja`
- `/kalkulator-roi` → `/dane-i-analityka`
- `/produkty`, `/support-ai` → `/`
- 2 merged legacy blog slugs → canonical blog posts

---

## 4. Key Project Invariants & Conventions

1. **Brand Identity:** Always lowercase `gotovalues` in active Polish copy and headings.
2. **Strict Owner Privacy:** Never output owner's surname, personal LinkedIn URL, or raw phone number in SSR HTML, `<meta>`, JSON-LD, `llms.txt`, or `sitemap.xml` (enforced by `tests/owner-reveal.test.tsx` and `tests/phone-reveal.test.tsx`). Keep `/polityka-prywatnosci` at `noindex, nofollow`.
3. **Language Separation:** User-facing copy is plain, non-technical Polish (with real tool names as clear examples); code, architecture docs, variable names, and commit messages are English.
4. **Operational Honesty:** Remote across Poland + local hardware/installation support by appointment (Zabrodzie, powiat wyszkowski). No 24/7 emergency SLA, no VAT-invoicing claims, no unverified absolutes (`24h`, `od ręki`, `zawsze`, `bez ukrytych kosztów`), no fabricated case studies.
5. **No Public Implementation Examples (`PF-2`):** `Cavi` and `Akta` remain hidden from `/` and `/llms.txt` unless owner explicitly reverses this decision (and external `cavi.gotova.pl/polityka-prywatnosci` is scrubbed of personal data first).
6. **No Direct Secrets:** Credentials (`RESEND_API_KEY`, Vercel tokens) live only in runtime env / 1Password (`op://hosty-debianovh/vercel/token`).
