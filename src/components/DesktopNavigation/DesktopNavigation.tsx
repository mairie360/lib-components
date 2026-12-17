"use client";

import { readNavigationPinned, saveNavigationPinned } from './navigation-pinned';
import { defaultSidebarItems, navigationCount, navigationLabel } from '../Sidebar';
import { Counter } from '../Counter';
import { mairie360LogoSrc } from '../../assets/logo';
import type { AppShellProps } from '../AppShell';
import { useEffect, useRef, useState, type FocusEvent } from 'react';
import { ChevronsRight } from 'lucide-react';
import { componentMarker } from '../component-marker';

type Props = Pick<AppShellProps, 'activeItem' | 'isAdmin' | 'onNavigate' | 'onPageChange' | 'sidebarProps'> & {
  hrefs: NonNullable<AppShellProps['hrefs']>;
  /** Called with `true` while the navigation rests collapsed and `false` while hover or keyboard focus expands it. */
  onCollapsedChange: (value: boolean) => void;
  inactive?: boolean;
};

/** MAIR-1377: the module colour of each destination's icon (3:1 on the band, RGAA 3.3); the others keep the text colour. */
const moduleColours: Record<string, string> = {
  dashboard: 'text-[var(--mairie-module-dashboard)]', projects: 'text-[var(--mairie-module-projects)]', calendar: 'text-[var(--mairie-module-calendar)]',
  messages: 'text-[var(--mairie-module-messaging)]', training: 'text-[var(--mairie-module-training)]',
};

function safeDestination(value: string | undefined) {
  const href = value?.trim();
  if (!href || href.startsWith('//') || href.includes('\\')) return undefined;
  if (/^https?:\/\//i.test(href)) {
    try { const url = new URL(href); return url.username || url.password ? undefined : href; } catch { return undefined; }
  }
  return /^[a-z][a-z\d+.-]*:/i.test(href) ? undefined : href;
}

/**
 * Desktop navigation of the shared shell (MAIR-548, Figma `DesktopNavigation`).
 * It rests collapsed at 72 px (logo and module icons) and opens to 248 px in 280 ms, labels
 * fading in with a delay (MAIR-1092), once the pointer moves over it (MAIR-1423) or while keyboard focus is inside it (a click
 * focuses a command without keeping the band open once the pointer leaves). The open band
 * overlays the module and keeps its resting footprint, so the module never moves (MAIR-1423).
 * Mobile navigation stays in AppShell.
 * MAIR-1377 (artifact « Front unique Mairie360 »): a « Déplier / Replier » button at the bottom keeps it open, beside the module instead of over it, on this browser,
 * each module icon takes its module colour, and the commune shows under « Commune » once open.
 */
export function DesktopNavigation({ activeItem = 'dashboard', isAdmin = false, hrefs, onNavigate, onPageChange, sidebarProps, onCollapsedChange, inactive = false }: Props) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [focused, setFocused] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const asideRef = useRef<HTMLElement>(null);
  // Focus that follows a pointer press is not keyboard focus: it must not keep the band expanded.
  const pointerPressed = useRef(false);
  const expanded = !inactive && (pinned || hovered || focused);
  const items = (sidebarProps?.items ?? defaultSidebarItems).filter(item => (!item.adminOnly || isAdmin) && (safeDestination(hrefs[item.id]) || onPageChange));

  // The server does not know the choice of this browser: it is read once mounted.
  useEffect(() => { setPinned(readNavigationPinned()); }, []);
  const togglePinned = () => { const next = !pinned; setPinned(next); saveNavigationPinned(next); };

  useEffect(() => { onCollapsedChange(!expanded); }, [expanded, onCollapsedChange]);
  useEffect(() => { setLogoFailed(false); }, [sidebarProps?.brandLogoSrc]);

  const navigate = (item: (typeof items)[number]) => {
    sidebarProps?.onItemSelect?.(item);
    const href = safeDestination(hrefs[item.id]);
    if (href) {
      if (/^https?:\/\//i.test(href)) window.location.assign(href);
      else if (onNavigate) onNavigate(href, item.id);
      else window.location.assign(href);
    } else onPageChange?.(item.id);
  };
  const leaveFocus = (event: FocusEvent<HTMLElement>) => {
    if (!asideRef.current?.contains(event.relatedTarget as Node | null)) setFocused(false);
  };
  const logo = sidebarProps?.brandLogoSrc === undefined ? mairie360LogoSrc : sidebarProps.brandLogoSrc;
  const brandLabel = sidebarProps?.brandLabel?.trim();

  return <aside {...componentMarker('DesktopNavigation')} ref={asideRef} className="app-desktop-navigation" aria-label="Navigation principale" data-expanded={expanded} data-pinned={(pinned && !inactive) || undefined} inert={inactive}
    // MAIR-1423: only a pointer that moves over the band opens it. Chrome also sends `mouseover` /
    // `mouseenter` (without any move) to a pointer that never moved, parked at 0,0, each time the
    // layout changes; that opened the band over the module and held it open, covering what a click
    // was about to reach.
    onPointerMove={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onPointerDownCapture={() => { pointerPressed.current = true; }} onMouseDownCapture={() => { pointerPressed.current = true; }}
    onKeyDownCapture={() => { pointerPressed.current = false; setFocused(true); }}
    onFocus={() => { setFocused(!pointerPressed.current); pointerPressed.current = false; }} onBlur={leaveFocus}>
    <div className="app-navigation-brand">
      {logo && !logoFailed
        ? <img className="app-navigation-logo" src={logo} alt={sidebarProps?.brandLogoAlt ?? 'Logo Mairie360'} onError={() => setLogoFailed(true)} />
        : <span className="app-navigation-initial">{sidebarProps?.brandInitial ?? 'M'}</span>}
      {brandLabel && <span className="app-navigation-commune">
        <span className="app-navigation-commune-caption">Commune</span>
        <span className="app-navigation-commune-name">{brandLabel}</span>
      </span>}
    </div>
    <nav aria-label="Menu principal">
      {items.map((item, index) => {
        const Icon = item.icon;
        // MAIR-1260: a rule separates the modules from Administration / Paramètres (artifact shell).
        const sectionStart = (item.id === 'admin' || item.id === 'settings') && index > 0 && items[index - 1].id !== 'admin';
        const count = navigationCount(item);
        return <button key={item.id} type="button" aria-label={navigationLabel(item)} aria-current={activeItem === item.id ? 'page' : undefined} data-admin={item.id === 'admin'} data-section-start={sectionStart || undefined} data-nav-anim={item.animation ?? item.id} onClick={() => navigate(item)}>
          <Icon aria-hidden="true" size={20} className={`mairie-nav-icon ${moduleColours[item.id] ?? 'text-[var(--mairie-text)]'}`} />
          <span className="app-navigation-label">{item.label}</span>
          {count !== undefined && <Counter value={count} className="app-navigation-badge" />}
        </button>;
      })}
    </nav>
    <button type="button" className="app-navigation-toggle" aria-expanded={expanded} aria-label={pinned ? 'Replier la navigation' : 'Déplier la navigation'} onClick={togglePinned}>
      <ChevronsRight aria-hidden="true" size={20} />
      <span className="app-navigation-label" aria-hidden="true">{pinned ? 'Replier' : 'Déplier'}</span>
    </button>
  </aside>;
}
