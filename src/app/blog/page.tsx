import type { Metadata } from "next";
import Link from "next/link";

import { BlogFilterGrid } from "@/components/blog-filter-grid";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import { blogPosts, estimateReadingMinutes, getPostPillar } from "@/content/blog";
import { socialLinks } from "@/content/site";
import { PILLAR_LABELS } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Blog — automatyzacja, Excel i Power BI, aplikacje oraz wsparcie IT",
  alternates: { canonical: "/blog" },
  description:
    "Praktyczne poradniki po polsku: automatyzacja procesów, Excel i Power Query/Power BI, makra VBA, dedykowane aplikacje, serwery NAS, kopie zapasowe i poczta firmowa.",
  openGraph: {
    title: "Blog — automatyzacja, Excel i Power BI, aplikacje oraz wsparcie IT | gotovalues",
    description:
      "Praktyczne poradniki po polsku: automatyzacja pracy, Excel i raporty BI, aplikacje webowe oraz wsparcie IT, NAS i kopie zapasowe.",
    url: "https://gotovalues.com/blog",
    siteName: "gotovalues",
    locale: "pl_PL",
    type: "website",
  },
};

export default function BlogPage() {
  const cardItems = blogPosts.map((post) => {
    const pillar = getPostPillar(post);
    return {
      slug: post.slug,
      title: post.title,
      description: post.description,
      date: post.date,
      tags: post.tags,
      pillar,
      pillarLabel: PILLAR_LABELS[pillar],
      readingMinutes: estimateReadingMinutes(post.body),
    };
  });

  return (
    <main id="main" className="page-shell" tabIndex={-1}>
      <SiteHeader />

      <Breadcrumbs
        items={[
          { name: "Strona główna", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
      />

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
              <li>Excel, Power Query, Power BI, makra VBA, bazy MS Access i SQL</li>
              <li>serwery NAS, kopie zapasowe 3–2–1, sieci Wi-Fi, poczta i własne aplikacje</li>
            </ul>
          </div>
          <div className="hero-panel-grid">
            <Link className="hero-chip" href="/automatyzacja">automatyzacja</Link>
            <Link className="hero-chip" href="/dane-i-analityka">Excel i Power BI</Link>
            <Link className="hero-chip" href="/aplikacje">aplikacje webowe</Link>
            <Link className="hero-chip" href="/wsparcie-it">wsparcie IT i NAS</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="Wpisy"
          heading={`Wszystkie artykuły (${cardItems.length})`}
        />
        <BlogFilterGrid posts={cardItems} />
      </section>
    </main>
  );
}
