'use client';

import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, TrendingDown, TrendingUp } from 'lucide-react';

import type { Size } from '@mairie360/lib-components/theme';
import { Icon } from '../Icon';
import { IconChip, type IconChipColor, type IconChipTone } from '../IconChip';
import { Metric, Overline, Caption, BodySmall } from '../Text';
import { Skeleton } from '../Skeleton';
import { componentMarker } from '../component-marker';
import { percentWidthClass } from '../scale-classes';

export type MetricSize = Extract<Size, 's' | 'm' | 'l'>;
export type MetricLayout = 'stacked' | 'inline';
export interface MetricCardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'children' | 'onClick'> {
  label: string;
  /** Already formatted value (« 1 284 », « 64 % »). */
  value: React.ReactNode;
  icon?: LucideIcon;
  size?: MetricSize;
  /** Direction of the trend arrow; `none` shows only the trend label (freshness). */
  trend?: 'none' | 'up' | 'down';
  /** « +12 % ce mois », « Mis à jour il y a 5 min »… */
  trendLabel?: string;
  loading?: boolean;
  /**
   * MAIR-1117: `stacked` (default) = label, value and trend with the icon on the right; `inline` = IconChip l,
   * then the value over the label, no trend (compact cards in a row of four).
   */
  layout?: MetricLayout;
  /** MAIR-1117: tone of the inline chip (`neutral` by default). */
  iconTone?: IconChipTone;
  /** MAIR-1117: colour of a `module` inline chip (a module or a theme token, e.g. `var(--mairie-warning-text)`). */
  iconColor?: IconChipColor;
  /** MAIR-1140: the whole card is a link. */
  href?: string;
  /** MAIR-1140: the whole card is a button (a filter, a drawer…). */
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** MAIR-1140: selected card (the filter it applies is on); a button card given `active` is a toggle (`aria-pressed`). */
  active?: boolean;
  /** MAIR-1260, `stacked`: `upper` (default, Overline) or `normal` (the artifacts: sentence case, 14 px muted). */
  labelCase?: 'upper' | 'normal';
  /** MAIR-1260, `stacked`: a progress bar under the value, 0–100 (« Avancement 67 % »). */
  progress?: number;
  /** MAIR-1260: tone of the progress bar (`primary` by default). */
  progressTone?: MetricProgressTone;
}
export type MetricProgressTone = 'primary' | 'success' | 'warning' | 'danger';
const progressFills: Record<MetricProgressTone, string> = {
  primary: 'bg-[var(--mairie-action-background)]', success: 'bg-[var(--mairie-success-action-background)]', warning: 'bg-[var(--mairie-warning-text)]', danger: 'bg-[var(--mairie-error-action-background)]',
};
const valueSize: Record<MetricSize, Size> = { s: 'l', m: 'xl', l: 'xl' };
const padding: Record<MetricSize, string> = { s: 'p-[var(--mairie-space-s)]', m: 'p-[var(--mairie-space-m)]', l: 'p-[var(--mairie-space-l)]' };

/**
 * Numeric indicator card: label, icon, value, trend or freshness (MAIR-608, Figma `Base/MetricCard`).
 * MAIR-1117 inline layout; MAIR-1140 clickable card (`href` = link, `onClick` = button, `active`).
 */
export const MetricCard = ({ label, value, icon, size = 'm', trend = 'none', trendLabel, loading = false, layout = 'stacked', iconTone = 'neutral', iconColor, href, onClick, active, labelCase = 'upper', progress, progressTone = 'primary', className = '', ...props }: MetricCardProps) => {
  const trendTone = trend === 'up' ? 'success' : trend === 'down' ? 'danger' : 'muted';
  const interactive = Boolean(href || onClick);
  const valueNode = loading ? <Skeleton shape="line" size="l" label="Chargement de l’indicateur" className="w-24" /> : null;
  const content = layout === 'inline' ? (
    <span className="flex min-w-0 items-center gap-[14px]">
      {icon && <IconChip icon={icon} size="l" tone={iconTone} color={iconColor} />}
      <span className="flex min-w-0 flex-col">
        {valueNode ?? <Metric size="xl">{value}</Metric>}
        <BodySmall as="span" tone="muted">{label}</BodySmall>
      </span>
    </span>
  ) : (
    <>
      <span className="flex items-center justify-between gap-2">
        {labelCase === 'normal' ? <BodySmall as="span" tone="muted">{label}</BodySmall> : <Overline>{label}</Overline>}
        {icon && (iconTone === 'module' || iconColor
          // MAIR-1260: a tinted chip per category (Calendrier: Réunions, Animations…).
          ? <IconChip icon={icon} size="m" tone="module" color={iconColor} />
          : <span className="text-[var(--mairie-accent)]"><Icon icon={icon} size={size} /></span>)}
      </span>
      {valueNode ?? <Metric className={size === 'l' ? '!text-[length:28px]' : undefined} size={valueSize[size]}>{value}</Metric>}
      {typeof progress === 'number' && !loading && (
        // A bare bar: the card already shows the label and the value (« Avancement », « 67 % »).
        <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.max(0, Math.min(100, progress)))} data-tone={progressTone}
          className="block w-full overflow-hidden rounded-full bg-[var(--mairie-surface-raised)] h-[6px]">
          <span className={`block h-full rounded-full ${percentWidthClass(progress)} ${progressFills[progressTone]}`} />
        </span>
      )}
      {trendLabel && (
        <Caption tone={trendTone} className="inline-flex items-center gap-1">
          {trend === 'up' && <Icon icon={TrendingUp} size="xs" />}
          {trend === 'down' && <Icon icon={TrendingDown} size="xs" />}
          {trendLabel}
        </Caption>
      )}
    </>
  );
  const shared = {
    'aria-busy': loading || undefined,
    'data-size': size,
    'data-trend': trend,
    'data-layout': layout,
    'data-active': (interactive && active) || undefined,
    className: `relative flex border text-left ${layout === 'inline' ? 'flex-row items-center' : 'flex-col gap-2'} ${active ? 'border-[var(--mairie-accent)] bg-[var(--mairie-accent-surface)]' : 'border-[var(--mairie-border)] bg-[var(--mairie-surface)]'} ${interactive ? `min-h-11 w-full cursor-pointer no-underline text-[var(--mairie-text)] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] ${active ? '' : 'hover:border-[var(--mairie-control-border)]'} hover:shadow-md duration-[var(--mairie-motion-fast)] pr-9` : ''} ${layout === 'inline' ? 'p-5' : padding[size]} rounded-[var(--mairie-radius-l)] ${className}`.replace(/\s+/g, ' ').trim(),
  };
  if (!interactive) {
    // A named group, not a region landmark: a page of counters would otherwise hold several landmarks of the same name (RGAA 9.2).
    return <div {...props} {...componentMarker('MetricCard', props)} role="group" aria-label={label} {...shared}>{content}</div>;
  }
  // Without an explicit `aria-label`, the visible text names the card, so the name contains the visible label (RGAA 11.9).
  const name = props['aria-label'];
  const chevron = <span aria-hidden="true" className="absolute text-[var(--mairie-muted)] right-[12px] bottom-[12px]"><Icon icon={ArrowRight} size="s" /></span>;
  if (href) {
    return <a {...props} {...componentMarker('MetricCard', props)} {...shared} aria-label={name} aria-current={active ? 'true' : undefined} href={href} onClick={onClick}>{content}{chevron}</a>;
  }
  return <button {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} {...componentMarker('MetricCard', props)} {...shared} type="button" aria-label={name} aria-pressed={active === undefined ? undefined : active} onClick={onClick}>{content}{chevron}</button>;
};
