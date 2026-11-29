# Integracja bloga `gotovalues.com` z `facebook.com/gotovalues`

Dokument opisuje architekturę połączenia bloga na stronie `gotovalues.com` z profilem `https://www.facebook.com/gotovalues` oraz instrukcję podpięcia automatycznej publikacji nowych wpisów przez RSS (n8n, Make lub Buffer).

## 1. Co działa automatycznie po stronie serwisu

- **Odświeżona główna karta Open Graph (`public/images/og.png`, `1200 × 630 px`)** — spójna z systemem wizualnym „The Working Drawing” (`DESIGN.md`) i czterema filarami oferty (`Automatyzacja`, `Dane i analityka`, `Aplikacje`, `Wsparcie IT`).
- **Indywidualna karta Open Graph dla każdego wpisu na blogu** (`src/app/blog/[slug]/opengraph-image.tsx` + `src/app/blog/opengraph-image.tsx`) — generowana statycznie podczas buildu (`next/og` z lokalnymi czcionkami Archivo i JetBrains Mono). Każdy udostępniony artykuł ma własną kartę z numerem arkusza, datą, tytułem, skrótem i tagami.
- **Rozszerzony kanał RSS (`https://gotovalues.com/feed.xml`)** — zawiera aktualny tytuł i opis kanału, tagi `<category>`, `<lastBuildDate>` oraz link do karty graficznej każdego wpisu zarówno jako `<enclosure>`, jak i `<media:content>` (MRSS), dzięki czemu działa z n8n, Make, Buffer i Zapierem.
- **Elementy społecznościowe bez śledzenia Meta (zero zmian CSP, zero cookies Meta):**
  - Pasek udostępniania pod każdym wpisem (`src/components/blog-share-bar.tsx`): udostępnienie na Facebooku (`sharer.php`), kopiowanie linku, link do `facebook.com/gotovalues` i kanału RSS.
  - Link do `facebook.com/gotovalues` i RSS na stronie głównej bloga (`/blog`) oraz w stopce (`src/components/footer.tsx`).
  - Powiązanie `sameAs` w Schema.org (`src/app/layout.tsx`) oraz `image` w JSON-LD `BlogPosting`.

## 2. Automatyczna publikacja nowych wpisów przez RSS

### Opcja A: n8n (zalecana — self-hosted)

Gotowy plik workflow do zaimportowania jednym kliknięciem: [`brand/social/facebook/n8n-blog-to-facebook.json`](../brand/social/facebook/n8n-blog-to-facebook.json).

1. W n8n wybierz **Workflows → Import from File** i wskaż `brand/social/facebook/n8n-blog-to-facebook.json`.
2. Pierwsze uruchomienie **celowo zapisuje bieżące 15 wpisów jako znane**, aby nie wrzucić całego archiwum naraz. Każdy kolejny nowy wpis dodany na `gotovalues.com/blog` zostanie opublikowany automatycznie przy najbliższym sprawdzeniu (co godzinę).
3. W węźle **Opublikuj na facebook.com/gotovalues**:
   - podmień `YOUR_FACEBOOK_PAGE_ID` na numeryczne ID strony `facebook.com/gotovalues`,
   - utwórz w n8n poświadczenie typu **HTTP Header Auth** (`Authorization: Bearer <LONG_LIVED_PAGE_ACCESS_TOKEN>` — token strony z Meta for Developers z uprawnieniami `pages_manage_posts` i `pages_read_engagement`, trzymany wyłącznie w zaszyfrowanym magazynie n8n, nigdy w repozytorium).
4. Włącz przełącznik **Active**.

### Opcja B: Buffer (najszybsze bez konfiguracji Meta App)

1. W Buffer połącz stronę `facebook.com/gotovalues`.
2. Przejdź do **Content → Feeds** i dodaj adres `https://gotovalues.com/feed.xml`.
3. Ustaw publikację automatyczną lub kolejkę do zatwierdzenia — Buffer automatycznie pobierze tytuł, opis i wygenerowaną kartę `opengraph-image`.

### Opcja C: Make.com

1. Moduł 1: **RSS → Watch RSS feed items** z URL `https://gotovalues.com/feed.xml`.
2. Moduł 2: **Facebook Pages → Create a Post**:
   - `Message`: `Nowy wpis na blogu gotovalues: {{1.title}}\n\n{{1.description}}\n\nCzytaj całość: {{1.url}}`
   - `Link`: `{{1.url}}` (Facebook automatycznie pobierze obraz `og:image` artykułu).

## 3. Pakiet wizualny i tekstowy profilu

Wszystkie gotowe grafiki (`cover-1640x624.png`, `avatar-dark-1080x1080.png`, `avatar-light-1080x1080.png`) oraz teksty do wklejenia w panelu strony znajdują się w [`brand/social/facebook/README.md`](../brand/social/facebook/README.md).
