export const brandName = "gotovalues";

export const socialLinks = {
  facebook: "https://www.facebook.com/gotovalues",
  github: "https://github.com/gotovalues",
  rss: "/feed.xml",
} as const;

export type ServiceRoute =
  | "/automatyzacja"
  | "/dane-i-analityka"
  | "/aplikacje"
  | "/wsparcie-it";

export type OfferPillar = {
  title: string;
  href: ServiceRoute;
  ctaLabel: string;
  description: string;
  bullets: string[];
};

type ApproachPoint = {
  title: string;
  description: string;
};

export type AudiencePath = {
  eyebrow: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
};

export type ServiceLandingContent = {
  slug: ServiceRoute;
  title: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  ctaLabel: string;
  panelLabel: string;
  panelItems: string[];
  chips: string[];
  whenHeading: string;
  whenItems: Array<{ title: string; description: string }>;
  scopeHeading: string;
  scopeItems: Array<{ title: string; description: string }>;
  processHeading: string;
  processSteps: Array<{ title: string; description: string }>;
  contactHeading: string;
  contactIntro: string;
  contactPoints: string[];
  formLabel: string;
  formPlaceholder: string;
};

export type OfferPackage = {
  id: string;
  name: string;
  price: string;
  audience: string;
  summary: string;
  items: string[];
  note?: string;
};

export type ToolCategory = {
  title: string;
  problem: string;
  solution: string;
};

export type ProductCard = {
  name: string;
  category: "public" | "private";
  summary: string;
  stack: string[];
  impact: string;
  url?: string;
  screenshot: {
    src: string;
    alt: string;
  };
};

export const siteContent = {
  brand: {
    name: brandName,
    angle:
      "Lekkie aplikacje i narzędzia wewnętrzne na miarę dla firm, budowane szybko z pomocą AI, z bezpieczeństwem, wdrożeniem i utrzymaniem. Do tego automatyzacja, dane i wsparcie IT.",
    eyebrow: "Dla firm i osób prywatnych · zdalnie i lokalnie po umówieniu",
    headline: "Aplikacja na miarę w dni, nie miesiące",
    intro:
      "Buduję lekkie narzędzia dla firm, które utknęły w Excelu, mailach i ręcznym przepisywaniu danych. Prototyp do obejrzenia w kilka dni, stały zakres i cena przed startem, kod i dane zostają u Ciebie.",
    cta: {
      primary: {
        label: "Umów diagnozę",
        href: "#kontakt",
      },
      secondary: {
        label: "Zobacz pakiety",
        href: "#pakiety",
      },
    },
    audiencePaths: [
      {
        eyebrow: "Dla firm",
        title: "Własne narzędzie zamiast Excela i ręcznego przepisywania",
        description:
          "Panele zleceń, rejestry dokumentów i automatyczne raporty w przeglądarce — ze stałym zakresem, ceną przed startem i opieką po wdrożeniu.",
        linkLabel: "Zobacz pakiety",
        href: "#pakiety",
      },
      {
        eyebrow: "Wsparcie IT i osoby prywatne",
        title: "Komputery, sieci, serwery plików i bieżąca pomoc",
        description:
          "Instalacja i przyspieszanie komputerów, dyski sieciowe (NAS), Wi-Fi, poczta i automatyczne kopie zapasowe — zdalnie lub lokalnie po umówieniu.",
        linkLabel: "Szczegóły wsparcia IT",
        href: "/wsparcie-it",
      },
    ] satisfies AudiencePath[],
  },
  offer: {
    pillars: [
      {
        title: "Automatyzacja i integracje",
        href: "/automatyzacja",
        ctaLabel: "Więcej o automatyzacji",
        description:
          "Łączę programy, pocztę i arkusze tak, żeby nie trzeba było przepisywać tych samych informacji ręcznie.",
        bullets: [
          "automatyczne przenoszenie danych między pocztą, Excelem i programami firmowymi",
          "uporządkowany obieg dokumentów, zamówień, zgłoszeń i powtarzalnych zadań",
          "automatyczne odczytywanie dokumentów (PDF/skany) i pomoc AI tam, gdzie realnie oszczędza czas",
        ],
      },
      {
        title: "Dane i analityka",
        href: "/dane-i-analityka",
        ctaLabel: "Więcej o danych",
        description:
          "Zamieniam rozproszone pliki Excela i bazy w czytelne zestawienia, które odświeżają się same.",
        bullets: [
          "raporty w Excelu odświeżane jednym kliknięciem (Power Query, Power Pivot, makra VBA)",
          "czytelne wykresy i zestawienia na żywo (Power BI) oraz porządkowanie baz danych (SQL)",
          "tworzenie, naprawa i rozbudowa istniejących baz MS Access",
        ],
      },
      {
        title: "Aplikacje i oprogramowanie",
        href: "/aplikacje",
        ctaLabel: "Więcej o aplikacjach",
        description:
          "Buduję proste w obsłudze programy działające w przeglądarce wtedy, gdy Excel albo gotowe programy już nie wystarczają.",
        bullets: [
          "własne panele do obsługi zleceń, dokumentów, klientów i wyszukiwania informacji",
          "szybkie, przejrzyste strony internetowe dopasowane do realnej oferty",
          "wszystkie konta, pliki i dostęp do stworzonego narzędzia zostają po Twojej stronie",
        ],
      },
      {
        title: "Infrastruktura i wsparcie IT",
        href: "/wsparcie-it",
        ctaLabel: "Więcej o wsparciu IT",
        description:
          "Pomagam firmom i osobom prywatnym ze sprzętem, siecią, pocztą i kopiami zapasowymi — zdalnie i lokalnie po umówieniu.",
        bullets: [
          "instalacja, konfiguracja i modernizacja komputerów, serwerów plików (NAS) oraz sieci Wi-Fi",
          "poczta we własnej domenie (Microsoft 365, Google Workspace) i automatyczne kopie zapasowe",
          "doradztwo przy zakupie sprzętu, porządek w hasłach i planowane wsparcie IT",
        ],
      },
    ] satisfies OfferPillar[],
  },
  packages: {
    heading: "Pakiety współpracy",
    intro:
      "Zaczynam od diagnozy. Jeśli wystarczy konfiguracja obecnych narzędzi, nie proponuję budowy aplikacji. Każdy pakiet ma stały zakres i cenę ustaloną przed startem, a płatność dzielę na etapy.",
    rules: [
      "zakres i cena przed startem",
      "płatność etapami",
      "kod, konta i dane zostają u Ciebie",
      "bez stałej umowy abonamentowej na start",
    ],
    items: [
      {
        id: "diagnoza-i-prototyp",
        name: "Diagnoza i prototyp",
        price: "cena ustalana przed startem",
        audience: "Dla firmy, która nie wie, czy aplikacja ma sens.",
        summary: "Sprawdzam proces i pokazuję prototyp, zanim wydasz pieniądze na wdrożenie.",
        items: [
          "rozmowa 60–90 minut o procesie",
          "mapa procesu: co dziś robi człowiek, a co może robić narzędzie",
          "klikalny prototyp albo demo na danych fikcyjnych",
          "wycena wdrożenia ze stałym zakresem",
        ],
        note: "Koszt diagnozy zaliczam na wdrożenie zamówione w ciągu 30 dni.",
      },
      {
        id: "narzedzie-wewnetrzne",
        name: "Narzędzie wewnętrzne",
        price: "wycena po diagnozie",
        audience: "Jeden proces, jedna aplikacja w przeglądarce.",
        summary: "Rejestr, panel zleceń, wyszukiwarka dokumentów albo podobny zakres.",
        items: [
          "logowanie i role użytkowników",
          "import i eksport Excel/CSV",
          "wdrożenie u Ciebie lub na Twoim serwerze, kopia zapasowa",
          "szkolenie zespołu (1 h) i instrukcja",
          "30 dni poprawek w ustalonym zakresie",
        ],
      },
      {
        id: "aplikacja-z-automatyzacja-i-ai",
        name: "Aplikacja z automatyzacją i AI",
        price: "wycena po diagnozie",
        audience: "Gdy narzędzie ma samo czytać dokumenty i łączyć programy.",
        summary: "Wszystko z pakietu narzędzia wewnętrznego, plus automatyzacja pracy z dokumentami i danymi.",
        items: [
          "OCR i odczytywanie dokumentów z weryfikacją człowieka",
          "integracje: poczta, CRM, sklep, magazyn, faktury",
          "alerty błędów i raporty automatyczne",
          "60 dni poprawek w ustalonym zakresie",
        ],
      },
      {
        id: "ratunek-po-vibe-codingu",
        name: "Ratunek po vibe codingu",
        price: "audyt — wycena po rozmowie",
        audience: "Masz aplikację zbudowaną z AI, która działa „prawie”?",
        summary: "Sprawdzam bezpieczeństwo i porządkuję to, co trzeba, zanim aplikacja trafi do codziennej pracy.",
        items: [
          "audyt bezpieczeństwa: hasła, uprawnienia, dane, kopie zapasowe",
          "lista błędów krytycznych i plan naprawy z wyceną",
          "naprawa i dokumentacja w osobnym, stałym zakresie",
        ],
      },
      {
        id: "opieka-miesieczna",
        name: "Opieka miesięczna",
        price: "wycena indywidualna",
        audience: "Po wdrożeniu, żeby narzędzie działało bez niespodzianek.",
        summary: "Aktualizacje, kopie zapasowe i drobne zmiany w jednym pakiecie.",
        items: [
          "aktualizacje i monitoring",
          "kopie zapasowe i test odtworzenia raz na kwartał",
          "drobne zmiany do 2 h miesięcznie",
          "priorytetowa reakcja w dni robocze, bez dyżuru 24/7",
        ],
      },
    ] satisfies OfferPackage[],
    pricingFaq: [
      {
        q: "Jak ustalana jest cena?",
        a: "Cenę ustalam po diagnozie, w zamkniętym etapie: stały zakres i cena przed startem prac — bez dokładania kosztów w trakcie ustalonego etapu.",
      },
      {
        q: "Czy diagnoza zobowiązuje do wdrożenia?",
        a: "Nie. Dostajesz mapę procesu, prototyp i wycenę. Możesz wdrożyć narzędzie ze mną, później albo wcale. Jeśli zamówisz wdrożenie w ciągu 30 dni, koszt diagnozy zaliczam na wdrożenie.",
      },
      {
        q: "Co jeśli wystarczy Excel albo gotowy program?",
        a: "Powiem to wprost na diagnozie i zaproponuję tańszą drogę: konfigurację obecnych narzędzi, automatyzację arkusza albo gotowy program. Aplikację buduję tylko wtedy, gdy ma to sens.",
      },
      {
        q: "Czy muszę podpisywać opiekę miesięczną?",
        a: "Nie. Opieka jest opcjonalna. Mogę też przekazać kod, konta i dokumentację tak, aby Twoja firma utrzymywała narzędzie samodzielnie.",
      },
    ],
  },
  toolCategories: {
    heading: "Jakie narzędzia buduję",
    intro:
      "Poniżej kategorie narzędzi, bez nazw klientów i bez danych z wdrożeń. Opisy mają charakter ilustracyjny i pokazują rodzaj problemu, który takie narzędzie rozwiązuje.",
    items: [
      {
        title: "Rejestr dokumentów z OCR i wyszukiwaniem treści",
        problem: "Dokumenty leżą w mailach, folderach i skanach, a znalezienie właściwego zajmuje minuty.",
        solution: "Jedna wyszukiwarka z odczytem treści, statusami i uprawnieniami użytkowników.",
      },
      {
        title: "Panel kontroli realizacji budżetu",
        problem: "Wydatki i limity są rozproszone po arkuszach, a obraz całości powstaje ręcznie.",
        solution: "Panel z bieżącymi zestawieniami, importem danych i alertami przekroczeń.",
      },
      {
        title: "Anonimizacja skanów dokumentów on-prem",
        problem: "Dokumenty z danymi osobowymi trzeba przygotować do udostępnienia, bez wysyłania ich do chmury.",
        solution: "Narzędzie działające lokalnie, bez dostępu do internetu, z kontrolą człowieka przed zapisem.",
      },
      {
        title: "Edytor PDF do codziennej pracy biura",
        problem: "Łączenie, dzielenie, anonimizacja i zmniejszanie PDF-ów wymaga kilku programów albo drogich licencji.",
        solution: "Proste narzędzie w przeglądarce lub sieci lokalnej, dopasowane do powtarzalnych zadań zespołu.",
      },
      {
        title: "Panel zleceń i statusów dla zespołu",
        problem: "Status spraw trzeba dopytywać w mailach i telefonach, bo nie ma jednego miejsca pracy.",
        solution: "Lista zleceń, odpowiedzialne osoby, terminy i historia zmian w jednym widoku.",
      },
      {
        title: "Automatyczne raporty z Excela",
        problem: "Zestawienia powstają co tydzień przez ręczne łączenie plików i poprawianie formuł.",
        solution: "Raport odświeżany jednym kliknięciem, z tych samych plików, które firma już ma.",
      },
    ] satisfies ToolCategory[],
  },
  aiSafety: {
    heading: "AI tak, ale bezpiecznie",
    intro:
      "AI przyspiesza budowę narzędzia, ale za wynik odpowiadam ja — nie model językowy. Dlatego każde wdrożenie ma granice, kopie zapasowe i kontrolę człowieka tam, gdzie błąd kosztuje.",
    points: [
      {
        title: "Człowiek odpowiada za wynik",
        description:
          "Kod i decyzje sprawdzam przed wdrożeniem. AI jest narzędziem pracy, a nie zastępstwem za testy i przegląd bezpieczeństwa.",
      },
      {
        title: "Dane zostają u Ciebie",
        description:
          "Modele AI stosuję tylko tam, gdzie realnie oszczędzają czas, z weryfikacją człowieka. Wrażliwe dokumenty mogą działać lokalnie, bez wysyłania do chmury.",
      },
      {
        title: "Kopie, role i dziennik zmian",
        description:
          "Logowanie, uprawnienia użytkowników, kopie zapasowe i historia zmian są częścią zakresu, a nie dodatkiem dokupowanym później.",
      },
      {
        title: "Utrzymanie albo czyste przekazanie",
        description:
          "Po wdrożeniu możesz wybrać opiekę miesięczną albo przejąć kod, konta i dokumentację na zasadach ustalonych przed startem.",
      },
    ] satisfies ApproachPoint[],
  },
  products: {
    public: [
      {
        name: "Cavi",
        category: "public",
        summary: "Aplikacja webowa z własnym workflow i funkcjami AI.",
        stack: ["aplikacja webowa", "AI"],
        impact: "Przykład narzędzia, które prowadzi użytkownika przez konkretny proces.",
        url: "https://cavi.gotova.pl/",
        screenshot: {
          src: "/images/products/cavi-live.jpg",
          alt: "Strona startowa Cavi: kreator CV, skaner CV pod ATS i analizator profilu LinkedIn.",
        },
      },
      {
        name: "Akta",
        category: "public",
        summary: "System do pracy z dokumentami i uporządkowanymi danymi.",
        stack: ["dokumenty", "wyszukiwanie"],
        impact: "Przykład pracy z wyszukiwaniem i strukturą danych.",
        url: "https://akta.gotova.pl",
        screenshot: {
          src: "/images/products/akta-live.jpg",
          alt: "Strona startowa Akta: wyszukiwarka archiwów genealogicznych.",
        },
      },
    ] satisfies ProductCard[],
    private: [
      {
        name: "OCR dla dokumentów operacyjnych",
        category: "private",
        summary: "Prywatne wdrożenie do odczytu dokumentów i kontroli jakości danych.",
        stack: ["OCR", "walidacja"],
        impact: "Anonimowy przykład automatyzacji pracy z dokumentami.",
        screenshot: {
          src: "/images/private/ocr-operations.svg",
          alt: "Widok prywatnego wdrożenia OCR do przetwarzania dokumentów i kontroli pipeline'u.",
        },
      },
      {
        name: "Workflow tłumaczenia i normalizacji akt",
        category: "private",
        summary: "Prywatne wdrożenie do czyszczenia OCR i porządkowania danych.",
        stack: ["normalizacja", "dokumenty"],
        impact: "Anonimowy przykład przygotowania danych do dalszej pracy.",
        screenshot: {
          src: "/images/private/akta-translate.svg",
          alt: "Widok prywatnego wdrożenia do tłumaczenia i strukturyzacji treści dokumentów archiwalnych.",
        },
      },
    ] satisfies ProductCard[],
  },
  approach: {
    eyebrow: "Jak pracuję",
    headline: "Planowo, etapami i bez zbędnej złożoności",
    points: [
      {
        title: "Najpierw diagnoza, potem technologia",
        description:
          "Zanim zaproponuję budowę narzędzia lub zakup sprzętu, sprawdzam, gdzie realnie powstaje wąskie gardło.",
      },
      {
        title: "Zamknięte etapy i jasny zakres",
        description:
          "Większe prace dzielę na konkretne etapy z określonym rezultatem, terminem i wyceną przed startem.",
      },
      {
        title: "Jeden bezpośredni kontakt",
        description:
          "Od pierwszej rozmowy po wdrożenie rozmawiasz bezpośrednio z osobą, która projektuje i realizuje rozwiązanie.",
      },
      {
        title: "Kontrola po Twojej stronie",
        description:
          "Konta, domeny, kopie zapasowe, poufność i prawa do rozwiązań ustalamy wprost przed rozpoczęciem prac.",
      },
    ] satisfies ApproachPoint[],
  },
  about: {
    title: "O gotovalues",
    headline: "Technologia wytłumaczona prostym językiem — bez pośredników.",
    role: "Jedna osoba od diagnozy problemu po działające rozwiązanie — w IT, danych i oprogramowaniu.",
    summary:
      "Nie musisz znać nazw programów ani technicznych skrótów. Wystarczy opisać własnymi słowami, co zajmuje za dużo czasu albo sprawia problem — dobieram najprostsze rozwiązanie: od konfiguracji sprzętu i Excela po własny program w przeglądarce.",
    points: [
      {
        label: "Excel, raporty i dane",
        value:
          "porządkowanie arkuszy i baz, raporty odświeżane automatycznie (Power Query, Power Pivot, makra VBA, Power BI, MS Access, SQL).",
      },
      {
        label: "Programy i wsparcie IT",
        value:
          "narzędzia w przeglądarce i łączenie programów (Next.js, Python) oraz konfiguracja komputerów, serwerów (NAS), sieci i kopii zapasowych.",
      },
      {
        label: "Obszar działania",
        value:
          "zdalnie w całej Polsce; sprawy sprzętowe i instalacyjne lokalnie po umówieniu (powiat wyszkowski i wołomiński).",
      },
    ],
  },
  contact: {
    intro:
      "Nie musisz znać technicznych nazw — napisz kilka zdań zwykłym językiem, co chcesz usprawnić albo z czym masz kłopot (Excel, raporty, powtarzalna praca, strona, komputer, serwer czy poczta). Jeśli temat wykracza poza mój zakres, powiem to wprost na początku.",
    signals: [
      {
        label: "E-mail",
        value: "kontakt@gotovalues.com",
        href: "mailto:kontakt@gotovalues.com",
      },
      {
        label: "Odpowiedź",
        value: "Odpowiadam w dni robocze.",
      },
      {
        label: "Tryb pracy",
        value: "Zdalnie (cała Polska) · lokalnie po umówieniu (pow. wyszkowski i wołomiński).",
      },
    ],
  },
  aiSummary: {
    title: "gotovalues — aplikacje na miarę, automatyzacja, dane i wsparcie IT",
    positioning:
      "gotovalues buduje lekkie aplikacje i narzędzia wewnętrzne na miarę dla firm, szybko z pomocą AI, z bezpieczeństwem, wdrożeniem i utrzymaniem, w pakietach: diagnoza i prototyp, narzędzie wewnętrzne, aplikacja z automatyzacją i AI, audyt aplikacji po vibe codingu, opieka miesięczna. Cenę ustala po diagnozie, w zamkniętym etapie. Do tego automatyzacja i integracje, dane i analityka (Power Query, Power Pivot, Power BI, makra VBA, MS Access, SQL) oraz infrastruktura i wsparcie IT (komputery, serwery, NAS, sieci, kopie zapasowe). Praca zdalna w całej Polsce oraz sprawy sprzętowe po umówieniu (powiat wyszkowski i wołomiński).",
    sitemap: "https://gotovalues.com/sitemap.xml",
    bestFor: [
      "firmy tracące czas na ręczne przepisywanie danych między pocztą, arkuszami, ERP i CRM",
      "firmy potrzebujące raportów w Power BI, automatyzacji Excela (Power Query, Power Pivot, makra VBA), wsparcia baz MS Access lub dedykowanej aplikacji webowej",
      "firmy i osoby prywatne szukające wsparcia IT: instalacji i konfiguracji komputerów, serwerów (NAS), sieci, poczty i kopii zapasowych",
    ],
    notFor: [
      "organizacje wymagające całodobowych dyżurów awaryjnych 24/7 i natychmiastowego serwisu SLA",
      "rozległe wdrożenia ERP dla setek użytkowników wymagające dużego zespołu wdrożeniowego",
    ],
    proof: [
      "aplikacje i narzędzia wewnętrzne na miarę w pakietach ze stałym zakresem",
      "automatyzacja i integracje",
      "dane i analityka",
      "infrastruktura i wsparcie IT",
    ],
  },
  comparisonLanding: {
    eyebrow: "Jak pracuję",
    headline: "Od konkretnego problemu do rozwiązania dopasowanego do skali",
    intro:
      "Zaczynam od zrozumienia, co w codziennej pracy zabiera najwięcej czasu albo powoduje błędy. Dopiero potem wybieram poziom rozwiązania — konfigurację obecnych narzędzi lub sprzętu, integrację danych, automatyzację albo dedykowaną aplikację webową.",
    audiences: [
      {
        slug: "proces-przed-kodem",
        title: "Najpierw diagnoza, dopiero potem budowa",
        pain: "Gdy zlecenie powiela stare obejście zamiast źródła problemu, napisanie nowego oprogramowania utrwala tylko zbędną pracę.",
        gotovaluesAdvantage: [
          "sprawdzam, czy wystarczy konfiguracja narzędzi, z których już korzystasz",
          "łączę analizę procesu, dane, kod i infrastrukturę IT w jednym bezpośrednim kontakcie",
          "dzielę pracę na zamknięte etapy z jasnym kryterium odbioru przed startem",
        ],
      },
      {
        slug: "automatyzacja-i-aplikacja",
        title: "Integracja, gdy wystarczy. Aplikacja, gdy jest potrzebna.",
        pain: "Gotowe narzędzia sprawdzają się w standardowych zadaniach, ale przy własnych widokach pracy, wyjątkach i kontroli danych bywają zbyt sztywne.",
        gotovaluesAdvantage: [
          "łączę istniejące arkusze, pocztę i systemy zamiast wymieniać całe środowisko",
          "buduję dedykowany interfejs webowy wtedy, gdy potrzebujesz jednego miejsca pracy",
          "przekazuję kod, konta i dokumentację na zasadach ustalonych przed startem",
        ],
      },
    ],
    cta: {
      label: "Opisz temat do uporządkowania",
      href: "#kontakt",
    },
  },
  serviceLandings: {
    automatyzacja: {
      slug: "/automatyzacja",
      title: "Automatyzacja procesów i integracje systemów",
      metaDescription:
        "Automatyzacja powtarzalnej pracy i łączenie programów (poczta, Excel, systemy firmowe, dokumenty PDF) — bez ręcznego przepisywania danych.",
      eyebrow: "Automatyzacja i integracje",
      headline: "Koniec z ręcznym przepisywaniem tych samych danych między programami.",
      intro:
        "Łączę pocztę, arkusze Excela i programy, z których już korzystasz, żeby dokumenty, zamówienia i informacje przepływały same — a Ty lub zespół oszczędzali godziny każdego tygodnia.",
      ctaLabel: "Opisz, co chcesz zautomatyzować",
      panelLabel: "Typowe zastosowania",
      panelItems: [
        "automatyczne przenoszenie danych między pocztą, Excelem i programami firmowymi",
        "uporządkowany obieg dokumentów, zgłoszeń, faktur i powiadomień",
        "automatyczne odczytywanie PDF-ów i skanów (OCR/AI) z kontrolą człowieka",
      ],
      chips: ["łączenie programów", "automatyzacja", "odczyt PDF / OCR", "AI", "poczta i Excel"],
      whenHeading: "Kiedy automatyzacja daje realny zwrot",
      whenItems: [
        {
          title: "Te same dane w kilku miejscach",
          description:
            "Informacje z maila, PDF-ów i arkuszy są ręcznie przepisywane do kolejnego programu, co zabiera czas i powoduje przypadkowe pomyłki.",
        },
        {
          title: "Statusy trzeba dopytywać ręcznie",
          description:
            "Ustalenie, na jakim etapie jest sprawa lub zlecenie, wymaga przeszukiwania skrzynek mailowych i wykonywania telefonów.",
        },
        {
          title: "Gotowe narzędzia przestają wystarczać",
          description:
            "Proste automatyzacje zacinają się na nietypowych dokumentach, wymagają ręcznego poprawiania albo generują coraz wyższe opłaty.",
        },
      ],
      scopeHeading: "Jakie rozwiązania wdrażam",
      scopeItems: [
        {
          title: "Łączenie programów i arkuszy",
          description:
            "Spinam istniejące programy, pocztę, bazy i arkusze (integracje i API) — bez wyrzucania narzędzi, które już dobrze znasz.",
        },
        {
          title: "Obieg dokumentów i zgłoszeń",
          description:
            "Automatyczne tworzenie powtarzalnych dokumentów z firmowych szablonów, porządkowanie załączników i kierowanie spraw do właściwych osób.",
        },
        {
          title: "Praktyczne AI i odczyt dokumentów",
          description:
            "Wykorzystanie AI i odczytu tekstu (OCR) wyłącznie tam, gdzie realnie skraca pracę — zawsze z możliwością szybkiego sprawdzenia wyniku przez człowieka.",
        },
      ],
      processHeading: "Jak przebiega realizacja",
      processSteps: [
        {
          title: "1. Rozmowa prostym językiem",
          description:
            "Pokazujesz, jak praca wygląda dzisiaj i gdzie znika najwięcej czasu — nie potrzebujesz żadnej dokumentacji technicznej.",
        },
        {
          title: "2. Wybór najprostszej drogi",
          description:
            "Sprawdzam, czy wystarczy konfiguracja obecnych programów, proste połączenie automatyczne czy mały dedykowany moduł.",
        },
        {
          title: "3. Pierwszy zamknięty etap",
          description:
            "Uruchamiamy usprawnienie dla jednej wybranej czynności, sprawdzamy jak działa w praktyce i przekazuję prostą instrukcję.",
        },
      ],
      contactHeading: "Opisz czynność, która zabiera zbyt dużo ręcznej pracy",
      contactIntro:
        "Wystarczy kilka zdań własnymi słowami: skąd przychodzą dane i dokąd trzeba je dziś przepisywać. Powiem wprost, czy da się to zautomatyzować i ile to zajmie.",
      contactPoints: [
        "nie potrzebujesz wiedzy technicznej ani gotowej specyfikacji",
        "przed startem ustalamy jasny zakres, termin i wycenę",
        "jeśli automatyzacja się nie opłaca — powiem to wprost",
      ],
      formLabel: "Opisz powtarzalną pracę",
      formPlaceholder:
        "Np. przychodzą zamówienia mailem albo faktury w PDF i trzeba je ręcznie przepisywać do Excela lub innego programu...",
    },
    dane: {
      slug: "/dane-i-analityka",
      title: "Dane i analityka — Excel, Power Query, Power Pivot, Power BI, VBA, Access i SQL",
      metaDescription:
        "Porządkowanie arkuszy i automatyczne raporty: Excel (Power Query, Power Pivot, makra VBA), czytelne wykresy w Power BI, bazy MS Access i SQL.",
      eyebrow: "Dane i analityka",
      headline: "Raporty i zestawienia, które odświeżają się same — bez ręcznego sklejania plików.",
      intro:
        "Pomagam uporządkować rozproszone arkusze Excela i bazy danych tak, żeby aktualne wyniki były dostępne jednym kliknięciem — w Excelu (Power Query, Power Pivot, makra VBA), w Power BI, w MS Access lub w bazie SQL.",
      ctaLabel: "Opisz swoje arkusze lub raport",
      panelLabel: "W czym pomagam najczęściej",
      panelItems: [
        "automatyczne łączenie plików i czyszczenie danych w Excelu (Power Query, Power Pivot)",
        "czytelne wykresy i zestawienia na żywo w Power BI oraz uporządkowane bazy SQL",
        "makra VBA (przyciski wykonujące powtarzalne kroki) oraz naprawa i budowa baz MS Access",
      ],
      chips: ["Excel / Power Query", "Power BI", "Power Pivot", "makra VBA", "MS Access", "SQL"],
      whenHeading: "Kiedy warto uporządkować arkusze i raporty",
      whenItems: [
        {
          title: "Zestawienia powstają ręcznie co tydzień",
          description:
            "Pobieranie plików z programów, kopiowanie kolumn i poprawianie formuł zajmuje godziny — choć Power Query albo makro VBA potrafią zrobić to w kilka sekund.",
        },
        {
          title: "Plik Excela albo baza Access zaczyna sprawiać kłopoty",
          description:
            "Arkusz ma dziesiątki zakładek i wolno działa, stare makra przestały działać albo baza MS Access wymaga naprawy, przyspieszenia lub unowocześnienia.",
        },
        {
          title: "W różnych plikach wychodzą różne liczby",
          description:
            "Zamiast kilku rozbieżnych wersji arkusza tworzę jedno wiarygodne źródło danych i czytelny raport (w Excelu lub Power BI) do codziennych decyzji.",
        },
      ],
      scopeHeading: "Co mogę dla Ciebie przygotować",
      scopeItems: [
        {
          title: "Excel na wyższym poziomie (Power Query, Power Pivot) i Power BI",
          description:
            "Automatyczne pobieranie i łączenie plików z folderów, arkuszy i programów (Power Query), uporządkowane modele danych (Power Pivot) oraz przejrzyste wykresy i raporty w Power BI i Excelu.",
        },
        {
          title: "Makra VBA i bazy MS Access",
          description:
            "Pisanie, naprawianie i opisywanie makr VBA w Excelu oraz tworzenie, porządkowanie i modernizacja baz MS Access — a gdy baza rośnie, bezpieczne przeniesienie jej do SQL lub programu w przeglądarce.",
        },
        {
          title: "Porządkowanie danych i bazy SQL",
          description:
            "Czyszczenie niespójnych tabel, wyłapywanie duplikatów i błędów oraz łączenie danych w przejrzyste bazy SQL gotowe do dalszego raportowania.",
        },
      ],
      processHeading: "Jak pracuję z danymi",
      processSteps: [
        {
          title: "1. Rozmowa o obecnych plikach",
          description:
            "Pokazujesz, z jakich arkuszy Excela, baz Access lub eksportów korzystasz dziś i na jakie pytania raport ma odpowiadać — prostym językiem.",
        },
        {
          title: "2. Dobór najprostszego narzędzia",
          description:
            "Jeśli wystarczy Power Query, Power Pivot lub makro VBA w Excelu, który już masz — nie dokładam drogich systemów. Gdy potrzebny jest szerszy widok, sięgam po Power BI, Access lub SQL.",
        },
        {
          title: "3. Gotowy raport i krótka instrukcja",
          description:
            "Dostajesz gotowe, odświeżane zestawienie lub naprawioną bazę wraz z krótką instrukcją obsługi i pełnym dostępem do wszystkich plików.",
        },
      ],
      contactHeading: "Opisz swoje arkusze, bazę lub raport",
      contactIntro:
        "Nie musisz wiedzieć, czy lepszy będzie Power Query, Power BI, makro VBA czy Access — opisz po prostu, z jakimi plikami pracujesz i co zajmuje najwięcej czasu.",
      contactPoints: [
        "pracuję na plikach, które już masz (Excel, CSV, MS Access, eksporty z programów)",
        "wykorzystuję narzędzia często już opłacone w firmie (Excel / Microsoft 365)",
        "jasny zakres, termin i zasady poufności ustalone przed startem",
      ],
      formLabel: "Opisz arkusz, bazę lub raport",
      formPlaceholder:
        "Np. co tydzień ręcznie łączę kilka plików w Excelu, chcę czytelny raport w Power BI, zepsuło się makro VBA albo trzeba naprawić bazę MS Access...",
    },
    aplikacje: {
      slug: "/aplikacje",
      title: "Aplikacje na miarę i narzędzia wewnętrzne — pakiety współpracy",
      metaDescription:
        "Lekkie aplikacje i narzędzia wewnętrzne dla firm: diagnoza i prototyp, narzędzie wewnętrzne, aplikacja z automatyzacją i AI. Wycena po diagnozie, stały zakres przed startem.",
      eyebrow: "Aplikacje i oprogramowanie",
      headline: "Aplikacja na miarę w dni, nie miesiące",
      intro:
        "Buduję lekkie narzędzia dla firm, które utknęły w Excelu, mailach i ręcznym przepisywaniu danych. Prototyp do obejrzenia w kilka dni, stały zakres i cena przed startem, kod i dane zostają u Ciebie.",
      ctaLabel: "Umów diagnozę",
      panelLabel: "Co buduję",
      panelItems: [
        "wygodne panele do obsługi zleceń, klientów, dokumentów i formularzy",
        "wyszukiwarki i bazy informacji z kontrolą poprawności danych",
        "szybkie, przejrzyste strony internetowe dopasowane do oferty",
      ],
      chips: ["program w przeglądarce", "strona internetowa", "panel zleceń", "Next.js", "Python"],
      whenHeading: "Kiedy własny program ma sens",
      whenItems: [
        {
          title: "Arkusz Excel przestał wystarczać",
          description:
            "Plik ma wiele wersji, łatwo w nim przypadkiem skasować formułę, a kilka osób musi wprowadzać i sprawdzać dane równocześnie.",
        },
        {
          title: "Gotowy program z abonamentem nie pasuje",
          description:
            "Płacisz za dziesiątki nieużywanych funkcji, a najważniejsze rzeczy i tak trzeba robić naokoło w mailach lub kartkach.",
        },
        {
          title: "Nie chcesz wymieniać obecnych systemów",
          description:
            "Nie trzeba zmieniać programu księgowego ani magazynowego — wystarczy prosty panel w przeglądarce spinający brakujący kawałek pracy.",
        },
      ],
      scopeHeading: "Co mogę zbudować",
      scopeItems: [
        {
          title: "Narzędzia wewnętrzne i panele",
          description:
            "Dedykowane programy w przeglądarce do obsługi zleceń, dokumentów, statusów, rozliczeń i codziennej pracy zespołu.",
        },
        {
          title: "Strony internetowe i formularze",
          description:
            "Szybkie, czytelne strony firmowe i wizytówki, które jasno tłumaczą ofertę i dobrze działają na telefonie oraz komputerze.",
        },
        {
          title: "Przejrzyste przekazanie i brak uzależnienia",
          description:
            "Wszystkie konta, domena, dokumentacja i kod źródłowy przekazywane są na jasnych zasadach ustalonych przed startem.",
        },
      ],
      processHeading: "Od pomysłu do działającej wersji",
      processSteps: [
        {
          title: "1. Sprawdzenie gotowych opcji",
          description:
            "Najpierw sprawdzam, czy problemu nie da się rozwiązać taniej gotowym programem albo prostym usprawnieniem tego, co już masz.",
        },
        {
          title: "2. Pierwsza prosta wersja",
          description:
            "Zaczynamy od najważniejszych funkcji, które od razu ułatwiają pracę — bez rozbudowywania projektu o zbędne dodatki.",
        },
        {
          title: "3. Uruchomienie i przekazanie",
          description:
            "Testujemy narzędzie na realnych przykładach, wprowadzamy poprawki i przekazuję pełny dostęp wraz z prostą instrukcją.",
        },
      ],
      contactHeading: "Opisz narzędzie lub stronę, której potrzebujesz",
      contactIntro:
        "Napisz własnymi słowami, co program lub strona ma ułatwić i z czego korzystasz obecnie. Powiem szczerze, czy warto go budować, czy lepiej sprawdzi się gotowiec.",
      contactPoints: [
        "sprawdzone, nowoczesne technologie (Next.js, Python, PostgreSQL)",
        "realizacja etapami z jasną wyceną przed startem",
        "pełna przejrzystość kont, dostępu i dokumentacji",
      ],
      formLabel: "Co dziś robisz ręcznie?",
      formPlaceholder:
        "Np. co tydzień przepisuję zamówienia z maili do Excela i pilnuję statusów w osobnym pliku. Chcę jeden panel dla zespołu...",
    },
    wsparcieIt: {
      slug: "/wsparcie-it",
      title: "Wsparcie IT, komputery, serwery, sieci i kopie zapasowe",
      metaDescription:
        "Zrozumiałe wsparcie IT dla firm i osób prywatnych: instalacja i konfiguracja komputerów, serwerów plików (NAS), sieci Wi-Fi, poczty i kopii zapasowych.",
      eyebrow: "Infrastruktura i wsparcie IT",
      headline: "Wsparcie IT, komputery i serwery — po ludzku i bez żargonu.",
      intro:
        "Pomagam firmom i osobom prywatnym w codziennych sprawach technicznych: od przyspieszenia i konfiguracji komputera, sieci Wi-Fi i dysków na wspólne pliki (NAS) po pocztę we własnej domenie i automatyczne kopie zapasowe.",
      ctaLabel: "Zapytaj o wsparcie IT",
      panelLabel: "Jak działam",
      panelItems: [
        "zdalnie w całej Polsce (konfiguracja programów, poczta, kopie zapasowe, pomoc techniczna)",
        "lokalnie po wcześniejszym umówieniu (powiat wyszkowski, wołomiński i okolice)",
        "planowana praca na konkretny termin — bez dyżurów awaryjnych 24/7",
      ],
      chips: ["komputery", "serwery / NAS", "Wi-Fi i sieci", "poczta", "kopie zapasowe"],
      whenHeading: "W jakich sytuacjach pomagam",
      whenItems: [
        {
          title: "Nowy komputer, przyspieszenie lub instalacja",
          description:
            "Trzeba dobrać sprzęt, przenieść dane, zainstalować system i programy albo skonfigurować domową czy biurową sieć bez tracenia całego dnia.",
        },
        {
          title: "Obawa o utratę ważnych plików i zdjęć",
          description:
            "Dokumenty firmowe lub prywatne są zapisane tylko w jednym miejscu, a nikt nie ustawił automatycznej kopii zapasowej (backupu) ani bezpiecznych haseł.",
        },
        {
          title: "Potrzebna konkretna pomoc bez wiążącej umowy",
          description:
            "Szukasz jednej zaufanej osoby do konfiguracji poczty, dysku sieciowego (NAS), drukarki czy programu — bez płacenia za korporacyjny abonament.",
        },
      ],
      scopeHeading: "W czym mogę pomóc",
      scopeItems: [
        {
          title: "Komputery, serwery plików i sieci",
          description:
            "Dobór, instalacja, konfiguracja i modernizacja komputerów, serwerów oraz dysków sieciowych (NAS), routerów, Wi-Fi i drukarek.",
        },
        {
          title: "Poczta firmowa, chmura i kopie zapasowe",
          description:
            "Konfiguracja poczty we własnej domenie (Microsoft 365, Google Workspace), automatyczne kopie zapasowe ważnych plików oraz porządek w hasłach i dostępach.",
        },
        {
          title: "Planowane wsparcie techniczne",
          description:
            "Zdalna pomoc przy problemach z systemem i oprogramowaniem oraz spokojne wytłumaczenie, jak korzystać ze sprzętu bezpiecznie na co dzień.",
        },
      ],
      processHeading: "Jak wygląda współpraca",
      processSteps: [
        {
          title: "1. Krótki opis sprawy",
          description:
            "Piszesz swoimi słowami, co nie działa albo co chcesz ustawić — komputer, sieć, poczta, kopie zapasowe czy serwer plików.",
        },
        {
          title: "2. Ustalenie zakresu i terminu",
          description:
            "Oceniam, czy załatwimy to w pełni zdalnie, czy umawiamy konkretny termin na miejscu (powiat wyszkowski, wołomiński i okolice).",
        },
        {
          title: "3. Wykonanie i jasne podsumowanie",
          description:
            "Wszystkie konta, hasła i ustawienia zostają po Twojej stronie wraz z krótkim, zrozumiałym opisem wprowadzonych zmian.",
        },
      ],
      contactHeading: "Opisz krótko, w czym potrzebujesz pomocy",
      contactIntro:
        "Nie musisz znać nazw technicznych — napisz po prostu, co chcesz zainstalować, przyspieszyć albo uporządkować. Odpowiem w dni robocze z propozycją rozwiązania i wyceny.",
      contactPoints: [
        "pomoc dla firm oraz osób prywatnych",
        "bez wymogu stałego abonamentu",
        "zdalnie w całej Polsce · sprawy sprzętowe lokalnie po umówieniu (pow. wyszkowski i wołomiński)",
      ],
      formLabel: "W czym potrzebujesz wsparcia IT?",
      formPlaceholder:
        "Np. komputer wolno działa, potrzebuję skonfigurować pocztę lub automatyczną kopię zapasową, ustawić dysk sieciowy (NAS) albo sieć Wi-Fi...",
    },
  } satisfies Record<string, ServiceLandingContent>,
} as const;
