import "global-jsdom/register";

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { afterEach, describe, test } from "node:test";
import React from "react";
import { cleanup, render } from "@testing-library/react";

import { GET as llmsTxt } from "../src/app/llms.txt/route";
import { GET as serviceJson } from "../src/app/ai/service.json/route";
import { GET as summaryJson } from "../src/app/ai/summary.json/route";
import sitemap from "../src/app/sitemap";
import { Breadcrumbs } from "../src/components/breadcrumbs";
import {
  blogPosts,
  countWords,
  estimateReadingMinutes,
  getPostPillar,
  getPostsByPillar,
  getRelatedPosts,
} from "../src/content/blog";
import { blogPostsV2 } from "../src/content/blog-v2";
import { siteContent } from "../src/content/site";
import {
  buildBlogPostingJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from "../src/lib/seo";

describe("Milestone v2.0 SEO, Content Pillars & Local/GEO Growth", () => {
  afterEach(() => {
    cleanup();
  });

  test("sitemap includes local IT route and all 22 blog posts with zero privacy leaks", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);

    assert.ok(urls.includes("https://gotovalues.com/wsparcie-it/powiat-wyszkowski-wolominski"));
    assert.equal(blogPosts.length, 22);
    for (const post of blogPostsV2) {
      assert.ok(
        urls.includes(`https://gotovalues.com/blog/${post.slug}`),
        `Missing v2 post in sitemap: ${post.slug}`,
      );
    }
    assert.equal(urls.includes("https://gotovalues.com/polityka-prywatnosci"), false);
  });

  test("all four service pillars have linked blog articles and related-post resolution works", () => {
    const pillars = [
      "/automatyzacja",
      "/dane-i-analityka",
      "/aplikacje",
      "/wsparcie-it",
    ] as const;

    for (const pillar of pillars) {
      const matched = getPostsByPillar(pillar);
      assert.ok(matched.length >= 3, `Expected at least 3 blog posts for ${pillar}, got ${matched.length}`);
    }

    for (const post of blogPostsV2) {
      const related = getRelatedPosts(post.slug, 3);
      assert.equal(related.length, 3);
      assert.equal(related.some((r) => r.slug === post.slug), false);
      assert.ok(countWords(post.body) >= 250, `Article ${post.slug} should be substantial`);
      assert.ok(estimateReadingMinutes(post.body) >= 2);
      assert.equal(getPostPillar(post), post.pillar);
    }
  });

  test("Phase 11-12 new articles include GEO quick answers, valid official sources, and uphold privacy/honesty rules", () => {
    assert.equal(blogPostsV2.length, 7);

    const dataPosts = blogPostsV2.filter((p) => p.pillar === "/dane-i-analityka");
    const itPosts = blogPostsV2.filter((p) => p.pillar === "/wsparcie-it");
    assert.equal(dataPosts.length, 4);
    assert.equal(itPosts.length, 3);

    for (const post of blogPostsV2) {
      assert.ok(post.quickAnswer.length >= 80, `Missing GEO quickAnswer in ${post.slug}`);
      assert.ok(post.sources.length >= 1, `Missing authoritative source in ${post.slug}`);
      for (const source of post.sources) {
        assert.match(source.url, /^https:\/\//);
        assert.ok(source.label.length > 8);
      }

      const combined = `${post.title} ${post.description} ${post.quickAnswer} ${post.body}`;
      assert.equal(
        /gołaszew|golaszew|600\s*468\s*473|cavi\.gotova|akta\.gotova|24\/7|od ręki|faktur[aęy]\s+vat/i.test(
          combined,
        ),
        false,
        `Forbidden term found in ${post.slug}`,
      );
    }
  });

  test("SEO JSON-LD builders emit valid BreadcrumbList, Service, BlogPosting, and FAQPage schemas", () => {
    const bc = buildBreadcrumbJsonLd([
      { name: "Strona główna", href: "/" },
      { name: "Wsparcie IT", href: "/wsparcie-it" },
    ]);
    assert.equal(bc["@type"], "BreadcrumbList");
    assert.equal(bc.itemListElement.length, 2);
    assert.equal(bc.itemListElement[0]?.item, "https://gotovalues.com");

    const svc = buildServiceJsonLd(siteContent.serviceLandings.wsparcieIt);
    assert.equal(svc["@type"], "Service");
    assert.ok(Array.isArray(svc.areaServed));
    assert.equal(svc.hasOfferCatalog.itemListElement.length, 3);

    const samplePost = blogPostsV2[0]!;
    const article = buildBlogPostingJsonLd({
      slug: samplePost.slug,
      title: samplePost.title,
      description: samplePost.description,
      date: samplePost.date,
      updatedAt: samplePost.updatedAt,
      tags: samplePost.tags,
      articleSection: "Dane i analityka",
      wordCount: countWords(samplePost.body),
    });
    assert.equal(article["@type"], "BlogPosting");
    assert.equal(article.image, `https://gotovalues.com/blog/${samplePost.slug}/opengraph-image`);
    assert.ok(article.wordCount >= 250);

    const faq = buildFaqJsonLd([{ question: "Pytanie?", answer: "Odpowiedź." }]);
    assert.equal(faq["@type"], "FAQPage");
    assert.equal(faq.mainEntity.length, 1);
  });

  test("Breadcrumbs component renders accessible nav and embedded BreadcrumbList JSON-LD", () => {
    const { container } = render(
      <Breadcrumbs
        items={[
          { name: "Strona główna", href: "/" },
          { name: "Blog", href: "/blog" },
        ]}
      />,
    );
    assert.match(container.innerHTML, /aria-label="Ścieżka nawigacji"/);
    assert.match(container.innerHTML, /BreadcrumbList/);
    assert.match(container.innerHTML, /aria-current="page"/);
  });

  test("local IT page, AI feeds, and SEO launch pack uphold local coverage and strict privacy", async () => {
    const localPageSrc = readFileSync(
      new URL("../src/app/wsparcie-it/powiat-wyszkowski-wolominski/page.tsx", import.meta.url),
      "utf-8",
    );
    assert.match(localPageSrc, /powiat wyszkowski/);
    assert.match(localPageSrc, /powiat wołomiński|wołomińskim/);
    assert.equal(/zabrodzi|gołaszew|golaszew|600\s*468\s*473|cavi\.gotova|akta\.gotova/i.test(localPageSrc), false);

    const llms = await (await llmsTxt()).text();
    assert.match(llms, /https:\/\/gotovalues\.com\/wsparcie-it\/powiat-wyszkowski-wolominski/);
    assert.match(llms, /22 praktycznych artykułów/);
    assert.equal(/zabrodzi|gołaszew|golaszew|600\s*468\s*473/i.test(llms), false);

    const serviceData = await (await serviceJson()).json();
    const summaryData = await (await summaryJson()).json();
    assert.equal(serviceData.localItPage, "https://gotovalues.com/wsparcie-it/powiat-wyszkowski-wolominski");
    assert.equal(summaryData.blogPostCount, 22);

    const launchPack = readFileSync(
      new URL("../docs/seo-launch-pack.md", import.meta.url),
      "utf-8",
    );
    assert.match(launchPack, /Google Search Console/);
    assert.match(launchPack, /Profil Firmy w Google/);
    assert.equal(/zabrodzi|gołaszew|golaszew|600\s*468\s*473/i.test(launchPack), false);
  });
});
