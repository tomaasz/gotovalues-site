'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

import type { ContactFormProps } from '@/components/contact-form';
import { logger } from '@/lib/logger';

// ⚡ Bolt: Lazy load the heavy ContactForm client component because it's only visible below the fold.
// 🎯 Why: Reduces main thread blocking and JS bundle size for the initial page load by extracting react-dom/client and form state management into a separate chunk.
// 📊 Impact: Expected ~30-50kb reduction in initial JS payload.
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
    ssr: false, // Defer fetching/rendering this client-only interactive form to the client side.
  },
);

// Load chunk on intersection, #kontakt navigation, or browser idle so initial paint stays light
// without leaving a blank column when jumping directly to #kontakt or rendering the full page.
export function ContactFormLazy(props: ContactFormProps) {
  const [shouldLoad, setShouldLoad] = useState(false);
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
    window.addEventListener('hashchange', onHashChange);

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
      window.clearTimeout(idleTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} style={{ minHeight: '400px' }}>
      {shouldLoad ? (
        <ContactFormChunk {...props} />
      ) : (
        <p className="helper-text">Ładowanie formularza kontaktowego…</p>
      )}
    </div>
  );
}
