import React from "react";
import { asChildMarker, componentMarker } from '../component-marker';
import { useCssProperties } from '../use-css-properties';

interface DropdownMenuContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const DropdownMenuContext = React.createContext<DropdownMenuContextValue>({
  open: false,
  setOpen: () => {},
});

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

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen }}>
      <div {...componentMarker('DropdownMenu')} data-slot="dropdown-menu" className="relative inline-block">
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
  const { open, setOpen } = React.useContext(DropdownMenuContext);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setOpen(!open);
    props.onClick?.(e);
  };

  if (asChild && React.isValidElement<DropdownMenuTriggerChildProps>(children)) {
    return React.cloneElement(children, {
      onClick: handleClick,
      "data-slot": "dropdown-menu-trigger",
      ...asChildMarker('DropdownMenuTrigger', props, children.props),
    });
  }

  return (
    <button
      {...props}
      {...componentMarker('DropdownMenuTrigger', props)}
      type="button"
      data-slot="dropdown-menu-trigger"
      aria-expanded={open}
      onClick={handleClick}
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
  ...props
}: DropdownMenuContentProps) {
  const { open, setOpen } = React.useContext(DropdownMenuContext);
  const contentRef = React.useRef<HTMLDivElement>(null);
  // The offset is a free number of pixels: set through the CSSOM.
  const offsetRef = useCssProperties<HTMLDivElement>({ top: side === 'bottom' && `calc(100% + ${sideOffset}px)`, bottom: side === 'top' && `calc(100% + ${sideOffset}px)` }, contentRef);

  React.useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (contentRef.current && !contentRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        // An Escape pressed in another modal dialog (one opened while the menu stays open) belongs to it.
        const dialog = ':is([role="dialog"], [role="alertdialog"])[aria-modal="true"]';
        const owner = (event.target as Element | null)?.closest?.(dialog);
        if (owner && owner !== contentRef.current?.closest(dialog)) return;
        // MAIR-1420: handled here, so a Modal around the menu stays open, and the focus goes back to the
        // trigger when it was in the menu (otherwise it falls to the body, out of the Modal's reach).
        event.preventDefault();
        const content = contentRef.current;
        if (content?.contains(document.activeElement)) {
          content.closest<HTMLElement>('[data-slot="dropdown-menu"]')?.querySelector<HTMLElement>('[data-slot="dropdown-menu-trigger"]')?.focus();
        }
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div
      ref={offsetRef}
      data-slot="dropdown-menu-content"
      className={`absolute z-50 min-w-[8rem] overflow-hidden rounded-md border border-[var(--mairie-border)] bg-[var(--mairie-surface)] p-1 shadow-md text-[var(--mairie-text)] ${align === "start" ? "left-0" : align === "center" ? "left-1/2 -translate-x-1/2" : "right-0"} ${className}`}
      {...props} {...componentMarker('DropdownMenuContent', props)}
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
  children,
  ...props
}: DropdownMenuItemProps) {
  const { setOpen } = React.useContext(DropdownMenuContext);

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
    setOpen(false);
  };

  const isDeleteItem = typeof children === "string" && children.includes("Supprimer");
  const itemClassName = `relative flex cursor-default items-center gap-2 rounded px-2 py-1.5 text-sm outline-none select-none text-[var(--mairie-text)] ${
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
        data-slot="dropdown-menu-item"
        data-inset={inset}
        data-variant={variant}
        className={itemClassName}
        onClick={handleClick}
        {...props} {...componentMarker('DropdownMenuItem', props)}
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
      data-slot="dropdown-menu-separator"
      className={`-mx-1 my-1 h-px bg-[var(--mairie-surface-raised)] ${className}`}
      {...props} {...componentMarker('DropdownMenuSeparator', props)}
    />
  );
}

type DropdownMenuGroupProps = React.HTMLAttributes<HTMLDivElement>;

function DropdownMenuGroup({ children, ...props }: DropdownMenuGroupProps) {
  return (
    <div data-slot="dropdown-menu-group" {...props} {...componentMarker('DropdownMenuGroup', props)}>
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
  ...props
}: DropdownMenuCheckboxItemProps) {
  return (
    <div
      data-slot="dropdown-menu-checkbox-item"
      className={`relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none select-none ${
        disabled ? "pointer-events-none opacity-50" : "hover:bg-[var(--mairie-surface-raised)]"
      } ${className}`}
      onClick={onClick}
      {...props} {...componentMarker('DropdownMenuCheckboxItem', props)}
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
      <div data-slot="dropdown-menu-radio-group" {...props} {...componentMarker('DropdownMenuRadioGroup', props)}>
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
      data-slot="dropdown-menu-radio-item"
      className={`relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none select-none ${
        disabled ? "pointer-events-none opacity-50" : "hover:bg-[var(--mairie-surface-raised)]"
      } ${className}`}
      onClick={handleClick}
      {...props} {...componentMarker('DropdownMenuRadioItem', props)}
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
  ...props
}: DropdownMenuSubTriggerProps) {
  return (
    <div
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={`flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-none select-none ${
        disabled ? "pointer-events-none opacity-50" : "hover:bg-[var(--mairie-surface-raised)]"
      } ${inset ? "pl-8" : ""} ${className}`}
      {...props} {...componentMarker('DropdownMenuSubTrigger', props)}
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
