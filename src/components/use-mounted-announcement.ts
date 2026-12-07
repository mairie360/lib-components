import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { flushSync } from 'react-dom';

/** Runs `update` synchronously in the next animation frame (a task of its own); returns the cancel function. */
function onNextFrame(update: () => void): () => void {
  const run = () => flushSync(update);
  // Global lookups: an effect may run without a `window` (a server-side test renderer).
  if (typeof requestAnimationFrame === 'function') {
    const frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }
  const timer = setTimeout(run, 0);
  return () => clearTimeout(timer);
}

/**
 * Content of a live region, given only once the region is mounted. A `role="status"` region inserted together
 * with its message is not announced by screen readers (RGAA 7.5): the region is rendered empty first,
 * then the message is written into it, so it is read.
 *
 * The message is written in a later task (the next animation frame), never in the task that inserted the
 * region: React may run a passive effect, and the render it schedules, in the same task as the
 * commit (an update from a click, a flushed effect), and both DOM changes then reach assistive technologies as
 * one insertion. `flushSync` in the frame callback writes it before the browser paints the empty region.
 */
export function useMountedAnnouncement<T extends ReactNode>(message: T): T | null {
  const [mounted, setMounted] = useState(false);
  // One more render after the mount is the point: the region must exist before its message, also when it is
  // mounted on the client after a fetch, which a server snapshot (`useSyncExternalStore`) would not give.
  useEffect(() => onNextFrame(() => setMounted(true)), []);
  return mounted ? message : null;
}

const noSubscription = () => () => {};

/**
 * Whether a component that is itself a live region (`role="status"`) may show its content. Rendered on
 * the server or hydrated with the page, it shows it at once: the HTML stays complete. Mounted in the browser
 * afterwards (a confirmation that appears after an action), it is inserted empty and its content follows on the
 * next frame, like `useMountedAnnouncement`, so that the message is announced (RGAA 7.5). `live: false` (an
 * `alert`, announced when inserted) shows it at once.
 */
export function useLiveRegionContent(live: boolean): boolean {
  // `false` on the server and during hydration, `true` for a component mounted afterwards.
  const mountedAfterLoad = useSyncExternalStore(noSubscription, () => true, () => false);
  const [deferred] = useState(() => live && mountedAfterLoad);
  const [shown, setShown] = useState(!deferred);
  useEffect(() => (shown ? undefined : onNextFrame(() => setShown(true))), [shown]);
  // A region that stops being live (a success turned into a danger alert) shows its content at once.
  return !live || shown;
}
