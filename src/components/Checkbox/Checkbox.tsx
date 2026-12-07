'use client';

import React from 'react';
import { Check } from 'lucide-react';

import type { Size } from '@mairie360/lib-components/theme';
import { Icon } from '../Icon';
import { componentMarker, withoutMarker } from '../component-marker';
import { textSizeClass } from '../scale-classes';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  size?: Size;
}

export const choiceBox: Record<Size, number> = { xs: 14, s: 16, m: 20, l: 24, xl: 28 };
/** Box of a choice control (width and height of `choiceBox`). */
export const choiceBoxClass: Record<Size, string> = { xs: 'size-[14px]', s: 'size-[16px]', m: 'size-[20px]', l: 'size-[24px]', xl: 'size-[28px]' };
/** Indent of the hint and error under the label: the box and an 8 px gap. */
export const choiceIndentClass: Record<Size, string> = { xs: 'pl-[22px]', s: 'pl-[24px]', m: 'pl-[28px]', l: 'pl-[32px]', xl: 'pl-[36px]' };

/** Checkbox with label (MAIR-608, Figma `Base/Checkbox`): multiple choice or an option saved with the form. */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, hint, error, size = 'm', disabled, id, className = '', style, ...props },
  ref,
) {
  const generated = React.useId();
  const inputId = id ?? `choice-${generated}`;
  return (
    <div {...componentMarker('Checkbox', props)} className={`flex flex-col ${disabled ? 'opacity-60' : ''} ${className} gap-[var(--mairie-space-xs)]`.trim()} style={style} data-size={size} data-invalid={error ? 'true' : undefined}>
      <label htmlFor={inputId} className={`inline-flex cursor-pointer items-center gap-[var(--mairie-space-s)] ${textSizeClass[size]}`}>
        <span className={`relative inline-flex shrink-0 items-center justify-center ${choiceBoxClass[size]}`}>
          <input {...withoutMarker(props)} ref={ref} id={inputId} type="checkbox" disabled={disabled} aria-invalid={error ? true : undefined} aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined} className="peer absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none rounded-[var(--mairie-radius-xs)] border border-[var(--mairie-control-border)] bg-[var(--mairie-control-background)] checked:border-[var(--mairie-action-background)] checked:bg-[var(--mairie-action-background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] aria-[invalid=true]:border-[var(--mairie-error-text)] disabled:cursor-not-allowed" />
          <Icon icon={Check} size={size === 'xs' ? 'xs' : size === 'xl' ? 'm' : 's'} className="pointer-events-none relative hidden text-[var(--mairie-on-action)] peer-checked:block" />
        </span>
        <span className="text-[var(--mairie-text)]">{label}</span>
      </label>
      {hint && !error ? <p id={`${inputId}-hint`} className={`text-[var(--mairie-muted)] text-[length:var(--mairie-text-s)] ${choiceIndentClass[size]}`}>{hint}</p> : null}
      {error ? <p id={`${inputId}-error`} role="alert" className={`text-[var(--mairie-error-text)] text-[length:var(--mairie-text-s)] ${choiceIndentClass[size]}`}>{error}</p> : null}
    </div>
  );
});
