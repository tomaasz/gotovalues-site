"use client";

import { useState } from "react";

import { socialLinks } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

type BlogShareBarProps = {
  slug: string;
  title: string;
  url: string;
};

export function BlogShareBar({ slug, title, url }: BlogShareBarProps) {
  const [copied, setCopied] = useState(false);

  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      trackEvent("blog_copy_link", { slug });
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <aside className="blog-share-bar" aria-label="Udostępnianie i obserwowanie bloga">
      <div className="blog-share-copy">
        <p className="blog-share-label">Udostępnij lub obserwuj nowe wpisy</p>
        <p className="blog-share-note">
          Nowe artykuły publikuję na stronie oraz na profilu{" "}
          <a
            href={socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("blog_follow_facebook", { slug, source: "article" })}
          >
            facebook.com/gotovalues
          </a>
          .
        </p>
      </div>

      <div className="blog-share-actions">
        <a
          className="button button-primary"
          href={facebookShareUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Udostępnij artykuł „${title}” na Facebooku (otwiera nowe okno)`}
          onClick={() => trackEvent("blog_share_facebook", { slug })}
        >
          Udostępnij na Facebooku ↗
        </a>

        <button
          type="button"
          className="button button-secondary"
          onClick={handleCopy}
        >
          {copied ? "Skopiowano link" : "Skopiuj link"}
        </button>

        <a
          className="text-link"
          href={socialLinks.facebook}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("blog_follow_facebook", { slug, source: "button" })}
        >
          Profil na Facebooku ↗
        </a>

        <a className="text-link" href={socialLinks.rss}>
          Kanał RSS
        </a>
      </div>

      <span className="sr-only" role="status">
        {copied ? "Adres artykułu skopiowano do schowka." : ""}
      </span>
    </aside>
  );
}
