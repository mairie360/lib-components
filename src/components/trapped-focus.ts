/**
 * MAIR-1506: the focus trap of a dialog runs before the React handlers of what it contains. It leaves on the Tab
 * event the element it focused, so that a menu inside the dialog can tell that move from one made by a caller.
 * `Symbol.for`: the entries of the package may each bundle their own copy of this module.
 */
const TRAPPED_FOCUS = Symbol.for('mairie360.trapped-focus');

type TrappedEvent = KeyboardEvent & { [TRAPPED_FOCUS]?: HTMLElement };

/** Focuses `element` for a Tab handled by the trap, and records it on the event. */
export function trapFocus(event: KeyboardEvent, element: HTMLElement) {
  event.preventDefault();
  element.focus();
  (event as TrappedEvent)[TRAPPED_FOCUS] = element;
}

/** Whether the trap handled this event and the focus is still where it put it: nobody moved it since. */
export function isFocusTrapped(event: KeyboardEvent) {
  const element = (event as TrappedEvent)[TRAPPED_FOCUS];
  return Boolean(element) && element === document.activeElement;
}
