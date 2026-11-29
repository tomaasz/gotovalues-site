---
gsd_state_version: "1.0"
current_phase: 09
current_phase_name: Blog ↔ Facebook integration, dynamic OG cards & GitHub Radar automation
current_plan: 1
status: complete
stopped_at: Archived Milestone v1.5 (Phases 5–9) cleanly and prepared ready state for optional Milestone v2
last_updated: "2026-11-29T22:07:00.000Z"
last_activity: 2026-11-29
last_activity_desc: Archived Milestone v1.5 including Facebook integration, dynamic OG cards, RSS sync, and GitHub Radar twice-weekly publisher
state_head: main
progress:
  total_phases: 9
  completed_phases: 9
  total_plans: 13
  completed_plans: 13
  percent: 100
---

# Project State

## Project Reference

See: `.planning/PROJECT.md` (updated 2026-11-29) and `.planning/milestones/v1.5-ROADMAP.md` (archived 2026-11-29).

**Core value:** Both technical and non-technical visitors (businesses and private individuals) quickly understand `gotovalues`'s 4 pillars and can reach out through a single low-friction contact path.
**Current focus:** Milestone v1.5 archived and live on `https://gotovalues.com/` + `https://www.facebook.com/gotovalues` — ready to start optional Milestone v2 whenever the owner decides.

## Current Position

Phase: 09 of 09 (Blog ↔ Facebook integration, dynamic OG cards & GitHub Radar automation) — COMPLETE & ARCHIVED
Status: Milestone v1.5 archived (100%); awaiting owner direction for Milestone v2
Last activity: 2026-11-29 — Archived Milestone v1.5 with full Facebook integration & GitHub Radar automation

Progress: [██████████] 100%

## Accumulated Context

### Key Active Decisions & Invariants

- **Brand & privacy:** Always lowercase `gotovalues`. Never expose owner's personal surname, personal LinkedIn URL, or raw phone number in SSR HTML, `<meta>`, JSON-LD, `llms.txt`, `sitemap.xml`, `feed.xml`, or Facebook copy (`OwnerReveal` + `PhoneReveal` + `/polityka-prywatnosci` `noindex, nofollow`).
- **4-pillar architecture:** `/automatyzacja`, `/dane-i-analityka` (Excel, Power Query, Power Pivot, Power BI, VBA, MS Access, SQL), `/aplikacje`, `/wsparcie-it` (remote across Poland + hardware/servers/NAS/Wi-Fi locally by appointment in Zabrodzie / powiat wyszkowski; no 24/7 SLA).
- **Audience & voice:** Businesses (JDG/MŚP) and private individuals, written in plain, approachable Polish without unnecessary technical jargon.
- **No public portfolio (`PF-2`):** `Cavi`, `Akta`, and private deployment cards remain hidden from `/` and `/llms.txt` (`cavi.gotova.pl/polityka-prywatnosci` still exposes personal data externally).
- **Single contact form:** One contact form on `/` (`ContactSheet` `#kontakt`) and one per service page; unused `TitleBlockForm` removed.
- **SEO, security & analytics:** `www → apex 308`, `/jak-pracuje` direct `200 OK`, CSP + HSTS in `next.config.ts`, clean 22-URL `sitemap.xml`, 15 clean blog posts, PostHog + GA4 consent-gated events (Clarity removed), zero Meta tracking cookies/pixels.
- **Facebook distribution:** Refreshed `og.png` + static per-post `opengraph-image.tsx` cards (`1200 × 630`), MRSS-enhanced `/feed.xml`, live Meta Graph API v22.0 profile on `facebook.com/gotovalues`, and two `cron` jobs on `debianovh`: hourly blog RSS sync (`scripts/sync-blog-to-facebook.mjs`) and Tue/Fri 10:00 **GitHub Radar** series (`scripts/publish-github-radar.mjs`, 20 repos in `brand/social/facebook/github-radar.json`, link in 1st comment). Credentials live strictly outside the repo/vault in `~/.config/gotovalues-fb.env` (`0600`).

### Pending Todos

None required. Optional follow-ups tracked under Candidate Next Milestone (v2) in `.planning/ROADMAP.md`.

### Blockers/Concerns

- Unrelated local changes (`.gitignore`, `.agents/skills/ui-ux-pro-max/.../__pycache__/*.pyc`, `.claude/settings.local.json`, `.planning/milestone.lock`) remain preserved untouched in the working tree.
- External `https://cavi.gotova.pl/polityka-prywatnosci` still contains personal data in plain HTML — do not re-link `Cavi` publicly until cleaned in the `cavi` repository.

## Session Continuity

Last session: 2026-11-29T22:07:00.000Z
Stopped at: Archived Milestone v1.5 (Phases 5–9) and synced GSD state/docs to `main`.
Resume file: None
