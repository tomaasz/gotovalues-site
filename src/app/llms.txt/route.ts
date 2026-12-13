import { blogPosts } from "@/content/blog";
import { siteContent } from "@/content/site";

function list(items: readonly string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

export async function GET() {
  const summary = siteContent.aiSummary;
  const services = siteContent.offer.pillars
    .map((pillar) => `- [${pillar.title}](https://gotovalues.com${pillar.href}): ${pillar.description}`)
    .join("\n");

  const featuredGuides = blogPosts
    .slice(0, 7)
    .map((post) => `- [${post.title}](https://gotovalues.com/blog/${post.slug}): ${post.description}`)
    .join("\n");

  const packages = siteContent.packages.items
    .map((item) => `- ${item.name}: ${item.price}. ${item.summary}`)
    .join("\n");

  const text = `# ${summary.title}

> ${summary.positioning}

## Packages (fixed scope, price agreed before start)
${packages}

## Scope
${services}

## Service Area & Working Model
- Remote across Poland (automation, Excel/Power BI/VBA/Access/SQL, custom web apps, remote IT support, email & backups).
- Local by appointment: powiat wyszkowski i wołomiński (computers, laptops, Wi-Fi networks, NAS servers, backups).
- Planned work in business days with clear upfront scope — no 24/7 emergency SLA.

## Best fit
${list(summary.bestFor)}

## Not a fit
${list(summary.notFor)}

## Key pages
- [Homepage](https://gotovalues.com): zakres usług, podział ścieżek i kontakt
- [Automatyzacja i integracje](https://gotovalues.com/automatyzacja): integracje systemów, obieg dokumentów, OCR i AI
- [Dane i analityka](https://gotovalues.com/dane-i-analityka): Excel, Power Query, Power Pivot, Power BI, VBA, MS Access, SQL i raporty
- [Aplikacje i oprogramowanie](https://gotovalues.com/aplikacje): dedykowane aplikacje webowe i narzędzia wewnętrzne
- [Infrastruktura i wsparcie IT](https://gotovalues.com/wsparcie-it): komputery, serwery (NAS), sieci, poczta i kopie zapasowe
- [Wsparcie IT — powiat wyszkowski i wołomiński](https://gotovalues.com/wsparcie-it/powiat-wyszkowski-wolominski): lokalna pomoc IT, komputery, NAS i Wi-Fi po umówieniu (powiat wyszkowski i wołomiński)
- [Jak pracuję](https://gotovalues.com/jak-pracuje): podejście do doboru rozwiązania
- [Blog](https://gotovalues.com/blog): ${blogPosts.length} praktycznych artykułów o automatyzacji, Excel/BI, aplikacjach i wsparciu IT
- [RSS Feed](https://gotovalues.com/feed.xml)
- [Sitemap](${summary.sitemap})

## Recent Practical Guides
${featuredGuides}
`;

  return new Response(text, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
