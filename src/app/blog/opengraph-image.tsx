import { blogPosts } from "@/content/blog";
import { OG_CONTENT_TYPE, OG_SIZE, renderDrawingOgCard } from "@/lib/og-image";

export const alt = "Blog — automatyzacja, dane, aplikacje i wsparcie IT | gotovalues";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function BlogIndexOpenGraphImage() {
  const count = String(blogPosts.length).padStart(2, "0");

  return renderDrawingOgCard({
    sheetCode: "ARKUSZ / BLOG",
    positionNumber: count,
    metaRight: `${blogPosts.length} ARTYKUŁÓW`,
    title: "Praktycznie o automatyzacji, danych, aplikacjach i IT.",
    description:
      "Konkretne przewodniki, przykłady obliczeniowe i proste kryteria wyboru narzędzi — bez marketingowych obietnic i zbędnego żargonu.",
    topicLabel: "TEMATY",
    topicValue: "Automatyzacja · Excel & BI · Aplikacje · Wsparcie IT",
    urlLabel: "gotovalues.com/blog",
    ctaLabel: "ZOBACZ WPISY →",
  });
}
