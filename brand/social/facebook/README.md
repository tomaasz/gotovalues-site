# Pakiet spójności dla profilu `facebook.com/gotovalues`

Gotowy zestaw grafik i tekstów do szybkiej podmiany na stronie `https://www.facebook.com/gotovalues`, w 100% spójny z aktualną stroną `gotovalues.com` (4 obszary usług, prosty język, styl rysunku technicznego, pełna ochrona prywatności).

---

## 1. Grafiki do wgrania na Facebooka

| Element na Facebooku | Plik do wgrania | Wymiary | Uwagi |
|---|---|---|---|
| **Zdjęcie w tle (Cover)** | [`cover-1640x624.png`](./cover-1640x624.png) | `1640 × 624 px` (2× retina) | Cała treść i logo mieszczą się w bezpiecznej strefie dla telefonów i komputerów. |
| **Zdjęcie profilowe — wariant ciemny (polecany)** | [`avatar-dark-1080x1080.png`](./avatar-dark-1080x1080.png) | `1080 × 1080 px` | Ciemny atrament `#2A2623` + odwrócony znak „g” z szałwiową kropką. Najlepiej odcina się na jasnym tle Facebooka i dobrze kontrastuje z jasnym zdjęciem w tle. |
| **Zdjęcie profilowe — wariant jasny (alternatywa)** | [`avatar-light-1080x1080.png`](./avatar-light-1080x1080.png) | `1080 × 1080 px` | Ciepły papier `#FAF8F5` z delikatną siatką rysunkową i oficjalnym znakiem „g”. |

> Ponowne wygenerowanie grafik (np. po zmianie hasła na stronie):
> ```bash
> node brand/social/facebook/render-assets.mjs
> ```

---

## 2. Teksty do wklejenia w ustawieniach strony

### Nazwa strony
```text
gotovalues
```

### Kategoria strony (propozycja)
- Główna: **Usługi informatyczne** (lub **Doradztwo informatyczne**)
- Dodatkowe (opcjonalnie): **Firma programistyczna** / **Naprawa komputerów**

### Krótkie przedstawienie / Bio (limit 101 znaków — poniższe ma 94 znaki)
```text
Automatyzacja, Excel i raporty, aplikacje oraz wsparcie IT — dla firm i osób prywatnych.
```

### Opis szczegółowy („Informacje” / „Szczegóły”)
```text
gotovalues — prosto o technologii dla firm (JDG, MŚP) i osób prywatnych.

Pomagam, gdy sprzęt, programy albo arkusze zaczynają przeszkadzać w codziennej pracy. Zamiast sprzedawać jeden gotowy schemat, najpierw sprawdzam, gdzie ucieka czas, i dobieram najprostsze rozwiązanie w 4 obszarach:

1. Automatyzacja i integracje — łączenie programów, poczty i arkuszy, obieg dokumentów oraz praktyczne wsparcie AI tam, gdzie realnie oszczędza czas.
2. Dane i analityka — porządkowanie Excela, Power Query, Power Pivot, Power BI, makra VBA, bazy MS Access i SQL oraz raporty, które odświeżają się same.
3. Aplikacje i oprogramowanie — proste narzędzia w przeglądarce i dedykowane aplikacje, gdy zwykły arkusz już nie wystarcza.
4. Infrastruktura i wsparcie IT — komputery, poczta firmowa, sieci Wi-Fi, serwery plików (NAS) i automatyczne kopie zapasowe.

Pracuję planowo po umówieniu:
• zdalnie w całej Polsce,
• lokalnie na miejscu (sprzęt, sieci, serwery NAS): powiat wyszkowski i wołomiński (Wyszków, Wołomin, Radzymin, Tłuszcz i okolice).

Pełny zakres i blog: https://gotovalues.com
Kontakt: kontakt@gotovalues.com
```

### Dane kontaktowe i zasady prywatności
- **Strona internetowa:** `https://gotovalues.com`
- **E-mail:** `kontakt@gotovalues.com`
- **Lokalizacja / obszar działania:** `powiat wyszkowski i wołomiński (woj. mazowieckie)` + obszar `Polska` (usługi zdalne)
- **Godziny pracy:** `Po wcześniejszym umówieniu (dni robocze)` — **bez** deklaracji 24/7 ani „pogotowia od ręki”.
- **Prywatność i zgodność ze stroną:**
  - nie podawaj nazwiska właściciela ani prywatnego linku LinkedIn w opisie strony,
  - nie publikuj prywatnego numeru telefonu na otwartym profilu (kontakt przez e-mail `kontakt@gotovalues.com`, formularz na `gotovalues.com/#kontakt` lub Messenger),
  - nie dopisuj obietnic fakturowania VAT ani publicznych nazw prywatnych wdrożeń.

### Przycisk CTA pod zdjęciem w tle
- Polecany przycisk: **„Dowiedz się więcej”** lub **„Skontaktuj się z nami”** → link do `https://gotovalues.com/#kontakt` (ewentualnie „Wyślij wiadomość”, jeśli wolisz kontakt przez Messenger).

---

## 3. Sekcja „Usługi” na Facebooku (4 bloki)

1. **Automatyzacja i integracje**
   > Łączenie programów, poczty i arkuszy bez ręcznego przepisywania danych. Porządkowanie obiegu dokumentów, zamówień i zgłoszeń oraz praktyczne użycie AI tam, gdzie realnie oszczędza czas. Szczegóły: https://gotovalues.com/automatyzacja

2. **Dane i analityka (Excel, Power BI, SQL)**
   > Naprawa i automatyzacja arkuszy Excel, raporty Power Query / Power Pivot / Power BI, makra VBA oraz bazy MS Access i SQL — jeden spójny widok danych bez ręcznego sklejania plików. Szczegóły: https://gotovalues.com/dane-i-analityka

3. **Aplikacje i oprogramowanie**
   > Własne, lekkie narzędzia w przeglądarce dla zespołów i firm — kiedy arkusze i gotowe programy zaczynają blokować codzienną pracę. Szczegóły: https://gotovalues.com/aplikacje

4. **Infrastruktura i wsparcie IT**
   > Pomoc z komputerami, pocztą, sieciami Wi-Fi, dyskami sieciowymi (NAS) i kopiami zapasowymi. Zdalnie w całej Polsce oraz lokalnie po umówieniu (powiat wyszkowski i wołomiński). Szczegóły: https://gotovalues.com/wsparcie-it

---

## 4. Przypięty post powitalny (do opublikowania po aktualizacji profilu)

```text
Odświeżyliśmy stronę gotovalues.com — i porządkujemy ten profil tak, żeby wszystko było równie proste i konkretne.

W czym dokładnie pomagam (firmom i osobom prywatnym):
01. Automatyzacja i integracje — mniej ręcznego przepisywania między pocztą, Excelem i programami.
02. Dane i analityka — porządek w Excelu, Power Query, Power Pivot, Power BI, VBA, MS Access i SQL.
03. Aplikacje — własne narzędzia w przeglądarce, gdy zwykły arkusz przestaje wystarczać.
04. Wsparcie IT — komputery, sieci, serwery plików (NAS) i automatyczne kopie zapasowe (zdalnie w całej Polsce oraz lokalnie po umówieniu w powiecie wyszkowskim i wołomińskim).

Na blogu publikuję praktyczne poradniki bez marketingowego lania wody — nowe wpisy będą pojawiać się też tutaj.

Sprawdź pełny zakres albo opisz swój temat:
https://gotovalues.com
```

---

## 5. Trzy gotowe posty startowe z obecnego bloga

> Każdy z poniższych linków po wdrożeniu strony automatycznie wyświetli na Facebooku własną kartę graficzną w stylu rysunku technicznego (`1200 × 630 px`).

### Post 1 — Integracja obecnych systemów
```text
Większość firm nie potrzebuje drogiej wymiany programów — wystarczy połączyć to, co już działa.

W tym wpisie zebrałem prosty schemat: kiedy lepiej spiąć obecne narzędzia (pocztę, Excela, CRM, program magazynowy), a kiedy rzeczywiście pora na wymianę.

Czytaj całość: https://gotovalues.com/blog/integracja-systemow-it-w-firmie
```

### Post 2 — Wybór narzędzia do automatyzacji
```text
Make, Zapier, n8n czy prosty własny skrypt?

Różnice nie kończą się na cenniku z pierwszego miesiąca — liczy się utrzymanie, limity i to, co dzieje się, gdy integracja przestanie działać. Krótkie porównanie bez żargonu:

https://gotovalues.com/blog/workflow-automation-narzedzia-strategie
```

### Post 3 — Dashboardy i raporty bez zgadywania
```text
Raport, do którego nikt nie zagląda, to stracony czas.

O tym, jakie wskaźniki naprawdę warto mieć na jednym ekranie i kiedy wystarczy dobrze poukładany Excel / Power BI, a kiedy potrzebny jest osobny panel:

https://gotovalues.com/blog/kpi-dashboard-firma-jakie-dane-sledzic
```

---

## 6. Odświeżenie starego podglądu linków na Facebooku

Facebook zapamiętuje stare obrazki podglądu (`og:image`). Po wdrożeniu zmian na `gotovalues.com` otwórz narzędzie **Meta Sharing Debugger** (`https://developers.facebook.com/tools/debug/`), wklej adres:
- `https://gotovalues.com`
- `https://gotovalues.com/blog`

i kliknij **„Pobierz ponownie” (Scrape Again)** — od tego momentu Facebook pokaże nową kartę rysunku technicznego.
