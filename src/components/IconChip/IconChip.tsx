'use client';

import React from 'react';
import type { LucideIcon } from 'lucide-react';

import { Icon } from '../Icon';
import { componentMarker } from '../component-marker';
import { useCssProperties } from '../use-css-properties';

/** The module identity colours of the theme (`--mairie-module-*`). */
export const iconChipModules = ['dashboard', 'projects', 'calendar', 'messaging', 'workflows', 'training'] as const;
export type IconChipModule = (typeof iconChipModules)[number];
export type IconChipTone = 'neutral' | 'module';
export type IconChipSize = 's' | 'm' | 'l';
/** A module name, or any theme token (`var(--mairie-warning-text)`) for an exceptional chip. */
export type IconChipColor = IconChipModule | `var(--mairie-${string})`;

export interface IconChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children' | 'color'> {
  icon: LucideIcon;
  /** `neutral` (default): accent icon on the accent surface. `module`: the module colour behind an `--mairie-on-module` icon. */
  tone?: IconChipTone;
  /** s = 28 px (radius m, 16 px icon: the artifacts' metric chips, MAIR-1260), m = 36 px (radius m), l = 40 px (radius l). */
  size?: IconChipSize;
  /** Background of a `module` chip; `dashboard` by default. Ignored by the neutral tone. */
  color?: IconChipColor;
}

const boxes: Record<IconChipSize, string> = {
  s: 'size-[28px] rounded-[var(--mairie-radius-m)]',
  m: 'size-[36px] rounded-[var(--mairie-radius-m)]',
  l: 'size-[40px] rounded-[var(--mairie-radius-l)]',
};
/** Background of a module chip. */
const moduleBackgrounds: Record<IconChipModule, string> = {
  dashboard: 'bg-[var(--mairie-module-dashboard)]',
  projects: 'bg-[var(--mairie-module-projects)]',
  calendar: 'bg-[var(--mairie-module-calendar)]',
  messaging: 'bg-[var(--mairie-module-messaging)]',
  workflows: 'bg-[var(--mairie-module-workflows)]',
  training: 'bg-[var(--mairie-module-training)]',
};

/** CSS value of a chip colour: a module name becomes its `--mairie-module-*` token. */
export function iconChipColor(color: IconChipColor = 'dashboard'): string {
  return color.startsWith('var(') ? color : `var(--mairie-module-${color})`;
}

/**
 * Decorative icon chip in front of a panel title, a setting or a metric (MAIR-1108, Figma `Base/IconChip`).
 * Always `aria-hidden`: the text next to it carries the meaning.
 */
export const IconChip = ({ icon, tone = 'neutral', size = 'm', color = 'dashboard', className = '', ...props }: IconChipProps) => {
  const moduleTone = tone === 'module';
  const named = !color.startsWith('var(');
  // A module colour is a class; an exceptional theme token is a free value, set through the CSSOM.
  const customBackground = useCssProperties<HTMLSpanElement>({ background: moduleTone && !named && iconChipColor(color) });
  const colours = moduleTone
    ? `${named ? moduleBackgrounds[color as IconChipModule] : ''} text-[var(--mairie-on-module)] border-transparent`
    : 'bg-[var(--mairie-accent-surface)] text-[var(--mairie-accent)] border-[color:var(--mairie-border)]';
  return (
    <span
      {...props}
      {...componentMarker('IconChip', props)}
      aria-hidden="true"
      data-tone={tone}
      data-size={size}
      ref={customBackground}
      className={`inline-grid shrink-0 place-items-center border ${boxes[size]} ${colours} ${className}`.replace(/\s+/g, ' ').trim()}
    >
      <Icon icon={icon} size={size === 's' ? 's' : 'm'} />
    </span>
  );
};
