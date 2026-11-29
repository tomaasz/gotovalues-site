import { blogPosts, getPost } from "@/content/blog";
import { OG_CONTENT_TYPE, OG_SIZE, renderDrawingOgCard } from "@/lib/og-image";

export const alt = "Artykuł na blogu gotovalues";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

function formatShortDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}.${month}.${year}`;
}

export default async function BlogPostOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return renderDrawingOgCard({
      sheetCode: "ARKUSZ / BLOG",
      positionNumber: "00",
      metaRight: "gotovalues.com",
      title: "Blog — automatyzacja, dane, aplikacje i wsparcie IT",
      description:
        "Praktyczne artykuły o upraszczaniu pracy, raportach, aplikacjach i porządku w IT.",
      topicLabel: "OBSZARY",
      topicValue: "Automatyzacja · Dane · Aplikacje · Wsparcie IT",
      urlLabel: "gotovalues.com/blog",
      ctaLabel: "CZYTAJ BLOG →",
    });
  }

  const sortedPosts = [...blogPosts].sort((a, b) => a.date.localeCompare(b.date));
  const postIndex = sortedPosts.findIndex((item) => item.slug === post.slug);
  const positionNumber = String(postIndex >= 0 ? postIndex + 1 : 1).padStart(2, "0");

  return renderDrawingOgCard({
    sheetCode: "ARKUSZ / BLOG",
    positionNumber,
    metaRight: formatShortDate(post.date),
    title: post.title,
    description: post.description,
    topicLabel: "TEMAT",
    topicValue: post.tags.slice(0, 3).join(" · "),
    urlLabel: "gotovalues.com/blog",
    ctaLabel: "CZYTAJ WPIS →",
  });
}
