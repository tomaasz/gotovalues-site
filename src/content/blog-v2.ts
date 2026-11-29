import type { ServiceRoute } from "@/content/site";

export type BlogSource = {
  label: string;
  url: string;
};

export type BlogPostV2 = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updatedAt?: string;
  tags: string[];
  pillar: ServiceRoute;
  quickAnswer: string;
  sources: BlogSource[];
  body: string;
};

export const blogPostsV2: BlogPostV2[] = [
  // ── Phase 11: Excel, Power Query, Power Pivot, Power BI, VBA, MS Access & SQL ──
  {
    slug: "automatyzacja-raportow-excel-power-query",
    title: "Automatyzacja raportów w Excelu i Power Query — koniec z ręcznym sklejaniem plików",
    description:
      "Jak zastąpić cotygodniowe kopiowanie tabel i plików CSV jednym kliknięciem „Odśwież” w Excelu (Power Query i Power Pivot) — prostym językiem dla małych firm.",
    date: "2026-11-29",
    updatedAt: "2026-11-29",
    tags: ["Excel", "Power Query", "Dane i analityka"],
    pillar: "/dane-i-analityka",
    quickAnswer:
      "Jeśli co tydzień lub co miesiąc pobierasz pliki CSV/XLSX ze sklepu, magazynu albo programu księgowego i ręcznie je czyścisz, łączysz oraz przeliczasz w Excelu, w większości przypadków wystarczy wbudowany Power Query (i Power Pivot). Zapisujesz kroki raz, a potem cały raport odświeża się jednym przyciskiem.",
    sources: [
      {
        label: "Microsoft Learn — Co to jest Power Query?",
        url: "https://learn.microsoft.com/pl-pl/power-query/power-query-what-is-power-query",
      },
    ],
    body: `<p>W wielu małych i średnich firmach raportowanie wygląda co tydzień tak samo: trzeba pobrać plik z programu sprzedażowego, drugi z magazynu, trzeci od księgowości, usunąć puste wiersze, poprawić daty, przekleić wszystko do wspólnej zakładki i uważać, żeby nie zepsuć formuły <code>WYSZUKAJ.PIONOWO</code>. Taki schemat zabiera godziny i niemal zawsze kończy się drobnym błędem, który wychodzi dopiero przy rozliczeniu.</p>

<p>Dobra wiadomość jest taka, że <strong>nie musisz od razu kupować drogiego systemu analitycznego</strong>. W nowoczesnym Excelu masz już wbudowane dwa narzędzia stworzone dokładnie do tego celu: <strong>Power Query</strong> i <strong>Power Pivot</strong>.</p>

<h2>Co dokładnie robi Power Query w Excelu</h2>

<p>Power Query działa jak nagrywarka przepisów na porządkowanie danych — tylko dużo bardziej stabilna niż klasyczne makra. Wskazujesz mu folder na dysku (albo bazę danych), do którego wrzucasz kolejne pliki z eksportu, a następnie raz ustawiasz listę kroków:</p>

<ul>
  <li>połączenie wszystkich plików z folderu w jedną tabelę bez ręcznego kopiowania,</li>
  <li>usunięcie zbędnych kolumn, spacji i pustych wierszy,</li>
  <li>ujednolicenie formatów dat, walut i nazw kontrahentów,</li>
  <li>połączenie sprzedaży z cennikiem lub kosztami zakupu po wspólnym kodzie produktu.</li>
</ul>

<p>Gdy za tydzień wrzucisz do folderu nowy plik z programu fakturującego, nie robisz już niczego ręcznie — otwierasz arkusz, klikasz <strong>Dane → Odśwież wszystko</strong>, a tabele przestawne i wykresy przeliczają się same.</p>

<h2>Kiedy dokładamy Power Pivot</h2>

<p>Zwykły arkusz zaczyna zwalniać, gdy rośnie liczba wierszy i skomplikowanych formuł przeliczanych w tysiącach komórek. <strong>Power Pivot</strong> pozwala trzymać kilka powiązanych tabel (np. sprzedaż, koszty, stany magazynowe, kalendarz) w lekkim modelu danych wewnątrz pliku Excel i liczyć marże, porównania rok do roku czy narastającą sprzedaż bez przeciążania arkusza.</p>

<h2>Typowy schemat: przed i po uporządkowaniu</h2>

<table>
  <thead>
    <tr>
      <th>Etap pracy</th>
      <th>Ręczne sklejanie w Excelu</th>
      <th>Excel + Power Query / Power Pivot</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Zbieranie plików</td>
      <td>Otwieranie kilku eksportów i kopiowanie zakresów</td>
      <td>Wrzucenie plików do jednego folderu</td>
    </tr>
    <tr>
      <td>Czyszczenie danych</td>
      <td>Ręczne poprawki formatu liczb i dat za każdym razem</td>
      <td>Stała lista kroków wykonywana automatycznie</td>
    </tr>
    <tr>
      <td>Ryzyko błędu</td>
      <td>Łatwo pominąć wiersze albo nadpisać formułę</td>
      <td>Powtarzalny wynik przy każdym odświeżeniu</td>
    </tr>
    <tr>
      <td>Przekazanie innej osobie</td>
      <td>Trudne — logika siedzi w głowie jednej osoby</td>
      <td>Proste — wystarczy wrzucić plik i kliknąć „Odśwież”</td>
    </tr>
  </tbody>
</table>

<h2>Kiedy Excel z Power Query już nie wystarcza</h2>

<p>Uczciwie mówiąc, arkusz ma swoje granice. Jeśli z jednego raportu chce korzystać naraz kilkanaście osób na telefonach, dane muszą aktualizować się automatycznie co godzinę bez otwierania Excela, albo pracujesz na milionach rekordów — wtedy warto przejść krok dalej: na <strong>Power BI</strong> albo prostą bazę SQL. Szerzej opisuję tę granicę w osobnym wpisie: <a href="/blog/excel-czy-power-bi-kiedy-zmienic">Excel czy Power BI w małej firmie</a>.</p>

<h2>Od czego zacząć bez rewolucji</h2>

<p>Najlepiej wybrać <strong>jeden raport</strong>, który dziś boli najbardziej (np. zestawienie marży, rozliczenie handlowców albo podsumowanie stanów magazynowych), przejrzeć pliki wejściowe i zamienić ręczne kroki na czyste zapytanie Power Query. Jeśli masz w firmie taki arkusz, który „żyje własnym życiem” — sprawdź pełny zakres na stronie <a href="/dane-i-analityka">Dane i analityka</a> albo <a href="/#kontakt">opisz krótko swój przypadek</a>.</p>`,
  },
  {
    slug: "excel-czy-power-bi-kiedy-zmienic",
    title: "Excel czy Power BI w małej firmie? Kiedy arkusz wystarczy, a kiedy pora na raporty BI",
    description:
      "Proste porównanie Excela i Power BI dla właścicieli firm: koszty licencji, wygoda dla zespołu, automatyzacja odświeżania i konkretne kryteria wyboru.",
    date: "2026-11-28",
    updatedAt: "2026-11-29",
    tags: ["Power BI", "Excel", "Dane i analityka"],
    pillar: "/dane-i-analityka",
    quickAnswer:
      "Zostań przy dobrze poukładanym Excelu (z Power Query), jeśli raport przeglądają 1–3 osoby i potrzebujecie wpisywać w nim ręczne symulacje lub plany. Wybierz Power BI, gdy dane mają odświeżać się same w tle, dostęp ma mieć cały zespół lub zarząd na telefonie, a każdy pracownik ma widzieć tylko swoją część danych.",
    sources: [
      {
        label: "Microsoft Learn — Omówienie usługi Power BI",
        url: "https://learn.microsoft.com/pl-pl/power-bi/fundamentals/power-bi-overview",
      },
    ],
    body: `<p>Jedno z najczęstszych pytań w małych i średnich firmach brzmi: <em>„Czy musimy wdrażać Power BI, czy wystarczy porządny Excel?”</em>. Odpowiedź rzadko zależy od mody — zależy od tego, ile osób czyta raporty, skąd biorą się dane i jak często trzeba je odświeżać.</p>

<p>Co ważne, <strong>Excel i Power BI korzystają z tego samego silnika Power Query i języka miar DAX</strong>. Jeśli więc dziś uporządkujesz dane w Excelu, ta praca nie idzie na marne — łatwo ją później przenieść do Power BI.</p>

<h2>Konkretne porównanie: Excel vs Power BI</h2>

<table>
  <thead>
    <tr>
      <th>Kryterium</th>
      <th>Excel (z Power Query / Power Pivot)</th>
      <th>Power BI</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Edycja danych i symulacje „co jeśli”</td>
      <td>Świetny — łatwo wpisać własny budżet, plan lub korektę</td>
      <td>Służy głównie do podglądu i analizy, nie do wpisywania danych</td>
    </tr>
    <tr>
      <td>Automatyczne odświeżanie w tle</td>
      <td>Wymaga otwarcia pliku i kliknięcia „Odśwież”</td>
      <td>Odświeża się automatycznie według harmonogramu</td>
    </tr>
    <tr>
      <td>Udostępnianie zespołowi</td>
      <td>Wysyłanie plików mailem szybko tworzy kilka wersji prawdy</td>
      <td>Jeden aktualny link w przeglądarce i aplikacji mobilnej</td>
    </tr>
    <tr>
      <td>Uprawnienia (kto co widzi)</td>
      <td>Trudne do utrzymania w jednym pliku</td>
      <td>Proste filtry na poziomie roli (np. każdy handlowiec widzi swój region)</td>
    </tr>
    <tr>
      <td>Koszt startu w małej firmie</td>
      <td>Zwykle masz go już w pakiecie Microsoft 365</td>
      <td>Power BI Desktop jest darmowy; udostępnianie w chmurze wymaga licencji Pro na odbiorcę</td>
    </tr>
  </tbody>
</table>

<h2>Kiedy zdecydowanie zostań przy Excelu</h2>

<ul>
  <li>Raport otwiera właściciel i jedna–dwie osoby w biurze.</li>
  <li>Często dopisujesz ręczne założenia, notatki, scenariusze cenowe lub plan cashflow.</li>
  <li>Największym problemem nie jest sam brak ładnych wykresów, tylko ręczne przeklejanie danych z eksportów (to rozwiązuje sam <a href="/blog/automatyzacja-raportow-excel-power-query">Power Query w Excelu</a>).</li>
</ul>

<h2>Kiedy Power BI zaczyna realnie wygrywać</h2>

<ul>
  <li>Chcesz codziennie rano spojrzeć na sprzedaż, marżę, zaległe płatności lub produkcję z jednego linku — bez proszenia kogokolwiek o przygotowanie pliku.</li>
  <li>Dane pochodzą z kilku systemów (np. baza SQL programu ERP, sklep internetowy i arkusz celów) i mają się łączyć automatycznie.</li>
  <li>W firmie jest kilka działów lub handlowców, a każdy powinien widzieć wyłącznie własne wyniki.</li>
</ul>

<h2>A kiedy lepiej postawić otwarty dashboard (np. Metabase) albo własny panel?</h2>

<p>Jeśli firma nie korzysta z ekosystemu Microsoft 365 albo nie chce płacić abonamentu licencyjnego za każdego pracownika, który tylko przegląda raport, dobrą alternatywą bywa lekki system BI na własnym serwerze (np. Metabase podpięty do bazy SQL) lub dedykowany widok w prostej aplikacji webowej. O tym, jakie liczby w ogóle warto pokazywać na ekranie, przeczytasz w artykule <a href="/blog/kpi-dashboard-firma-jakie-dane-sledzic">KPI dashboard dla firmy</a>.</p>

<p>Nie wiesz, który wariant ma największy sens przy Twojej skali? Zobacz ofertę <a href="/dane-i-analityka">Dane i analityka</a> albo <a href="/#kontakt">napisz krótko, skąd masz dziś dane</a> — podpowiem najprostszy i najtańszy w utrzymaniu kierunek.</p>`,
  },
  {
    slug: "makra-vba-i-ms-access-modernizacja",
    title: "Stare makra VBA i bazy MS Access w firmie — naprawić, uporządkować czy przenieść do SQL?",
    description:
      "Masz w firmie kluczowy plik Excel z makrami VBA albo starą bazę MS Access, którą wszyscy boją się dotknąć? Zobacz 3 bezpieczne scenariusze bez paraliżu pracy.",
    date: "2026-11-27",
    updatedAt: "2026-11-29",
    tags: ["VBA", "MS Access", "SQL", "Dane i analityka"],
    pillar: "/dane-i-analityka",
    quickAnswer:
      "Nie trzeba wyrzucać działającego Excela z VBA ani bazy MS Access z dnia na dzień. W praktyce sprawdzają się 3 kroki: najpierw stabilizacja i kopia bezpieczeństwa, potem (gdy rośnie liczba użytkowników) przeniesienie samych danych do bazy SQL przy zachowaniu znanego interfejsu, a dopiero na końcu ewentualna migracja do aplikacji webowej.",
    sources: [
      {
        label: "Microsoft Learn — Dokumentacja VBA dla pakietu Office",
        url: "https://learn.microsoft.com/pl-pl/office/vba/api/overview/",
      },
      {
        label: "Microsoft Learn — Dokumentacja MS Access",
        url: "https://learn.microsoft.com/pl-pl/office/client-developer/access/access-home",
      },
    ],
    body: `<p>W zaskakująco wielu polskich firmach sercem rozliczeń, wycen albo ewidencji zleceń jest kilkunastoletni plik <strong>Excel z makrami VBA</strong> albo baza <strong>MS Access</strong>. Często napisał je dawny pracownik albo znajomy informatyk, dokumentacji nie ma żadnej, a po każdej aktualizacji Windowsa albo Office’a zespół wstrzymuje oddech, czy „przycisk jeszcze zadziała”.</p>

<p>Najgorszy błąd to dwie skrajności: czekanie, aż plik całkowicie się rozsypie, albo rzucenie się w kosztowne pisanie wszystkiego od zera bez zrozumienia obecnych reguł. Pokazuję trzy spokojne drogi wyjścia.</p>

<h2>Droga 1: Uporządkowanie i stabilizacja (gdy narzędzie nadal pasuje do skali)</h2>

<p>Czasem problemem nie jest sam Excel czy Access, tylko bałagan narosły przez lata: ścieżki wpisane na sztywno do jednego komputera, brak obsługi błędów albo zbyt ciężkie pętle VBA robiące to, co dziś szybciej wykona Power Query.</p>

<ul>
  <li>przegląd i uproszczenie kodu VBA oraz usunięcie martwych fragmentów,</li>
  <li>zastąpienie kruchych makr importujących pliki czystym Power Query,</li>
  <li>rozdzielenie pliku MS Access na część z danymi (<em>backend</em>) i część dla użytkownika (<em>frontend</em>) plus automatyczna kopia zapasowa.</li>
</ul>

<p>To najtańszy wariant, jeśli z narzędzia korzysta kilka osób w jednym biurze i nikt nie potrzebuje pracy z telefonu ani spoza sieci firmowej.</p>

<h2>Droga 2: Migracja samych danych do bazy SQL (bez rewolucji dla zespołu)</h2>

<p>Baza MS Access ma twardy limit rozmiaru pliku (2 GB) i źle znosi jednoczesną pracę wielu osób po niestabilnej sieci Wi-Fi — stąd częste uszkodzenia pliku. Bardzo skutecznym krokiem pośrednim jest <strong>przeniesienie samych tabel do porządnej bazy SQL</strong> (np. PostgreSQL albo SQL Server Express), podczas gdy pracownicy nadal mogą korzystać ze znanych formularzy lub raportów w Excelu i Power BI.</p>

<p>Zyskujesz bezpieczeństwo danych, brak uszkodzeń przy jednoczesnej pracy i możliwość podpięcia automatycznych integracji bez kilkumiesięcznego szkolenia całego biura od nowa.</p>

<h2>Droga 3: Przeniesienie do lekkiej aplikacji w przeglądarce</h2>

<p>Gdy zespół pracuje z kilku lokalizacji, z domu albo z telefonu, potrzebuje ról i historii zmian (kto i kiedy edytował zlecenie), a plik Access/Excel po prostu ogranicza rozwój — wtedy pora na prostą <a href="/aplikacje">dedykowaną aplikację webową</a>. Co ważne: nie trzeba przepisywać wszystkiego naraz. Najlepiej zacząć od jednego modułu (np. rejestr zleceń lub wyceny), uruchomić go równolegle i dopiero po sprawdzeniu wyłączyć stary plik.</p>

<h2>Proste kryterium wyboru</h2>

<table>
  <thead>
    <tr>
      <th>Objaw w firmie</th>
      <th>Najrozsądniejszy kierunek</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Makro działa, ale czasem się zawiesza albo wolno przelicza</td>
      <td>Przegląd VBA + przeniesienie importu do Power Query</td>
    </tr>
    <tr>
      <td>Baza Access rośnie, muli przy kilku osobach i zdarzają się błędy pliku</td>
      <td>Przeniesienie danych do bazy SQL + kopie zapasowe</td>
    </tr>
    <tr>
      <td>Potrzebny dostęp z przeglądarki, telefonu, zdalnie i z uprawnieniami</td>
      <td>Lekka aplikacja webowa wdrażana etapami</td>
    </tr>
  </tbody>
</table>

<p>Jeśli masz taki „nietykalny” arkusz z makrami albo bazę MS Access, której nikt w firmie nie chce ruszyć — zajrzyj na <a href="/dane-i-analityka">Dane i analityka</a> i <a href="/#kontakt">opisz krótko, do czego służy</a>. Zaczniemy od bezpiecznej kopii i uczciwej oceny, która z trzech dróg najbardziej się opłaca.</p>`,
  },
  {
    slug: "laczenie-danych-z-wielu-zrodel-raporty",
    title: "Jak połączyć dane ze sklepu, magazynu, faktur i Excela w jeden spójny raport",
    description:
      "Rozproszone dane w 4 różnych programach to najczęstsza przyczyna ręcznego przeklejania i rozjazdów w liczbach. Zobacz 3 poziomy łączenia danych w małej firmie.",
    date: "2026-11-26",
    updatedAt: "2026-11-29",
    tags: ["SQL", "Integracje", "Dane i analityka"],
    pillar: "/dane-i-analityka",
    quickAnswer:
      "Aby mieć jedną wiarygodną wersję liczb ze sklepu, magazynu, faktur i Excela, najpierw ustal jeden wspólny klucz łączący dane (np. SKU produktu lub NIP klienta), a potem dobierz poziom do skali firmy: Power Query dla małych eksportów, lekką wspólną bazę SQL (np. PostgreSQL) dla wielu systemów albo automatyczny pulpit raportowy.",
    sources: [
      {
        label: "PostgreSQL — Oficjalna dokumentacja",
        url: "https://www.postgresql.org/docs/",
      },
      {
        label: "Microsoft Learn — Łączenie źródeł w Power Query",
        url: "https://learn.microsoft.com/pl-pl/power-query/power-query-what-is-power-query",
      },
    ],
    body: `<p>W większości firm liczby są rozrzucone przynajmniej po trzech–czterech miejscach: zamówienia wpadają w sklepie lub CRM, stany leżą w programie magazynowym, faktury w programie księgowym, a koszty reklam albo prowizje handlowców — w osobnym pliku Excel. Dopóki firma jest mała, ktoś raz w miesiącu siada i skleja to ręcznie. Potem pojawia się klasyczny problem: <strong>każdy dział ma inną kwotę sprzedaży za ten sam miesiąc</strong>.</p>

<h2>Krok zero, bez którego żadne narzędzie nie pomoże</h2>

<p>Zanim połączysz jakiekolwiek systemy, trzeba odpowiedzieć na dwa proste pytania:</p>

<ol>
  <li><strong>Co jest wspólnym identyfikatorem?</strong> Np. kod SKU produktu, numer zamówienia albo NIP kontrahenta. Jeśli w magazynie produkt nazywa się <code>Śruba M8x40</code>, a w sklepie <code>Śruba 8/40 ocynk</code> bez wspólnego kodu — trzeba wprowadzić małą tabelę mapującą.</li>
  <li><strong>Które źródło ma rację w razie rozbieżności?</strong> Np. przychód bierzemy z wystawionych faktur (po korektach), a nie z samych zamówień w koszyku.</li>
</ol>

<h2>Trzy poziomy łączenia danych — od najprostszego</h2>

<h3>Poziom 1: Folder eksportów + Power Query w Excelu</h3>
<p>Dla firm, które nie potrzebują raportów na żywo co minutę. Raz w tygodniu eksportujesz pliki z programów do jednego katalogu, a Power Query sam je oczyszcza, mapuje kody i skleja w jeden raport marży i sprzedaży. Koszt wdrożenia jest najniższy, a efekt widać od razu.</p>

<h3>Poziom 2: Mała, wspólna baza SQL + automatyczne pobieranie</h3>
<p>Gdy programy mają API albo dostęp do bazy danych, lekkie skrypty (lub workflow w n8n) co noc albo co godzinę pobierają świeże dane ze sklepu, programu fakturującego i magazynu do jednej bazy SQL (np. PostgreSQL). Dzięki temu masz historię zmian (np. jakie stany magazynowe były miesiąc temu — czego wiele programów nie przechowuje) i czyste tabele gotowe pod dowolny raport.</p>

<h3>Poziom 3: Automatyczny pulpit + powiadomienia o wyjątkach</h3>
<p>Na bazie z poziomu 2 łatwo położyć prosty dashboard (Power BI, Metabase albo lekki panel w przeglądarce) oraz alerty — np. powiadomienie, gdy spada marża na produkcie albo kończy się zapas najlepiej sprzedającego się towaru.</p>

<h2>Nie wymieniaj wszystkiego naraz</h2>

<p>Tak jak opisuję w wpisie <a href="/blog/integracja-systemow-it-w-firmie">Integracja systemów IT w firmie</a>, zwykle nie ma sensu wyrzucać sprawdzonych programów tylko dlatego, że nie mają idealnego raportowania. Lepiej zostawić narzędzia, które zespół dobrze zna, i dołożyć nad nimi cienką, niezawodną warstwę łączącą dane.</p>

<p>Jeśli chcesz sprawdzić, który z trzech poziomów najlepiej sprawdzi się przy Twoich programach — zobacz <a href="/dane-i-analityka">Dane i analityka</a> i <a href="/#kontakt">napisz, z jakich narzędzi korzystasz dziś</a>.</p>`,
  },

  // ── Phase 12: IT Support, Hardware, NAS, Backups & Domain Email ──
  {
    slug: "kopia-zapasowa-3-2-1-i-serwer-nas",
    title: "Kopia zapasowa 3-2-1 i serwer NAS — jak chronić zdjęcia i dokumenty firmy przed utratą",
    description:
      "Dlaczego sam dysk zewnętrzny w szufladzie albo RAID w serwerze to jeszcze nie backup? Prosty przewodnik po zasadzie 3-2-1 i dyskach sieciowych NAS.",
    date: "2026-11-25",
    updatedAt: "2026-11-29",
    tags: ["Kopie zapasowe", "Serwer NAS", "Wsparcie IT"],
    pillar: "/wsparcie-it",
    quickAnswer:
      "Bezpieczna kopia zapasowa dla domu i małej firmy opiera się na zasadzie 3–2–1: 3 kopie ważnych danych, na 2 różnych nośnikach (np. komputer + serwer NAS), w tym 1 kopia poza domem lub biurem (np. automatyczna, szyfrowana chmura). Pamiętaj też, że RAID w serwerze NAS chroni przed awarią jednego dysku, ale nie chroni przed przypadkowym usunięciem pliku ani wirusem szyfrującym.",
    sources: [
      {
        label: "CERT Polska (NASK) — Zalecenia bezpieczeństwa i ochrona przed ransomware",
        url: "https://cert.pl/",
      },
    ],
    body: `<p>O kopii zapasowej prawie nikt nie myśli wtedy, gdy wszystko działa. Temat wraca nagle — w dniu, gdy laptop nie chce się włączyć, telefon ze zdjęciami z ostatnich pięciu lat wpada do wody albo program księgowy odmawia posłuszeństwa na dwa dni przed terminem rozliczeń.</p>

<p>Dobre zabezpieczenie danych w domu i małej firmie nie wymaga budżetu korporacji. Wystarczy zrozumieć jedną prostą regułę i unikać dwóch popularnych pułapek.</p>

<h2>Zasada 3–2–1 po ludzku</h2>

<ul>
  <li><strong>3 kopie danych</strong> — oryginał, na którym pracujesz na co dzień, plus dwie niezależne kopie.</li>
  <li><strong>2 różne nośniki</strong> — np. dysk w komputerze oraz osobny dysk sieciowy (NAS) lub dysk zewnętrzny.</li>
  <li><strong>1 kopia poza lokalizacją</strong> — np. automatyczna, zaszyfrowana kopia wysyłana w nocy do chmury (na wypadek kradzieży sprzętu, przepięcia lub pożaru).</li>
</ul>

<h2>Dwa mity, przez które ludzie tracą pliki</h2>

<h3>Mit 1: „Mam dwa dyski w RAID na NAS-ie, więc mam backup”</h3>
<p><strong>RAID to nie kopia zapasowa.</strong> RAID sprawia, że gdy zepsuje się jeden z dysków w serwerze NAS, dalej możesz pracować i wymienić go bez przestoju. Jeśli jednak ktoś przypadkowo skasuje ważny folder albo komputer złapie wirusa szyfrującego (ransomware), zmiana natychmiast zapisze się na obu dyskach w RAID jednocześnie. Dlatego potrzebujesz osobnych migawek (<em>snapshots</em>) oraz kopii poza serwerem.</p>

<h3>Mit 2: „Mam dysk USB w szufladzie”</h3>
<p>Ręczne kopiowanie działa przez pierwszy miesiąc. Potem nikt o nim nie pamięta, aż nagle okazuje się, że ostatnia kopia na dysku USB jest sprzed półtora roku. Dobra kopia zapasowa musi być <strong>automatyczna</strong> i co jakiś czas przetestowana — czyli sprawdzona, czy plik rzeczywiście da się odtworzyć.</p>

<h2>Kiedy warto postawić serwer plików (NAS)</h2>

<p>Domowy lub firmowy serwer NAS (np. Synology lub QNAP) to ciche pudełko podłączone do routera, które daje trzy bardzo praktyczne rzeczy naraz:</p>

<ul>
  <li>wspólne, uporządkowane miejsce na dokumenty firmy lub zdjęcia rodzinne (z uprawnieniami dla domowników lub pracowników),</li>
  <li>automatyczne kopie zapasowe wszystkich komputerów i telefonów w tle,</li>
  <li>możliwość uruchomienia nocnej, zaszyfrowanej kopii najważniejszych folderów do taniej chmury (bez płacenia wielkich abonamentów za każdą osobę osobno).</li>
</ul>

<h2>Jak mogę pomóc</h2>

<p>Pomagam dobrać sprzęt (bez przepłacania za funkcje, których nie użyjesz), skonfigurować serwer NAS, automatyczne kopie zapasowe komputerów oraz szyfrowaną kopię w chmurze — zdalnie w całej Polsce oraz lokalnie po umówieniu w powiecie wyszkowskim i wołomińskim. Szczegóły znajdziesz na <a href="/wsparcie-it">Infrastruktura i wsparcie IT</a> oraz na stronie lokalnej <a href="/wsparcie-it/powiat-wyszkowski-wolominski">Wsparcie IT — powiat wyszkowski i wołomiński</a>.</p>`,
  },
  {
    slug: "wolny-komputer-i-slabe-wifi-diagnostyka",
    title: "Wolny komputer i słabe Wi-Fi w domu lub biurze — co sprawdzić, zanim kupisz nowy sprzęt",
    description:
      "Laptop włącza się kilka minut, a Wi-Fi znika w drugim pokoju? Zobacz 5 prostych rzeczy, które najczęściej rozwiązują problem bez wymiany komputera i drogiego abonamentu.",
    date: "2026-11-24",
    updatedAt: "2026-11-29",
    tags: ["Komputery", "Sieci Wi-Fi", "Wsparcie IT"],
    pillar: "/wsparcie-it",
    quickAnswer:
      "Większość kilkuletnich komputerów nie wymaga wymiany na nowe — najczęściej spowalnia je stary dysk HDD (zamiast SSD), zapchany do pełna dysk systemowy, przegrzewające się chłodzenie lub zbyt mało pamięci RAM. Z kolei przy słabym Wi-Fi problemem rzadko jest zbyt wolny internet od operatora, a dużo częściej złe ustawienie routera lub brak dodatkowego punktu dostępowego po kablu.",
    sources: [
      {
        label: "Microsoft — Porady dotyczące poprawy wydajności systemu Windows",
        url: "https://support.microsoft.com/pl-pl/windows/porady-dotycz%C4%85ce-poprawy-wydajno%C5%9Bci-komputera-w-systemie-windows-b3b3ef5b-5953-fb6a-2528-4bbed82fba96",
      },
    ],
    body: `<p>Bardzo często spotykam komputery, które właściciel chce już spisać na straty, bo „system uruchamia się pięć minut, a przeglądarka się zacina”. W praktyce w większości takich przypadków sam procesor spokojnie wystarczyłby jeszcze na kilka lat biurowej czy domowej pracy — wąskim gardłem jest jedna z kilku prostych rzeczy.</p>

<h2>Co sprawdzić przy wolnym komputerze (zanim kupisz nowy)</h2>

<ol>
  <li><strong>Dysk twardy (HDD zamiast SSD)</strong> — jeśli komputer nadal ma klasyczny dysk talerzowy, sama wymiana na dysk SSD i przeniesienie systemu daje największy skok szybkości, jaki da się odczuć gołym okiem.</li>
  <li><strong>Zapchany dysk systemowy (C:)</strong> — dyski SSD mocno zwalniają, gdy wolnego miejsca zostaje mniej niż 10–15%. Warto posprzątać stare pobrane pliki, kopie i tymczasowe dane aktualizacji.</li>
  <li><strong>Pamięć RAM</strong> — dziś przy kilku otwartych kartach przeglądarki, poczcie i Excelu 8 GB RAM to absolutne minimum, a dołożenie kości do 16 GB kosztuje ułamek ceny nowego laptopa.</li>
  <li><strong>Programy startujące w tle</strong> — komunikatory, aktualizatory drukarek, chmury i nieużywane dodatki potrafią zjadać połowę zasobów od pierwszej sekundy po włączeniu.</li>
  <li><strong>Chłodzenie i kurz</strong> — gdy wentylator wyje, a obudowa parzy, procesor sam obniża taktowanie, żeby się nie spalić. Czyszczenie chłodzenia i wymiana zaschniętej pasty termoprzewodzącej często przywracają komputerowi drugą młodość.</li>
</ol>

<h2>Dlaczego Wi-Fi słabo działa, mimo „szybkiego internetu” na umowie</h2>

<p>Podpisujesz umowę na szybki światłowód, a na piętrze albo w biurze za grubą ścianą rozmowy wideo dalej się zacinają. Zazwyczaj winne są trzy rzeczy:</p>

<ul>
  <li><strong>Router schowany w szafce lub w rogu domu</strong> — każda ściana z żelbetu, lustro i ogrzewanie podłogowe mocno tłumią sygnał 5 GHz.</li>
  <li><strong>Zwykłe „wzmacniacze” (repeatery) wpinane do gniazdka</strong> — często pokazują pełny zasięg na ikonie, ale dzielą realną prędkość na pół i powodują zrywanie połączeń.</li>
  <li><strong>Brak punktu dostępowego po kablu (Access Point / przewodowy Mesh)</strong> — jeśli tylko da się poprowadzić jeden kabel sieciowy na piętro lub do drugiej części biura, dodatkowy punkt dostępowy rozwiązuje problem stabilnie i na lata.</li>
</ul>

<h2>Kiedy warto zlecić przegląd</h2>

<p>Jeśli przed zakupem nowego laptopa chcesz uczciwie sprawdzić, czy obecny sprzęt da się tanio przyspieszyć, albo chcesz raz na zawsze uporządkować domową lub firmową sieć Wi-Fi — sprawdź stronę <a href="/wsparcie-it">Wsparcie IT</a> lub ofertę lokalną dla <a href="/wsparcie-it/powiat-wyszkowski-wolominski">powiatu wyszkowskiego i wołomińskiego</a> (po wcześniejszym umówieniu, a w sprawach systemowych również zdalnie w całej Polsce).</p>`,
  },
  {
    slug: "poczta-firmowa-we-wlasnej-domenie-spf-dkim-dmarc",
    title: "Poczta firmowa we własnej domenie — jak ustawić SPF, DKIM i DMARC, żeby maile nie wpadały do spamu",
    description:
      "Twoje oferty i faktury trafiają u klientów do spamu albo wysyłasz je z darmowego adresu? Proste wyjaśnienie poczty we własnej domenie oraz rekordów SPF, DKIM i DMARC.",
    date: "2026-11-23",
    updatedAt: "2026-11-29",
    tags: ["Poczta firmowa", "Bezpieczeństwo", "Wsparcie IT"],
    pillar: "/wsparcie-it",
    quickAnswer:
      "Od 2024 roku najwięksi dostawcy poczty (m.in. Gmail, Yahoo, Microsoft) zaostrzyli wymagania wobec nadawców: bez poprawnie ustawionych wpisów DNS (SPF, DKIM i DMARC) wiadomości z firmowej domeny znacznie częściej wpadają do spamu albo są odrzucane. Te trzy wpisy ustawia się raz w panelu domeny i chronią też firmę przed podszywaniem się pod jej adres.",
    sources: [
      {
        label: "IETF RFC 7208 — Sender Policy Framework (SPF)",
        url: "https://datatracker.ietf.org/doc/html/rfc7208",
      },
      {
        label: "IETF RFC 6376 — DomainKeys Identified Mail (DKIM)",
        url: "https://datatracker.ietf.org/doc/html/rfc6376",
      },
      {
        label: "IETF RFC 7489 — DMARC",
        url: "https://datatracker.ietf.org/doc/html/rfc7489",
      },
    ],
    body: `<p>Wiele firm ma już własną stronę internetową i domenę, ale faktury albo wyceny nadal wysyła z darmowych skrzynek na <code>@gmail.com</code>, <code>@wp.pl</code> czy <code>@o2.pl</code>. A jeśli już mają pocztę typu <code>kontakt@twojafirma.pl</code>, często dziwią się, dlaczego klient mówi: <em>„nic nie dostałem — o, faktycznie, wpadło do spamu”</em>.</p>

<p>Przyczyna niemal zawsze leży w trzech krótkich wpisach technicznych w ustawieniach domeny (DNS), o których przy zakładaniu poczty bardzo łatwo zapomnieć.</p>

<h2>SPF, DKIM i DMARC — wytłumaczone po ludzku</h2>

<table>
  <thead>
    <tr>
      <th>Wpis DNS</th>
      <th>Co robi prostym językiem</th>
      <th>Co grozi, gdy go brakuje</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>SPF</strong></td>
      <td>Lista serwerów, którym Twoja domena pozwala wysyłać maile w jej imieniu (np. hosting poczty + program do faktur).</td>
      <td>Serwer odbiorcy nie wie, czy mail naprawdę wyszedł z Twojego serwera, i podnosi ocenę spamową.</td>
    </tr>
    <tr>
      <td><strong>DKIM</strong></td>
      <td>Cyfrowa pieczęć dodawana do każdej wiadomości — potwierdza, że nikt po drodze nie zmienił treści maila.</td>
      <td>Gmail i Microsoft coraz częściej odrzucają lub filtrują niepodpisane wiadomości z własnych domen.</td>
    </tr>
    <tr>
      <td><strong>DMARC</strong></td>
      <td>Instrukcja dla skrzynek odbiorców, co zrobić, gdy ktoś podszywa się pod Twoją domenę (bez poprawnego SPF/DKIM).</td>
      <td>Oszuści mogą łatwiej wysłać fałszywą fakturę wyglądającą jak mail z Twojej firmy.</td>
    </tr>
  </tbody>
</table>

<h2>Trzy najczęstsze błędy przy konfiguracji poczty firmowej</h2>

<ul>
  <li><strong>Dwa osobne rekordy SPF</strong> — w DNS wolno mieć tylko jeden wpis <code>v=spf1</code>; dwa osobne sprawiają, że oba przestają być ważne.</li>
  <li><strong>Pominięcie zewnętrznych nadawców</strong> — jeśli faktury wysyła osobny program księgowy albo formularz na stronie WWW, jego serwer także musi być dopisany do SPF i podpisany DKIM.</li>
  <li><strong>Brak kopii i migracji przy zmianie hostingu</strong> — przeniesienie poczty do innego dostawcy bez wcześniejszego zgrania skrzynek IMAP i sprawdzenia rekordów MX potrafi przerwać odbiór maili na cały dzień.</li>
</ul>

<h2>Porządek w poczcie raz a dobrze</h2>

<p>Ustawienie poczty we własnej domenie, migracja starych wiadomości, konfiguracja SPF/DKIM/DMARC oraz podpięcie telefonów i komputerów w firmie to zwykle jednorazowa praca na kilka godzin — a efekt zostaje na lata. Jeśli chcesz sprawdzić, czy Twoja domena jest dziś dobrze skonfigurowana, zobacz <a href="/wsparcie-it">Wsparcie IT</a> albo <a href="/#kontakt">wyślij adres domeny w formularzu kontaktowym</a>.</p>`,
  },
];
