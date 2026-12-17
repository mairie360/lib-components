'use client';

import React from 'react';
import type { LucideIcon } from 'lucide-react';

import type { Size, Tone } from '@mairie360/lib-components/theme';
import { buttonAppearance, buttonBaseClass, buttonSizeClass } from '../Button';
import { Icon } from '../Icon';
import { componentMarker } from '../component-marker';
import { buttonIconSize } from '../scale-classes';

export interface LinkButtonProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  /** Renders an anchor when given, a button otherwise (same look). */
  href?: string;
  label?: string;
  children?: React.ReactNode;
  tone?: Tone;
  size?: Size;
  /** Leading icon (Content = TextIcon) or the only content when `iconOnly` (Content = Icon, label becomes the accessible name). */
  icon?: LucideIcon;
  iconOnly?: boolean;
  /** Clickable image with its caption (Content = Image). */
  image?: { src: string; alt: string };
  onClick?: React.MouseEventHandler<HTMLElement>;
  disabled?: boolean;
}

/** Height of the illustration: twice the control height of the size. */
const imageHeightClass: Record<Size, string> = {
  xs: 'h-[calc(var(--mairie-control-xs)_*_2)]',
  s: 'h-[calc(var(--mairie-control-s)_*_2)]',
  m: 'h-[calc(var(--mairie-control-m)_*_2)]',
  l: 'h-[calc(var(--mairie-control-l)_*_2)]',
  xl: 'h-[calc(var(--mairie-control-xl)_*_2)]',
};

/** An action that looks like a link (MAIR-608, Figma `Base/Button/Link`): text, icon + text, icon only or image. */
export const LinkButton = React.forwardRef<HTMLAnchorElement | HTMLButtonElement, LinkButtonProps>(function LinkButton(
  { href, label, children, tone = 'primary', size = 'm', icon, iconOnly = false, image, className = '', disabled, onClick, ...props },
  ref,
) {
  const content = children ?? label;
  const appearance = buttonAppearance('link', tone);
  const body = image ? (
    <span className="inline-flex flex-col items-center gap-[var(--mairie-space-xs)]">
      {/* eslint-disable-next-line @next/next/no-img-element -- consumer-provided illustration */}
      <img src={image.src} alt={image.alt} className={`rounded-[var(--mairie-radius-m)] border border-[var(--mairie-border)] object-cover ${imageHeightClass[size]}`} />
      {content ? <span className="underline underline-offset-4">{content}</span> : null}
    </span>
  ) : (
    <>
      {icon ? <Icon icon={icon} size={iconOnly ? size : buttonIconSize[size]} /> : null}
      {iconOnly ? null : content}
    </>
  );
  const shared = {
    'data-tone': tone,
    'data-size': size,
    'data-content': image ? 'image' : iconOnly ? 'icon' : icon ? 'text-icon' : 'text',
    'aria-label': iconOnly ? label : undefined,
    // MAIR-1377: a link sits in the text flow like the artifact's `.linkbtn`: its height is its line, not a control's.
    className: `${buttonBaseClass} ${buttonSizeClass(size)} ${appearance.className} ${image ? 'no-underline' : ''} !h-auto !px-0 ${className}`.replace(/\s+/g, ' ').trim(),
  };
  if (href && !disabled) {
    return <a {...props} {...shared} {...componentMarker('LinkButton', props)} ref={ref as React.Ref<HTMLAnchorElement>} href={href} onClick={onClick}>{body}</a>;
  }
  return (
    <button {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} {...shared} {...componentMarker('LinkButton', props)} ref={ref as React.Ref<HTMLButtonElement>} type="button" disabled={disabled} onClick={onClick}>
      {body}
    </button>
  );
});
