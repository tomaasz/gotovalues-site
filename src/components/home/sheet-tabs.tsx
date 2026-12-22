'use client';

import { useEffect, useState } from 'react';

type SheetTab = {
  id: string;
  index: string;
  label: string;
};

const SHEET_TABS: readonly SheetTab[] = [
  { id: 'start', index: '01', label: 'Start' },
  { id: 'pakiety', index: '02', label: 'Pakiety' },
  { id: 'narzedzia', index: '03', label: 'Narzędzia' },
  { id: 'oferta', index: '04', label: 'Zakres' },
  { id: 'o-mnie', index: '05', label: 'O gotovalues' },
  { id: 'faq', index: '06', label: 'FAQ' },
  { id: 'kontakt', index: '07', label: 'Kontakt' },
] as const;

/**
 * Compact spreadsheet workbook tab bar that highlights the active homepage sheet on scroll.
 */
export function SheetTabs() {
  const [activeId, setActiveId] = useState<string>('start');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sections = SHEET_TABS.map((tab) => document.getElementById(tab.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="gv-workbook-tabs" aria-label="Arkusze strony głównej">
      <span className="gv-workbook-tabs-label" aria-hidden="true">
        SKOROSZYT
      </span>
      <ul className="gv-workbook-tabs-list">
        {SHEET_TABS.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <li key={tab.id}>
              <a
                href={`#${tab.id}`}
                className={`gv-workbook-tab${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setActiveId(tab.id)}
              >
                <span className="gv-workbook-tab-index" aria-hidden="true">
                  {tab.index}
                </span>
                <span>{tab.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
