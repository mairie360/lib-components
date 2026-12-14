'use client';

import React from 'react';

import { Button } from '../Button';
import { IconButton } from '../IconButton';
import { BodySmall, Caption } from '../Text';
import { componentMarker } from '../component-marker';

export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  /** 1-based current page. */
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
  /** Disables the controls while a page loads. */
  loading?: boolean;
  /** Plural noun for the summary: « 21 – 40 sur 128 éléments ». */
  itemsLabel?: string;
  label?: string;
  /**
   * `compact` (default): « Page 2 / 7 » between previous and next. `numbers` (MAIR-1260, Figma
   * `Base/Pagination` Style=Numbers): one button per page, the first, last and current ±1 pages
   * with « … » for the gaps.
   */
  variant?: 'compact' | 'numbers';
}

/** Pages a `numbers` pagination shows: first, last, current ±1, and `null` for each collapsed gap. */
export function paginationPages(page: number, pages: number): (number | null)[] {
  const shown = [...new Set([1, page - 1, page, page + 1, pages])].filter(n => n >= 1 && n <= pages).sort((a, b) => a - b);
  return shown.flatMap((n, i) => (i > 0 && n - shown[i - 1] > 1 ? [null, n] : [n]));
}
export function paginationSummary(page: number, pageSize: number, total: number, itemsLabel = 'éléments'): string {
  if (total <= 0) return `0 ${itemsLabel}`;
  const first = (page - 1) * pageSize + 1; const last = Math.min(total, page * pageSize);
  return `${first} – ${last} sur ${total} ${itemsLabel}`;
}

/** The current page, given to the live region only after a page change: the first page is read in place, not announced. */
function usePageChangeAnnouncement(current: string): string {
  const [announced, setAnnounced] = React.useState('');
  const first = React.useRef(current);
  React.useEffect(() => {
    if (current === first.current) return;
    first.current = '';
    setAnnounced(current);
  }, [current]);
  return announced;
}

/** List pagination: shown range, previous/next, current page (MAIR-608, Figma `Base/Pagination`). */
export const Pagination = ({ page, pageSize, total, onChange, loading = false, itemsLabel, label = 'Pagination', variant = 'compact', className = '', ...props }: PaginationProps) => {
  const pages = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
  const currentPage = usePageChangeAnnouncement(`Page ${page} / ${pages}`);
  const state = loading ? 'loading' : page <= 1 && page >= pages ? 'single' : page <= 1 ? 'first' : page >= pages ? 'last' : 'default';
  return (
    <nav {...props} {...componentMarker('Pagination', props)} aria-label={label} aria-busy={loading || undefined} data-state={state} data-variant={variant} className={`flex flex-wrap items-center justify-between gap-3 ${className}`.trim()}>
      <Caption>{paginationSummary(page, pageSize, total, itemsLabel)}</Caption>
      <div className="flex items-center gap-2">
        <IconButton preset="previous" size="s" disabled={loading || page <= 1} onClick={() => onChange(page - 1)} />
        {variant === 'numbers'
          ? paginationPages(page, pages).map((n, i) => n === null
            ? <BodySmall as="span" key={`gap-${i}`} aria-hidden="true" className="px-1 text-[var(--mairie-muted)]">…</BodySmall>
            // MAIR-1377: 36 px pages; the current one on the accent surface with an accent border (artifact `.pagination`).
            : <Button key={n} size="s" variant="ghost" aria-current={n === page ? 'page' : undefined} aria-label={`Page ${n}`} disabled={loading} onClick={() => { if (n !== page) onChange(n); }}
              style={{ minWidth: 36, height: 36, paddingInline: 8, ...(n === page ? { background: 'var(--mairie-accent-surface)', border: '1px solid var(--mairie-accent)', color: 'var(--mairie-accent)', fontWeight: 650 } : {}) }}>{n}</Button>)
          : <BodySmall as="span" aria-current="page">Page {page} / {pages}</BodySmall>}
        <IconButton preset="next" size="s" disabled={loading || page >= pages} onClick={() => onChange(page + 1)} />
      </div>
      {/* Page changes are announced from a region mounted before them (RGAA 7.5); the visible text stays plain. */}
      <span role="status" aria-live="polite" className="sr-only">{currentPage}</span>
    </nav>
  );
};
