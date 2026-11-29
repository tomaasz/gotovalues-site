import type { ServiceLandingContent, ServiceRoute } from "@/content/site";

export const SITE_BASE_URL = "https://gotovalues.com";

export type BreadcrumbItem = {
  name: string;
  href?: string;
};

export type BlogPostingSchemaInput = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updatedAt?: string;
  tags: string[];
  articleSection: string;
  wordCount: number;
};

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  return pathOrUrl === "/" ? SITE_BASE_URL : `${SITE_BASE_URL}${pathOrUrl}`;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href ? { item: toAbsoluteUrl(item.href) } : {}),
    })),
  };
}

export function buildServiceJsonLd(content: ServiceLandingContent) {
  const url = `${SITE_BASE_URL}${content.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: `${content.title} — gotovalues`,
    description: content.metaDescription,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_BASE_URL}/#org`,
      name: "gotovalues",
      url: SITE_BASE_URL,
    },
    areaServed:
      content.slug === "/wsparcie-it"
        ? [
            { "@type": "Country", name: "Polska" },
            { "@type": "AdministrativeArea", name: "powiat wyszkowski" },
            { "@type": "AdministrativeArea", name: "powiat wołomiński" },
            { "@type": "AdministrativeArea", name: "województwo mazowieckie" },
          ]
        : { "@type": "Country", name: "Polska" },
    serviceType: content.eyebrow,
    url,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: content.scopeHeading,
      itemListElement: content.scopeItems.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
        },
      })),
    },
  };
}

export function buildBlogPostingJsonLd(post: BlogPostingSchemaInput) {
  const postUrl = `${SITE_BASE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    image: `${postUrl}/opengraph-image`,
    articleSection: post.articleSection,
    wordCount: post.wordCount,
    author: {
      "@type": "Organization",
      "@id": `${SITE_BASE_URL}/#org`,
      name: "gotovalues",
      url: SITE_BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_BASE_URL}/#org`,
      name: "gotovalues",
      url: SITE_BASE_URL,
    },
    url: postUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    keywords: post.tags.join(", "),
    inLanguage: "pl",
  };
}

export function buildFaqJsonLd(items: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export const PILLAR_LABELS: Record<ServiceRoute, string> = {
  "/automatyzacja": "Automatyzacja i integracje",
  "/dane-i-analityka": "Dane i analityka",
  "/aplikacje": "Aplikacje i oprogramowanie",
  "/wsparcie-it": "Infrastruktura i wsparcie IT",
};
