# Pakiet startowy SEO: Google Search Console i Profil Firmy w Google

Krótka, praktyczna checklista działań poza repozytorium, które przyspieszają indeksację nowej struktury `gotovalues.com` (Milestone v2.0) i budują lokalną widoczność w powiecie wyszkowskim i wołomińskim — z pełnym poszanowaniem prywatności właściciela.

---

## 1. Google Search Console (10 minut)

Wejdź na: https://search.google.com/search-console (usługa dla domeny `gotovalues.com`).

1. **Prześlij ponownie mapę witryny:**
   - Menu po lewej: **Mapy witryn (Sitemaps)** → wpisz `sitemap.xml` → **Prześlij**.
   - Mapa zawiera teraz 30 aktywnych adresów HTML: stronę główną, 4 podstrony usługowe, nową podstronę lokalną `/wsparcie-it/powiat-wyszkowski-wolominski`, `/jak-pracuje`, `/blog` oraz 22 artykuły (bez `/polityka-prywatnosci`, która ma `noindex, nofollow`).
2. **Poproś o szybką indeksację kluczowych nowych stron** (górne pole *Sprawdź dowolny URL* → **Poproś o zindeksowanie**):
   - `https://gotovalues.com/`
   - `https://gotovalues.com/dane-i-analityka`
   - `https://gotovalues.com/wsparcie-it/powiat-wyszkowski-wolominski`
   - `https://gotovalues.com/blog/automatyzacja-raportow-excel-power-query`
   - `https://gotovalues.com/blog/excel-czy-power-bi-kiedy-zmienic`
   - `https://gotovalues.com/blog/makra-vba-i-ms-access-modernizacja`
   - `https://gotovalues.com/blog/kopia-zapasowa-3-2-1-i-serwer-nas`
   - `https://gotovalues.com/blog/wolny-komputer-i-slabe-wifi-diagnostyka`
   - `https://gotovalues.com/blog/poczta-firmowa-we-wlasnej-domenie-spf-dkim-dmarc`
3. **Czyszczenie starych wyników z nazwiskiem (higiena prywatności):**
   - Wpisz w Google: `site:gotovalues.com` i sprawdź, czy którykolwiek stary opis (snippet) wciąż pokazuje nieaktualną treść lub `/polityka-prywatnosci`.
   - Jeśli pojawi się stary wynik `/polityka-prywatnosci` lub stara wersja strony głównej, użyj w GSC zakładki **Usunięcia (Removals)** → *Tymczasowe usunięcie / Wyczyść zbuforowany URL* (Google po kolejnym skanowaniu uwzględni już obecne `noindex` i `OwnerReveal`).

---

## 2. Profil Firmy w Google (Google Business Profile — lokalne SEO bez adresu domu)

Wejdź na: https://business.google.com/

1. **Typ profilu — kluczowe dla prywatności:**
   - Wybierz **Firma obsługująca klientów na wybranym obszarze (Service Area Business)** i **ukryj adres fizyczny** (opcja „Nie dodawaj lokalizacji, którą klienci mogą odwiedzać”). Dzięki temu Twój prywatny adres domu nie pojawi się na Mapach Google, a profil będzie wyświetlał się lokalnie.
2. **Obszar świadczenia usług:**
   - `Powiat wyszkowski`, `Powiat wołomiński`, `Wyszków`, `Wołomin`, `Radzymin`, `Polska` (usługi zdalne).
3. **Nazwa i kategorie:**
   - **Nazwa:** `gotovalues`
   - **Kategoria główna:** `Usługi informatyczne` (lub `Konsultant IT`)
   - **Kategorie dodatkowe:** `Firma programistyczna`, `Naprawa komputerów` (jeśli chcesz mocniej łapać zapytania sprzętowe/przyspieszanie).
4. **Strona i opis (spójne ze stroną WWW i Facebookiem):**
   - **Strona WWW:** `https://gotovalues.com` (lub `https://gotovalues.com/wsparcie-it/powiat-wyszkowski-wolominski` dla linku usług lokalnych).
   - **Opis:**
     > gotovalues — prosto o technologii dla firm (JDG, MŚP) i osób prywatnych. Pomagam w 4 obszarach: automatyzacja i integracje, dane i analityka (Excel, Power Query, Power Pivot, Power BI, VBA, MS Access, SQL), dedykowane aplikacje webowe oraz wsparcie IT (komputery, sieci Wi-Fi, serwery NAS, kopie zapasowe 3-2-1 i poczta firmowa). Prace planowane po umówieniu — zdalnie w całej Polsce oraz lokalnie w powiecie wyszkowskim i wołomińskim.
5. **Grafiki do profilu Google:**
   - Logo: użyj [`brand/social/facebook/avatar-dark-1080x1080.png`](../brand/social/facebook/avatar-dark-1080x1080.png).
   - Zdjęcie w tle: użyj [`brand/social/facebook/cover-1640x624.png`](../brand/social/facebook/cover-1640x624.png).
6. **Godziny i zasady:**
   - Ustaw dni robocze (np. pon.–pt. po umówieniu) — **bez** 24/7 i bez podawania prywatnego nazwiska w opisie.
