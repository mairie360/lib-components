'use client';

import React from 'react';

import type { Size } from '@mairie360/lib-components/theme';
import { Field, controlClass, fieldDescriptionIds } from '../Field';
import { componentMarker, withoutMarker } from '../component-marker';
import { textSizeClass } from '../scale-classes';

export interface TextAreaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label: React.ReactNode;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  size?: Size;
}

const minHeights: Record<Size, string> = { xs: 'min-h-[64px]', s: 'min-h-[88px]', m: 'min-h-[112px]', l: 'min-h-[136px]', xl: 'min-h-[160px]' };

/** Multi-line field with the TextField anatomy (MAIR-608, Figma `Base/TextArea`). */
export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, hint, error, size = 'm', required, disabled, id, className = '', style, ...props },
  ref,
) {
  const generated = React.useId();
  const inputId = id ?? `field-${generated}`;
  return (
    <Field {...componentMarker('TextArea', props)} htmlFor={inputId} label={label} hint={hint} error={error} required={required} size={size} disabled={disabled} className={className} style={style}>
      <textarea
        {...withoutMarker(props)}
        ref={ref}
        id={inputId}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={fieldDescriptionIds(inputId, hint, error)}
        className={`resize-y py-2 px-[var(--mairie-space-s)] ${controlClass(Boolean(error))} ${minHeights[size]} ${textSizeClass[size]}`}
      />
    </Field>
  );
});
