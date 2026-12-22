# UI Review — gotovalues.com (Fluent Spreadsheet Refresh)

- **Date:** 2026-12-22
- **Scope:** Full site visual & code audit across `/`, `/aplikacje`, `/automatyzacja`, `/dane-i-analityka`, `/wsparcie-it`, `/wsparcie-it/powiat-wyszkowski-wolominski`, `/jak-pracuje`, `/blog`, `/blog/[slug]`, `/polityka-prywatnosci`, `/not-found`, and dynamic `/blog/opengraph-image`.
- **Design contract:** `DESIGN.md` ("Fluent Spreadsheet" — modern Excel 365 / SharePoint calm aesthetic)
- **Viewports inspected:** Desktop `1440×900` (above-the-fold + full-page), Mobile `390×844`
- **Overall Score:** **22 / 24**

---

## 6-Pillar Scorecard

| Pillar | Score | Assessment |
|---|---|---|
| Copywriting | **4 / 4** | Plain, approachable Polish across all 4 pillars; lowercase `gotovalues` invariant enforced by tests; zero unverified absolutes, zero fabricated proof, strict owner privacy (`OwnerReveal`/`PhoneReveal`). |
| Visuals | **4 / 4** | Cohesive modern Excel 365 / SharePoint workbook identity across homepage, subpages, blog articles, callouts, FAQ accordions, and Open Graph cards (`1200×630`). Live formula bar, `A–F` / `1–4` coordinate rulers, side-by-side package columns (`subgrid`), and subtle emerald active-cell handles deliver authentic character without clutter. |
| Color | **4 / 4** | Calm mist canvas (`#f3f5f3`) + crisp white sheets (`#ffffff`) + hairline borders (`#d8e0db` / `#bac7bf`) + 4 harmonious pastel accents (sage, sky, lavender, warm sand). All text/background pairs exceed WCAG AA (body ink `15.6:1`, soft ink `6.7:1`, deep sage `7.7:1`, pastel ink tokens `6.5:1–8.8:1`). |
| Typography | **4 / 4** | Single industrial grotesk (`Archivo`) paired strictly with `JetBrains Mono` for coordinates, formulas, prices, dates, and tags. Balanced display wrapping, tabular numerals (`tnum`), clear hierarchy, comfortable `62–76ch` article measure. |
| Spacing | **3 / 4** | Above-the-fold `1440×900` fits the formula bar, process drawing, all 4 revisions (`0/A/B/C`), and both primary/secondary CTA buttons cleanly above the cookie strip. Mobile `390×844` has zero horizontal overflow. Minor remaining gap: on 3-column grids when a subpage section has 4 or 5 items (e.g., `/aplikacje#pakiety` 5 cards, `aiSafety.points` 4 cards), the second row leaves trailing empty grid slots on desktop. |
| Experience Design | **3 / 4** | Interactive revision switcher smoothly updates coordinate rulers, formula bar, SVG diagram, and status bar with full `prefers-reduced-motion: reduce` support and zero first-paint animation loops. Sticky workbook tabs track scroll via `IntersectionObserver`. Minor remaining opportunity: `ContactFormLazy` shows a plain text loading label for ~400ms before hydration instead of a matching skeleton card, and clicking "Wybierz do rozmowy →" in a package column could pre-select that package in `#kontakt`. |

---

## Fixes Applied During This Audit Pass

1. **Unified all remaining pages & OG cards to Fluent Spreadsheet:** softened `.blog-quick-answer`, `.blog-related-service` (soft sky callout), `.local-callout` (warm sand callout), `.blog-share-bar`, `.blog-sources`, `.blog-content code`, `.tag-list`, `time.eyebrow`, `.product-card`, site-level `--ds-*` tokens, and `src/lib/og-image.tsx` (`1200×630` cards).
2. **Added missing CSS for `.faq-grid` and `.faq-list` / `.faq-item`:** fixed unstyled `<details>` FAQ accordion on `/wsparcie-it/powiat-wyszkowski-wolominski` and fixed 2-card orphan column layout on `/jak-pracuje` (`approach-grid`).
3. **Improved `/not-found`:** added direct recovery CTAs (`Wróć na stronę główną` and `Zobacz blog`).

---

## Top 3 Remaining Opportunities (Backlog)

1. **Pre-select package on `#kontakt` click:** Pass `?pakiet=<id>` or state when clicking `Wybierz do rozmowy →` in `PackagesSheet` (`COL A`–`COL E`) so the package dropdown in `ContactForm` auto-selects the visitor's choice.
2. **Balanced grid for 4–5 item sections on `/aplikacje`:** Use the 3+2 workbook layout (or `repeat(2, 1fr)` for 4-item grids like `aiSafety.points`) on `/aplikacje` so desktop rows have zero trailing orphan columns.
3. **Structured placeholder for `ContactFormLazy`:** Replace the single-line loading text with a lightweight ruled field-skeleton box matching the contact form geometry to avoid visual jump during the 400ms lazy mount.
