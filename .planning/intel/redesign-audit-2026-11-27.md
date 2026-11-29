# GSD Context Reference — Redesign strategii komunikacji i treści (2026-11-27–29, faza 2)

- **Data audytu:** 2026-11-27
- **Data wdrożenia i zamknięcia:** 2026-11-29
- **Status:** **WDROŻONE NA PRODUKCJI (`main` / `https://gotovalues.com/`)** — wszystkie 8 decyzji właściciela z `docs/content-audit/19-REDESIGN-EXECUTIVE-SUMMARY-AND-DECISIONS.md` zostały zaakceptowane, wdrożone (`5daa30a`, `21f425a`, `71015a1` + poprawki UX z przeglądu Playwright) i zweryfikowane live.

## Dokumenty tej fazy (`docs/content-audit/`)

- `docs/content-audit/15-REDESIGN-TECHNICAL-BLOG-ANALYTICS-AUDIT.md` — audyt techniczny (deployment/cache/`www` vs apex/pętla 307 canonical `/jak-pracuje`/brak CSP z `public/_headers`), ocena użyteczności rysunku ISO 128, pełny audyt 17 wpisów bloga oraz audyt analityki.
- `docs/content-audit/16-RECOMMENDATIONS-CRITICAL-VERIFICATION.md` — krytyczna weryfikacja 14 rekomendacji wobec ograniczeń właściciela (praca w Urzędzie, brak działalności, ochrona nazwiska przed wyszukiwarkami, wykryty wyciek nazwiska na `cavi.gotova.pl/polityka-prywatnosci`).
- `docs/content-audit/17-STRATEGY-AND-CONTENT-ARCHITECTURE.md` — pozycjonowanie pod marką `gotovalues`, 4 filary, rozdzielenie odbiorców (Firmy vs Wsparcie IT / osoby prywatne), podstrony usługowe (`S2`), brak publicznego portfolio (`PF-2`).
- `docs/content-audit/18-PROPOSED-COPY-PL-COMPLETE.md` — komplet polskich treści (H1-C, 4 filary, „O gotovalues”, 4 podstrony usługowe, FAQ, Kontakt).
- `docs/content-audit/19-REDESIGN-EXECUTIVE-SUMMARY-AND-DECISIONS.md` — synteza wykonawcza i 8-punktowa lista decyzji właściciela.

## Status znalezisk P0 po wdrożeniu

1. `https://www.gotovalues.com/` → **NAPRAWIONE** (`308 → https://gotovalues.com/` w `next.config.ts`).
2. `/jak-pracuje` vs `/vs-freelancer-automatyzator` → **NAPRAWIONE** (`/jak-pracuje` renderuje bezpośrednio `200 OK` z self-canonical; `/vs-freelancer-automatyzator` → `308 → /jak-pracuje`).
3. `public/_headers` ignorowany przez Vercel → **NAPRAWIONE** (usunięty; `CSP`, `HSTS`, `X-Frame-Options`, `Permissions-Policy` w `next.config.ts` `headers()`).
4. `cookie-consent.tsx` + zdarzenia konwersji → **NAPRAWIONE** (usunięto Clarity; GA4 i PostHog opisane prostym językiem w banerze i polityce; dodano `trackEvent` dla formularza, `PhoneReveal`, `OwnerReveal` i `ProcessDrawing`).
5. `https://cavi.gotova.pl/polityka-prywatnosci` → **OTWARTE POZA TYM REPO** (portfolio pozostaje ukryte — decyzja `PF-2`; nie linkować `Cavi` przed oczyszczeniem zewnętrznej polityki prywatności).
6. Blog (niepotwierdzone deklaracje + cienkie duplikaty) → **NAPRAWIONE** (oczyszczono język, 2 duplikaty przekierowane `308`, zostało 15 spójnych wpisów; ewentualne dodanie źródeł zewnętrznych i nowych artykułów w opcjonalnym Milestone v2).
