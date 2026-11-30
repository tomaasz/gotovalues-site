import "global-jsdom/register";

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { afterEach, describe, test } from "node:test";
import React from "react";
import { cleanup, render } from "@testing-library/react";

import { GET as feedXml } from "../src/app/feed.xml/route";
import { BlogShareBar } from "../src/components/blog-share-bar";
import { Footer } from "../src/components/footer";
import { blogPosts, getPostMetadata } from "../src/content/blog";
import { socialLinks } from "../src/content/site";

describe("Blog and Facebook integration", () => {
  afterEach(() => {
    cleanup();
  });

  test("RSS feed exposes 4-pillar channel metadata, categories, and per-post OG images", async () => {
    const response = await feedXml();
    const xml = await response.text();

    assert.equal(response.headers.get("content-type"), "application/rss+xml; charset=utf-8");
    assert.match(xml, /xmlns:media="http:\/\/search\.yahoo\.com\/mrss\/"/);
    assert.match(xml, /automatyzacja, dane, aplikacje i wsparcie IT/i);
    assert.match(xml, /<lastBuildDate>/);
    assert.match(xml, /<category>/);

    const latestPost = blogPosts[0];
    assert.ok(latestPost);
    const expectedImage = `https://gotovalues.com/blog/${latestPost.slug}/opengraph-image`;
    assert.ok(xml.includes(`url="${expectedImage}"`), "RSS feed must include post opengraph-image URL");
    assert.match(xml, /<enclosure url="https:\/\/gotovalues\.com\/blog\/[^"]+\/opengraph-image" length="0" type="image\/png" \/>/);
    assert.match(xml, /<media:content url="https:\/\/gotovalues\.com\/blog\/[^"]+\/opengraph-image" medium="image" type="image\/png" width="1200" height="630" \/>/);
    assert.equal(/gołaszew|golaszew|600\s*468\s*473/i.test(xml), false);
  });

  test("BlogShareBar renders Facebook sharer, follow link, RSS link, and accessible status region", () => {
    const postUrl = "https://gotovalues.com/blog/integracja-systemow-it-w-firmie";
    const { container } = render(
      <BlogShareBar
        slug="integracja-systemow-it-w-firmie"
        title="Integracja systemów IT w firmie"
        url={postUrl}
      />,
    );
    const html = container.innerHTML;

    assert.ok(
      html.includes(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`,
      ),
    );
    assert.ok(html.includes(socialLinks.facebook));
    assert.ok(html.includes(`href="${socialLinks.rss}"`));
    assert.match(html, /role="status"/);
    assert.match(html, /Udostępnij na Facebooku/);
  });

  test("Footer includes links to Facebook profile and RSS feed", () => {
    const { container } = render(<Footer />);
    const html = container.innerHTML;

    assert.ok(html.includes(`href="${socialLinks.facebook}"`));
    assert.ok(html.includes(`href="${socialLinks.rss}"`));
  });

  test("Blog post metadata sets article Open Graph and Twitter card fields", () => {
    const slug = blogPosts[0]!.slug;
    const meta = getPostMetadata(slug);

    assert.equal(meta.alternates?.canonical, `/blog/${slug}`);
    assert.equal(meta.openGraph?.siteName, "gotovalues");
    assert.equal(meta.openGraph?.locale, "pl_PL");
    assert.ok(
      meta.twitter && "card" in meta.twitter && meta.twitter.card === "summary_large_image",
      "Expected summary_large_image Twitter card",
    );
  });

  test("Facebook content kit and n8n workflow uphold privacy and zero-secrets rules", () => {
    const readme = readFileSync(
      new URL("../brand/social/facebook/README.md", import.meta.url),
      "utf-8",
    );
    assert.match(readme, /gotovalues/);
    assert.match(readme, /Automatyzacja i integracje/);
    assert.match(readme, /Dane i analityka/);
    assert.match(readme, /Aplikacje i oprogramowanie/);
    assert.match(readme, /Infrastruktura i wsparcie IT/);
    assert.equal(/gołaszew|golaszew|600\s*468\s*473|cavi\.gotova|akta\.gotova/i.test(readme), false);

    const workflowRaw = readFileSync(
      new URL("../brand/social/facebook/n8n-blog-to-facebook.json", import.meta.url),
      "utf-8",
    );
    const workflow = JSON.parse(workflowRaw) as {
      nodes: Array<{ parameters?: { url?: string } }>;
    };
    assert.ok(
      workflow.nodes.some((n) => n.parameters?.url === "https://gotovalues.com/feed.xml"),
      "n8n workflow must read https://gotovalues.com/feed.xml",
    );
    assert.equal(/EAAG|EAA[A-Za-z0-9]{20,}/.test(workflowRaw), false, "Must not contain Meta tokens");
  });

  test("GitHub Radar catalog and local group posts uphold 4-pillar scope and privacy rules", () => {
    const catalogRaw = readFileSync(
      new URL("../brand/social/facebook/github-radar.json", import.meta.url),
      "utf-8",
    );
    const catalog = JSON.parse(catalogRaw) as Array<{
      id: string;
      name: string;
      repo: string;
      pillarUrl: string;
      whatItIs: string;
      businessUse: string;
      howGotovaluesHelps: string;
    }>;

    assert.equal(catalog.length, 20);
    const uniqueRepos = new Set(catalog.map((item) => item.repo));
    assert.equal(uniqueRepos.size, 20, "All 20 GitHub Radar repos must be unique");

    for (const item of catalog) {
      assert.match(item.repo, /^[^/\s]+\/[^/\s]+$/);
      assert.match(
        item.pillarUrl,
        /^https:\/\/gotovalues\.com\/(automatyzacja|dane-i-analityka|aplikacje|wsparcie-it)$/,
      );
      assert.ok(item.whatItIs.length > 20);
      assert.ok(item.businessUse.length > 20);
      assert.ok(item.howGotovaluesHelps.length > 20);
    }

    assert.equal(
      /gołaszew|golaszew|600\s*468\s*473|cavi\.gotova|akta\.gotova|24\/7|od ręki|faktur[aęy]\s+vat/i.test(
        catalogRaw,
      ),
      false,
    );

    const localPosts = readFileSync(
      new URL("../brand/social/facebook/local-group-posts.md", import.meta.url),
      "utf-8",
    );
    assert.match(localPosts, /wyszkowski/i);
    assert.match(localPosts, /wołomiński/i);
    assert.match(localPosts, /gotovalues\.com/);
    assert.equal(
      /zabrodzi|gołaszew|golaszew|600\s*468\s*473|cavi\.gotova|akta\.gotova/i.test(localPosts),
      false,
    );
  });

  test("Multiplatform social kit (LinkedIn, Instagram, TikTok) ships assets and privacy-safe copy", () => {
    const requiredAssets = [
      "linkedin-banner-2256x382.png",
      "linkedin-logo-dark-800x800.png",
      "linkedin-logo-light-800x800.png",
      "instagram-avatar-dark-1080x1080.png",
      "tiktok-avatar-dark-1080x1080.png",
    ];
    for (const file of requiredAssets) {
      assert.equal(
        existsSync(new URL(`../brand/social/multiplatform/${file}`, import.meta.url)),
        true,
        `Missing multiplatform asset: ${file}`,
      );
    }

    const guide = readFileSync(
      new URL("../brand/social/multiplatform/README.md", import.meta.url),
      "utf-8",
    );
    assert.match(guide, /linkedin\.com\/company\/gotovalues/);
    assert.match(guide, /instagram_content_publish/);
    assert.match(guide, /powiat wyszkowski i wołomiński/i);
    assert.equal(
      /zabrodzi|gołaszew|golaszew|600\s*468\s*473|cavi\.gotova|akta\.gotova/i.test(guide),
      false,
    );
  });
});
