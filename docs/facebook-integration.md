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

### Opcja domyślna (aktywna na `debianovh`): skrypt + `cron`

W repozytorium znajduje się bezserwerowy skrypt [`scripts/sync-blog-to-facebook.mjs`](../scripts/sync-blog-to-facebook.mjs), który:
- pobiera `https://gotovalues.com/feed.xml`,
- deduplikuje wpisy w lokalnym pliku stanu (`/home/tomaasz/.local/state/gotovalues-fb-sync.json`),
- odświeża podgląd `og:image` w Meta (`scrape=true`) przed publikacją każdego nowego wpisu,
- publikuje wpis na `facebook.com/gotovalues` przez Meta Graph API v22.0, korzystając z bezterminowego tokenu strony w prywatnym pliku `~/.config/gotovalues-fb.env` (`chmod 600`, poza repozytorium).

Harmonogram (`crontab` na `debianovh`, co godzinę o `:17` z pominięciem 02:xx):
```cron
17 0,1,3-23 * * * /home/tomaasz/.local/bin/node /home/tomaasz/projekty/gotovalues-site/scripts/sync-blog-to-facebook.mjs >> /home/tomaasz/.local/state/gotovalues-fb-sync.log 2>&1
```

### Seria „GitHub Radar” (darmowe projekty open-source dla firm, 2× w tygodniu)

Skrypt [`scripts/publish-github-radar.mjs`](../scripts/publish-github-radar.mjs) publikuje regularnie (wtorki i piątki o `10:00`) kolejne darmowe, topowe projekty open-source z katalogu [`brand/social/facebook/github-radar.json`](../brand/social/facebook/github-radar.json):
- pobiera na żywo aktualną liczbę gwiazdek z GitHub REST API,
- renderuje kwadratową grafikę `1080 × 1080` w stylu „The Working Drawing” (`brand/social/facebook/render-github-card.mjs`) do `/home/tomaasz/.local/state/gotovalues-github-radar-cards/`,
- publikuje zdjęcie z krótkim postem po polsku **bez zewnętrznego linku w treści** (większy zasięg organiczny),
- natychmiast dodaje **1. komentarz** z linkiem do GitHuba oraz pasującej podstrony `gotovalues.com`.

Harmonogram (`crontab` na `debianovh`, wtorki i piątki o `10:00`):
```cron
0 10 * * 2,5 /home/tomaasz/.local/bin/node /home/tomaasz/projekty/gotovalues-site/scripts/publish-github-radar.mjs >> /home/tomaasz/.local/state/gotovalues-github-radar.log 2>&1
```

### Opcja A: n8n (alternatywa)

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
