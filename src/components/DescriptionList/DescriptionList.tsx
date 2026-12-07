'use client';

import React from 'react';

import { componentMarker } from '../component-marker';
import { useCssProperties } from '../use-css-properties';

export interface DescriptionItem {
  label: React.ReactNode;
  value: React.ReactNode;
  /** Stable key when labels repeat. */
  id?: string;
}
export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
  items: readonly DescriptionItem[];
  /** Width of the label column on wide screens, in px (160 by default). */
  labelWidth?: number;
  /**
   * `inline` (default): label column beside the value from `sm` up. `stacked` (MAIR-1260, Figma
   * `DescriptionList/Item` Layout=Stacked): the label stays above the value at every width.
   */
  layout?: 'inline' | 'stacked';
}

/**
 * Label / value pairs separated by a hairline (MAIR-930, Figma `DescriptionList`): a `dl` with `dt` / `dd`,
 * long values wrap. The label column stacks above the value on narrow screens.
 */
export function DescriptionList({ items, labelWidth = 160, layout = 'inline', className = '', style, ...props }: DescriptionListProps) {
  const stacked = layout === 'stacked';
  // The label width is a free number: handed to the labels as a custom property set through the CSSOM.
  const labelWidthRef = useCssProperties<HTMLDListElement>({ '--mairie-description-label-width': `${labelWidth}px` });
  return (
    <dl {...props} {...componentMarker('DescriptionList', props)} ref={labelWidthRef} data-layout={layout} className={`flex flex-col ${className} text-[length:var(--mairie-text-s)]`.trim()} style={style}>
      {items.map((item, index) => (
        <div key={item.id ?? (typeof item.label === 'string' ? item.label : index)} className={`flex flex-col gap-0.5 border-b border-[var(--mairie-border)] py-2.5 ${stacked ? '' : 'sm:flex-row sm:gap-4'}`.trim()}>
          <dt className={`shrink-0 text-[var(--mairie-muted)] ${stacked ? '' : 'w-[min(100%,var(--mairie-description-label-width,160px))]'}`.trim()}>{item.label}</dt>
          <dd className="m-0 min-w-0 flex-1 break-words text-[var(--mairie-text)]">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
