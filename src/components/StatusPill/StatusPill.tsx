'use client';

import React from 'react';

import type { Size, Tone } from '@mairie360/lib-components/theme';
import { componentMarker } from '../component-marker';
import { textSizeClass } from '../scale-classes';

/** MAIR-1124: the shared tones plus `purple` and `secondary-strong` (categories without a semantic colour). */
export type StatusPillTone = Tone | 'purple' | 'secondary-strong';
export interface StatusPillProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  label: string;
  tone?: StatusPillTone;
  size?: Size;
  /** Leading dot in the tone colour. */
  dot?: boolean;
}

const surfaces: Record<StatusPillTone, string> = {
  primary: 'bg-[var(--mairie-accent-surface)] text-[var(--mairie-accent)]',
  secondary: 'bg-[var(--mairie-secondary-surface)] text-[var(--mairie-secondary)]',
  neutral: 'bg-[var(--mairie-surface-raised)] text-[var(--mairie-text)]',
  success: 'bg-[var(--mairie-success-surface)] text-[var(--mairie-success-text)]',
  warning: 'bg-[var(--mairie-warning-surface)] text-[var(--mairie-warning-text)]',
  info: 'bg-[var(--mairie-info-surface)] text-[var(--mairie-info-text)]',
  danger: 'bg-[var(--mairie-error-surface)] text-[var(--mairie-error-text)]',
  purple: 'bg-[var(--mairie-purple-surface)] text-[var(--mairie-purple-text)]',
  'secondary-strong': 'bg-[var(--mairie-secondary-action-background)] text-[var(--mairie-on-secondary)]',
};
// MAIR-1377: the artifact's `.pill` is 24 px high, radius 6 px, 10 px of padding, 12 px at weight 600.
const heights: Record<Size, string> = { xs: 'h-[20px]', s: 'h-[24px]', m: 'h-[26px]', l: 'h-[30px]', xl: 'h-[36px]' };
const textSize: Record<Size, Size> = { xs: 'xs', s: 'xs', m: 'xs', l: 's', xl: 'm' };
const paddings: Record<Size, string> = { xs: 'px-[6px]', s: 'px-[10px]', m: 'px-[10px]', l: 'px-[12px]', xl: 'px-[14px]' };

/** Status or category pill (MAIR-608, Figma `Base/StatusPill`). Prefer `StatusPill status=` and `PriorityPill`. */
export const StatusPill = React.forwardRef<HTMLSpanElement, StatusPillProps>(function StatusPill(
  { label, tone = 'neutral', size = 'm', dot = false, className = '', ...props }, ref,
) {
  return (
    <span
      {...props}
      {...componentMarker('StatusPill', props)}
      ref={ref}
      data-tone={tone}
      data-size={size}
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[var(--mairie-radius-s)] font-semibold leading-none ${heights[size]} ${paddings[size]} ${textSizeClass[textSize[size]]} ${surfaces[tone]} ${className}`.trim()}
    >
      {dot && <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-current" />}
      {label}
    </span>
  );
});

/** One colour per business status in every front (Figma Status/*). */
export const statuses = {
  active: { label: 'Actif', tone: 'success' },
  inactive: { label: 'Inactif', tone: 'neutral' },
  invited: { label: 'Invité', tone: 'info' },
  expired: { label: 'Expiré', tone: 'neutral' },
  revoked: { label: 'Révoqué', tone: 'danger' },
  todo: { label: 'À faire', tone: 'neutral' },
  inprogress: { label: 'En cours', tone: 'primary' },
  // MAIR-898: Figma Status/Review is secondary; « Suspendu » is the Kanban column of Projets.
  review: { label: 'En revue', tone: 'secondary' },
  paused: { label: 'Suspendu', tone: 'warning' },
  done: { label: 'Terminé', tone: 'success' },
  late: { label: 'En retard', tone: 'danger' },
  draft: { label: 'Brouillon', tone: 'neutral' },
  published: { label: 'Publié', tone: 'success' },
  unknown: { label: 'Inconnu', tone: 'secondary' },
} as const satisfies Record<string, { label: string; tone: Tone }>;
export type Status = keyof typeof statuses;

export interface StatusBadgeProps extends Omit<StatusPillProps, 'label' | 'tone'> {
  status: Status;
  /** Override the French label (e.g. a count), the colour stays the status colour. */
  label?: string;
}
/** `<StatusBadge status="active" />`: the status presets of Figma Status/*. */
export const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(function StatusBadge({ status, label, ...props }, ref) {
  return <StatusPill ref={ref} dot data-status={status} {...props} {...componentMarker('StatusBadge', props)} label={label ?? statuses[status].label} tone={statuses[status].tone} />;
});

export const priorities = { high: { label: 'Haute', tone: 'danger' }, medium: { label: 'Moyenne', tone: 'warning' }, low: { label: 'Basse', tone: 'info' } } as const satisfies Record<string, { label: string; tone: Tone }>;
export type Priority = keyof typeof priorities;
export interface PriorityPillProps extends Omit<StatusPillProps, 'label' | 'tone'> { level: Priority; label?: string }
/** `<PriorityPill level="high" />` (Figma Priority/*). */
export const PriorityPill = React.forwardRef<HTMLSpanElement, PriorityPillProps>(function PriorityPill({ level, label, ...props }, ref) {
  return <StatusPill ref={ref} data-priority={level} {...props} {...componentMarker('PriorityPill', props)} label={label ?? priorities[level].label} tone={priorities[level].tone} />;
});
