'use client';

import React from 'react';

import type { Size } from '@mairie360/lib-components/theme';
import { componentMarker, withoutMarker } from '../component-marker';
import { avatarBoxClass } from '../scale-classes';
import { useMountedAnnouncement } from '../use-mounted-announcement';

/** Announced loading text: the status region is mounted empty, then given its label (RGAA 7.5). */
function LoadingLabel({ label }: { label: string }) {
  return <span className="sr-only">{useMountedAnnouncement(label)}</span>;
}

export type SkeletonShape = 'line' | 'block' | 'circle';
export interface SkeletonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'role'> {
  shape?: SkeletonShape;
  /** Line height / block height / circle diameter on the shared scale. */
  size?: Size;
  /** Omit for a decorative placeholder; supply localized loading text to announce it. */
  label?: string;
  /** Shimmer, only for users allowing motion. */
  animated?: boolean;
}
const lineHeights: Record<Size, string> = { xs: 'h-[8px]', s: 'h-[12px]', m: 'h-[16px]', l: 'h-[20px]', xl: 'h-[28px]' };
const blockHeights: Record<Size, string> = { xs: 'h-[40px]', s: 'h-[64px]', m: 'h-[96px]', l: 'h-[160px]', xl: 'h-[240px]' };
/** Equal columns of a table row placeholder (1 to 12). */
const gridColumns = ['grid-cols-1', 'grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5', 'grid-cols-6', 'grid-cols-7', 'grid-cols-8', 'grid-cols-9', 'grid-cols-10', 'grid-cols-11', 'grid-cols-12'];

/** Loading bone with a shimmer (MAIR-608, Figma `Base/Skeleton`). Prefer `Skeleton.TextBlock`, `.Card`, `.TableRow`, `.UserIdentity`. */
function SkeletonBase({ shape = 'line', size = 'm', label, animated = true, className = '', ...props }: SkeletonProps) {
  const dimension = shape === 'circle' ? avatarBoxClass[size] : shape === 'block' ? blockHeights[size] : lineHeights[size];
  const radius = shape === 'circle' ? 'rounded-full' : shape === 'block' ? 'rounded-[var(--mairie-radius-l)]' : 'rounded-[var(--mairie-radius-s)]';
  const visual = <div {...withoutMarker(props)} {...(label ? {} : componentMarker('Skeleton', props))} aria-hidden="true" data-shape={shape} data-size={size}
    className={`mairie-skeleton ${shape === 'circle' ? 'shrink-0 rounded-full' : 'w-full'} ${animated ? 'mairie-skeleton-animated' : ''} ${radius} ${dimension} ${className}`.replace(/\s+/g, ' ').trim()} />;
  return label ? <div {...componentMarker('Skeleton', props)} role="status" aria-live="polite"><LoadingLabel label={label} />{visual}</div> : visual;
}

type PresetProps = Pick<SkeletonProps, 'label' | 'animated' | 'className'>;
const wrap = (label: string | undefined, children: React.ReactNode, className: string) =>
  label ? <div {...componentMarker('Skeleton')} role="status" aria-live="polite" className={className}><LoadingLabel label={label} />{children}</div> : <div {...componentMarker('Skeleton')} aria-hidden="true" className={className}>{children}</div>;

/** Three text lines (Figma Skeleton/TextBlock). */
const TextBlock = ({ label, animated, className = '' }: PresetProps) => wrap(label, <>
  <SkeletonBase size="s" animated={animated} />
  <SkeletonBase size="s" animated={animated} className="!w-11/12" />
  <SkeletonBase size="s" animated={animated} className="!w-3/5" />
</>, `flex flex-col gap-2 ${className}`);
/** A card: title line + block (Skeleton/Card). */
const Card = ({ label, animated, className = '' }: PresetProps) => wrap(label, <>
  <SkeletonBase size="m" animated={animated} className="!w-1/2" />
  <SkeletonBase shape="block" size="s" animated={animated} />
</>, `flex flex-col gap-3 rounded-lg border border-[var(--mairie-border)] bg-[var(--mairie-surface)] p-4 ${className}`);
/** A table row of `columns` cells (Skeleton/TableRow). */
const TableRow = ({ label, animated, className = '', columns = 4 }: PresetProps & { columns?: number }) => wrap(label, <>
  {Array.from({ length: columns }, (_, index) => <SkeletonBase key={index} size="s" animated={animated} />)}
</>, `grid items-center gap-4 py-3 ${gridColumns[Math.min(Math.max(1, columns), gridColumns.length) - 1]} ${className}`.trim());
/** Avatar + two lines (Skeleton/UserIdentity). */
const UserIdentity = ({ label, animated, className = '' }: PresetProps) => wrap(label, <>
  <SkeletonBase shape="circle" size="l" animated={animated} />
  <div className="flex flex-1 flex-col gap-2"><SkeletonBase size="s" animated={animated} className="!w-1/2" /><SkeletonBase size="xs" animated={animated} className="!w-1/3" /></div>
</>, `flex items-center gap-3 ${className}`);

export const Skeleton = Object.assign(SkeletonBase, { TextBlock, Card, TableRow, UserIdentity });
