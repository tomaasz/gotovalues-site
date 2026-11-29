import type { Metadata } from "next";
import Link from "next/link";

import { blogPosts } from "@/content/blog";
import { socialLinks } from "@/content/site";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Blog — automatyzacja, dane, aplikacje i wsparcie IT",
  alternates: { canonical: "/blog" },
  description:
    "Praktyczne artykuły o automatyzacji pracy, danych i raportowaniu (Excel, Power BI), dedykowanych aplikacjach webowych oraz porządkowaniu środowiska IT.",
  openGraph: {
    title: "Blog — automatyzacja, dane, aplikacje i wsparcie IT | gotovalues",
    description:
      "Praktyczne artykuły o automatyzacji pracy, danych i raportowaniu (Excel, Power BI), dedykowanych aplikacjach webowych oraz porządkowaniu środowiska IT.",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <main id="main" className="page-shell" tabIndex={-1}>
      <SiteHeader />

      <section className="hero surface">
        <div className="hero-copy">
          <p className="eyebrow">Blog</p>
          <h1>Praktycznie o automatyzacji, danych, aplikacjach i IT.</h1>
          <p className="lede">
            Konkretne przewodniki, przykłady obliczeniowe i proste kryteria wyboru narzędzi — bez
            marketingowych obietnic i zbędnego żargonu.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/#kontakt">
              Opisz swój temat
            </Link>
            <a
              className="button button-secondary"
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Obserwuj na Facebooku ↗
            </a>
          </div>
          <p className="blog-social-note">
            Nowe wpisy trafiają także na{" "}
            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              facebook.com/gotovalues
            </a>{" "}
            oraz do{" "}
            <a href={socialLinks.rss}>kanału RSS</a>.
          </p>
        </div>
        <div className="hero-panel">
          <div className="hero-panel-card">
            <span className="hero-panel-label">O czym piszę</span>
            <ul>
              <li>jak ograniczyć ręczne przepisywanie danych i łączyć programy</li>
              <li>kiedy Excel i gotowe narzędzia wystarczą, a kiedy warto postawić własny system</li>
              <li>realne koszty wdrożeń, raportowania i porządkowania IT</li>
            </ul>
          </div>
          <div className="hero-panel-grid">
            <div className="hero-chip">automatyzacja</div>
            <div className="hero-chip">dane i raporty</div>
            <div className="hero-chip">aplikacje webowe</div>
            <div className="hero-chip">wsparcie IT</div>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Wpisy"
          heading="Najnowsze artykuły"
        />
        <div className="pillar-grid">
          {blogPosts.map((post) => (
            <article className="surface pillar-card blog-card" key={post.slug}>
              <time className="eyebrow" dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("pl-PL", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>

              <h3>
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h3>

              <p>{post.description}</p>

              <ul className="tag-list" aria-label={`Tagi: ${post.tags.join(", ")}`}>
                {post.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <Link className="text-link" href={`/blog/${post.slug}`}>
                Czytaj dalej →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
