import { blogPosts } from "@/content/blog";

const BASE_URL = "https://gotovalues.com";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
  const lastBuildDate = posts[0]
    ? new Date(posts[0].date).toUTCString()
    : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const url = `${BASE_URL}/blog/${post.slug}`;
      const imageUrl = `${url}/opengraph-image`;
      const categories = post.tags
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join("\n");

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
${categories}
      <enclosure url="${imageUrl}" length="0" type="image/png" />
      <media:content url="${imageUrl}" medium="image" type="image/png" width="1200" height="630" />
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>gotovalues — blog: automatyzacja, dane, aplikacje i wsparcie IT</title>
    <link>${BASE_URL}/blog</link>
    <description>Praktyczne artykuły o automatyzacji pracy, Excelu i raportach, dedykowanych aplikacjach oraz porządkowaniu środowiska IT — dla firm i osób prywatnych.</description>
    <language>pl</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <image>
      <url>${BASE_URL}/images/og.png</url>
      <title>gotovalues</title>
      <link>${BASE_URL}/blog</link>
    </image>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
