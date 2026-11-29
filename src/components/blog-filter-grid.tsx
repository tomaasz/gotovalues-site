"use client";

import { useState } from "react";
import Link from "next/link";

import type { ServiceRoute } from "@/content/site";

export type BlogCardItem = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  pillar: ServiceRoute;
  pillarLabel: string;
  readingMinutes: number;
};

type FilterValue = "all" | ServiceRoute;

const FILTERS: ReadonlyArray<{ value: FilterValue; label: string }> = [
  { value: "all", label: "Wszystkie" },
  { value: "/automatyzacja", label: "Automatyzacja" },
  { value: "/dane-i-analityka", label: "Dane i Excel / BI" },
  { value: "/aplikacje", label: "Aplikacje" },
  { value: "/wsparcie-it", label: "Wsparcie IT i NAS" },
];

export function BlogFilterGrid({ posts }: { posts: BlogCardItem[] }) {
  const [active, setActive] = useState<FilterValue>("all");

  const visiblePosts =
    active === "all" ? posts : posts.filter((post) => post.pillar === active);

  return (
    <>
      <div className="blog-filter-bar" role="group" aria-label="Filtruj artykuły według obszaru">
        {FILTERS.map((filter) => {
          const count =
            filter.value === "all"
              ? posts.length
              : posts.filter((p) => p.pillar === filter.value).length;
          const isSelected = active === filter.value;

          return (
            <button
              key={filter.value}
              type="button"
              className={`blog-filter-btn${isSelected ? " is-active" : ""}`}
              aria-pressed={isSelected}
              onClick={() => setActive(filter.value)}
            >
              <span>{filter.label}</span>
              <span className="blog-filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="pillar-grid">
        {visiblePosts.map((post) => (
          <article className="surface pillar-card blog-card" key={post.slug}>
            <div className="blog-card-meta">
              <time className="eyebrow" dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("pl-PL", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span className="blog-card-read">~{post.readingMinutes} min</span>
            </div>

            <h3>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>

            <p>{post.description}</p>

            <ul className="tag-list" aria-label={`Tagi: ${post.tags.join(", ")}`}>
              {post.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            <Link className="text-link" href={`/blog/${post.slug}`}>
              Czytaj dalej →
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
