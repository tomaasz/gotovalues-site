# GEMINI.md — Kontekst i reguły dla Gemini CLI & Antigravity

## Przegląd projektu

Serwis **gotovalues.com** — komunikacja marki `gotovalues` napisana prostym językiem dla firm (JDG, MŚP) i osób prywatnych w 4 filarach:

1. **Automatyzacja i integracje** (`/automatyzacja`)
2. **Dane i analityka** (`/dane-i-analityka` — Excel, Power Query, Power Pivot, Power BI, makra VBA, MS Access, SQL)
3. **Aplikacje i oprogramowanie** (`/aplikacje`)
4. **Infrastruktura i wsparcie IT** (`/wsparcie-it` — zdalnie w całej Polsce oraz sprzęt/komputery/serwery NAS/sieci lokalnie po umówieniu: Zabrodzie, powiat wyszkowski)

## Stack technologiczny

- **Framework:** Next.js 16 (App Router, `typedRoutes: true`, CSP/HSTS/`308` w `next.config.ts`)
- **UI:** React 19, TypeScript (strict), Tailwind CSS v4, `@hermes/ui`, `@hermes/design-tokens`
- **Monorepo / Workspace:** pnpm workspace (`.` oraz `packages/*`)
- **Analityka & Monitoring:** PostHog (proxy `/r9f3c0/*`), GA4 (po zgodzie), Sentry (Microsoft Clarity usunięty)
- **E-mail & Formularze:** Resend (`/api/contact`), Zod
- **Testy:** Node test runner (`tsx --test`), Vitest, Storybook 10, Playwright
- **Hosting:** Vercel (projekt produkcyjny `gotovalues`)

## Struktura katalogów

```text
src/
├── app/                      # Next.js App Router (strony, layouty, api)
│   ├── api/contact/          # Handler formularza kontaktowego (Resend)
│   ├── automatyzacja/        # Podstrona: Automatyzacja i integracje
│   ├── dane-i-analityka/     # Podstrona: Excel, Power Query/Pivot/BI, VBA, Access, SQL
│   ├── aplikacje/            # Podstrona: Aplikacje i oprogramowanie
│   ├── wsparcie-it/          # Podstrona: Infrastruktura i wsparcie IT
│   ├── jak-pracuje/          # Model współpracy (bezpośrednie 200 OK, self-canonical)
│   ├── blog/                 # Blog (`/blog` i `/blog/[slug]`, 15 wpisów)
│   ├── polityka-prywatnosci/ # Polityka prywatności (`noindex, nofollow`)
│   ├── layout.tsx            # Główny layout (fonty, metadata, Schema.org)
│   ├── page.tsx              # Strona główna ("The Working Drawing")
│   └── globals.css, home.css # Style Tailwind v4 i arkusz rysunkowy
├── components/               # Komponenty React (`home/`, `service-landing`, `contact-form`, `owner-reveal`, `phone-reveal`)
├── content/                  # `site.ts`, `faq.ts`, `blog.ts`
└── lib/                      # Walidacja Zod, analityka (`trackEvent`), logowanie
packages/
├── design-tokens/            # Tokeny projektowe Hermes
└── ui/                       # Współdzielone komponenty UI Hermes
tests/                        # Testy jednostkowe i integracyjne (tsx --test)
docs/                         # Dokumentacja operacyjna (`deployment.md`) i audyty (`content-audit/`)
process/                      # Pamięć i plany agentów AI (`context.md`, `decisions.md`, `routing.md`)
.planning/                    # Stan projektu GSD (`PROJECT.md`, `ROADMAP.md`, `STATE.md`, `intel/`)
```

## Polecenia deweloperskie i weryfikacja

```bash
# Uruchomienie testów jednostkowych
npx tsx --test tests/*.test.ts tests/*.test.tsx

# Linter ESLint
pnpm lint

# Build produkcyjny
pnpm build

# Storybook (komponenty UI)
pnpm storybook
```

## Kluczowe zasady

1. **Język:** Treści dla użytkowników po polsku — prostym, zrozumiałym językiem (także dla osób nietechnicznych), z nazwami konkretnych narzędzi podanymi jako przykłady. Kod, nazwy zmiennych, komentarze techniczne i commity po angielsku.
2. **Brand i prywatność:** Nazwa marki w tekstach zawsze małymi literami: `gotovalues`. Nigdy nie umieszczaj nazwiska właściciela, osobistego LinkedIna ani surowego numeru telefonu w SSR HTML, `<meta>`, JSON-LD, `llms.txt` ani `sitemap.xml` (`OwnerReveal` + `PhoneReveal`; `/polityka-prywatnosci` z `noindex, nofollow`).
3. **Zakres i dowody:** Praca planowana na umówiony termin — zdalnie w całej Polsce oraz sprzęt/komputery/serwery NAS/sieci lokalnie po umówieniu (Zabrodzie, powiat wyszkowski). Bez dyżurów awaryjnych 24/7 i bez obietnic fakturowania VAT. Brak publicznych przykładów wdrożeń (`Cavi`/`Akta` ukryte decyzją `PF-2`). Zakaz zmyślania wyników i niepotwierdzonych absolutów.
4. **Zero sekretów:** Nigdy nie zapisuj kluczy API, tokenów ani zawartości `.env` do repozytorium ani do Obsidian Vault.
5. **Deployment:** Produkcja wdrożona na Vercel z poziomu czystego brancha `main`. Token w 1Password: `op://hosty-debianovh/vercel/token`. Szczegóły: [`docs/deployment.md`](docs/deployment.md).
6. **Wspólna wiedza:** Przed i po pracy sprawdź kontrakt w `~/obsidian-vault/agents/GLOBAL.md` oraz stan przekazania w `~/obsidian-vault/projects/gotovalues.md`.
