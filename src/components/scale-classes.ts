import type { Size } from '@mairie360/lib-components/theme';

/*
 * Scale tokens as Tailwind classes. Components never put a `style` attribute in the
 * HTML (the CSP refuses inline style attributes: `style-src-attr 'none'`), so a size
 * reaches the DOM as a class. Every class is written out in full: Tailwind only
 * generates the classes it finds literally in the sources.
 */

/** font-size: var(--mairie-text-<size>) */
export const textSizeClass: Record<Size, string> = {
  xs: 'text-[length:var(--mairie-text-xs)]',
  s: 'text-[length:var(--mairie-text-s)]',
  m: 'text-[length:var(--mairie-text-m)]',
  l: 'text-[length:var(--mairie-text-l)]',
  xl: 'text-[length:var(--mairie-text-xl)]',
};

/** height: var(--mairie-control-<size>) */
export const controlHeightClass: Record<Size, string> = {
  xs: 'h-[var(--mairie-control-xs)]',
  s: 'h-[var(--mairie-control-s)]',
  m: 'h-[var(--mairie-control-m)]',
  l: 'h-[var(--mairie-control-l)]',
  xl: 'h-[var(--mairie-control-xl)]',
};

/** min-height: var(--mairie-control-<size>) */
export const controlMinHeightClass: Record<Size, string> = {
  xs: 'min-h-[var(--mairie-control-xs)]',
  s: 'min-h-[var(--mairie-control-s)]',
  m: 'min-h-[var(--mairie-control-m)]',
  l: 'min-h-[var(--mairie-control-l)]',
  xl: 'min-h-[var(--mairie-control-xl)]',
};

/** width and height: var(--mairie-control-<size>) (square controls) */
export const controlSquareClass: Record<Size, string> = {
  xs: 'size-[var(--mairie-control-xs)] min-w-[var(--mairie-control-xs)]',
  s: 'size-[var(--mairie-control-s)] min-w-[var(--mairie-control-s)]',
  m: 'size-[var(--mairie-control-m)] min-w-[var(--mairie-control-m)]',
  l: 'size-[var(--mairie-control-l)] min-w-[var(--mairie-control-l)]',
  xl: 'size-[var(--mairie-control-xl)] min-w-[var(--mairie-control-xl)]',
};

/** width and height: var(--mairie-icon-<size>) */
export const iconBoxClass: Record<Size, string> = {
  xs: 'size-[var(--mairie-icon-xs)]',
  s: 'size-[var(--mairie-icon-s)]',
  m: 'size-[var(--mairie-icon-m)]',
  l: 'size-[var(--mairie-icon-l)]',
  xl: 'size-[var(--mairie-icon-xl)]',
};

/** Icon next to a button's text: 16 px from the small to the large button (artifact « Front unique Mairie360 »). */
export const buttonIconSize: Record<Size, Size> = { xs: 'xs', s: 's', m: 's', l: 's', xl: 'm' };

/** width and height: var(--mairie-avatar-<size>) */
export const avatarBoxClass: Record<Size, string> = {
  xs: 'size-[var(--mairie-avatar-xs)]',
  s: 'size-[var(--mairie-avatar-s)]',
  m: 'size-[var(--mairie-avatar-m)]',
  l: 'size-[var(--mairie-avatar-l)]',
  xl: 'size-[var(--mairie-avatar-xl)]',
};

/** gap: var(--mairie-space-<size>) */
export const gapClass: Record<Size, string> = {
  xs: 'gap-[var(--mairie-space-xs)]',
  s: 'gap-[var(--mairie-space-s)]',
  m: 'gap-[var(--mairie-space-m)]',
  l: 'gap-[var(--mairie-space-l)]',
  xl: 'gap-[var(--mairie-space-xl)]',
};

/** padding: var(--mairie-space-<size>) */
export const paddingClass: Record<Size, string> = {
  xs: 'p-[var(--mairie-space-xs)]',
  s: 'p-[var(--mairie-space-s)]',
  m: 'p-[var(--mairie-space-m)]',
  l: 'p-[var(--mairie-space-l)]',
  xl: 'p-[var(--mairie-space-xl)]',
};

/** padding-inline: var(--mairie-space-<size>) */
export const paddingInlineClass: Record<Size, string> = {
  xs: 'px-[var(--mairie-space-xs)]',
  s: 'px-[var(--mairie-space-s)]',
  m: 'px-[var(--mairie-space-m)]',
  l: 'px-[var(--mairie-space-l)]',
  xl: 'px-[var(--mairie-space-xl)]',
};

/** border-radius: var(--mairie-radius-<size>) */
export const radiusClass: Record<Size, string> = {
  xs: 'rounded-[var(--mairie-radius-xs)]',
  s: 'rounded-[var(--mairie-radius-s)]',
  m: 'rounded-[var(--mairie-radius-m)]',
  l: 'rounded-[var(--mairie-radius-l)]',
  xl: 'rounded-[var(--mairie-radius-xl)]',
};

/**
 * width: <n>% of a bar (progress, meter), rounded to the unit. The 101 classes are
 * generated once by `@source inline("w-[{0..100}%]")` in `src/app/globals.css`, so the
 * server render already draws the bar at its width.
 */
export const percentWidthClass = (percent: number) => `w-[${Math.round(Math.max(0, Math.min(100, Number.isFinite(percent) ? percent : 0)))}%]`;
