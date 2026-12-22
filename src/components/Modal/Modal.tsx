'use client';

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

import type { Size } from '@mairie360/lib-components/theme';
import { Icon } from '../Icon';
import { StepProgress, type StepProgressStep } from '../StepProgress';
import { Help, ModalTitle } from '../Text';
import { componentMarker, withoutMarker } from '../component-marker';
import { trapFocus } from '../trapped-focus';
import { useCssProperties } from '../use-css-properties';

export interface ModalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
  open: boolean;
  /** Dialog name; rich content (a live status under the title) is allowed. */
  title: React.ReactNode;
  /** Short text under the title, linked through aria-describedby. */
  description?: React.ReactNode;
  onClose: () => void;
  /** Max width: xs 320, s 400, m 520, l 720, xl 960 px. */
  size?: Size;
  /** Actions row; use `FormActions` or the preset buttons. */
  footer?: React.ReactNode;
  /** MAIR-1131: actions pinned to the start of the footer (« Précédent », a secondary link). */
  footerStart?: React.ReactNode;
  /** MAIR-1131: actions at the end of the footer, after `footer` (the main action). */
  footerEnd?: React.ReactNode;
  /** MAIR-1131: a multi-step dialog: StepProgress, « Étape n sur N » and the step name under the title. */
  steps?: readonly StepProgressStep[];
  /** Index of the current step, from 0. */
  currentStep?: number;
  /** Makes the steps clickable. */
  onStepChange?: (index: number) => void;
  /** Initial focus; defaults to the first focusable control, then the close button. */
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  closeLabel?: string;
  /** Rendered inside the dialog, inline (no portal: the dialog follows the page's providers and tests). */
  children?: React.ReactNode;
  /** Clicking the backdrop closes the dialog (default true). */
  closeOnBackdrop?: boolean;
  /** `alertdialog` for a confirmation that interrupts the user (logout, deletion). */
  role?: 'dialog' | 'alertdialog';
}
/** MAIR-857: max widths of the Figma `Base/Modal` sizes (the user sheet uses l, 800 px). */
export const modalWidths: Record<Size, number> = { xs: 360, s: 480, m: 640, l: 800, xl: 1040 };
/** `modalWidths` as classes. */
const modalWidthClasses: Record<Size, string> = { xs: 'max-w-[360px]', s: 'max-w-[480px]', m: 'max-w-[640px]', l: 'max-w-[800px]', xl: 'max-w-[1040px]' };
/** MAIR-857: the veil of Modal, ConfirmModal and Drawer (Figma `Overlay`, --mairie-overlay-background at 35 %). */
export const dialogBackdropClass = 'fixed inset-0 z-50 bg-[var(--mairie-overlay-background)]/35';
const DIALOG = ':is([role="dialog"], [role="alertdialog"])[aria-modal="true"]';
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** A field to type or choose in: where the work of a form dialog starts. */
const FIELD = 'input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="button"]), select, textarea, [role="combobox"]';

/** Keeps Tab inside the panel and restores focus to the opener on close. */
export function useDialogFocus(open: boolean, panel: React.RefObject<HTMLElement | null>, onClose: () => void, initialFocusRef?: React.RefObject<HTMLElement | null>) {
  // The latest onClose is read through a ref: an inline closure re-created on every parent
  // render must not re-run the effect (that would move focus out of the field being typed in).
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; }, [onClose]);
  useEffect(() => {
    if (!open || !panel.current) return;
    const node = panel.current;
    const doc = node.ownerDocument;
    const active = doc.activeElement as HTMLElement | null;
    // Focus lost to the body (a previous dialog just closed) has no opener: the shell restores it.
    const opener = active && active !== doc.body && !node.contains(active) ? active : null;
    // Controls disabled by a surrounding fieldset are not tab stops either.
    // Own tab stops only: not disabled by a fieldset, not inside a nested dialog.
    const focusables = () => Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(element => !element.matches(':disabled') && element.closest(DIALOG) === node);
    // A busy dialog whose controls are all disabled still takes focus, on its panel.
    // A form starts on its first field rather than on « Fermer »; a dialog to read starts on its first control.
    const controls = focusables();
    const fields = controls.filter(element => element.matches(FIELD) && element.getAttribute('aria-readonly') !== 'true' && !(element as HTMLInputElement).readOnly);
    // A disabled or hidden control does not take the focus: the next candidate does, the panel at last.
    [initialFocusRef?.current, ...fields, ...controls, node].some(candidate => { candidate?.focus(); return Boolean(candidate) && doc.activeElement === candidate; });
    // A dialog nested inside this one owns its own keys (Tab scope, Escape).
    const ownKey = (event: KeyboardEvent) => {
      const target = event.target as Element | null;
      const owner = target?.closest?.(DIALOG);
      return !owner || owner === node;
    };
    // MAIR-1420: Escape is read on the window, once the event went through the page, so that a popover
    // inside the dialog (DatePicker, Select, DropdownMenu…) closes first and keeps the dialog open: it
    // stops the event or marks it handled (preventDefault). Read on the panel, the dialog closed before
    // the React handlers, attached higher up, ever saw the key, and the form was lost.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (!node.contains(event.target as Node | null) || !ownKey(event)) return;
      event.preventDefault();
      close.current();
    };
    const keydown = (event: KeyboardEvent) => {
      if (!ownKey(event) || event.key !== 'Tab') return;
      const items = focusables(); if (items.length === 0) { event.preventDefault(); return; }
      const first = items[0]; const last = items[items.length - 1];
      if (event.shiftKey && (doc.activeElement === first || !node.contains(doc.activeElement))) trapFocus(event, last);
      else if (!event.shiftKey && doc.activeElement === last) trapFocus(event, first);
    };
    node.addEventListener('keydown', keydown);
    const view = doc.defaultView ?? window;
    view.addEventListener('keydown', escape);
    const previousOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => {
      node.removeEventListener('keydown', keydown);
      view.removeEventListener('keydown', escape);
      document.body.style.overflow = previousOverflow;
      // Hand focus back only when it is really lost and no other modal took over
      // (a details dialog replaced by its editor keeps focus inside the editor).
      const current = doc.activeElement;
      const lost = !current || current === doc.body || node.contains(current);
      const otherDialog = Array.from(doc.querySelectorAll(DIALOG)).some(dialog => dialog !== node && dialog.isConnected);
      if (lost && !otherDialog && opener?.isConnected) opener.focus();
    };
  }, [open, panel, initialFocusRef]);
}

/** Centred window over a veil: header (title, close), free content, actions footer (MAIR-608, Figma `Base/Modal`). */
export const Modal = ({ open, title, description, onClose, size = 'm', footer, footerStart, footerEnd, steps, currentStep = 0, onStepChange, initialFocusRef, closeLabel = 'Fermer la fenêtre', children, closeOnBackdrop = true, role = 'dialog', className = '', ...props }: ModalProps) => {
  const titleId = useId(); const descriptionId = useId(); const stepId = useId(); const panel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLElement>(null); const body = useRef<HTMLDivElement>(null);
  useDialogFocus(open, panel, onClose, initialFocusRef);
  const stepped = Boolean(steps?.length);
  const step = stepped ? Math.min(Math.max(0, currentStep), steps!.length - 1) : 0;
  // MAIR-1131: the body keeps the height of its tallest step so far, so the dialog does not jump between steps.
  const [bodyHeight, setBodyHeight] = useState(0);
  // A measured height: set through the CSSOM.
  const bodyRef = useCssProperties<HTMLDivElement>({ minHeight: stepped && bodyHeight ? bodyHeight : undefined }, body);
  useLayoutEffect(() => {
    if (!open || !stepped || !body.current) return;
    const height = body.current.offsetHeight;
    setBodyHeight(previous => Math.max(previous, height));
  }, [open, stepped, step]);
  // Each step change hands the focus to the title, so the new step is read from its start.
  const shownStep = useRef(step);
  useEffect(() => {
    if (!open) return;
    if (shownStep.current !== step) heading.current?.focus();
    shownStep.current = step;
  }, [open, step]);
  if (!open) return null;
  const hasFooter = Boolean(footer || footerStart || footerEnd);
  return (
    // Full-window veil from 360 to 1920 px, dialog centred on both axes; on a short window the dialog
    // keeps a 16 px margin and its body scrolls (max-h-full).
    <div {...componentMarker('Modal', props)} className={`${dialogBackdropClass} flex items-center justify-center p-4`} onMouseDown={event => { if (closeOnBackdrop && event.target === event.currentTarget) onClose(); }}>
      <div {...withoutMarker(props)} ref={panel} role={role} aria-modal="true" aria-labelledby={titleId} aria-describedby={[description ? descriptionId : '', stepped ? stepId : ''].filter(Boolean).join(' ') || undefined} tabIndex={-1} data-size={size}
        className={`flex max-h-full w-full flex-col overflow-hidden border border-[var(--mairie-border)] bg-[var(--mairie-surface)] text-[var(--mairie-text)] shadow-xl outline-none rounded-[var(--mairie-radius-xl)] ${modalWidthClasses[size]} ${className}`.trim()}>
        <div data-dialog-header="" className="flex items-start justify-between gap-4 border-b border-[var(--mairie-border)] p-[var(--mairie-space-m)_var(--mairie-space-l)]">
          <div className="min-w-0 flex-1">
            <ModalTitle id={titleId} ref={heading} tabIndex={stepped ? -1 : undefined} className={stepped ? 'outline-none' : undefined}>{title}</ModalTitle>
            {description ? <Help id={descriptionId} as="div" className="mt-1">{description}</Help> : null}
            {stepped ? (
              <div data-modal-steps className="mt-3 flex flex-col gap-1.5">
                <div id={stepId} className="flex items-baseline justify-between gap-3 text-[var(--mairie-muted)] text-[length:var(--mairie-text-s)]">
                  <span className="font-medium text-[var(--mairie-text)]">{steps![step].label}{steps![step].optional ? ' (facultative)' : ''}</span>
                  <span className="shrink-0 tabular-nums">Étape {step + 1} sur {steps!.length}</span>
                </div>
                <StepProgress steps={steps!} current={step} onStepChange={onStepChange} size="s" label="Étapes" />
              </div>
            ) : null}
          </div>
          <button type="button" aria-label={closeLabel} onClick={onClose} className="-mr-2 inline-flex size-9 shrink-0 items-center justify-center rounded-md text-[var(--mairie-muted)] hover:bg-[var(--mairie-surface-raised)] hover:text-[var(--mairie-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]"><Icon icon={X} size="m" /></button>
        </div>
        <div ref={bodyRef} className={`min-h-0 flex-1 overflow-y-auto p-[var(--mairie-space-l)] ${stepped ? 'mairie-scroll-hidden' : ''}`.trim()}>{children}</div>
        {hasFooter && (
          <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--mairie-border)] p-[var(--mairie-space-m)_var(--mairie-space-l)]">
            {footerStart ? <div data-footer-start className="mr-auto flex flex-wrap items-center gap-2">{footerStart}</div> : null}
            {footer}
            {footerEnd}
          </footer>
        )}
      </div>
    </div>
  );
};
