'use client';

import React from 'react';
import type { LucideIcon } from 'lucide-react';

import type { Size } from '@mairie360/lib-components/theme';
import { Icon } from '../Icon';
import { componentMarker } from '../component-marker';

export type SegmentedSize = Extract<Size, 's' | 'm' | 'l'>;
export interface SegmentedOption<Key extends string = string> { key: Key; label: string; icon?: LucideIcon; disabled?: boolean }
export interface SegmentedControlProps<Key extends string = string> extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Accessible name, e.g. « Vue des projets ». */
  label: string;
  options: SegmentedOption<Key>[];
  value: Key;
  onChange: (key: Key) => void;
  size?: SegmentedSize;
}
// MAIR-1377: the artifact's `.seg`: 3 px of padding, radius 9, options 30 px high, radius 6, 14 px at weight 550.
const optionHeights: Record<SegmentedSize, string> = { s: 'h-[24px]', m: 'h-[30px]', l: 'h-[38px]' };
const optionText: Record<SegmentedSize, string> = { s: 'text-[length:var(--mairie-text-xs)]', m: 'text-[length:var(--mairie-text-s)]', l: 'text-[length:var(--mairie-text-m)]' };

/** Exclusive choice between 2–4 views or filters (MAIR-608, Figma `Base/SegmentedControl`). A radio group for assistive technology. */
export function SegmentedControl<Key extends string = string>({ label, options, value, onChange, size = 'm', className = '', ...props }: SegmentedControlProps<Key>) {
  const enabled = options.filter(option => !option.disabled);
  const buttons = React.useRef(new Map<Key, HTMLButtonElement>());
  // Focus follows the selection (WAI-ARIA radio group).
  const step = (direction: number) => { const index = enabled.findIndex(option => option.key === value); const next = enabled[(index + direction + enabled.length) % enabled.length]; if (next) { onChange(next.key); buttons.current.get(next.key)?.focus(); } };
  return (
    <div {...props} {...componentMarker('SegmentedControl', props)} role="radiogroup" aria-label={label} data-size={size} className={`inline-flex items-center gap-0.5 rounded-[9px] border border-[var(--mairie-border)] bg-[var(--mairie-surface-raised)] p-[3px] ${className}`.trim()}
      onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); step(1); } if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); step(-1); } }}>
      {options.map(option => {
        const checked = option.key === value;
        return (
          <button key={option.key} ref={(node) => { if (node) buttons.current.set(option.key, node); else buttons.current.delete(option.key); }} type="button" role="radio" aria-checked={checked} tabIndex={checked ? 0 : -1} disabled={option.disabled} onClick={() => onChange(option.key)}
            className={`inline-flex items-center gap-1.5 rounded-[var(--mairie-radius-s)] px-[14px] font-[550] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed disabled:opacity-50 ${checked ? 'bg-[var(--mairie-surface)] text-[var(--mairie-text)] shadow-sm' : 'text-[var(--mairie-muted)] hover:text-[var(--mairie-text)]'} ${optionHeights[size]} ${optionText[size]}`}>
            {option.icon && <Icon icon={option.icon} size={size} />}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
