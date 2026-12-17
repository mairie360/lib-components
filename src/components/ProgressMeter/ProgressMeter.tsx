'use client';

import React, { useId } from 'react';

import type { Size, Tone } from '@mairie360/lib-components/theme';
import { BodySmall } from '../Text';
import { componentMarker } from '../component-marker';
import { percentWidthClass } from '../scale-classes';

export type ProgressSize = Extract<Size, 's' | 'm' | 'l'>;
/** MAIR-1115: the module identity colours a meter can take (`--mairie-module-*`). */
export type ProgressModuleTone = 'module-dashboard' | 'module-projects' | 'module-calendar' | 'module-messaging' | 'module-training';
export type ProgressTone = Extract<Tone, 'primary' | 'success' | 'warning' | 'danger'> | ProgressModuleTone;
export interface ProgressMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  label: string;
  /** 0–100; values outside are clamped. */
  value: number;
  size?: ProgressSize;
  tone?: ProgressTone;
  /** Hide the « 64 % » text (the meter still exposes it). */
  showValue?: boolean;
}
// MAIR-1377: the artifact's track is 8 px with a border, filled in the accent green.
const heights: Record<ProgressSize, string> = { s: 'h-[8px]', m: 'h-[10px]', l: 'h-[12px]' };
const fills: Record<ProgressTone, string> = {
  primary: 'bg-[var(--mairie-accent)]', success: 'bg-[var(--mairie-success-action-background)]', warning: 'bg-[var(--mairie-warning-text)]', danger: 'bg-[var(--mairie-error-action-background)]',
  'module-dashboard': 'bg-[var(--mairie-module-dashboard)]', 'module-projects': 'bg-[var(--mairie-module-projects)]', 'module-calendar': 'bg-[var(--mairie-module-calendar)]',
  'module-messaging': 'bg-[var(--mairie-module-messaging)]', 'module-training': 'bg-[var(--mairie-module-training)]',
};

/** Progress bar with label and percentage (MAIR-608, Figma `Base/ProgressMeter`). */
export const ProgressMeter = ({ label, value, size = 'm', tone = 'primary', showValue = true, className = '', ...props }: ProgressMeterProps) => {
  const id = useId();
  const percent = Math.round(Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0)));
  return (
    <div {...props} {...componentMarker('ProgressMeter', props)} data-size={size} data-tone={tone} className={`flex flex-col gap-1 ${className}`.trim()}>
      <div className="flex items-baseline justify-between gap-2">
        <BodySmall as="span" id={id} weight="medium">{label}</BodySmall>
        {showValue && <BodySmall as="span" weight="semibold" className="tabular-nums">{percent} %</BodySmall>}
      </div>
      <div role="progressbar" aria-labelledby={id} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-valuetext={`${percent} %`}
        className={`w-full overflow-hidden rounded-full border border-[var(--mairie-border)] bg-[var(--mairie-surface-raised)] ${heights[size]}`}>
        <div className={`h-full rounded-full transition-[width] ${percentWidthClass(percent)} ${fills[tone]}`} />
      </div>
    </div>
  );
};
