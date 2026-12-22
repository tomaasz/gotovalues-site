'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';

import { ProcessDrawing, REVISIONS, type RevisionId } from '@/components/home/process-drawing';

const ZONES_X = ['A', 'B', 'C', 'D', 'E', 'F'] as const;
const ZONES_Y = ['1', '2', '3', '4'] as const;

type DrawingWorkbookProps = {
  titleSlot: ReactNode;
  titleBlockSlot: ReactNode;
};

/**
 * Interactive spreadsheet shell for Sheet 1:
 * synchronizes the A–F / 1–4 coordinate rulers, live formula bar,
 * process drawing, and bottom status bar with the selected revision.
 */
export function DrawingWorkbook({ titleSlot, titleBlockSlot }: DrawingWorkbookProps) {
  const [revisionId, setRevisionId] = useState<RevisionId>('0');
  const [hasInteracted, setHasInteracted] = useState(false);

  const activeRevision = REVISIONS.find((item) => item.id === revisionId) ?? REVISIONS[0];

  const handleSelectRevision = (id: RevisionId) => {
    setHasInteracted(true);
    setRevisionId(id);
  };

  return (
    <section className="gv-sheet gv-sheet-main" id="start" aria-labelledby="gv-title">
      <div className="gv-zones gv-zones-x" aria-hidden="true">
        {ZONES_X.map((zone) => (
          <span
            key={zone}
            className={activeRevision.activeCols.includes(zone) ? 'is-active' : undefined}
          >
            {zone}
          </span>
        ))}
      </div>
      <div className="gv-zones gv-zones-y" aria-hidden="true">
        {ZONES_Y.map((zone) => (
          <span
            key={zone}
            className={activeRevision.activeRows.includes(zone) ? 'is-active' : undefined}
          >
            {zone}
          </span>
        ))}
      </div>

      <div className={`gv-sheet-frame gv-frame-tone-${activeRevision.id.toLowerCase()}${hasInteracted ? ' is-interacted' : ''}`}>
        <div className="gv-formula-bar" aria-live="polite">
          <span className="gv-formula-ref" title="Aktywny zakres komórek">
            {activeRevision.cellRef}
          </span>
          <span className="gv-formula-fx" aria-hidden="true">
            fx
          </span>
          <code key={activeRevision.id} className="gv-formula-expr">
            {activeRevision.formula}
          </code>
        </div>

        <div className="gv-sheet-grid">
          {titleSlot}

          <div className="gv-sheet-drawing">
            <ProcessDrawing
              revisionId={revisionId}
              hasInteracted={hasInteracted}
              onSelectRevision={handleSelectRevision}
            />
          </div>

          {titleBlockSlot}
        </div>

        <div className="gv-sheet-status" aria-hidden="true">
          <div className="gv-status-left">
            <span className="gv-status-dot" />
            <span>Gotowe</span>
            <span className="gv-status-sep">·</span>
            <span>
              Wariant {activeRevision.id}: {activeRevision.name}
            </span>
          </div>
          <div className="gv-status-right">
            <span>Zdalnie i lokalnie</span>
            <span className="gv-status-sep">·</span>
            <span>Arkusz 1 / 7</span>
          </div>
        </div>
      </div>
    </section>
  );
}
