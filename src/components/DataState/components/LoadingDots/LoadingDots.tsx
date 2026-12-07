import React from 'react';

/** Dot size and the gap between dots (three quarters of a dot). */
const dot: Record<'s' | 'm' | 'l', string> = { s: 'size-[6px]', m: 'size-[8px]', l: 'size-[10px]' };
const dotGap: Record<'s' | 'm' | 'l', string> = { s: 'gap-[4.5px]', m: 'gap-[6px]', l: 'gap-[7.5px]' };

/** MAIR-1098: three accent dots rising 3 px in turn (1.2 s, 150 ms apart); still under prefers-reduced-motion. Decorative. */
export function LoadingDots({ size }: { size: 's' | 'm' | 'l' }) {
  return (
    <span aria-hidden="true" data-loading-dots className={`inline-flex items-end pt-[3px] ${dotGap[size]}`}>
      {[0, 1, 2].map(index => <span key={index} className={`mairie-loading-dot ${dot[size]}`} />)}
    </span>
  );
}
