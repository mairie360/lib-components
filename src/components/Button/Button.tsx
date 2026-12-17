'use client';

import React from 'react';
import type { LucideIcon } from 'lucide-react';

import type { Size, Tone } from '@mairie360/lib-components/theme';
import { Icon } from '../Icon';
import { componentMarker } from '../component-marker';
import { buttonIconSize, controlHeightClass, controlSquareClass, iconBoxClass, textSizeClass } from '../scale-classes';

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'link';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Text of the button; `children` may replace it for rich content. */
  label?: string;
  children?: React.ReactNode;
  /** solid = main action, outline = secondary action, ghost = discreet action, link = looks like a link. */
  variant?: ButtonVariant;
  /** Semantic colour; the normalised presets (CreateButton, DeleteButton…) pick it for you. */
  tone?: Tone;
  /** Height, padding and text follow the shared scale (xs 24 px … xl 56 px); the icon is 16 px from s to l. */
  size?: Size;
  /** Shows a spinner, sets aria-busy and disables the button while an action is pending. */
  loading?: boolean;
  /** Leading (default) or trailing lucide icon. */
  icon?: LucideIcon;
  iconPosition?: 'start' | 'end';
  fullWidth?: boolean;
  /**
   * MAIR-842: navigation target. With `href` (and not disabled nor loading) the button renders a
   * real `<a>` with the same look: new tab, address on hover, link role for screen readers.
   */
  href?: string;
  target?: React.AnchorHTMLAttributes<HTMLAnchorElement>['target'];
  rel?: string;
  download?: React.AnchorHTMLAttributes<HTMLAnchorElement>['download'];
}

/** Horizontal padding per size, in px (Figma Base/Button). */
const paddingX: Record<Size, number> = { xs: 8, s: 12, m: 16, l: 20, xl: 24 };

const solid: Record<Tone, string> = {
  primary: 'bg-[var(--mairie-action-background)] text-[var(--mairie-on-action)] hover:bg-[var(--mairie-action-hover-background)]',
  secondary: 'bg-[var(--mairie-secondary-action-background)] text-[var(--mairie-on-secondary)] hover:bg-[var(--mairie-secondary-action-hover-background)]',
  neutral: 'bg-[var(--mairie-surface-raised)] text-[var(--mairie-text)] hover:bg-[var(--mairie-border)]',
  success: 'bg-[var(--mairie-success-action-background)] text-[var(--mairie-on-secondary)] hover:bg-[var(--mairie-success-action-hover-background)]',
  warning: 'bg-[var(--mairie-warning-surface)] text-[var(--mairie-warning-text)] hover:brightness-95',
  danger: 'bg-[var(--mairie-danger)] text-[var(--mairie-on-danger)] hover:bg-[var(--mairie-danger-hover)]',
  info: 'bg-[var(--mairie-info-surface)] text-[var(--mairie-info-text)] hover:brightness-95',
};
/** Text colour of the outline, ghost and link variants. */
const inkClass: Record<Tone, string> = {
  primary: 'text-[var(--mairie-accent)]',
  secondary: 'text-[var(--mairie-secondary)]',
  neutral: 'text-[var(--mairie-text)]',
  success: 'text-[var(--mairie-success-text)]',
  warning: 'text-[var(--mairie-warning-text)]',
  danger: 'text-[var(--mairie-error-text)]',
  info: 'text-[var(--mairie-info-text)]',
};
/** Hover surface of the outline and ghost variants. */
const hoverSurfaceClass: Record<Tone, string> = {
  primary: 'hover:bg-[var(--mairie-accent-surface)]',
  secondary: 'hover:bg-[var(--mairie-secondary-surface)]',
  neutral: 'hover:bg-[var(--mairie-surface-raised)]',
  success: 'hover:bg-[var(--mairie-success-surface)]',
  warning: 'hover:bg-[var(--mairie-warning-surface)]',
  danger: 'hover:bg-[var(--mairie-danger-surface)]',
  info: 'hover:bg-[var(--mairie-info-surface)]',
};
const outlineBorderClass: Record<Tone, string> = {
  primary: 'border-[var(--mairie-accent)]',
  secondary: 'border-[var(--mairie-secondary)]',
  neutral: 'border-[var(--mairie-control-border)]',
  success: 'border-[var(--mairie-success-text)]',
  warning: 'border-[var(--mairie-warning-text)]',
  danger: 'border-[var(--mairie-error-text)]',
  info: 'border-[var(--mairie-info-text)]',
};

/**
 * Classes of one variant × tone; shared with IconButton and LinkButton. `style` stays
 * in the result for existing callers but is always empty: the look is carried by the
 * classes only (no inline style attribute, see the Content-Security-Policy).
 */
export function buttonAppearance(variant: ButtonVariant, tone: Tone): { className: string; style: React.CSSProperties } {
  const empty: React.CSSProperties = {};
  if (variant === 'solid') return { className: solid[tone], style: empty };
  if (variant === 'outline') return { className: `border bg-[var(--mairie-surface)] ${inkClass[tone]} ${outlineBorderClass[tone]} ${hoverSurfaceClass[tone]}`, style: empty };
  if (variant === 'ghost') return { className: `bg-transparent ${inkClass[tone]} ${hoverSurfaceClass[tone]}`, style: empty };
  return { className: `bg-transparent underline underline-offset-4 hover:no-underline ${inkClass[tone]}`, style: empty };
}

/** Horizontal padding per size (Figma Base/Button: 8, 12, 16, 20, 24 px). */
const paddingXClass: Record<Size, string> = { xs: 'px-2', s: 'px-3', m: 'px-4', l: 'px-5', xl: 'px-6' };

/** Size classes shared by every button-like control: height, padding, text, radius and gap of the scale. */
export function buttonSizeClass(size: Size, square = false): string {
  return [
    controlHeightClass[size],
    square ? `${controlSquareClass[size]} px-0` : paddingXClass[size],
    textSizeClass[size],
    'rounded-[var(--mairie-radius-m)]',
    size === 'xs' ? 'gap-[var(--mairie-space-xs)]' : 'gap-[var(--mairie-space-s)]',
  ].join(' ');
}

/**
 * Inline size tokens of a button-like control.
 * @deprecated Use `buttonSizeClass`: an inline style attribute is refused by the Content-Security-Policy.
 */
export function buttonSizing(size: Size, square = false): React.CSSProperties {
  return {
    height: `var(--mairie-control-${size})`,
    minWidth: square ? `var(--mairie-control-${size})` : undefined,
    paddingInline: square ? 0 : `${paddingX[size]}px`,
    fontSize: `var(--mairie-text-${size})`,
    borderRadius: 'var(--mairie-radius-m)',
    gap: `var(--mairie-space-${size === 'xs' ? 'xs' : 's'})`,
  };
}

/** MAIR-1377: labels at weight 550, as in the artifact (`.btn`, `.linkbtn`). */
export const buttonBaseClass = 'inline-flex shrink-0 items-center justify-center font-[550] leading-none transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)] disabled:cursor-not-allowed disabled:opacity-50';

/** Spinner of the given icon size; decorative, the button itself carries aria-busy. */
export const ButtonSpinner = ({ size }: { size: Size }) => (
  <span aria-hidden="true" className={`inline-block animate-spin rounded-full border-2 border-current border-t-transparent ${iconBoxClass[size]}`} />
);

/**
 * The one button of the fronts (MAIR-608, Figma `Base/Button/*`). Prefer the
 * normalised presets (`CreateButton`, `SaveButton`, `DeleteButton`…) and fall
 * back to this base for a new case.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { label, children, variant = 'solid', tone = 'primary', size = 'm', loading = false, icon, iconPosition = 'start', fullWidth = false, className = '', type = 'button', disabled, href, target, rel, download, ...props },
  ref,
) {
  const appearance = buttonAppearance(variant, tone);
  const glyph = loading ? <ButtonSpinner size={buttonIconSize[size]} /> : icon ? <Icon icon={icon} size={buttonIconSize[size]} /> : null;
  if (href && !disabled && !loading) {
    // The ref then points at the anchor; the button-only attributes (type, form…) do not apply.
    const anchorProps: Record<string, unknown> = { ...props };
    for (const key of ['form', 'formAction', 'formMethod', 'formNoValidate', 'formTarget', 'formEncType', 'name', 'value']) delete anchorProps[key];
    return (
      <a
        {...(anchorProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        {...componentMarker('Button', props)}
        ref={ref as unknown as React.Ref<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        download={download}
        data-variant={variant}
        data-tone={tone}
        data-size={size}
        className={`${buttonBaseClass} ${variant === 'link' ? '' : 'no-underline'} ${buttonSizeClass(size)} ${appearance.className} ${fullWidth ? 'w-full' : ''} ${variant === 'link' ? '!px-0' : ''} ${className}`.replace(/\s+/g, ' ').trim()}
      >
        {iconPosition === 'start' ? glyph : null}
        {children ?? label}
        {iconPosition === 'end' ? glyph : null}
      </a>
    );
  }
  return (
    <button
      {...props}
      {...componentMarker('Button', props)}
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || props['aria-busy'] || undefined}
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      className={`${buttonBaseClass} ${buttonSizeClass(size)} ${appearance.className} ${fullWidth ? 'w-full' : ''} ${variant === 'link' ? '!px-0' : ''} ${className}`.replace(/\s+/g, ' ').trim()}
    >
      {iconPosition === 'start' ? glyph : null}
      {children ?? label}
      {iconPosition === 'end' ? glyph : null}
    </button>
  );
});
