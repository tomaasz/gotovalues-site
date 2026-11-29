import Link from "next/link";
import type { Route } from "next";

import { buildBreadcrumbJsonLd, type BreadcrumbItem } from "@/lib/seo";
import { escapeMap } from "@/lib/utils";

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  includeJsonLd?: boolean;
};

export function Breadcrumbs({ items, includeJsonLd = true }: BreadcrumbsProps) {
  const jsonLd = buildBreadcrumbJsonLd(items);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
        <ol>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={`${item.name}-${index}`}>
                {item.href && !isLast ? (
                  <Link href={item.href as Route}>{item.name}</Link>
                ) : (
                  <span aria-current={isLast ? "page" : undefined}>{item.name}</span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      {includeJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/[<>&]/g, (c) => escapeMap[c]),
          }}
        />
      ) : null}
    </>
  );
}
