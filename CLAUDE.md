# CLAUDE.md — AI Agent Instructions for gotovalues-site

## Loop Engineering / Hermes Contract

Before any non-trivial work in this repository, Claude Code / other agents must read and follow the repo-local loop contract:

1. Read `AGENTS.md` if present (tool-neutral source of truth; keep aligned).
2. Read `~/obsidian-vault/agents/GLOBAL.md` for cross-agent conventions, zero-secrets rules, and the Iceberg reading technique.
3. Read `process/context.md`, `process/decisions.md`, and `process/routing.md`.
4. Read the relevant plan in `process/plans/` or create one before making substantial changes.
5. Preserve unrelated dirty files (e.g. untracked or in-progress components) and runtime artifacts.
6. After verified successful work, commit and push to `origin/main` and ship it to production (see "Ship to Main & Production" below). The owner has granted standing approval for this — do not stop to ask.
7. Never commit secrets, `.env*`, tokens, credentials, or runtime state.
8. Never force-push, rewrite `main` history, or merge a PR whose CI is red.
9. After work, update `~/obsidian-vault/projects/gotovalues.md` (the Handoff block) to hand off state to other agents.

---

## Project Overview

`gotovalues.com` is the official website for **gotovalues**, built with:

- **Framework:** Next.js 16 (App Router, `typedRoutes: true`, CSP/HSTS/`308` in `next.config.ts`)
- **UI & Runtime:** React 19, TypeScript (strict mode)
- **Monorepo / Workspaces:** pnpm workspace (`packages/design-tokens`, `packages/ui`)
- **Styling:** Tailwind CSS v4, PostCSS, clsx, Lucide React
- **Email & API:** Resend (`/api/contact`) with Zod validation and rate limiting
- **Observability & Analytics:** Sentry (`@sentry/nextjs`), PostHog (`posthog-js`, `/r9f3c0/*` proxy), GA4 (consent-gated via `src/lib/analytics.ts`; Clarity removed)
- **Testing:** Node test runner (`tsx --test`), Vitest, Storybook 10, Playwright
- **Hosting:** Vercel (Production project `gotovalues`)

---

## Key Conventions & Business Rules

### 1. Language, Tone & Privacy

- **User-Facing Content:** Plain, approachable Polish (PL) understandable for non-technical visitors (businesses and private individuals), while naming concrete tools as clear examples.
- **Code & Technical Identifiers:** English (US) for functions, variables, file names, commits, and technical comments.
- **Brand Casing:** Always lowercase `gotovalues` in body copy and headings (enforced by unit tests).
- **Strict Owner Privacy:** Never expose owner's personal surname, personal LinkedIn URL, or raw phone number in SSR HTML, `<meta>`, JSON-LD, `llms.txt`, or `sitemap.xml` (`OwnerReveal` + `PhoneReveal`; `/polityka-prywatnosci` stays `noindex, nofollow`).

### 2. Offer Pillars & Positioning

- **Four Pillars & Dedicated Service Pages:**
  - `/automatyzacja` — automation, integrations, OCR/AI with human control
  - `/dane-i-analityka` — Excel, Power Query, Power Pivot, Power BI, VBA macros, MS Access, SQL
  - `/aplikacje` — lightweight custom browser apps, internal panels, and clean websites
  - `/wsparcie-it` — remote IT support across Poland + hardware, computers, servers/NAS, Wi-Fi/networks, and backups locally by appointment (Zabrodzie, powiat wyszkowski; no 24/7 emergency SLA)
- **No Public Portfolio (`PF-2`):** `Cavi`, `Akta`, and private deployment cards remain hidden from `/` and `/llms.txt` unless owner explicitly approves re-enabling (and `cavi.gotova.pl/polityka-prywatnosci` is scrubbed first).
- **Operational Honesty:** Zero fabricated claims, no VAT-invoicing claims, and no unverified absolutes (`24h`, `od ręki`, `zawsze`, `bez ukrytych kosztów`).

### 3. Contact Flow

- Contact form route: `/api/contact` (POST) — single form per page (`ContactForm` / `ContactFormLazy`).
- Four visible fields (`name`, `email`, optional `company`, `message`) plus `bot_field` honeypot, validated via Zod schemas in `src/lib/contact.ts`.
- Handle rate limits (429) and missing server credentials (503) gracefully.

---

## Verification & Commands

Run all checks from the repository root:

```bash
# Unit & integration tests (fast, reliable)
npx tsx --test tests/*.test.ts tests/*.test.tsx

# Linting & code standards
pnpm lint

# Production build check
pnpm build

# Component workshop / Storybook
pnpm storybook
```

> [!NOTE]
> If `pnpm test` triggers an interactive prompt regarding workspace node_modules, use `npx tsx --test tests/*.test.ts tests/*.test.tsx` directly for test execution.

---

## Ship to Main & Production (standing approval)

The repository owner has given agents standing approval (2026-09-27) to land work on `main` and release it to production without asking each time:

- **Merge PRs yourself** (`gh pr merge <n> --squash --delete-branch`) once all required checks are green and there are no conflicts — including bot PRs. Never merge a PR with failing checks; fix it or report it.
- **Push verified work directly to `main`** (tests + lint + build green).
- **Release to production** after every change on `main`, then run the smoke check below.
- **Keep the repo tidy** after each task: local tree clean and in sync with `origin/main`; remove worktrees and local branches already in `main` (incl. squash-merged); delete remote branches whose PR is merged/closed or already in `main`; `git fetch --prune`. Never delete `main` or work not yet in `main` — report it instead.

## Vercel Production Deployment

`gotovalues.com` is strictly deployed to **Vercel** (`gotovalues` project).

- The Vercel Git integration deploys every push to `main` to production automatically; confirm the production deployment for the pushed SHA reaches `READY`.
- GitHub Actions only runs CI validation (lint/build/test); CI itself does not deploy.
- If the Git-triggered deploy fails or does not start, deploy manually from a clean `main` checkout with the command below.
- Detailed runbook: [`docs/deployment.md`](docs/deployment.md).
- Vercel API token is stored securely in 1Password: `op://hosty-debianovh/vercel/token`. Never place the token in `.env` or repository files.

### Deploy Command

```bash
VERCEL_TOKEN="$(op read 'op://hosty-debianovh/vercel/token')" \
  npx --yes vercel@latest deploy --prod --yes --token "$VERCEL_TOKEN"
```

### Post-Deploy Verification (Smoke Check)

A simple HTTP 200 is not sufficient. Verify headers, redirects, privacy invariants, and hydrated contact forms:

1. `curl -fsSI https://gotovalues.com/` (check `200`, `content-security-policy`, `strict-transport-security`) and `curl -sI https://www.gotovalues.com/` (`308 → https://gotovalues.com/`).
2. Confirm `/automatyzacja`, `/dane-i-analityka`, `/aplikacje`, `/wsparcie-it`, `/jak-pracuje` return `200`, self-canonical, and zero surname/phone leakage in SSR HTML.
3. Browser check on `/` and service pages: `0` console/page errors, single contact form rendered in `#kontakt`, click-to-reveal `OwnerReveal` / `PhoneReveal` working.

---

## Lean AI Coding Harness Routing

This repository utilizes the multi-agent harness for Claude Code, Codex CLI pool, Antigravity CLI (`agy`), and Hermes coordination:

- **Subscription-backed CLIs:** Prefer these for routine tasks (Claude Code, Codex CLI pool, Antigravity CLI).
  - _Temporary override note:_ If Claude weekly limit is exhausted, prefer Codex CLI pool (`~/.local/bin/codex-pool`) for implementation/reviews, and `agy` for research.
- **Per-Token API Spend:** Use LiteLLM routes (`deepseek-v4-pro`, `deepseek-v4-flash`, `baishan-gpt`) deliberately and only when justified.
- **Antigravity Research Lane:** Use `agy` for deep external research and architecture reviews:
  ```bash
  agy -p "Deep research task: <topic>. Return: 1) executive summary, 2) key findings, 3) tradeoffs, 4) risks/unknowns, 5) sources/links, 6) recommendation, 7) follow-up actions."
  ```

### Harness Roles & Files

- `.claude/agents/`:
  - `architect.md` — system architecture & refactoring plans
  - `code-reviewer.md` — code quality, performance, and accessibility reviews
  - `debugger.md` — issue diagnosis and regression tracing
  - `security-reviewer.md` — secrets detection, input sanitization, and API security
  - `test-writer.md` — unit/integration test coverage
- `.claude/commands/`:
  - `plan.md` — `/plan <arguments>` creates/updates plans in `process/plans/`
  - `review.md` — `/review` performs structured multi-file code review
- `.codex/agents/`:
  - `reviewer.md`, `fixer.md`
- `process/`:
  - `context.md` — durable project context
  - `decisions.md` — architecture decision records
  - `routing.md` — cost and model selection policy
  - `plans/`, `research/`, `reviews/`

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues (via the `gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
