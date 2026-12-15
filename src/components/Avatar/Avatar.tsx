'use client';

import React from 'react';

import type { Size } from '@mairie360/lib-components/theme';
import { componentMarker } from '../component-marker';
import { avatarBoxClass } from '../scale-classes';

export interface AvatarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  src?: string;
  /** Person's name: alt text of the photo and source of the initials. */
  alt?: string;
  /** Replaces the initials computed from `alt` when the image is missing or fails. */
  fallback?: React.ReactNode;
  /** Diameter on the shared avatar scale (xs 20 … xl 56 px). */
  size?: Size;
}
/** « Marie Martin » → « MM », « marie.martin@mairie.fr » → « M ». */
export function initialsOf(name: string | undefined): string {
  const words = (name ?? '').trim().split(/[\s._-]+/).filter(Boolean);
  return words.slice(0, 2).map(word => word[0]!.toUpperCase()).join('') || '?';
}
/** Module identity colours an initials avatar can take: a tint `--mairie-avatar-<colour>-background` with initials in `--mairie-on-avatar-<colour>` (4.5:1 in Light and Dark). */
export const avatarColours = ['dashboard', 'projects', 'calendar', 'messaging', 'training'] as const;
/** Stable colour of a person: the same name always gets the same module colour. */
export function avatarColourOf(name: string | undefined): (typeof avatarColours)[number] {
  const key = (name ?? '').trim().toLowerCase();
  let hash = 0;
  for (const char of key) hash = (hash * 31 + char.codePointAt(0)!) >>> 0;
  return avatarColours[hash % avatarColours.length]!;
}
// MAIR-1377: initials at 12 px up to m, as in the artifact (`.avatar`, `.s-xs`, `.s-s`).
const fontSizes: Record<Size, string> = { xs: 'text-[length:var(--mairie-text-xs)]', s: 'text-[length:var(--mairie-text-xs)]', m: 'text-[length:var(--mairie-text-xs)]', l: 'text-[length:var(--mairie-text-s)]', xl: 'text-[length:var(--mairie-text-l)]' };
/** Background tint and initials colour per module colour (MAIR-1377: `--mairie-avatar-<colour>-background`). */
const colourClasses: Record<(typeof avatarColours)[number], string> = {
  dashboard: 'bg-[var(--mairie-avatar-dashboard-background)] text-[var(--mairie-on-avatar-dashboard)]',
  projects: 'bg-[var(--mairie-avatar-projects-background)] text-[var(--mairie-on-avatar-projects)]',
  calendar: 'bg-[var(--mairie-avatar-calendar-background)] text-[var(--mairie-on-avatar-calendar)]',
  messaging: 'bg-[var(--mairie-avatar-messaging-background)] text-[var(--mairie-on-avatar-messaging)]',
  training: 'bg-[var(--mairie-avatar-training-background)] text-[var(--mairie-on-avatar-training)]',
};

/** A person's avatar: photo or initials on a colour derived from the name, on the shared scale (MAIR-608, Figma `Base/Avatar`). Brick of UserIdentity and AvatarStack. */
export function Avatar({ className = '', src, alt = '', fallback, size = 'm', ...props }: AvatarProps) {
  const [imageError, setImageError] = React.useState(false);
  const showImage = Boolean(src) && !imageError;
  const colour = avatarColourOf(alt);
  return (
    <div data-slot="avatar" data-size={size} {...props} {...componentMarker('Avatar', props)} className={`relative flex shrink-0 overflow-hidden rounded-full ${avatarBoxClass[size]} ${className}`.trim()}>
      {showImage ? (
        <img data-slot="avatar-image" src={src} alt={alt} className="aspect-square size-full object-cover" onError={() => setImageError(true)} />
      ) : (
        <div data-slot="avatar-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined} data-colour={colour} className={`flex size-full items-center justify-center rounded-full font-[650] leading-none ${fontSizes[size]} ${colourClasses[colour]}`}>
          {fallback ?? initialsOf(alt)}
        </div>
      )}
    </div>
  );
}
