import React from 'react';

/** Sign of a failed area (artifact « Front unique Mairie360 »): a ringed exclamation mark, or a crossed-out cloud. Decorative. */
export function FailureIllustration({ state, size }: { state: 'error' | 'unavailable'; size: 'm' | 'l' }) {
  const width = size === 'l' ? 88 : 64;
  return (
    <svg aria-hidden="true" focusable="false" data-illustration={state} viewBox="0 0 88 88" width={width} height={width} className="block max-w-full">
      {state === 'error' ? (
        <>
          <circle className="mairie-ill-error" cx="44" cy="44" r="34" />
          <path className="mairie-ill-error" d="M44 28v20M44 58v1" />
        </>
      ) : (
        <>
          <path className="mairie-ill-muted" d="M28 62h34a13 13 0 0 0 2-26 18 18 0 0 0-34-4 14 14 0 0 0-2 30z" />
          <path className="mairie-ill-muted" d="M20 20l48 48" />
        </>
      )}
    </svg>
  );
}
