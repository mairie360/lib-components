'use client';

import React from 'react';

import type { Size } from '@mairie360/lib-components/theme';
import { componentMarker, withoutMarker } from '../component-marker';
import { textSizeClass } from '../scale-classes';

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
 * Track, knob and knob travel per size (knob = height − 2 × inset, travel = width − height). MAIR-1260
 * (29/11 Figma pass): size m is 44×26 with a 20 px knob inset by 3 px, like the artifacts; the other
 * sizes keep their 2 px inset and 1.8 ratio.
 */
const trackClasses: Record<Size, { track: string; knob: string; travel: string }> = {
  xs: { track: 'w-[28.8px] h-[16px] p-[2px]', knob: 'size-[12px]', travel: 'translate-x-[12.8px]' },
  s: { track: 'w-[36px] h-[20px] p-[2px]', knob: 'size-[16px]', travel: 'translate-x-[16px]' },
  m: { track: 'w-[44px] h-[26px] p-[3px]', knob: 'size-[20px]', travel: 'translate-x-[18px]' },
  l: { track: 'w-[50.4px] h-[28px] p-[2px]', knob: 'size-[24px]', travel: 'translate-x-[22.4px]' },
  xl: { track: 'w-[57.6px] h-[32px] p-[2px]', knob: 'size-[28px]', travel: 'translate-x-[25.6px]' },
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
  const track = trackClasses[size];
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
      className={`relative inline-flex shrink-0 items-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed ${on ? 'bg-[var(--mairie-accent)]' : 'bg-[var(--mairie-control-border)]'} ${track.track}`}
    >
      <span aria-hidden="true" className={`block rounded-full bg-[var(--mairie-surface)] shadow transition-transform ${track.knob} ${on ? track.travel : 'translate-x-0'}`} />
    </button>
  );
  const hidden = name ? <input type="hidden" name={name} value={on ? 'true' : 'false'} /> : null;
  const hintText = hint ? <p id={`${switchId}-hint`} className="text-[var(--mairie-muted)] text-[length:var(--mairie-text-s)]">{hint}</p> : null;
  if (layout === 'row') {
    return (
      <div {...componentMarker('Switch', props)} className={`flex items-center justify-between ${disabled ? 'opacity-60' : ''} ${className} gap-[var(--mairie-space-m)]`.trim()} style={style} data-size={size} data-layout="row">
        <div className="flex min-w-0 flex-col gap-[2px]">
          <label htmlFor={switchId} className="cursor-pointer font-medium text-[var(--mairie-text)] text-[length:var(--mairie-text-s)]">{label}</label>
          {hintText}
        </div>
        {control}{hidden}
      </div>
    );
  }
  return (
    <div {...componentMarker('Switch', props)} className={`flex flex-col ${disabled ? 'opacity-60' : ''} ${className} gap-[var(--mairie-space-xs)]`.trim()} style={style} data-size={size}>
      <div className="inline-flex items-center gap-[var(--mairie-space-s)]">
        {control}{hidden}
        <label htmlFor={switchId} className={`cursor-pointer text-[var(--mairie-text)] ${textSizeClass[size]}`}>{label}</label>
      </div>
      {hintText}
    </div>
  );
});
