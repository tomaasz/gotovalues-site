'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

import type { ContactFormProps } from '@/components/contact-form';
import { PACKAGE_SELECT_EVENT } from '@/components/package-select-link';
import { logger } from '@/lib/logger';

// Lazy-load ContactForm below the fold so initial JS stays light while still
// mounting immediately on #kontakt navigation, package selection, or idle.
const ContactFormChunk = dynamic<ContactFormProps>(
  () =>
    import('./contact-form')
      .then((mod) => mod.ContactForm)
      .catch((error) => {
        logger.error('Failed to load ContactForm chunk', {
          error: error instanceof Error ? error.message : String(error),
        });
        const Fallback = () => <p>Formularz jest chwilowo niedostępny. Odśwież stronę.</p>;
        Fallback.displayName = 'ContactFormFallback';
        return Fallback;
      }),
  {
    ssr: false,
  },
);

export function ContactFormLazy(props: ContactFormProps) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const [pendingPackageId, setPendingPackageId] = useState<string | undefined>(
    props.initialPackageId,
  );
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const load = () => setShouldLoad(true);

    if (window.location.hash === '#kontakt') {
      load();
      return;
    }

    const onHashChange = () => {
      if (window.location.hash === '#kontakt') {
        load();
      }
    };

    const onSelectPackage = (event: Event) => {
      const detail = (event as CustomEvent<{ packageId?: string }>).detail;
      if (detail?.packageId) {
        setPendingPackageId(detail.packageId);
      }
      load();
    };

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener(PACKAGE_SELECT_EVENT, onSelectPackage);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load();
          observer.disconnect();
        }
      },
      { rootMargin: '800px' },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const idleTimer = window.setTimeout(load, 400);

    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener(PACKAGE_SELECT_EVENT, onSelectPackage);
      window.clearTimeout(idleTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} style={{ minHeight: '420px' }}>
      {shouldLoad ? (
        <ContactFormChunk {...props} initialPackageId={pendingPackageId} />
      ) : (
        <div className="contact-form contact-form-skeleton" aria-busy="true">
          <span className="sr-only">Ładowanie formularza kontaktowego…</span>
          <div className="field-grid">
            <div className="skeleton-field">
              <span className="skeleton-label" />
              <span className="skeleton-input" />
            </div>
            <div className="skeleton-field">
              <span className="skeleton-label" />
              <span className="skeleton-input" />
            </div>
            <div className="skeleton-field">
              <span className="skeleton-label" />
              <span className="skeleton-input" />
            </div>
          </div>
          {props.showPackageSelect ? (
            <div className="skeleton-field">
              <span className="skeleton-label" />
              <span className="skeleton-input" />
            </div>
          ) : null}
          <div className="skeleton-field">
            <span className="skeleton-label" />
            <span className="skeleton-textarea" />
          </div>
          <div className="skeleton-actions">
            <span className="skeleton-button" />
          </div>
        </div>
      )}
    </div>
  );
}
