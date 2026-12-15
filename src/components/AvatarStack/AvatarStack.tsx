'use client';

import React from 'react';

import type { Size } from '@mairie360/lib-components/theme';
import { Avatar } from '../Avatar';
import { componentMarker } from '../component-marker';
import { avatarBoxClass } from '../scale-classes';

export type AvatarStackSize = Extract<Size, 's' | 'm' | 'l'>;
export interface AvatarStackPerson { name: string; src?: string }
export interface AvatarStackProps extends Omit<React.HTMLAttributes<HTMLUListElement>, 'children'> {
  /** Accessible name, e.g. « Membres du projet ». */
  label: string;
  people: AvatarStackPerson[];
  /** Avatars shown before the « +n » counter. */
  max?: number;
  size?: AvatarStackSize;
}

/** Stacking order of the overlapping avatars: the first one on top. */
const stackOrders = ['z-0', 'z-[1]', 'z-[2]', 'z-[3]', 'z-[4]', 'z-[5]', 'z-[6]', 'z-[7]', 'z-[8]', 'z-[9]', 'z-[10]', 'z-[11]', 'z-[12]'];
const stackOrder = (order: number) => stackOrders[Math.max(0, Math.min(order, stackOrders.length - 1))];

/** Overlapping avatars with « +n » (MAIR-608, Figma `Base/AvatarStack`). Every person stays in the list for assistive technology. */
export const AvatarStack = ({ label, people, max = 4, size = 'm', className = '', ...props }: AvatarStackProps) => {
  const shown = people.slice(0, max); const hidden = people.length - shown.length;
  return (
    <ul {...props} {...componentMarker('AvatarStack', props)} aria-label={label} data-size={size} className={`flex items-center ${className}`.trim()}>
      {shown.map((person, index) => (
        <li key={`${person.name}-${index}`} className={`${index > 0 ? '-ml-2 ' : ''}${stackOrder(shown.length - index)}`}>
          <Avatar src={person.src} alt={person.name} size={size} className="ring-2 ring-[var(--mairie-surface)]" />
        </li>
      ))}
      {hidden > 0 && (
        <li className={`-ml-2 flex items-center justify-center rounded-full bg-[var(--mairie-surface-raised)] font-semibold text-[var(--mairie-text)] ring-2 ring-[var(--mairie-surface)] text-[length:var(--mairie-text-xs)] ${avatarBoxClass[size]}`}
          aria-label={`${hidden} ${hidden > 1 ? 'autres personnes' : 'autre personne'} : ${people.slice(max).map(person => person.name).join(', ')}`}>
          <span aria-hidden="true">+{hidden}</span>
        </li>
      )}
    </ul>
  );
};
