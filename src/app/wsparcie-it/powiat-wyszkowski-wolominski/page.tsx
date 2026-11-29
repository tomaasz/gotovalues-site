import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactFormLazy as ContactForm } from "@/components/contact-form-lazy";
import { ContactSignals } from "@/components/contact-signals";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import { getPostsByPillar } from "@/content/blog";
import { buildFaqJsonLd, SITE_BASE_URL } from "@/lib/seo";
import { escapeMap } from "@/lib/utils";

const PAGE_URL = `${SITE_BASE_URL}/wsparcie-it/powiat-wyszkowski-wolominski`;

export const metadata: Metadata = {
  title: "Wsparcie IT, komputery, serwery NAS i sieci — powiat wyszkowski i wołomiński",
  description:
    "Pomoc IT dla firm i osób prywatnych w powiecie wyszkowskim i wołomińskim (Wyszków, Wołomin, Radzymin, Tłuszcz i okolice): komputery, przyspieszanie laptopów, sieci Wi-Fi, serwery NAS, kopie zapasowe i poczta firmowa — po wcześniejszym umówieniu.",
  alternates: { canonical: "/wsparcie-it/powiat-wyszkowski-wolominski" },
  openGraph: {
    title:
      "Wsparcie IT, komputery, serwery NAS i sieci — powiat wyszkowski i wołomiński | gotovalues",
    description:
      "Planowane wsparcie IT lokalnie po umówieniu (powiat wyszkowski i wołomiński) oraz zdalnie w całej Polsce: komputery, NAS, Wi-Fi, kopie zapasowe i poczta.",
    url: PAGE_URL,
    siteName: "gotovalues",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: "Wsparcie IT — powiat wyszkowski i wołomiński | gotovalues",
      },
    ],
  },
};

const localFaq = [
  {
    question:
      "Czy pomagasz zarówno firmom, jak i osobom prywatnym z powiatu wyszkowskiego i wołomińskiego?",
    answer:
      "Tak. Wspieram małe firmy, jednoosobowe działalności i biura (komputery, poczta firmowa, serwery NAS, sieć, kopie zapasowe) oraz osoby prywatne (przyspieszanie laptopów, instalacja systemu, bezpieczne archiwum zdjęć, domowe Wi-Fi).",
  },
  {
    question: "Jak wygląda umówienie prac lokalnych na miejscu?",
    answer:
      "Wszystkie prace są planowane z wyprzedzeniem na konkretny termin w dni robocze. Najpierw krótko opisujesz temat przez formularz lub e-mail, ustalamy zakres i orientacyjny koszt, a potem umawiamy wizytę lub zdalne połączenie. Nie prowadzę pogotowia awaryjnego 24/7.",
  },
  {
    question: "Jakie miejscowości obejmuje wsparcie lokalne?",
    answer:
      "Dojazd po wcześniejszym umówieniu obejmuje powiat wyszkowski i powiat wołomiński (m.in. Wyszków, Wołomin, Radzymin, Tłuszcz, Kobyłka, Zielonka i okolice). Sprawy systemowe, pocztę firmową, konfigurację kopii zapasowych oraz doradztwo realizuję również zdalnie w całej Polsce.",
  },
  {
    question: "Czy zajmujesz się lutowaniem płyt głównych lub wymianą zbitych ekranów telefonów?",
    answer:
      "Nie prowadzę serwisu elektroniki telefonów ani napraw na poziomie lutowania płyt głównych. Skupiam się na konfiguracji i przyspieszaniu komputerów (SSD, RAM, system, porządek), sieciach Wi-Fi, serwerach plików NAS, automatycznych kopiach zapasowych i poczcie we własnej domenie.",
  },
] as const;

const localServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Wsparcie IT, komputery, serwery NAS i sieci — powiat wyszkowski i wołomiński | gotovalues",
  description:
    "Planowane wsparcie IT dla firm i osób prywatnych w powiecie wyszkowskim i wołomińskim: komputery, dyski SSD, sieci Wi-Fi, serwery NAS, kopie zapasowe i poczta firmowa.",
  provider: {
    "@type": "Organization",
    "@id": `${SITE_BASE_URL}/#org`,
    name: "gotovalues",
    url: SITE_BASE_URL,
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "powiat wyszkowski" },
    { "@type": "AdministrativeArea", name: "powiat wołomiński" },
    { "@type": "City", name: "Wyszków" },
    { "@type": "City", name: "Wołomin" },
    { "@type": "City", name: "Radzymin" },
    { "@type": "AdministrativeArea", name: "województwo mazowieckie" },
  ],
  serviceType: "Wsparcie IT i infrastruktura lokalna",
  url: PAGE_URL,
};

export default function LocalItSupportPowiatWyszkowskiWolominskiPage() {
  const itPosts = getPostsByPillar("/wsparcie-it", 3);
  const faqJsonLd = buildFaqJsonLd(localFaq);

  return (
    <main id="main" className="page-shell" tabIndex={-1}>
      <SiteHeader />

      <Breadcrumbs
        items={[
          { name: "Strona główna", href: "/" },
          { name: "Wsparcie IT", href: "/wsparcie-it" },
          {
            name: "Powiat wyszkowski i wołomiński",
            href: "/wsparcie-it/powiat-wyszkowski-wolominski",
          },
        ]}
      />

      <section className="hero surface">
        <div className="hero-copy">
          <p className="eyebrow">Wsparcie IT · powiat wyszkowski i wołomiński</p>
          <h1>Komputery, sieci Wi-Fi, serwery NAS i kopie zapasowe — lokalnie po umówieniu.</h1>
          <p className="lede">
            Spokojna, rzeczowa pomoc IT dla firm i osób prywatnych z powiatu wyszkowskiego i
            wołomińskiego (Wyszków, Wołomin, Radzymin, Tłuszcz i okolice) oraz zdalnie w całej
            Polsce. Bez zbędnego żargonu, z jasnym zakresem i wyceną przed rozpoczęciem prac.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#kontakt">
              Opisz swój temat
            </a>
            <Link className="button button-secondary" href="/wsparcie-it">
              Pełny zakres wsparcia IT
            </Link>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-panel-card">
            <span className="hero-panel-label">W czym pomagam najczęściej</span>
            <ul>
              <li>przyspieszanie wolnych komputerów (SSD, RAM, porządek w systemie)</li>
              <li>domowe i firmowe serwery plików (NAS) + kopia zapasowa 3-2-1</li>
              <li>stabilne Wi-Fi w domu i biurze oraz poczta we własnej domenie</li>
            </ul>
          </div>
          <div className="hero-panel-grid">
            <div className="hero-chip">powiat wyszkowski</div>
            <div className="hero-chip">powiat wołomiński</div>
            <div className="hero-chip">Wyszków · Wołomin</div>
            <div className="hero-chip">zdalnie (PL)</div>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Zakres lokalny"
          heading="Konkretna pomoc dla biura i domu"
        />
        <div className="pillar-grid">
          <article className="surface pillar-card">
            <h3>Komputery, laptopy i przenoszenie danych</h3>
            <p>
              Instalacja i konfiguracja nowego sprzętu, bezpieczne przeniesienie plików i poczty ze
              starego komputera, wymiana dysku na SSD oraz czyszczenie systemu z programów
              spowalniających pracę.
            </p>
          </article>
          <article className="surface pillar-card">
            <h3>Serwery NAS i automatyczne kopie zapasowe</h3>
            <p>
              Dobór i uruchomienie dysku sieciowego (np. Synology), wspólne foldery dla biura lub
              zdjęć rodzinnych oraz automatyczny backup 3-2-1 z zaszyfrowaną kopią w chmurze.
            </p>
          </article>
          <article className="surface pillar-card">
            <h3>Sieci Wi-Fi, drukarki i poczta firmowa</h3>
            <p>
              Uporządkowanie zasięgu Wi-Fi (router, punkty dostępowe po kablu), podłączenie drukarek
              sieciowych oraz konfiguracja poczty we własnej domenie (SPF, DKIM, DMARC).
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Zasady współpracy"
          heading="Jak umawiamy prace na miejscu"
        />
        <div className="pillar-grid">
          <article className="surface pillar-card">
            <h3>1. Krótki opis tematu</h3>
            <p>
              Napisz w kilku zdaniach, co nie działa albo co chcesz ustawić — od razu powiem, czy
              sprawę szybciej załatwić zdalnie, czy na miejscu.
            </p>
          </article>
          <article className="surface pillar-card">
            <h3>2. Jasny zakres i termin</h3>
            <p>
              Przed startem dostajesz prosty plan i orientacyjny koszt. Umawiamy dogodny termin w
              dni robocze (praca planowana — bez dyżurów 24/7).
            </p>
          </article>
          <article className="surface pillar-card">
            <h3>3. Przekazanie i krótkie omówienie</h3>
            <p>
              Po zakończeniu sprawdzamy wspólnie działanie sprzętu lub kopii zapasowych, a hasła i
              ustawienia zostają w Twoich rękach.
            </p>
          </article>
        </div>
      </section>

      {itPosts.length > 0 ? (
        <section className="section">
          <SectionHeading
            eyebrow="Poradniki IT"
            heading="Praktyczne wpisy o sprzęcie, NAS-ie i poczcie"
          />
          <div className="pillar-grid">
            {itPosts.map((post) => (
              <article className="surface pillar-card blog-card" key={post.slug}>
                <time className="eyebrow" dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("pl-PL", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.description}</p>
                <Link className="text-link" href={`/blog/${post.slug}`}>
                  Czytaj poradnik →
                </Link>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section">
        <SectionHeading eyebrow="Pytania lokalne" heading="Najczęstsze pytania" />
        <div className="surface faq-list">
          {localFaq.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section" id="kontakt">
        <SectionHeading
          eyebrow="Kontakt"
          heading="Umów wsparcie IT w powiecie wyszkowskim, wołomińskim lub zdalnie"
        />
        <div className="surface contact-card">
          <div className="contact-copy">
            <p>
              Opisz krótko, z czym potrzebujesz pomocy — komputer, sieć Wi-Fi, serwer NAS, kopie
              zapasowe czy poczta firmowa. Odpowiadam w dni robocze z propozycją najprostszej drogi
              i terminem.
            </p>
            <ul className="contact-points">
              <li>lokalnie po umówieniu: powiat wyszkowski i wołomiński (Wyszków, Wołomin, Radzymin, Tłuszcz i okolice)</li>
              <li>zdalnie w całej Polsce (system, poczta, kopie zapasowe, doradztwo)</li>
              <li>dla firm (JDG, MŚP) i osób prywatnych</li>
            </ul>
            <ContactSignals />
          </div>
          <ContactForm
            messageLabel="Z czym mogę pomóc?"
            messagePlaceholder="Np. wolny laptop w biurze, słabe Wi-Fi na piętrze, konfiguracja dysku NAS i kopii zapasowych (powiat wyszkowski / wołomiński lub zdalnie)..."
          />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localServiceJsonLd).replace(/[<>&]/g, (c) => escapeMap[c]),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/[<>&]/g, (c) => escapeMap[c]),
        }}
      />
    </main>
  );
}
