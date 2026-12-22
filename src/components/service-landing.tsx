import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactFormLazy as ContactForm } from "@/components/contact-form-lazy";
import { ContactSignals } from "@/components/contact-signals";
import { PackageSelectLink } from "@/components/package-select-link";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import { getPostsByPillar } from "@/content/blog";
import { siteContent, type ServiceLandingContent } from "@/content/site";
import { buildServiceJsonLd } from "@/lib/seo";
import { escapeMap } from "@/lib/utils";

export function ServiceLanding({ content }: { content: ServiceLandingContent }) {
  const jsonLd = buildServiceJsonLd(content);
  const relatedPosts = getPostsByPillar(content.slug, 3);
  const otherServices = siteContent.offer.pillars.filter((p) => p.href !== content.slug);

  return (
    <main id="main" className="page-shell" tabIndex={-1}>
      <SiteHeader />

      <Breadcrumbs
        items={[
          { name: "Strona główna", href: "/" },
          { name: content.eyebrow, href: content.slug },
        ]}
      />

      <section className="hero surface">
        <div className="hero-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1>{content.headline}</h1>
          <p className="lede">{content.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#kontakt">
              {content.ctaLabel}
            </a>
            <Link className="button button-secondary" href="/jak-pracuje">
              Jak pracuję
            </Link>
          </div>
        </div>
        <div className="hero-panel">
          <div className="hero-panel-card">
            <span className="hero-panel-label">{content.panelLabel}</span>
            <ul>
              {content.panelItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="hero-panel-grid">
            {content.chips.map((chip) => (
              <div className="hero-chip" key={chip}>
                {chip}
              </div>
            ))}
          </div>
        </div>
      </section>

      {content.slug === "/wsparcie-it" ? (
        <section className="section">
          <div className="surface local-callout">
            <div>
              <p className="eyebrow">Obsługa lokalna po umówieniu</p>
              <h2>Wsparcie IT w powiecie wyszkowskim i wołomińskim</h2>
              <p>
                Potrzebujesz pomocy ze sprzętem, komputerem, dyskiem sieciowym (NAS) albo siecią Wi-Fi na miejscu (Wyszków, Wołomin, Radzymin, Tłuszcz i okolice)? Zobacz szczegóły pracy lokalnej po umówieniu.
              </p>
            </div>
            <Link className="button button-secondary" href="/wsparcie-it/powiat-wyszkowski-wolominski">
              Powiat wyszkowski i wołomiński →
            </Link>
          </div>
        </section>
      ) : null}

      <section className="section">
        <SectionHeading eyebrow="Sytuacje" heading={content.whenHeading} />
        <div className="pillar-grid">
          {content.whenItems.map((item) => (
            <article className="surface pillar-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Zakres" heading={content.scopeHeading} />
        <div className="pillar-grid">
          {content.scopeItems.map((item) => (
            <article className="surface pillar-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Przebieg" heading={content.processHeading} />
        <div className="pillar-grid">
          {content.processSteps.map((step) => (
            <article className="surface pillar-card" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {content.slug === "/aplikacje" ? (
        <>
          <section className="section" id="pakiety">
            <SectionHeading eyebrow="Pakiety" heading={siteContent.packages.heading} />
            <p className="lede">{siteContent.packages.intro}</p>
            <div className="service-packages-stack">
              <div className="pillar-grid">
                {siteContent.packages.items.slice(0, 3).map((item) => (
                  <article className="surface pillar-card" key={item.id}>
                    <p className="eyebrow">{item.price}</p>
                    <h3>{item.name}</h3>
                    <p>{item.audience}</p>
                    <p>{item.summary}</p>
                    <ul className="contact-points">
                      {item.items.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                    {item.note ? <p>{item.note}</p> : null}
                    <PackageSelectLink packageId={item.id} className="text-link">
                      Wybierz do rozmowy →
                    </PackageSelectLink>
                  </article>
                ))}
              </div>
              <div className="approach-grid">
                {siteContent.packages.items.slice(3).map((item) => (
                  <article className="surface pillar-card" key={item.id}>
                    <p className="eyebrow">{item.price}</p>
                    <h3>{item.name}</h3>
                    <p>{item.audience}</p>
                    <p>{item.summary}</p>
                    <ul className="contact-points">
                      {item.items.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                    {item.note ? <p>{item.note}</p> : null}
                    <PackageSelectLink packageId={item.id} className="text-link">
                      Wybierz do rozmowy →
                    </PackageSelectLink>
                  </article>
                ))}
              </div>
            </div>
            <div className="service-rules-box">
              <ul className="contact-points">
                {siteContent.packages.rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="section">
            <SectionHeading eyebrow="Ceny" heading="Pytania o pakiety i wycenę" />
            <div className="approach-grid">
              {siteContent.packages.pricingFaq.map((faq) => (
                <article className="surface pillar-card" key={faq.q}>
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section">
            <SectionHeading eyebrow="Bezpieczeństwo" heading={siteContent.aiSafety.heading} />
            <p className="lede">{siteContent.aiSafety.intro}</p>
            <div className="approach-grid">
              {siteContent.aiSafety.points.map((point) => (
                <article className="surface pillar-card" key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </article>
              ))}
            </div>
          </section>
        </>
      ) : null}

      {relatedPosts.length > 0 ? (
        <section className="section">
          <SectionHeading
            eyebrow="Z bloga"
            heading="Praktyczne poradniki z tego obszaru"
          />
          <div className="pillar-grid">
            {relatedPosts.map((post) => (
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

      <section className="section" id="kontakt">
        <SectionHeading eyebrow="Kontakt" heading={content.contactHeading} />
        <div className="surface contact-card">
          <div className="contact-copy">
            <p>{content.contactIntro}</p>
            <ul className="contact-points">
              {content.contactPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <ContactSignals />
          </div>
          <ContactForm
            messageLabel={content.formLabel}
            messagePlaceholder={content.formPlaceholder}
            showPackageSelect={content.slug === "/aplikacje"}
          />
        </div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Pozostałe obszary" heading="Inne usługi gotovalues" />
        <div className="pillar-grid">
          {otherServices.map((service) => (
            <article className="surface pillar-card" key={service.href}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link className="text-link" href={service.href}>
                {service.ctaLabel} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/[<>&]/g, (c) => escapeMap[c]),
        }}
      />
    </main>
  );
}
