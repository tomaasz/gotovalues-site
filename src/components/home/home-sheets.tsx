import Link from 'next/link';

import { ContactFormLazy } from '@/components/contact-form-lazy';
import { DrawingWorkbook } from '@/components/home/drawing-workbook';
import { OwnerReveal } from '@/components/owner-reveal';
import { PackageSelectLink } from '@/components/package-select-link';
import { PhoneReveal } from '@/components/phone-reveal';
import { ProductCard } from '@/components/product-card';
import { faqs } from '@/content/faq';
import { siteContent } from '@/content/site';

const PACKAGE_COL_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;
const PACKAGE_COL_TONES = ['sage', 'sky', 'lavender', 'sand', 'sage'] as const;

type SheetTone = 'sage' | 'sky' | 'lavender' | 'sand';

function SheetBar({ code, meta, tone = 'sage' }: { code: string; meta: string; tone?: SheetTone }) {
  return (
    <div className={`gv-sheet-bar gv-sheet-bar-${tone}`} aria-hidden="true">
      <span className="gv-sheet-bar-code">
        <span className="gv-sheet-bar-dot" />
        {code}
      </span>
      <span className="gv-sheet-bar-meta">{meta}</span>
    </div>
  );
}

/** Sheet 1 — first viewport: interactive spreadsheet drawing with audience split and CTA. */
export function DrawingSheet() {
  const { brand } = siteContent;

  const titleSlot = (
    <header className="gv-sheet-title">
      <h1 id="gv-title">{brand.headline}</h1>
      <p className="gv-lede">{brand.intro}</p>
    </header>
  );

  const titleBlockSlot = (
    <div className="gv-title-block" id="opisz-proces">
      <div className="gv-tb-summary">
        <div className="gv-tb-audiences">
          {brand.audiencePaths.map((path, index) => (
            <div className="gv-tb-audience" key={path.title}>
              <span className="gv-pos">{index + 1}</span>
              <div>
                <p className="gv-tb-audience-eyebrow">{path.eyebrow}</p>
                <strong>{path.title}</strong>
                <p>{path.description}</p>
                {path.href.startsWith('/') ? (
                  <Link className="gv-link gv-tb-audience-link" href={path.href as '/wsparcie-it'}>
                    <span>{path.linkLabel}</span>
                    <span className="gv-arrow" aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <a className="gv-link gv-tb-audience-link" href={path.href}>
                    <span>{path.linkLabel}</span>
                    <span className="gv-arrow" aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="gv-tb-actions">
          <a className="gv-tb-submit gv-tb-cta" href={brand.cta.primary.href}>
            {brand.cta.primary.label}
          </a>
          <a className="gv-tb-secondary-btn" href={brand.cta.secondary.href}>
            <span>{brand.cta.secondary.label}</span>
            <span className="gv-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <dl className="gv-tb-meta">
        <div>
          <dt>Obszar</dt>
          <dd>aplikacje na miarę · automatyzacja · dane · IT</dd>
        </div>
        <div>
          <dt>Kontakt</dt>
          <dd>bezpośrednio, bez pośredników</dd>
        </div>
        <div>
          <dt>Tryb</dt>
          <dd>zdalnie · lokalnie po umówieniu</dd>
        </div>
        <div>
          <dt>Marka</dt>
          <dd>gotovalues</dd>
        </div>
      </dl>
    </div>
  );

  return <DrawingWorkbook titleSlot={titleSlot} titleBlockSlot={titleBlockSlot} />;
}

/** Sheet 2 — fixed-scope packages rendered as side-by-side spreadsheet columns. */
export function PackagesSheet() {
  const { packages } = siteContent;
  const primaryPackages = packages.items.slice(0, 3);
  const supportPackages = packages.items.slice(3);

  const renderPackageColumn = (
    item: (typeof packages.items)[number],
    index: number,
    isFeatured = false,
  ) => {
    const colLetter = PACKAGE_COL_LETTERS[index] ?? String(index + 1);
    const tone = PACKAGE_COL_TONES[index] ?? 'sage';
    return (
      <article
        key={item.id}
        className={`gv-pkg-col gv-pkg-tone-${tone}${isFeatured ? ' gv-pkg-col-featured' : ''}`}
      >
        <div className="gv-pkg-col-head">
          <span className="gv-pkg-col-ref">
            <span className="gv-pos">{index + 1}</span>
            <span>COL {colLetter}</span>
          </span>
          {isFeatured ? <span className="gv-pkg-tag">Start</span> : null}
        </div>

        <div className="gv-pkg-col-title">
          <h3>{item.name}</h3>
          <p className="gv-package-audience">{item.audience}</p>
        </div>

        <div className="gv-pkg-price-cell">
          <span className="gv-pkg-price-label">Wycena</span>
          <span className="gv-pkg-price-value">{item.price}</span>
        </div>

        <div className="gv-pkg-col-body">
          <p className="gv-package-summary">{item.summary}</p>
          <ul className="gv-pkg-list">
            {item.items.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
          {item.note ? <p className="gv-package-note">{item.note}</p> : null}
        </div>

        <div className="gv-pkg-col-foot">
          <PackageSelectLink packageId={item.id} className="gv-link">
            <span>Wybierz do rozmowy</span>
            <span className="gv-arrow" aria-hidden="true">→</span>
          </PackageSelectLink>
        </div>
      </article>
    );
  };

  return (
    <section className="gv-sheet gv-sheet-workbook" id="pakiety" aria-labelledby="gv-packages-title">
      <SheetBar code="ARKUSZ 02 · PAKIETY" meta="5 wariantów · stały zakres przed startem" tone="sage" />
      <div className="gv-sheet-inner">
        <div className="gv-sheet-head">
          <h2 id="gv-packages-title">{packages.heading}</h2>
          <p className="gv-lede">{packages.intro}</p>
        </div>

        <div className="gv-packages-workbook">
          <div className="gv-packages-row gv-packages-row-primary">
            {primaryPackages.map((item, idx) => renderPackageColumn(item, idx, idx === 0))}
          </div>
          {supportPackages.length > 0 ? (
            <div className="gv-packages-row gv-packages-row-secondary">
              {supportPackages.map((item, idx) => renderPackageColumn(item, idx + 3, false))}
            </div>
          ) : null}
        </div>

        <div className="gv-notes-block">
          <h3>Zasady każdego pakietu</h3>
          <ol className="gv-tech-notes">
            {packages.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ol>
          <p className="gv-notes-cta">
            <a className="gv-link" href="#kontakt">
              <span>Umów diagnozę</span>
              <span className="gv-arrow" aria-hidden="true">→</span>
            </a>{' '}
            albo zobacz szczegóły na stronie{' '}
            <Link className="gv-link" href="/aplikacje">
              aplikacji na miarę
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

/** Sheet 3 — illustrative tool categories and AI safety rules, without client names. */
export function ToolCategoriesSheet() {
  const { toolCategories, aiSafety } = siteContent;

  return (
    <section className="gv-sheet gv-sheet-workbook" id="narzedzia" aria-labelledby="gv-tools-title">
      <SheetBar code="ARKUSZ 03 · NARZĘDZIA" meta={`${toolCategories.items.length} kategorii · AI pod kontrolą`} tone="lavender" />
      <div className="gv-sheet-inner">
        <div className="gv-sheet-head">
          <h2 id="gv-tools-title">{toolCategories.heading}</h2>
          <p className="gv-lede">{toolCategories.intro}</p>
        </div>

        <div className="gv-table-wrap">
          <table className="gv-parts gv-tools">
            <thead>
              <tr>
                <th scope="col">Poz.</th>
                <th scope="col">Kategoria narzędzia</th>
                <th scope="col">Problem</th>
                <th scope="col">Rozwiązanie</th>
              </tr>
            </thead>
            <tbody>
              {toolCategories.items.map((item, index) => (
                <tr key={item.title}>
                  <td>
                    <span className="gv-pos">{index + 1}</span>
                  </td>
                  <th scope="row">
                    <span>{item.title}</span>
                  </th>
                  <td>{item.problem}</td>
                  <td>{item.solution}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="gv-notes-block">
          <h3>{aiSafety.heading}</h3>
          <p className="gv-lede">{aiSafety.intro}</p>
          <ol className="gv-tech-notes">
            {aiSafety.points.map((point) => (
              <li key={point.title}>
                <strong>{point.title}.</strong> {point.description}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Sheet 4 — remaining offer pillars as a numbered parts list plus working principles. */
export function PartsListSheet() {
  const { offer, approach } = siteContent;

  return (
    <section className="gv-sheet gv-sheet-workbook" id="oferta" aria-labelledby="gv-parts-title">
      <SheetBar code="ARKUSZ 04 · ZAKRES" meta={`${offer.pillars.length} filary · praca planowana`} tone="sky" />
      <div className="gv-sheet-inner">
        <div className="gv-sheet-head">
          <h2 id="gv-parts-title">Pozostałe obszary usług</h2>
          <p className="gv-lede">
            Aplikacje na miarę są główną usługą, ale czasem lepsza jest automatyzacja, porządek w danych albo wsparcie IT. Każdy temat zaczynam od diagnozy — jeśli wystarczy konfiguracja obecnych narzędzi, nie proponuję budowy systemu od zera.
          </p>
        </div>

        <div className="gv-table-wrap">
          <table className="gv-parts">
            <thead>
              <tr>
                <th scope="col">Poz.</th>
                <th scope="col">Obszar</th>
                <th scope="col">Wartość</th>
                <th scope="col">Elementy</th>
              </tr>
            </thead>
            <tbody>
              {offer.pillars.map((pillar, index) => (
                <tr key={pillar.title}>
                  <td>
                    <span className="gv-pos">{index + 1}</span>
                  </td>
                  <th scope="row">
                    <span>{pillar.title}</span>
                    <Link className="gv-link gv-pillar-link" href={pillar.href}>
                      <span>{pillar.ctaLabel}</span>
                      <span className="gv-arrow" aria-hidden="true">→</span>
                    </Link>
                  </th>
                  <td>{pillar.description}</td>
                  <td>
                    <ul>
                      {pillar.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="gv-notes-block">
          <h3>Jak pracuję</h3>
          <ol className="gv-tech-notes">
            {approach.points.map((point) => (
              <li key={point.title}>
                <strong>{point.title}.</strong> {point.description}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** Sheet 3 — product proof grid (intentionally not rendered on homepage per PF-2 owner decision). */
export function ProofSheet() {
  const { products } = siteContent;
  const allProducts = [...products.public, ...products.private];
  const detailCodes = ['A', 'B', 'C', 'D'];

  return (
    <section className="gv-sheet" id="produkty" aria-labelledby="gv-proof-title">
      <div className="gv-sheet-head gv-proof-head">
        <h2 id="gv-proof-title">Projekty autorskie i rozwiązania</h2>
        <p className="gv-proof-intro">
          Własne projekty webowe oraz krótkie, zanonimizowane rozwiązania prywatne bez linków.
        </p>
      </div>

      <div className="gv-proof-grid" data-proof-grid="unified">
        {allProducts.map((product, index) => (
          <ProductCard
            key={product.name}
            product={product}
            variant="sheet"
            detailCode={detailCodes[index]}
          />
        ))}
      </div>
    </section>
  );
}

/** Sheet 5 — concise brand-first "O gotovalues" block with click-to-reveal owner details. */
export function AuthorSheet() {
  const { about } = siteContent;

  return (
    <section className="gv-sheet gv-sheet-workbook" id="o-mnie" aria-labelledby="gv-author-title">
      <SheetBar code="ARKUSZ 05 · O MARCE" meta="bezpośrednia współpraca · gotovalues" tone="sage" />
      <div className="gv-sheet-inner gv-author">
        <div className="gv-author-copy">
          <h2 id="gv-author-title">{about.title}</h2>
          <p className="gv-lede">{about.headline}</p>
          <p>{about.summary}</p>
          <OwnerReveal variant="profile" />
        </div>
        <dl className="gv-author-table">
          <div>
            <dt>Rola</dt>
            <dd>{about.role}</dd>
          </div>
          {about.points.map((point) => (
            <div key={point.label}>
              <dt>{point.label}</dt>
              <dd>{point.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Sheet 6 — FAQ. Content mirrors the FAQPage JSON-LD. */
export function NotesSheet() {
  return (
    <section className="gv-sheet gv-sheet-workbook" id="faq" aria-labelledby="gv-notes-title">
      <SheetBar code="ARKUSZ 06 · UWAGI I FAQ" meta={`${faqs.length} odpowiedzi przed startem`} tone="sand" />
      <div className="gv-sheet-inner">
        <div className="gv-sheet-head">
          <h2 id="gv-notes-title">Pytania przed współpracą</h2>
        </div>
        <ol className="gv-faq">
          {faqs.map((faq) => (
            <li key={faq.q}>
              <details>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Sheet 7 — single contact form on the homepage. */
export function ContactSheet() {
  const { contact } = siteContent;

  return (
    <section className="gv-sheet gv-sheet-workbook" id="kontakt" aria-labelledby="gv-contact-title">
      <SheetBar code="ARKUSZ 07 · ZLECENIE I KONTAKT" meta="odpowiedź bez pośredników" tone="sage" />
      <div className="gv-sheet-inner gv-contact">
        <div className="gv-contact-copy">
          <h2 id="gv-contact-title">Opisz temat lub problem</h2>
          <p>{contact.intro}</p>
          <dl className="gv-author-table">
            <div>
              <dt>Telefon</dt>
              <dd>
                <PhoneReveal />
              </dd>
            </div>
            {contact.signals.map((signal) => (
              <div key={signal.label}>
                <dt>{signal.label}</dt>
                <dd>
                  {'href' in signal ? (
                    <a className="gv-link" href={signal.href}>
                      {signal.value}
                    </a>
                  ) : (
                    signal.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="gv-contact-form">
          <ContactFormLazy
            showPackageSelect
            messageLabel="Co dziś robisz ręcznie?"
            messagePlaceholder="Np. co tydzień przepisuję zamówienia z maili do Excela i pilnuję statusów w osobnym pliku. Chcę jeden panel dla zespołu..."
          />
        </div>
      </div>
    </section>
  );
}
