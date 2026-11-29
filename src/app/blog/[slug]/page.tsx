import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";

import { BlogShareBar } from "@/components/blog-share-bar";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteHeader } from "@/components/site-header";
import {
  blogPosts,
  countWords,
  estimateReadingMinutes,
  getPost,
  getPostMetadata,
  getPostPillar,
  getRelatedPosts,
} from "@/content/blog";
import { siteContent } from "@/content/site";
import { buildBlogPostingJsonLd, PILLAR_LABELS } from "@/lib/seo";
import { escapeMap } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getPostMetadata(slug);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const postUrl = `https://gotovalues.com/blog/${post.slug}`;
  const pillarRoute = getPostPillar(post);
  const pillarLabel = PILLAR_LABELS[pillarRoute];
  const pillarInfo = siteContent.offer.pillars.find((p) => p.href === pillarRoute);
  const relatedPosts = getRelatedPosts(post.slug, 3);
  const readingMinutes = estimateReadingMinutes(post.body);

  const jsonLd = buildBlogPostingJsonLd({
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    updatedAt: post.updatedAt,
    tags: post.tags,
    articleSection: pillarLabel,
    wordCount: countWords(post.body),
  });

  return (
    <main id="main" className="page-shell" tabIndex={-1}>
      <SiteHeader />

      <Breadcrumbs
        items={[
          { name: "Strona główna", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <Script
        id={`json-ld-${post.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/[<>&]/g, (c) => escapeMap[c]),
        }}
      />

      <article className="surface blog-post">
        <nav className="blog-post-nav">
          <Link href="/blog" className="text-link">
            ← Wszystkie artykuły
          </Link>
        </nav>

        <header className="blog-post-header">
          <div className="blog-post-meta-row">
            <time dateTime={post.date} className="blog-post-date">
              {new Date(post.date).toLocaleDateString("pl-PL", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span className="blog-post-meta-sep" aria-hidden="true">·</span>
            <span className="blog-post-readtime">~{readingMinutes} min czytania</span>
            <span className="blog-post-meta-sep" aria-hidden="true">·</span>
            <Link href={pillarRoute} className="blog-post-pillar-link">
              {pillarLabel}
            </Link>
          </div>

          <h1>{post.title}</h1>

          <ul className="tag-list">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </header>

        {post.quickAnswer ? (
          <aside className="blog-quick-answer" aria-label="Podsumowanie artykułu">
            <p className="blog-quick-answer-label">W skrócie</p>
            <p>{post.quickAnswer}</p>
          </aside>
        ) : null}

        <div
          className="blog-content"
          dangerouslySetInnerHTML={{ __html: post.body }}
        />

        {post.sources && post.sources.length > 0 ? (
          <aside className="blog-sources" aria-label="Źródła i oficjalna dokumentacja">
            <p className="blog-share-label">Źródła i dokumentacja</p>
            <ul>
              {post.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer">
                    {source.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}

        {pillarInfo ? (
          <aside className="blog-related-service" aria-label="Powiązana usługa gotovalues">
            <div>
              <p className="blog-share-label">Powiązana usługa</p>
              <h2>{pillarInfo.title}</h2>
              <p>{pillarInfo.description}</p>
            </div>
            <div className="blog-related-service-actions">
              <Link className="button button-primary" href={pillarInfo.href}>
                {pillarInfo.ctaLabel} →
              </Link>
              <Link className="button button-secondary" href="/#kontakt">
                Opisz swój temat
              </Link>
            </div>
          </aside>
        ) : null}

        <BlogShareBar slug={post.slug} title={post.title} url={postUrl} />
      </article>

      {relatedPosts.length > 0 ? (
        <section className="section blog-related-posts">
          <div className="section-heading">
            <p className="eyebrow">Czytaj dalej</p>
            <h2>Powiązane artykuły</h2>
          </div>
          <div className="pillar-grid">
            {relatedPosts.map((related) => (
              <article className="surface pillar-card blog-card" key={related.slug}>
                <time className="eyebrow" dateTime={related.date}>
                  {new Date(related.date).toLocaleDateString("pl-PL", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h3>
                  <Link href={`/blog/${related.slug}`}>{related.title}</Link>
                </h3>
                <p>{related.description}</p>
                <Link className="text-link" href={`/blog/${related.slug}`}>
                  Czytaj dalej →
                </Link>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
