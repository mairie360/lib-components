'use client';

import React, { useId } from 'react';
import { CloudOff, Inbox, TriangleAlert } from 'lucide-react';

import type { Size } from '@mairie360/lib-components/theme';
import { Icon } from '../Icon';
import { CreateButton, RetryButton } from '../ButtonPresets';
import { Help, PanelTitle } from '../Text';
import { componentMarker } from '../component-marker';
import { EmptyIllustration } from './components/EmptyIllustration';
import { FailureIllustration } from './components/FailureIllustration';
import { LoadingDots } from './components/LoadingDots';
import { LoadingMessage } from './components/LoadingMessage';

export type DataStateKind = 'loading' | 'empty' | 'unavailable' | 'error';
export type DataStateSize = Extract<Size, 's' | 'm' | 'l'>;
export interface DataStateProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title' | 'children'> {
  state: DataStateKind;
  /** Defaults to the French text of the state. */
  title?: string;
  description?: React.ReactNode;
  size?: DataStateSize;
  /** `unavailable` and `error` render a RetryButton calling this. */
  onRetry?: () => void;
  /** `empty` renders a CreateButton calling this. */
  onCreate?: () => void;
  createLabel?: string;
  /** Replaces the default button. */
  action?: React.ReactNode;
  /**
   * Level of the title of the empty, unavailable and error states: `h3` (default, inside a panel under an `h2`),
   * `h2` for an area right under the page title, so that no heading level is skipped (RGAA 9.1).
   */
  titleAs?: 'h2' | 'h3' | 'h4';
}

const defaults: Record<DataStateKind, { title: string; description: string }> = {
  loading: { title: 'Chargement…', description: 'Les données arrivent.' },
  empty: { title: 'Aucun élément à afficher.', description: 'Les éléments apparaîtront ici dès qu’ils seront créés.' },
  unavailable: { title: 'Service indisponible.', description: 'Les données n’ont pas pu être chargées. Réessayez dans un instant.' },
  error: { title: 'Une erreur est survenue.', description: 'L’action n’a pas pu être effectuée. Réessayez ou contactez le support.' },
};
const padding: Record<DataStateSize, string> = { s: 'p-[var(--mairie-space-m)]', m: 'p-[var(--mairie-space-l)]', l: 'p-[var(--mairie-space-xl)]' };

/**
 * The one block for a data area without content: loading, empty, unavailable, error
 * (MAIR-608, Figma `Base/DataState`). Loading is a live status; the other states name a region.
 * MAIR-1098: loading shows three rising dots; empty at m and l shows the town hall illustration
 * (an icon at s), error and unavailable draw their own sign. Animations are cut under prefers-reduced-motion.
 */
export const DataState = ({ state, title, description, size = 'm', onRetry, onCreate, createLabel, action, titleAs = 'h3', className = '', ...props }: DataStateProps) => {
  const titleId = useId();
  const text = defaults[state];
  const heading = title ?? text.title;
  const body = description === undefined ? text.description : description;
  const iconSize: Size = size === 's' ? 'm' : size === 'm' ? 'l' : 'xl';
  const button = action ?? (state === 'empty' && onCreate ? <CreateButton label={createLabel} onClick={onCreate} size={size} /> : (state === 'unavailable' || state === 'error') && onRetry ? <RetryButton onClick={onRetry} size={size} /> : null);
  if (state === 'loading') {
    return (
      <div {...props} {...componentMarker('DataState', props)} role="status" aria-live="polite" data-state={state} data-size={size} className={`flex flex-col items-center justify-center gap-3 ${padding[size]} ${className}`.trim()}>
        <LoadingMessage message={heading} />
        <LoadingDots size={size} />
      </div>
    );
  }
  const tone = state === 'error' ? 'danger' : state === 'unavailable' ? 'warning' : 'muted';
  const glyph = state === 'empty' ? Inbox : state === 'unavailable' ? CloudOff : TriangleAlert;
  return (
    <section {...props} {...componentMarker('DataState', props)} aria-labelledby={titleId} data-state={state} data-size={size} className={`flex flex-col items-center gap-2 text-center ${padding[size]} ${className}`.trim()}>
      {state === 'empty' && size !== 's'
        ? <EmptyIllustration size={size} />
        : size !== 's' && state !== 'empty'
          ? <FailureIllustration state={state} size={size} />
          : <span className={tone === 'danger' ? 'text-[var(--mairie-error-text)]' : tone === 'warning' ? 'text-[var(--mairie-warning-text)]' : 'text-[var(--mairie-muted)]'}><Icon icon={glyph} size={iconSize} /></span>}
      <PanelTitle as={titleAs} id={titleId} size={size === 'l' ? 'l' : 'm'}>{heading}</PanelTitle>
      {body && <Help className="max-w-[40ch]">{body}</Help>}
      {button && <div className="mt-2 flex flex-wrap justify-center gap-2">{button}</div>}
    </section>
  );
};
