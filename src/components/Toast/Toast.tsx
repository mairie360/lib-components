'use client';

import React, { createContext, forwardRef, useContext } from 'react';
import { CircleCheck, CircleX, Info, TriangleAlert, X, type LucideIcon } from 'lucide-react';

import type { Tone } from '@mairie360/lib-components/theme';
import { Icon } from '../Icon';
import { Button } from '../Button';
import { componentMarker } from '../component-marker';
import { useCssProperties } from '../use-css-properties';

// Internal provider coordination: a visual toast must not announce a second time.
export const ToastAnnouncementContext = createContext(true);

/** @deprecated MAIR-608: use `tone` (`error` maps to `danger`). */
export type ToastVariant = 'info' | 'success' | 'warning' | 'error';
export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'role'> {
  message: string;
  title?: string;
  tone?: Tone;
  /** @deprecated use `tone`. */
  variant?: ToastVariant;
  closeLabel?: string;
  onClose?: () => void;
  /** 0–1 remaining share of the display time; renders the countdown bar. */
  progress?: number;
  /** Duration of the countdown transition (ms), 0 while paused. */
  progressDuration?: number;
  /**
   * MAIR-903: optional action of a reversible operation (« Annuler la suppression »). Rendered as a
   * ghost button; it runs `onClick` then closes the toast.
   */
  action?: ToastAction;
}
export interface ToastAction { label: string; onClick: () => void }
export const toastTone = (tone: Tone | undefined, variant: ToastVariant | undefined): Tone => tone ?? (variant === 'error' ? 'danger' : variant ?? 'info');
const icons: Record<Tone, LucideIcon> = { primary: Info, secondary: Info, neutral: Info, success: CircleCheck, warning: TriangleAlert, danger: CircleX, info: Info };
const colours: Record<Tone, string> = {
  primary: 'bg-[var(--mairie-accent-surface)] text-[var(--mairie-accent)]',
  secondary: 'bg-[var(--mairie-secondary-surface)] text-[var(--mairie-secondary)]',
  neutral: 'bg-[var(--mairie-surface)] text-[var(--mairie-text)]',
  success: 'bg-[var(--mairie-success-surface)] text-[var(--mairie-success-text)]',
  warning: 'bg-[var(--mairie-warning-surface)] text-[var(--mairie-warning-text)]',
  danger: 'bg-[var(--mairie-error-surface)] text-[var(--mairie-error-text)]',
  info: 'bg-[var(--mairie-info-surface)] text-[var(--mairie-info-text)]',
};

/** Ephemeral overlay notification after an action (MAIR-608, Figma `Base/Toast`). Use `useToast().error/success/warning/info`. */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast({ message, title, tone: toneProp, variant, closeLabel = 'Fermer la notification', onClose, progress, progressDuration = 0, action, className = '', onKeyDown, ...props }, ref) {
  const announce = useContext(ToastAnnouncementContext);
  // The countdown width and its duration change while the toast is shown: set through the CSSOM.
  const progressRef = useCssProperties<HTMLDivElement>({ width: `${Math.max(0, Math.min(1, progress ?? 0)) * 100}%`, transition: progressDuration > 0 ? `width ${progressDuration}ms linear` : 'none' });
  const tone = toastTone(toneProp, variant);
  const urgent = tone === 'danger';
  return <div {...props} {...componentMarker('Toast', props)} ref={ref} role={announce ? (urgent ? 'alert' : 'status') : 'group'} aria-label={announce ? props['aria-label'] : title ?? message} aria-live={announce ? (urgent ? 'assertive' : 'polite') : undefined} aria-atomic={announce ? true : undefined}
    data-tone={tone}
    onKeyDown={event => { onKeyDown?.(event); if (!event.defaultPrevented && event.key === 'Escape' && onClose) { event.preventDefault(); event.stopPropagation(); onClose(); } }}
    className={`relative flex flex-col overflow-hidden border border-[var(--mairie-border)] shadow-lg rounded-[var(--mairie-radius-l)] ${colours[tone]} ${className}`.trim()}>
    <div className="flex items-start gap-3 p-[var(--mairie-space-m)]">
      <span className="shrink-0 pt-0.5"><Icon icon={icons[tone]} size="m" /></span>
      <div className="min-w-0 flex-1 break-words">{title && <p className="font-semibold text-[length:var(--mairie-text-s)]">{title}</p>}<p className="text-[length:var(--mairie-text-s)]">{message}</p></div>
      {action && <Button variant="ghost" tone={tone === 'danger' ? 'danger' : 'primary'} size="s" label={action.label} onClick={() => { action.onClick(); onClose?.(); }} className="shrink-0 self-center" />}
      {onClose && <button type="button" aria-label={closeLabel} onClick={onClose} className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]"><Icon icon={X} size="s" /></button>}
    </div>
    {typeof progress === 'number' && (
      <div aria-hidden="true" data-testid="toast-progress" className="h-1 w-full bg-current/15">
        <div ref={progressRef} className="mairie-toast-progress h-full bg-current" />
      </div>
    )}
  </div>;
});
