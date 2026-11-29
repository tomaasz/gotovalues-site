import Link from "next/link";

import { brandName, socialLinks } from "@/content/site";
import { CookieSettingsButton } from "@/components/cookie-settings-button";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span className="footer-copy">
          &copy; {year} {brandName}
        </span>
        <nav className="footer-nav" aria-label="Stopka">
          <Link href="/automatyzacja">Automatyzacja</Link>
          <Link href="/dane-i-analityka">Dane i analityka</Link>
          <Link href="/aplikacje">Aplikacje</Link>
          <Link href="/wsparcie-it">Wsparcie IT</Link>
          <Link href="/jak-pracuje">Jak pracuję</Link>
          <Link href="/blog">Blog</Link>
          <a
            href={socialLinks.facebook}
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook ↗
          </a>
          <a href={socialLinks.rss}>RSS</a>
          <Link href="/polityka-prywatnosci">Polityka prywatności</Link>
          <CookieSettingsButton />
          <a href="mailto:kontakt@gotovalues.com">kontakt@gotovalues.com</a>
        </nav>
      </div>
    </footer>
  );
}
