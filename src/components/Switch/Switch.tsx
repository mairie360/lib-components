'use client';

import React from 'react';

import type { Size } from '@mairie360/lib-components/theme';
import { componentMarker, withoutMarker } from '../component-marker';

export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'type'> {
  label: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  hint?: React.ReactNode;
  size?: Size;
  /** Native form name: a hidden input carries the value for plain form posts and react-hook-form. */
  name?: string;
  /**
   * `inline` (default): switch then label, hint below. `row` (MAIR-941, settings lines): label and
   * hint on the left, the switch on the right of a full-width row.
   */
  layout?: 'inline' | 'row';
}

/**
 * Track per size: height, width and the knob inset. MAIR-1260 (29/11 Figma pass): size m is 44×26 with a
 * 20 px knob inset by 3 px, like the artifacts; the other sizes keep their 2 px inset and 1.8 ratio.
 */
const tracks: Record<Size, { height: number; width: number; inset: number }> = {
  xs: { height: 16, width: 28.8, inset: 2 },
  s: { height: 20, width: 36, inset: 2 },
  m: { height: 26, width: 44, inset: 3 },
  l: { height: 28, width: 50.4, inset: 2 },
  xl: { height: 32, width: 57.6, inset: 2 },
};

/** Toggle applied immediately (MAIR-608, Figma `Base/Switch`): a `role=switch` button, keyboard and form friendly. */
export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { label, checked, defaultChecked = false, onChange, hint, size = 'm', name, disabled, id, className = '', style, onClick, layout = 'inline', ...props },
  ref,
) {
  const generated = React.useId();
  const switchId = id ?? `switch-${generated}`;
  const [internal, setInternal] = React.useState(defaultChecked);
  const on = checked ?? internal;
  const { height, width, inset } = tracks[size];
  const knob = height - inset * 2;
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || disabled) return;
    if (checked === undefined) setInternal(!on);
    onChange?.(!on);
  };
  const control = (
    <button
      {...withoutMarker(props)}
      ref={ref}
      id={switchId}
      type="button"
      role="switch"
      aria-checked={on}
      aria-describedby={hint ? `${switchId}-hint` : undefined}
      disabled={disabled}
      onClick={toggle}
      className={`relative inline-flex shrink-0 items-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed ${on ? 'bg-[var(--mairie-accent)]' : 'bg-[var(--mairie-control-border)]'}`}
      style={{ width, height, padding: inset }}
    >
      <span aria-hidden="true" className="block rounded-full bg-[var(--mairie-surface)] shadow transition-transform" style={{ width: knob, height: knob, transform: on ? `translateX(${width - height}px)` : 'translateX(0)' }} />
    </button>
  );
  const hidden = name ? <input type="hidden" name={name} value={on ? 'true' : 'false'} /> : null;
  const hintText = hint ? <p id={`${switchId}-hint`} className="text-[var(--mairie-muted)]" style={{ fontSize: 'var(--mairie-text-s)' }}>{hint}</p> : null;
  if (layout === 'row') {
    return (
      <div {...componentMarker('Switch', props)} className={`flex items-center justify-between ${disabled ? 'opacity-60' : ''} ${className}`.trim()} style={{ gap: 'var(--mairie-space-m)', ...style }} data-size={size} data-layout="row">
        <div className="flex min-w-0 flex-col" style={{ gap: 2 }}>
          <label htmlFor={switchId} className="cursor-pointer font-medium text-[var(--mairie-text)]" style={{ fontSize: 'var(--mairie-text-s)' }}>{label}</label>
          {hintText}
        </div>
        {control}{hidden}
      </div>
    );
  }
  return (
    <div {...componentMarker('Switch', props)} className={`flex flex-col ${disabled ? 'opacity-60' : ''} ${className}`.trim()} style={{ gap: 'var(--mairie-space-xs)', ...style }} data-size={size}>
      <div className="inline-flex items-center" style={{ gap: 'var(--mairie-space-s)' }}>
        {control}{hidden}
        <label htmlFor={switchId} className="cursor-pointer text-[var(--mairie-text)]" style={{ fontSize: `var(--mairie-text-${size})` }}>{label}</label>
      </div>
      {hintText}
    </div>
  );
});
