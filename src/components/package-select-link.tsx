'use client';

import type { ReactNode } from 'react';

export const PACKAGE_SELECT_EVENT = 'gv:select-package';

let lastSelectedPackageId: string | null = null;

export function getLastSelectedPackageId(): string | null {
  return lastSelectedPackageId;
}

export function clearLastSelectedPackageId(): void {
  lastSelectedPackageId = null;
}

type PackageSelectLinkProps = {
  packageId: string;
  className?: string;
  children: ReactNode;
};

/**
 * Jumps to #kontakt without a page reload and notifies ContactForm / ContactFormLazy
 * to pre-select the chosen package in the dropdown.
 */
export function PackageSelectLink({ packageId, className, children }: PackageSelectLinkProps) {
  return (
    <a
      className={className}
      href="#kontakt"
      onClick={() => {
        lastSelectedPackageId = packageId;
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new window.CustomEvent<{ packageId: string }>(PACKAGE_SELECT_EVENT, {
              detail: { packageId },
            }),
          );
        }
      }}
    >
      {children}
    </a>
  );
}
