'use client';

import React from 'react';
import { ListTree } from 'lucide-react';

export interface FocusAsideProps {
  /** Table of contents rendered in the navigation. */
  children: React.ReactNode;
  /** Name of the navigation and of its disclosure button below 900 px (« Sommaire »). */
  label: string;
  /** Whether the table of contents is unfolded below 900 px. */
  open: boolean;
  onToggle: () => void;
}

/**
 * Table of contents column of the focus layout: a « Sommaire » disclosure button (shown below 900 px)
 * and the navigation it controls. Shared by `FocusLayout` and by the single tree of `AppShell`.
 */
export function FocusAside({ children, label, open, onToggle }: FocusAsideProps) {
  const asideId = React.useId();
  return (
    <div className="app-focus-aside">
      <button type="button" className="app-focus-aside-toggle" aria-expanded={open} aria-controls={asideId} onClick={onToggle}>
        <ListTree aria-hidden="true" className="h-4 w-4" />
        {label}
      </button>
      <nav id={asideId} aria-label={label} className="app-focus-aside-nav">{children}</nav>
    </div>
  );
}
