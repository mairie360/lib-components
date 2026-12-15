'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';

import type { Size } from '@mairie360/lib-components/theme';
import { Icon } from '../Icon';
import { componentMarker } from '../component-marker';
import { controlMinHeightClass, textSizeClass } from '../scale-classes';

export interface FieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Id of the control the label points to. */
  htmlFor: string;
  label: React.ReactNode;
  hint?: React.ReactNode;
  /** Error message; rendered with role=alert and linked through aria-describedby by the field components. */
  error?: React.ReactNode;
  required?: boolean;
  size?: Size;
  disabled?: boolean;
  children: React.ReactNode;
}

/**
 * Ids a field component links to the control through aria-describedby. The error replaces the hint
 * (Field renders only one of them), so it never points at a hint that is not in the page (MAIR-1104).
 */
export function fieldDescriptionIds(id: string, hint: unknown, error: unknown) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

/** Text size of the label and hint for a control size (one step below the control text on the small end). */
export const labelSize = (size: Size): Size => (size === 'xs' ? 'xs' : size === 's' ? 's' : size === 'm' ? 's' : 'm');

/**
 * Label, hint and error around a form control (MAIR-608, Figma anatomy of every
 * `Base/*Field`). Field components render it; use it directly only for a custom control.
 */
export const Field = ({ htmlFor, label, hint, error, required = false, size = 'm', disabled = false, children, className = '', ...props }: FieldProps) => (
  <div {...props} {...componentMarker('Field', props)} data-size={size} data-invalid={error ? 'true' : undefined} data-disabled={disabled ? 'true' : undefined} className={`mairie-field flex flex-col gap-[var(--mairie-space-xs)] ${className}`.replace(/\s+/g, ' ').trim()}>
    {/* The required marker sits beside the label so the control's accessible name stays the label text alone. */}
    {/* Disabled: the label and the control are dimmed, never the hint, which must keep a 4.5:1
        contrast (RGAA 3.2, MAIR-473). */}
    <span className={`inline-flex items-baseline gap-1 ${disabled ? 'opacity-60' : ''}`.trim()}>
      <label htmlFor={htmlFor} className={`font-medium text-[var(--mairie-text)] ${textSizeClass[labelSize(size)]}`}>{label}</label>
      {required ? <span aria-hidden="true" className="text-[var(--mairie-error-text)]">*</span> : null}
    </span>
    {/* Always the same wrapper: toggling `disabled` must not remount the control (an uncontrolled input would lose its value). */}
    <div className={disabled ? 'opacity-60' : undefined}>{children}</div>
    {hint && !error ? <p id={`${htmlFor}-hint`} className={`text-[var(--mairie-muted)] ${textSizeClass[labelSize(size)]}`}>{hint}</p> : null}
    {error ? (
      <p id={`${htmlFor}-error`} role="alert" className={`flex items-center gap-1 text-[var(--mairie-error-text)] ${textSizeClass[labelSize(size)]}`}>
        <Icon icon={AlertCircle} size="s" />
        {error}
      </p>
    ) : null}
  </div>
);

/** Shared classes of the bordered control boxes (inputs, selects, textareas). */
export function controlClass(invalid: boolean) {
  return `w-full rounded-[var(--mairie-radius-m)] border bg-[var(--mairie-control-background)] text-[var(--mairie-text)] outline-none transition placeholder:text-[var(--mairie-muted)] focus-within:ring-2 focus-within:ring-[var(--mairie-accent)]/20 disabled:cursor-not-allowed disabled:bg-[var(--mairie-surface-raised)] ${invalid ? 'border-[var(--mairie-error-text)] focus-within:border-[var(--mairie-error-text)]' : 'border-[var(--mairie-control-border)] focus-within:border-[var(--mairie-accent)]'}`;
}

/** Size classes of a control box: minimum height, text size and inline padding of the scale. */
export function controlSizeClass(size: Size): string {
  return `${controlMinHeightClass[size]} ${textSizeClass[size]} ${size === 'xs' ? 'px-[var(--mairie-space-xs)]' : 'px-[var(--mairie-space-s)]'}`;
}

/**
 * Inline size tokens of a control box.
 * @deprecated Use `controlSizeClass`: an inline style attribute is refused by the Content-Security-Policy.
 */
export function controlStyle(size: Size): React.CSSProperties {
  return { minHeight: `var(--mairie-control-${size})`, fontSize: `var(--mairie-text-${size})`, paddingInline: `var(--mairie-space-${size === 'xs' ? 'xs' : 's'})` };
}
