import React from "react";
import { asChildMarker, componentMarker } from '../component-marker';
import { isFocusTrapped } from '../trapped-focus';
import { useCssProperties } from '../use-css-properties';

/**
 * MAIR-1506: DropdownMenu follows the WAI-ARIA menu button pattern. The trigger announces a menu and its open
 * state; the content is a `menu` that takes the focus when it opens; Up, Down, Home and End move between the
 * enabled entries, Enter and Space activate them; Escape, Tab and the choice of an item give the focus back to
 * the trigger. A role, a tab index or a key handler passed by the caller comes first.
 */
interface DropdownMenuContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  contentRef: React.RefObject<HTMLDivElement | null>;
  /** Entry that takes the focus when the menu opens. */
  openAtRef: React.RefObject<EntryPosition>;
  /** Id of the trigger, which names the menu; undefined for a menu opened by another control. */
  triggerId?: string;
  setTriggerId: (id: string | undefined) => void;
  /**
   * Gives the focus back to the trigger, unless it already went somewhere outside the menu. `trapped`: the focus trap
   * of a dialog moved it; it is then taken back when the trigger is in the same dialog as the menu.
   */
  returnFocus: (trapped?: boolean) => void;
}

type EntryPosition = 'first' | 'last';

const DropdownMenuContext = React.createContext<DropdownMenuContextValue>({
  open: false,
  setOpen: () => {},
  contentRef: { current: null },
  openAtRef: { current: 'first' },
  setTriggerId: () => {},
  returnFocus: () => {},
});

// By slot too: an entry stays reachable when the caller gives it another role.
const ENTRY = ':is([role^="menuitem"], [data-slot="dropdown-menu-item"], [data-slot="dropdown-menu-checkbox-item"], [data-slot="dropdown-menu-radio-item"]):not(:disabled):not([aria-disabled="true"])';
const DIALOG = ':is([role="dialog"], [role="alertdialog"])[aria-modal="true"]';

/** Inset ring: the content clips its overflow, and the theme's own offset is unlayered. */
const entryFocusClass = 'focus-visible:outline-2 focus-visible:outline-solid focus-visible:!outline-offset-[-2px] focus-visible:outline-[var(--mairie-accent)]';

const enabledEntries = (content: HTMLElement | null) => Array.from(content?.querySelectorAll<HTMLElement>(ENTRY) ?? []);

/** Focuses the first candidate that takes the focus (a hidden entry does not), or the menu itself. */
function focusFirstOf(candidates: HTMLElement[], content: HTMLElement | null) {
  const before = document.activeElement;
  // A focus that lands elsewhere was redirected by the entry's own handler: it is not overridden.
  const focused = candidates.some((entry) => { entry.focus(); return document.activeElement === entry || document.activeElement !== before; });
  if (!focused) content?.focus();
}

/** Focuses the first or last enabled entry, or the menu itself when it has none. */
function focusEntry(content: HTMLElement | null, position: EntryPosition) {
  const entries = enabledEntries(content);
  focusFirstOf(position === 'first' ? entries : entries.reverse(), content);
}

/** A key pressed in another modal dialog (one opened while the menu stays open) belongs to that dialog. */
function belongsToOtherDialog(target: EventTarget | null, content: HTMLElement | null) {
  const owner = (target as Element | null)?.closest?.(DIALOG);
  return Boolean(owner && owner !== content?.closest(DIALOG));
}

/** A group needs a name (RGAA 11.6): without one from the caller the wrapper stays a plain `div`. */
const groupRole = (props: React.AriaAttributes) => (props['aria-label'] || props['aria-labelledby'] ? 'group' : undefined);

type KeyHandler = React.KeyboardEventHandler<HTMLElement> | undefined;

/** Enter and Space click the entry, after the caller's own handlers and only where the browser does not do it itself. */
function activateOnKey(event: React.KeyboardEvent<HTMLElement>, disabled: boolean | undefined, ...handlers: KeyHandler[]) {
  handlers.forEach((handler) => handler?.(event));
  const entry = event.currentTarget;
  if (event.defaultPrevented || event.target !== entry || (event.key !== 'Enter' && event.key !== ' ')) return;
  const native = entry.matches('button') || (event.key === 'Enter' && entry.matches('a[href]'));
  // An Enter held down on the trigger repeats on the entry that just took the focus: it must not choose it.
  const held = event.repeat && (event.key === 'Enter' || !native);
  if (native && !disabled && !held) return;
  event.preventDefault();
  // An entry that wraps a link or a button is that control: its click bubbles to the entry.
  if (!disabled && !held) (entry.querySelector<HTMLElement>('a[href], button:not(:disabled)') ?? entry).click();
}

interface DropdownMenuProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function DropdownMenu({ children, open: controlledOpen, onOpenChange }: DropdownMenuProps) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = React.useCallback((newOpen: boolean) => {
    if (controlledOpen === undefined) {
      setInternalOpen(newOpen);
    }
    onOpenChange?.(newOpen);
  }, [controlledOpen, onOpenChange]);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const openAtRef = React.useRef<EntryPosition>('first');
  const [triggerId, setTriggerId] = React.useState<string>();
  const returnFocus = React.useCallback((trapped = false) => {
    const active = document.activeElement;
    const content = contentRef.current;
    const trigger = rootRef.current?.querySelector<HTMLElement>('[data-slot="dropdown-menu-trigger"]');
    const outside = active && active !== document.body && !content?.contains(active);
    if (outside && !(trapped && trigger?.closest(DIALOG) === content?.closest(DIALOG))) return;
    trigger?.focus();
  }, []);

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen, contentRef, openAtRef, triggerId, setTriggerId, returnFocus }}>
      <div ref={rootRef} {...componentMarker('DropdownMenu')} data-slot="dropdown-menu" className="relative inline-block">
        {children}
      </div>
    </DropdownMenuContext.Provider>
  );
}

interface DropdownMenuTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  children: React.ReactNode;
}

type DropdownMenuTriggerChildProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  "data-slot"?: string;
};

function DropdownMenuTrigger({ children, asChild, ...props }: DropdownMenuTriggerProps) {
  const { open, setOpen, contentRef, openAtRef, setTriggerId } = React.useContext(DropdownMenuContext);
  const child = asChild && React.isValidElement<DropdownMenuTriggerChildProps>(children) ? children : null;
  const generatedId = React.useId();
  const id = child?.props.id ?? props.id ?? generatedId;
  React.useEffect(() => {
    setTriggerId(id);
    return () => setTriggerId(undefined);
  }, [id, setTriggerId]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    openAtRef.current = 'first';
    setOpen(!open);
    child?.props.onClick?.(e);
    props.onClick?.(e);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    child?.props.onKeyDown?.(e);
    props.onKeyDown?.(e);
    if (e.defaultPrevented) return;
    if ((e.key === 'Enter' || e.key === ' ') && !e.currentTarget.matches(e.key === 'Enter' ? 'button, a[href]' : 'button')) {
      // Enter and Space are the native click of a button, Enter alone that of a link; the rest is done here.
      e.preventDefault();
      if (!e.repeat) e.currentTarget.click();
      return;
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const position = e.key === 'ArrowDown' ? 'first' : 'last';
    if (open) { focusEntry(contentRef.current, position); return; }
    openAtRef.current = position;
    setOpen(true);
  };

  const menuButtonProps = {
    id,
    'aria-haspopup': props['aria-haspopup'] ?? child?.props['aria-haspopup'] ?? 'menu',
    'aria-expanded': open,
    onClick: handleClick,
    onKeyDown: handleKeyDown,
  } as const;

  if (child) {
    // No `ref` here: the child keeps its own.
    return React.cloneElement(child, {
      ...menuButtonProps,
      "data-slot": "dropdown-menu-trigger",
      ...asChildMarker('DropdownMenuTrigger', props, child.props),
    });
  }

  return (
    <button
      {...props}
      {...componentMarker('DropdownMenuTrigger', props)}
      type="button"
      data-slot="dropdown-menu-trigger"
      {...menuButtonProps}
    >
      {children}
    </button>
  );
}

interface DropdownMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
  sideOffset?: number;
  align?: "start" | "center" | "end";
  side?: "top" | "right" | "bottom" | "left";
}

function DropdownMenuContent({
  className = "",
  sideOffset = 4,
  align = "start",
  side = "bottom",
  children,
  onKeyDown,
  ...props
}: DropdownMenuContentProps) {
  const { open, setOpen, contentRef, openAtRef, triggerId, returnFocus } = React.useContext(DropdownMenuContext);
  // The offset is a free number of pixels: set through the CSSOM.
  const offsetRef = useCssProperties<HTMLDivElement>({ top: side === 'bottom' && `calc(100% + ${sideOffset}px)`, bottom: side === 'top' && `calc(100% + ${sideOffset}px)` }, contentRef);

  // Keyed on `open` alone: a parent render with an inline `onOpenChange` must not move the focus back to the first entry.
  React.useEffect(() => {
    const content = contentRef.current;
    if (open && content && !content.contains(document.activeElement)) focusEntry(content, openAtRef.current);
    openAtRef.current = 'first';
  }, [open, contentRef, openAtRef]);

  React.useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (contentRef.current && !contentRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (belongsToOtherDialog(event.target, contentRef.current)) return;
        // MAIR-1420: handled here, so a Modal around the menu stays open, and the focus goes back to the
        // trigger when it was in the menu (otherwise it falls to the body, out of the Modal's reach).
        event.preventDefault();
        returnFocus();
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, setOpen, contentRef, returnFocus]);

  if (!open) return null;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    const content = contentRef.current;
    const target = event.target as HTMLElement;
    if (belongsToOtherDialog(target, content) || target.matches('input, select, textarea')) return;
    if (event.defaultPrevented) {
      // The focus trap of a Modal around the menu, or a caller, already moved the focus: only the former is taken back.
      if (event.key === 'Tab' && !content?.contains(document.activeElement)) {
        returnFocus(isFocusTrapped(event.nativeEvent));
        setOpen(false);
      }
      return;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      returnFocus();
      setOpen(false);
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const entries = enabledEntries(content);
    const index = entries.findIndex((entry) => entry.contains(document.activeElement));
    if (event.key === 'Home' || event.key === 'End' || index < 0) {
      focusEntry(content, event.key === 'Home' || event.key === 'ArrowDown' ? 'first' : 'last');
      return;
    }
    // The other entries in the order the key meets them, around the ends of the menu.
    const following = [...entries.slice(index + 1), ...entries.slice(0, index)];
    focusFirstOf(event.key === 'ArrowDown' ? following : following.reverse(), entries[index]);
  };

  return (
    <div
      ref={offsetRef}
      role="menu"
      // The caller's own name wins; `aria-labelledby` would hide its `aria-label`.
      aria-labelledby={props['aria-label'] ? undefined : triggerId}
      tabIndex={-1}
      data-slot="dropdown-menu-content"
      className={`absolute z-50 min-w-[8rem] overflow-hidden rounded-md border border-[var(--mairie-border)] bg-[var(--mairie-surface)] p-1 shadow-md text-[var(--mairie-text)] ${align === "start" ? "left-0" : align === "center" ? "left-1/2 -translate-x-1/2" : "right-0"} ${className}`}
      {...props} {...componentMarker('DropdownMenuContent', props)}
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  );
}

interface DropdownMenuItemProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean;
  inset?: boolean;
  variant?: "default" | "destructive";
  disabled?: boolean;
}

type DropdownMenuItemChildProps = React.HTMLAttributes<HTMLElement> & {
  "data-inset"?: boolean;
  "data-slot"?: string;
  "data-variant"?: DropdownMenuItemProps["variant"];
};

function DropdownMenuItem({
  className = "",
  asChild,
  inset,
  variant = "default",
  disabled,
  onClick,
  onKeyDown,
  children,
  ...props
}: DropdownMenuItemProps) {
  const { setOpen, returnFocus } = React.useContext(DropdownMenuContext);

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
    // Before the menu closes: a dialog opened by the action finds the trigger as its opener.
    returnFocus();
    setOpen(false);
  };

  const isDeleteItem = typeof children === "string" && children.includes("Supprimer");
  const itemClassName = `relative flex cursor-default items-center gap-2 rounded px-2 py-1.5 text-sm outline-none ${entryFocusClass} select-none text-[var(--mairie-text)] ${
    disabled 
      ? "pointer-events-none opacity-50" 
      : isDeleteItem 
        ? "hover:bg-[var(--mairie-error-surface)]"
        : "hover:bg-[var(--mairie-surface-raised)]"
  } ${variant === "destructive" ? "text-[var(--mairie-error-text)]" : ""} ${
    inset ? "pl-8" : ""
  } ${isDeleteItem ? "text-[var(--mairie-error-text)]" : ""} ${className}`;

  if (asChild && React.isValidElement<DropdownMenuItemChildProps>(children)) {
    const child = children;
    const childClassName = child.props.className ? ` ${child.props.className}` : "";

    return (
      <>
        {isDeleteItem && (
          <div className="-mx-1 my-1 h-px bg-[var(--mairie-surface-raised)]" />
        )}
        {React.cloneElement(child, {
          ...props,
          role: props.role ?? child.props.role ?? "menuitem",
          tabIndex: props.tabIndex ?? child.props.tabIndex ?? -1,
          "aria-disabled": disabled || (props["aria-disabled"] ?? child.props["aria-disabled"]),
          onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => activateOnKey(e, disabled, child.props.onKeyDown, onKeyDown),
          ...asChildMarker("DropdownMenuItem", props, child.props as object),
          "data-slot": "dropdown-menu-item",
          "data-inset": inset,
          "data-variant": variant,
          className: `${itemClassName}${childClassName}`,
          onClick: (e: React.MouseEvent<HTMLElement>) => {
            if (disabled) { e.preventDefault(); return; }
            child.props.onClick?.(e);
            handleClick(e);
          },
        })}
      </>
    );
  }

  return (
    <>
      {isDeleteItem && (
        <div className="-mx-1 my-1 h-px bg-[var(--mairie-surface-raised)]" />
      )}
      <div
        role="menuitem"
        tabIndex={-1}
        aria-disabled={disabled || undefined}
        data-slot="dropdown-menu-item"
        data-inset={inset}
        data-variant={variant}
        className={itemClassName}
        onClick={handleClick}
        {...props} {...componentMarker('DropdownMenuItem', props)}
        onKeyDown={(e) => activateOnKey(e, disabled, onKeyDown)}
      >
        {children}
      </div>
    </>
  );
}

interface DropdownMenuLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  inset?: boolean;
}

function DropdownMenuLabel({
  className = "",
  inset,
  children,
  ...props
}: DropdownMenuLabelProps) {
  return (
    <div
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={`px-2 py-1.5 text-sm font-medium ${inset ? "pl-8" : ""} ${className}`}
      {...props} {...componentMarker('DropdownMenuLabel', props)}
    >
      {children}
    </div>
  );
}

type DropdownMenuSeparatorProps = React.HTMLAttributes<HTMLDivElement>;

function DropdownMenuSeparator({
  className = "",
  ...props
}: DropdownMenuSeparatorProps) {
  return (
    <div
      role="separator"
      data-slot="dropdown-menu-separator"
      className={`-mx-1 my-1 h-px bg-[var(--mairie-surface-raised)] ${className}`}
      {...props} {...componentMarker('DropdownMenuSeparator', props)}
    />
  );
}

type DropdownMenuGroupProps = React.HTMLAttributes<HTMLDivElement>;

function DropdownMenuGroup({ children, ...props }: DropdownMenuGroupProps) {
  return (
    <div role={groupRole(props)} data-slot="dropdown-menu-group" {...props} {...componentMarker('DropdownMenuGroup', props)}>
      {children}
    </div>
  );
}

type DropdownMenuShortcutProps = React.HTMLAttributes<HTMLSpanElement>;

function DropdownMenuShortcut({
  className = "",
  ...props
}: DropdownMenuShortcutProps) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={`ml-auto text-xs tracking-widest text-[var(--mairie-text)] ${className}`}
      {...props} {...componentMarker('DropdownMenuShortcut', props)}
    />
  );
}

interface DropdownMenuCheckboxItemProps extends React.HTMLAttributes<HTMLDivElement> {
  checked?: boolean;
  disabled?: boolean;
}

function DropdownMenuCheckboxItem({
  className = "",
  children,
  checked,
  disabled,
  onClick,
  onKeyDown,
  ...props
}: DropdownMenuCheckboxItemProps) {
  return (
    <div
      role="menuitemcheckbox"
      aria-checked={Boolean(checked)}
      aria-disabled={disabled || undefined}
      tabIndex={-1}
      data-slot="dropdown-menu-checkbox-item"
      className={`relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none ${entryFocusClass} select-none ${
        disabled ? "pointer-events-none opacity-50" : "hover:bg-[var(--mairie-surface-raised)]"
      } ${className}`}
      onClick={disabled ? undefined : onClick}
      {...props} {...componentMarker('DropdownMenuCheckboxItem', props)}
      onKeyDown={(e) => activateOnKey(e, disabled, onKeyDown as KeyHandler)}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        {checked && (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M13.3332 4L5.99984 11.3333L2.6665 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {children}
    </div>
  );
}

interface DropdownMenuRadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  onValueChange?: (value: string) => void;
}

const DropdownMenuRadioContext = React.createContext<{
  value?: string;
  onValueChange?: (value: string) => void;
}>({});

function DropdownMenuRadioGroup({
  value,
  onValueChange,
  children,
  ...props
}: DropdownMenuRadioGroupProps) {
  return (
    <DropdownMenuRadioContext.Provider value={{ value, onValueChange }}>
      <div role={groupRole(props)} data-slot="dropdown-menu-radio-group" {...props} {...componentMarker('DropdownMenuRadioGroup', props)}>
        {children}
      </div>
    </DropdownMenuRadioContext.Provider>
  );
}

interface DropdownMenuRadioItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
}

function DropdownMenuRadioItem({
  className = "",
  children,
  value,
  disabled,
  onKeyDown,
  ...props
}: DropdownMenuRadioItemProps) {
  const { value: selectedValue, onValueChange } = React.useContext(DropdownMenuRadioContext);
  const isSelected = value === selectedValue;

  const handleClick = () => {
    if (!disabled) {
      onValueChange?.(value);
    }
  };

  return (
    <div
      role="menuitemradio"
      aria-checked={isSelected}
      aria-disabled={disabled || undefined}
      tabIndex={-1}
      data-slot="dropdown-menu-radio-item"
      className={`relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none ${entryFocusClass} select-none ${
        disabled ? "pointer-events-none opacity-50" : "hover:bg-[var(--mairie-surface-raised)]"
      } ${className}`}
      onClick={handleClick}
      {...props} {...componentMarker('DropdownMenuRadioItem', props)}
      onKeyDown={(e) => activateOnKey(e, disabled, onKeyDown as KeyHandler)}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        {isSelected && (
          <svg
            width="8"
            height="8"
            viewBox="0 0 8 8"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="4" cy="4" r="4" />
          </svg>
        )}
      </span>
      {children}
    </div>
  );
}

interface DropdownMenuSubProps {
  children: React.ReactNode;
}

function DropdownMenuSub({ children }: DropdownMenuSubProps) {
  return <div {...componentMarker('DropdownMenuSub')} data-slot="dropdown-menu-sub">{children}</div>;
}

interface DropdownMenuSubTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
  inset?: boolean;
  disabled?: boolean;
}

function DropdownMenuSubTrigger({
  className = "",
  inset,
  disabled,
  children,
  onClick,
  onKeyDown,
  ...props
}: DropdownMenuSubTriggerProps) {
  // The sub content is always shown under it: without an action this is the heading of that group, not an entry.
  const entry = onClick ? { role: 'menuitem', tabIndex: -1, 'aria-disabled': disabled || undefined } : {};
  return (
    <div
      {...entry}
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={`flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-none ${entryFocusClass} select-none ${
        disabled ? "pointer-events-none opacity-50" : "hover:bg-[var(--mairie-surface-raised)]"
      } ${inset ? "pl-8" : ""} ${className}`}
      {...props} {...componentMarker('DropdownMenuSubTrigger', props)}
      onClick={disabled ? undefined : onClick}
      onKeyDown={onClick ? (e) => activateOnKey(e, disabled, onKeyDown as KeyHandler) : onKeyDown}
    >
      {children}
      <svg
        className="ml-auto size-4"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M6 12L10 8L6 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

type DropdownMenuSubContentProps = React.HTMLAttributes<HTMLDivElement>;

function DropdownMenuSubContent({
  className = "",
  children,
  ...props
}: DropdownMenuSubContentProps) {
  return (
    <div
      role={groupRole(props)}
      data-slot="dropdown-menu-sub-content"
      className={`z-50 min-w-[8rem] overflow-hidden rounded-md border border-[var(--mairie-border)] bg-[var(--mairie-surface)] p-1 shadow-lg ${className}`}
      {...props} {...componentMarker('DropdownMenuSubContent', props)}
    >
      {children}
    </div>
  );
}

function DropdownMenuPortal({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
