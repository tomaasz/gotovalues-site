import { blogPosts } from "@/content/blog";
import { siteContent } from "@/content/site";
import { jsonResponse } from "@/lib/ai-json";

export async function GET() {
  const summary = siteContent.aiSummary;

  return jsonResponse({
    name: "gotovalues",
    url: "https://gotovalues.com",
    title: summary.title,
    description: summary.positioning,
    language: "pl",
    areaServed: ["PL", "Zabrodzie", "Wyszków", "powiat wyszkowski"],
    bestFor: summary.bestFor,
    notFor: summary.notFor,
    blogPostCount: blogPosts.length,
    rss: "https://gotovalues.com/feed.xml",
    sitemap: summary.sitemap,
    llms: "https://gotovalues.com/llms.txt",
  });
}
