# Pakiet startowy: LinkedIn, Instagram i TikTok (`gotovalues`)

Gotowy zestaw grafik, tekstów do wklejenia 1:1 oraz instrukcji podpięcia API dla nowych profili `gotovalues`. Wszystko jest w 100% spójne ze stroną `gotovalues.com` (4 filary usług, prosty język, styl rysunku technicznego, pełna ochrona prywatności).

> Ponowne wygenerowanie wszystkich grafik:
> ```bash
> node brand/social/multiplatform/render-assets.mjs
> ```

---

## 1. Grafiki do wgrania

| Platforma | Element | Plik | Wymiary | Uwagi |
|---|---|---|---|---|
| **LinkedIn (Strona firmowa)** | Baner w tle (Cover) | [`linkedin-banner-2256x382.png`](./linkedin-banner-2256x382.png) | `2256 × 382 px` (2× retina) | Lewy dolny róg celowo wolny — kwadratowe logo LinkedIna nie zasłoni treści. |
| **LinkedIn (Strona firmowa)** | Logo firmy (polecane) | [`linkedin-logo-dark-800x800.png`](./linkedin-logo-dark-800x800.png) | `800 × 800 px` | Ciemny atrament `#2A2623` + znak „g” z szałwiową kropką. |
| **LinkedIn (Strona firmowa)** | Logo firmy (jasny wariant) | [`linkedin-logo-light-800x800.png`](./linkedin-logo-light-800x800.png) | `800 × 800 px` | Alternatywa na jasnym papierze `#FAF8F5`. |
| **Instagram** | Zdjęcie profilowe | [`instagram-avatar-dark-1080x1080.png`](./instagram-avatar-dark-1080x1080.png) | `1080 × 1080 px` | Bezpieczny kadr pod okrągłe przycięcie (bez ucinanych ramek). |
| **TikTok** | Zdjęcie profilowe | [`tiktok-avatar-dark-1080x1080.png`](./tiktok-avatar-dark-1080x1080.png) | `1080 × 1080 px` | Ten sam spójny znak marki co na Facebooku i Instagramie. |

---

## 2. Instagram (`@gotovalues`) — profil + automat przez obecne API Meta

### A. Pola do wklejenia przy zakładaniu konta (2 min)

- **Nazwa użytkownika:** `gotovalues`
- **Nazwa wyświetlana:** `gotovalues · automatyzacja, dane i IT`
- **Kategoria konta firmowego:** `Usługi informatyczne` (lub `Nauka, technologia i inżynieria`)
- **Strona internetowa (Link w bio):** `https://gotovalues.com`
- **E-mail kontaktowy:** `kontakt@gotovalues.com` (bez prywatnego numeru telefonu i bez adresu ulicy)
- **Zdjęcie profilowe:** [`instagram-avatar-dark-1080x1080.png`](./instagram-avatar-dark-1080x1080.png)

**Bio (139 / 150 znaków):**
```text
Automatyzacja, Excel i Power BI, aplikacje oraz wsparcie IT.
Prosto dla firm i osób prywatnych.
Zdalnie w PL · lokalnie: Wyszków i Wołomin.
```

### B. Jak włączyć automatyczne publikowanie (krok po kroku, ~3 min)

Meta nie pozwala zmieniać bio ani awatara przez API, ale **publikowanie postów z naszego skryptu GitHub Radar działa od ręki** przez Twoją obecną aplikację Meta `gotovalues-blog` (w trybie deweloperskim, bez weryfikacji App Review).

1. **Przełącz Instagrama na konto firmowe:**
   - W aplikacji Instagram: *Ustawienia i aktywność → Typ konta i narzędzia → Przełącz na konto profesjonalne → Firma*.
2. **Połącz Instagrama ze stroną `gotovalues` na Facebooku:**
   - W aplikacji Instagram: *Edytuj profil → Strona → Połącz istniejącą stronę* i wybierz **`gotovalues`** (`facebook.com/gotovalues`).
   - Alternatywnie na komputerze: na stronie `facebook.com/gotovalues` → *Ustawienia → Połączone konta → Instagram → Połącz konto*.
3. **Dodaj uprawnienia Instagrama w Twojej obecnej aplikacji Meta (`gotovalues-blog`):**
   - Wejdź na `https://developers.facebook.com/apps/` i otwórz aplikację **`gotovalues-blog`**.
   - W lewym menu kliknij *Dodaj produkt* (jeśli nie ma jeszcze na liście) i dodaj **Instagram** / **Instagram Graph API**.
   - Zostaw aplikację w trybie **Development** (nie trzeba wysyłać do App Review, bo publikujesz wyłącznie na własnym koncie).
4. **Wygeneruj odświeżony token z uprawnieniami IG:**
   - Otwórz **Graph API Explorer** (`https://developers.facebook.com/tools/explorer/`).
   - Wybierz aplikację **`gotovalues-blog`** → *User Token*.
   - Zaznacz dotychczasowe uprawnienia strony FB (`pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `pages_manage_metadata`, `pages_manage_engagement`) **oraz dwa nowe:**
     - `instagram_basic`
     - `instagram_content_publish`
   - Kliknij **Generate Access Token**, zatwierdź dostęp do strony `gotovalues` i połączonego konta Instagram.
5. **Zapisz nowy krótki token lokalnie (nigdy w repozytorium ani czacie):**
   - Podmień `FB_USER_SHORT_TOKEN` w pliku `/home/tomaasz/.config/gotovalues-fb.env` (`chmod 600`) i napisz mi, że gotowe.
   - Wymienię go na bezterminowy token, pobiorę `IG_USER_ID` i podepnę Instagrama pod obecny automat **GitHub Radar** (wtorek i piątek 10:00 — ten sam post poleci jednocześnie na FB i IG).

---

## 3. LinkedIn — Strona firmowa `gotovalues`

> Zakładasz jako **Stronę firmową (Company Page)** ze swojego konta LinkedIn: *Dla firm → Utwórz stronę firmową → Firma*. Lista administratorów nie jest publiczna, a na `gotovalues.com` linkujemy wyłącznie firmową stronę `linkedin.com/company/gotovalues` (nazwisko pozostaje prywatne).

### A. Pola do wklejenia przy tworzeniu strony (3 min)

- **Nazwa:** `gotovalues`
- **Publiczny URL na LinkedIn:** `linkedin.com/company/gotovalues`
- **Witryna internetowa:** `https://gotovalues.com`
- **Branża:** `Usługi i doradztwo IT` (*IT Services and IT Consulting*)
- **Wielkość firmy:** `0–1 pracowników`
- **Typ:** `Jednoosobowa działalność gospodarcza` (lub `Firma prywatna`)
- **Logo:** [`linkedin-logo-dark-800x800.png`](./linkedin-logo-dark-800x800.png)
- **Zdjęcie w tle (Baner):** [`linkedin-banner-2256x382.png`](./linkedin-banner-2256x382.png)
- **Przycisk własny:** `Odwiedź witrynę` → `https://gotovalues.com/#kontakt`
- **Lokalizacja:** kraj `Polska` (bez wpisywania adresu ulicy domowej)

**Slogan / Tagline (96 / 120 znaków):**
```text
Automatyzacja, Excel i Power BI, aplikacje oraz wsparcie IT — prosto dla firm i osób prywatnych.
```

**Opis („O nas” / About):**
```text
gotovalues — prosto o technologii dla firm (JDG, MŚP) i osób prywatnych.

Pomagam, gdy powtarzalne zadania, arkusze albo sprzęt zaczynają spowalniać codzienną pracę. Zamiast wciskać jeden gotowy system, najpierw sprawdzam, gdzie ucieka czas, i dobieram najprostsze rozwiązanie w 4 obszarach:

01. Automatyzacja i integracje — łączenie poczty, arkuszy i programów, porządkowanie obiegu dokumentów i zgłoszeń oraz praktyczne wykorzystanie AI tam, gdzie realnie oszczędza czas.
02. Dane i analityka — porządkowanie i przyspieszanie Excela, Power Query, Power Pivot, Power BI, makra VBA, bazy MS Access i SQL oraz raporty, które odświeżają się same.
03. Aplikacje i oprogramowanie — lekkie narzędzia w przeglądarce i aplikacje dopasowane do procesu, gdy zwykły arkusz przestaje wystarczać.
04. Infrastruktura i wsparcie IT — komputery, poczta firmowa we własnej domenie, sieci Wi-Fi, serwery plików (NAS) i automatyczne kopie zapasowe 3-2-1.

Pracuję planowo po umówieniu:
• zdalnie na terenie całej Polski,
• lokalnie na miejscu (sprzęt, sieci, serwery NAS): powiat wyszkowski i wołomiński (Wyszków, Wołomin, Radzymin, Tłuszcz i okolice).

Na profilu dzielę się też sprawdzonymi, darmowymi projektami open-source (seria GitHub Radar) i praktycznymi poradnikami z bloga.

Strona i blog: https://gotovalues.com
Kontakt: kontakt@gotovalues.com
```

**Specjalizacje (do wklejenia w polu Specialties):**
```text
Automatyzacja procesów, Integracje systemów, Microsoft Excel, Power Query, Power Pivot, Power BI, Makra VBA, MS Access, SQL, Aplikacje webowe, Wsparcie IT, Serwery NAS, Kopie zapasowe, Sieci Wi-Fi, Doradztwo IT
```

### B. Pierwszy post powitalny na LinkedIn

> Na LinkedIn link w pierwszym komentarzu daje wyraźnie lepszy zasięg niż link w treści głównej.

**Treść posta:**
```text
Startujemy z firmowym profilem gotovalues na LinkedIn.

Czym zajmuję się na co dzień dla firm (JDG, MŚP) i osób prywatnych:
01. Automatyzacja i integracje — mniej ręcznego przepisywania między pocztą, Excelem i programami.
02. Dane i analityka — porządek w Excelu, Power Query, Power Pivot, Power BI, VBA, MS Access i SQL.
03. Aplikacje na miarę — proste narzędzia w przeglądarce, gdy arkusz przestaje wystarczać.
04. Wsparcie IT — komputery, poczta firmowa, sieci Wi-Fi, serwery plików (NAS) i kopie zapasowe (zdalnie w całej Polsce + lokalnie w powiecie wyszkowskim i wołomińskim).

Co tu znajdziesz?
• Praktyczne poradniki bez lania wody (Excel, automatyzacja, backup, IT w małej firmie).
• Serię „GitHub Radar” — najciekawsze darmowe projekty open-source i konkretne pomysły, jak wykorzystać je w biznesie.

Link do strony i bloga wrzucam w pierwszym komentarzu.
#automatyzacja #excel #powerbi #wsparcieit #opensource #malafirma
```

**Pierwszy komentarz pod postem:**
```text
Pełny zakres usług i poradniki: https://gotovalues.com/blog
```

### C. Jak uzyskać dostęp API do Strony firmowej LinkedIn (opcjonalnie)

LinkedIn wymaga zatwierdzenia produktu **Community Management API** dla publikowania na Stronę firmową (weryfikacja trwa zwykle od kilku dni do 2–3 tygodni):

1. Wejdź na `https://www.linkedin.com/developers/apps` i kliknij **Create app**:
   - **App name:** `gotovalues-publisher`
   - **LinkedIn Page:** wybierz nowo utworzoną stronę **`gotovalues`**
   - **Privacy policy URL:** `https://gotovalues.com/polityka-prywatnosci`
   - **App logo:** [`linkedin-logo-dark-800x800.png`](./linkedin-logo-dark-800x800.png)
2. W zakładce **Settings** kliknij **Verify** (potwierdzisz powiązanie aplikacji ze stroną `gotovalues`).
3. W zakładce **Products** znajdź **Community Management API** → **Request access** i wypełnij krótki formularz (możesz użyć gotowego opisu po angielsku):
   - *Use case / description:*
     ```text
     Internal single-company automation tool for our own LinkedIn Organization Page (gotovalues). Used exclusively by the page administrator to publish scheduled educational posts from our company blog (https://gotovalues.com/blog) and open-source software highlights (text + single image + first comment with source link). Not offered to external users or third-party organizations.
     ```
4. Po otrzymaniu zatwierdzenia zapisz `LI_CLIENT_ID`, `LI_CLIENT_SECRET` i `LI_ORG_ID` w pliku `/home/tomaasz/.config/gotovalues-linkedin.env` (`chmod 600`) i daj mi znać — dopnę LinkedIna do naszego automatu na serwerze.

> **Szybsza alternatywa bez czekania na weryfikację LinkedIna:** darmowy plan **Buffer** (do 3 kanałów) lub **Make.com** mają już zatwierdzony konektor do Stron firmowych LinkedIn — wystarczy podpiąć stronę jednym kliknięciem OAuth.

---

## 4. TikTok (`@gotovalues`) — rezerwacja nazwy (2 min, bez API)

> Oficjalne API TikToka blokuje publiczne posty dla nowych aplikacji (wrzuca je wyłącznie jako „Tylko ja”) do czasu przejścia pełnego audytu aplikacji. Najrozsądniej na teraz tylko zarezerwować nazwę i uzupełnić wizytówkę.

- **Nazwa użytkownika:** `gotovalues`
- **Nazwa wyświetlana:** `gotovalues`
- **Zdjęcie profilowe:** [`tiktok-avatar-dark-1080x1080.png`](./tiktok-avatar-dark-1080x1080.png)
- **Kategoria (konto firmowe):** `Oprogramowanie i aplikacje` (lub `Usługi IT`)

**Bio (78 / 80 znaków):**
```text
Automatyzacja, Excel, aplikacje i wsparcie IT. Prosto dla firm. gotovalues.com
```

*(Na TikToku klikalne pole „Strona internetowa” odblokowuje się po przełączeniu na Konto firmowe i weryfikacji firmy lub po przekroczeniu 1000 obserwujących — dlatego adres `gotovalues.com` jest od razu wpisany w treści bio).*

---

## 5. Zasady spójności i prywatności (dla wszystkich profili)

- Nazwa marki w tekstach zawsze małymi literami: `gotovalues`.
- Brak nazwiska właściciela, prywatnego profilu LinkedIn, prywatnego numeru telefonu i adresu domowego w publicznych opisach.
- Obszar działania: **zdalnie w całej Polsce** + **lokalnie po umówieniu: powiat wyszkowski i wołomiński**.
- Praca planowana na umówiony termin — bez deklaracji 24/7, bez „od ręki” i bez obietnic fakturowania VAT.
- Po założeniu profili podeślij ich linki — dopniemy je w stopce `gotovalues.com`, pod wpisami bloga oraz w danych strukturalnych `sameAs` dla Google.
