import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { componentMarker } from '../component-marker';
import { useCssProperties } from '../use-css-properties';

export interface TooltipProps {
  /** Texte à afficher dans l’infobulle */
  text: string;
  /**
   * Trigger of the tooltip: a single focusable element (a button, a link). It receives
   * `aria-describedby`; a wrapper (`span`, fragment) around the focusable control would leave the
   * control undescribed.
   */
  children: React.ReactNode;
  /**
   * Side of the trigger the bubble sits on: `top` (default) or `bottom`. A `top` bubble that has no room above
   * the trigger (top of the window) is shown under it.
   */
  placement?: 'top' | 'bottom';
  /** Edge of the trigger the bubble lines up with: `start` (default) or `end`, for a trigger at the right edge. */
  align?: 'start' | 'end';
}

/** Room a bubble needs above its trigger before it is moved under it (one line of text plus the gap). */
const ROOM_ABOVE = 48;

/** Fixed coordinates of the bubble, in pixels, set through the CSSOM (`useCssProperties`), never a style attribute. */
type Coordinates = Partial<Record<'top' | 'bottom' | 'left' | 'right', number>>;
type Position = { placement: 'top' | 'bottom'; coordinates: Coordinates };

const samePosition = (a: Position | null, b: Position) => a !== null && a.placement === b.placement
  && (['top', 'bottom', 'left', 'right'] as const).every((edge) => a.coordinates[edge] === b.coordinates[edge]);

function positionFor(trigger: DOMRect, placement: 'top' | 'bottom', align: 'start' | 'end'): Position {
  const side = placement === 'top' && trigger.top < ROOM_ABOVE ? 'bottom' : placement;
  // The fixed containing block is the viewport without its scrollbars: `clientWidth` / `clientHeight`, not
  // `innerWidth` / `innerHeight`, which count a classic scrollbar and would shift the bubble by its thickness.
  const viewport = document.documentElement;
  const vertical = side === 'top' ? { bottom: viewport.clientHeight - trigger.top } : { top: trigger.bottom };
  const horizontal = align === 'end' ? { right: viewport.clientWidth - trigger.right } : { left: trigger.left };
  return { placement: side, coordinates: { ...vertical, ...horizontal } };
}

/**
 * RGAA 10.13 / 12.11 (MAIR-473): the tooltip shows on hover and on keyboard focus, stays while the
 * pointer moves onto it, and Escape hides it wherever the focus is. Hover and focus are tracked apart,
 * so leaving with the pointer keeps it shown while the trigger still has the focus. The trigger is
 * described by the tooltip text (`aria-describedby`), kept in place even while the bubble is hidden.
 *
 * The bubble is rendered in a portal on `document.body` with a fixed position computed from the
 * trigger: inside a panel that clips its overflow (a card list, a conversation header) an absolute
 * bubble was cut, and the pointer moving onto the visible part left the trigger and hid it (RGAA 10.13).
 * The portal stays a React child of the wrapper, so moving onto it does not count as leaving.
 *
 * Activating the trigger (a click, or Enter / Space on a button) dismisses the bubble until the pointer or the
 * focus comes back: the bubble is above every layer of the page, so it would otherwise cover the menu or the
 * panel the trigger just opened under it.
 */
export const ToolTip = ({ text, children, placement = 'top', align = 'start', ...props }: TooltipProps) => {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);
  const visible = (hovered || focused) && !dismissed;
  const id = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  // The fixed coordinates are computed: they go through the CSSOM, never a style attribute (MAIR-1307).
  const bubbleRef = useCssProperties<HTMLDivElement>(position?.coordinates ?? {});

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      // MAIR-1420: from the trigger, Escape only hides the tooltip; a Modal around it stays open.
      if (wrapperRef.current?.contains(event.target as Node)) event.preventDefault();
      setHovered(false);
      setFocused(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [visible]);

  const place = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const next = positionFor(wrapper.getBoundingClientRect(), placement, align);
    // Same coordinates: keep the state, so a resize notification never loops on a render.
    setPosition((current) => (samePosition(current, next) ? current : next));
  }, [placement, align]);

  // Placed before the browser paints each time it shows, then kept on the trigger while the page or a panel
  // scrolls, the window is resized or the trigger itself changes size (a longer label moves its edge).
  useLayoutEffect(() => {
    if (!visible) return undefined;
    place();
    window.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    const wrapper = wrapperRef.current;
    const observer = wrapper && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(place) : null;
    if (wrapper) observer?.observe(wrapper);
    return () => {
      window.removeEventListener('scroll', place, true);
      window.removeEventListener('resize', place);
      observer?.disconnect();
    };
  }, [visible, place]);

  const trigger = React.isValidElement<{ 'aria-describedby'?: string }>(children)
    ? React.cloneElement(children, {
        'aria-describedby': [children.props['aria-describedby'], id].filter(Boolean).join(' '),
      })
    : children;

  return (
    <div
      {...componentMarker('ToolTip', props)}
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={() => {
        setHovered(true);
        setDismissed(false);
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={(event) => {
        // Focus coming back from outside shows it again; focus moving inside the trigger keeps it dismissed.
        if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) setDismissed(false);
        setFocused(true);
      }}
      onBlur={() => setFocused(false)}
      // Capture phase: a menu trigger stops the propagation of its click, which would never bubble up here.
      onClickCapture={(event) => {
        // A click on the bubble reaches the wrapper through the portal: only the trigger dismisses it.
        if (wrapperRef.current?.contains(event.target as Node)) setDismissed(true);
      }}
    >
      {trigger}
      <span id={id} hidden>{text}</span>
      {visible && position && typeof document !== 'undefined' && createPortal(
        // The transparent padding on the trigger side replaces a margin: it bridges the gap to the trigger, so
        // the pointer can move onto the bubble without leaving the tooltip (RGAA 10.13).
        <div
          ref={bubbleRef}
          role="tooltip"
          data-placement={position.placement}
          data-align={align}
          className={`fixed z-[1000] ${position.placement === 'bottom' ? 'pt-2' : 'pb-2'}`}
        >
          <div className="mairie-tooltip-bubble whitespace-nowrap bg-[var(--mairie-neutral-action)] font-medium text-[var(--mairie-on-neutral)] shadow-lg p-[6px_10px] rounded-[var(--mairie-radius-s)] text-[length:13px]">{text}</div>
        </div>,
        document.body,
      )}
    </div>
  );
};
