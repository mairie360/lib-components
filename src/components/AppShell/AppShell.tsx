import React from 'react';

import { Footer, type FooterProps } from '../Footer';
import { DesktopNavigation } from '../DesktopNavigation';
import { configureSidebarCookieDomain } from '../../utils/sidebar-preference';
import { Header, globalSearchHref, type GlobalSearchResultHref, type GlobalSearchSource, type HeaderProps } from '../Header';
import { Sidebar, defaultSidebarItems, type SidebarItem, type SidebarProps } from '../Sidebar';
import { NotificationCenter, type NotificationSource } from '../NotificationCenter';
import { joinClasses } from '../shared-classes';
import { componentMarker } from '../component-marker';
import { FocusAside } from './components/FocusAside';

export interface AppShellProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onNavigate' | 'content'> {
  /**
   * MAIR-1139: `default` is the application shell (navigation band, Header); `focus` is a focused task
   * without navigation band nor Header, built from the `bar`, `aside`, `content` and `footer` slots.
   * Both layouts are one React tree: switching `layout` never remounts the content, only the
   * chrome around it changes (Header and navigation are unmounted in `focus`), with a single `main`.
   */
  layout?: 'default' | 'focus';
  /** Focus layout: top bar (64 px). */
  bar?: React.ReactNode;
  /** Focus layout: optional table of contents column (300 px), folded behind « Sommaire » below 900 px. */
  aside?: React.ReactNode;
  /** Focus layout: name of the table of contents (« Sommaire » by default). */
  asideLabel?: string;
  /** Focus layout: main content; `children` when omitted. */
  content?: React.ReactNode;
  /** Focus layout: sticky action bar. */
  footer?: React.ReactNode;
  /**
   * MAIR-1092: the footer is no longer part of the page base; `true` renders it where `footerPlacement`
   * (or the collapsible shell) puts it. False by default.
   */
  showFooter?: boolean;
  /**
   * Opt into the shared municipal shell (MAIR-548): desktop navigation collapsed at rest and
   * expanded on hover or keyboard focus, one full-width footer and a full-bleed module area.
   */
  collapsibleSidebar?: boolean;
  /** Desktop navigation rendered after the shared skip link, replacing the built-in navigation when provided. */
  desktopNavigation?: React.ReactNode;
  /** Disable the shared skip link while a consumer-managed modal is open, without disabling main content. */
  skipLinkInactive?: boolean;
  /** @deprecated The desktop navigation no longer stores a collapse preference; kept for compatibility. */
  sidebarCookieDomain?: string;
  /**
   * Name of the commune, the single source of the header's « Mairie de » block and of the navigation's
   * « Commune » caption (MAIR-1377: the header no longer shows it unless `headerProps.showCommune` is true). Blank or omitted: neither shows a commune (no placeholder name).
   */
  commune?: string;
  activeItem?: string;
  isAdmin?: boolean;
  user?: HeaderProps['user'];
  onLogout?: () => void | Promise<unknown>;
  /**
   * MAIR-901: `scroll` (default) lets the page scroll inside the main area; `fill` gives a full-height
   * module (messaging, calendar, board): the main area fills the height without overflowing and only
   * the module's own panels scroll.
   */
  mainLayout?: 'scroll' | 'fill';
  /** Destinations supplied by the consuming frontend; the library reads no environment variables. Not used by the focus layout. */
  hrefs?: Record<string, string | undefined>;
  /** Optional client-side router for relative destinations; otherwise use a full-page navigation. */
  onNavigate?: (href: string, itemId: string) => void;
  /** Compatibility callback for pages that already navigate by item id. */
  onPageChange?: (itemId: string) => void;
  notificationsSource?: NotificationSource;
  /**
   * Global search of the header, usually `createBffSearchSource()`: the field shows on every page
   * and opens the result in its module, built from `hrefs` (`projects?project=7`, `calendar?date=…&event=4`).
   */
  searchSource?: GlobalSearchSource;
  /** Overrides the destination of a global search result (default: `globalSearchHref` with `hrefs`). */
  searchResultHref?: GlobalSearchResultHref;
  headerProps?: Omit<HeaderProps, 'user' | 'isAdmin' | 'setSidebarOpen' | 'menuButtonRef' | 'onPageChange' | 'onLogout' | 'profileHref'>;
  sidebarProps?: Omit<SidebarProps, 'activeItem' | 'isAdmin' | 'items' | 'onItemSelect' | 'footer'> & {
    items?: SidebarItem[];
    onItemSelect?: (item: SidebarItem) => void;
  };
  footerProps?: FooterProps;
  /** Sidebar placement matches the frontend prototype; content preserves the legacy horizontal layout. */
  footerPlacement?: 'sidebar' | 'content';
  children?: React.ReactNode;
}

const noDestinations: Record<string, string | undefined> = {};

const isAbsoluteWebUrl = (href: string) => /^https?:\/\//i.test(href);
const isSafeRelativeUrl = (href: string) =>
  !href.startsWith('//') && !href.includes('\\') && !/^[a-z][a-z\d+.-]*:/i.test(href);
const safeHref = (href: string | undefined) => {
  const value = href?.trim();
  return value && (isAbsoluteWebUrl(value) || isSafeRelativeUrl(value)) ? value : undefined;
};

export const AppShell = ({
  layout = 'default',
  bar,
  aside,
  asideLabel,
  content,
  footer,
  showFooter = false,
  collapsibleSidebar = false, sidebarCookieDomain,
  desktopNavigation,
  skipLinkInactive = false,
  commune,
  activeItem = 'dashboard',
  isAdmin = false,
  user,
  onLogout,
  mainLayout = 'scroll',
  hrefs = noDestinations,
  onNavigate,
  onPageChange,
  headerProps,
  notificationsSource,
  searchSource,
  searchResultHref,
  sidebarProps,
  footerProps,
  footerPlacement = 'sidebar',
  children,
  className = '',
  ...props
}: AppShellProps) => {
  const focus = layout === 'focus';
  const hasAside = aside !== undefined && aside !== null && aside !== false;
  const [asideOpen, setAsideOpen] = React.useState(false);
  const accountKey = JSON.stringify(user ?? {});
  const [notificationsOwner, setNotificationsOwner] = React.useState<string | null>(null);
  const [notificationReceipt, setNotificationReceipt] = React.useState<{ owner: string; count: number } | null>(null);
  const notificationsOpen = notificationsOwner === accountKey && !focus;
  const notificationCount = notificationReceipt?.owner === accountKey ? notificationReceipt.count : undefined;
  const receiveNotificationCount = React.useCallback((count: number) => setNotificationReceipt({ owner:accountKey,count }), [accountKey]);
  const [sidebarOpenRequested, setSidebarOpen] = React.useState(false);
  const sidebarOpen = sidebarOpenRequested && !focus;
  const [collapsed, setCollapsed] = React.useState(true);
  configureSidebarCookieDomain(sidebarCookieDomain);
  const effectiveFooterPlacement = collapsibleSidebar ? 'content' : footerPlacement;
  const mainId = React.useId();
  const mainRef = React.useRef<HTMLElement>(null);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  const drawerRef = React.useRef<HTMLDivElement>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  // The navigation drawer and the notification panel belong to the default chrome: entering `focus` closes them.
  React.useEffect(() => {
    if (!focus) return;
    setSidebarOpen(false);
    setNotificationsOwner(null);
  }, [focus]);

  React.useEffect(() => {
    if (!sidebarOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSidebarOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !drawerRef.current) return;

      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => element.tabIndex >= 0 && !element.closest('[aria-hidden="true"]'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!first || !last) {
        event.preventDefault();
        drawerRef.current.focus();
      } else if (!active || !focusable.includes(active) || (event.shiftKey && active === first) || (!event.shiftKey && active === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };

    const closeOnDesktop = () => {
      if (window.innerWidth >= (collapsibleSidebar ? 640 : 1024)) setSidebarOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', closeOnDesktop);
      if (menuButtonRef.current?.isConnected) menuButtonRef.current.focus();
    };
  }, [sidebarOpen, collapsibleSidebar]);

  // The width from which the navigation replaces the drawer depends on the sidebar: changing it may hide an open drawer.
  const drawerMode = React.useRef(collapsibleSidebar);
  React.useEffect(() => {
    if (drawerMode.current !== collapsibleSidebar) setSidebarOpen(false);
    drawerMode.current = collapsibleSidebar;
  }, [collapsibleSidebar]);

  // One header for every front: the logo always comes from the library (`brandLogoSrc` and its `brandLogoAlt` are ignored here) and the
  // commune from the shell's `commune` prop, falling back to the legacy `brandLabel` / `headerProps.commune`.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { items = defaultSidebarItems, onItemSelect, className: sidebarClassName, brandLogoSrc: _ignoredLogo, brandLogoAlt: _ignoredLogoAlt, ...brandSidebarProps } = sidebarProps ?? {};
  const communeName = (commune ?? sidebarProps?.brandLabel ?? (headerProps?.showCommune === false ? undefined : headerProps?.commune))?.trim() || undefined;
  const restSidebarProps = { ...brandSidebarProps, brandLabel: communeName };
  const shellSidebarProps = { ...restSidebarProps, items, onItemSelect };
  const canNavigate = (itemId: string) => {
    return Boolean(safeHref(hrefs[itemId]) || onPageChange);
  };
  const visibleItems = items.filter((item) => canNavigate(item.id));

  const navigate = (itemId: string) => {
    setSidebarOpen(false);
    const destinationId = itemId === 'profile' && !hrefs.profile ? 'settings' : itemId;
    const href = hrefs[destinationId]?.trim();
    if (href && isAbsoluteWebUrl(href)) {
      window.location.assign(href);
      return;
    }
    if (href && isSafeRelativeUrl(href)) {
      if (onNavigate) onNavigate(href, destinationId);
      else window.location.assign(href);
      return;
    }
    onPageChange?.(itemId);
  };

  const handleSidebarItemSelect = (item: SidebarItem) => {
    onItemSelect?.(item);
    navigate(item.id);
  };

  const profileHref = safeHref(hrefs.profile) || safeHref(hrefs.settings) || null;
  const headerCanNavigate = canNavigate('profile') || canNavigate('settings') || canNavigate('admin');
  const renderSidebar = () => (
    <Sidebar
      {...restSidebarProps}
      activeItem={activeItem}
      isAdmin={isAdmin}
      items={visibleItems}
      onItemSelect={handleSidebarItemSelect}
      footer={showFooter && effectiveFooterPlacement === 'sidebar' ? <Footer {...footerProps} variant="sidebar" /> : undefined}
      className={joinClasses('h-full', collapsibleSidebar ? 'app-published-sidebar' : undefined, sidebarClassName)}
    />
  );

  // One tree for both layouts: every conditional below keeps its slot (`false` placeholder) so that the
  // elements around `children` have the same type and position in `default` and in `focus`.
  const rootClassName = focus
    ? joinClasses('app-focus-shell font-sans text-[var(--mairie-text)]', hasAside ? 'app-focus-shell-with-aside' : undefined, className)
    : joinClasses('app-shell-veil h-screen overflow-hidden font-sans text-[var(--mairie-text)]', collapsibleSidebar ? 'app-shell-frame flex flex-col' : undefined, className);
  const mainClassName = focus
    ? 'app-focus-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--mairie-accent)]'
    : joinClasses('app-shell-main-area min-h-0 flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--mairie-accent)]', mainLayout === 'fill' ? undefined : 'overflow-auto', collapsibleSidebar ? 'app-shell-main' : mainLayout === 'fill' ? undefined : 'px-4 py-6 sm:px-6 lg:px-8 lg:py-8');
  const defaultFooter = !focus && showFooter && !collapsibleSidebar && effectiveFooterPlacement === 'content';

  return (
    <div {...props} {...componentMarker('AppShell', props)} data-layout={focus ? 'focus' : undefined} data-aside-open={focus && hasAside ? asideOpen : undefined} data-sidebar-collapsed={!focus && collapsibleSidebar ? collapsed : undefined} className={rootClassName}>
      <div inert={skipLinkInactive || sidebarOpen || notificationsOpen}>
        <a
          href={`#${mainId}`}
          onClick={() => mainRef.current?.focus()}
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[var(--mairie-surface)] focus:p-3 focus:font-semibold focus:text-[var(--mairie-accent)] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[var(--mairie-accent)]"
        >
          Aller au contenu
        </a>
      </div>
      {notificationsOpen && <NotificationCenter key={accountKey} source={notificationsSource} onClose={() => setNotificationsOwner(null)} onUnreadCount={receiveNotificationCount} />}
      <div className={focus ? 'app-focus-contents' : collapsibleSidebar ? 'app-shell-body flex min-h-0 flex-1' : 'flex h-screen'}>
        {!focus && (desktopNavigation !== undefined ? desktopNavigation : collapsibleSidebar && <DesktopNavigation activeItem={activeItem} isAdmin={isAdmin} hrefs={hrefs} onNavigate={onNavigate} onPageChange={onPageChange} sidebarProps={shellSidebarProps} inactive={skipLinkInactive || sidebarOpen || notificationsOpen} onCollapsedChange={setCollapsed} />)}
        {!focus && !collapsibleSidebar && <div className="hidden shrink-0 lg:block">{renderSidebar()}</div>}

        {sidebarOpen && (
          <div ref={drawerRef} tabIndex={-1} className={`fixed inset-0 z-50 ${collapsibleSidebar ? 'sm:hidden' : 'lg:hidden'}`} role="dialog" aria-modal="true" aria-label="Navigation mobile">
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full bg-[var(--mairie-overlay-background)]/35"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="app-shell-drawer relative h-full w-[260px] max-w-[82vw] shadow-2xl">
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Fermer la navigation"
                className="absolute right-3 top-3 z-10 rounded-md p-2 text-[var(--mairie-navigation-text)] hover:bg-[var(--mairie-navigation-hover-background)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--mairie-navigation-text)]"
                onClick={() => setSidebarOpen(false)}
              >
                ×
              </button>
              {renderSidebar()}
            </div>
          </div>
        )}

        <div className={focus ? 'app-focus-contents' : 'flex min-w-0 flex-1 flex-col'} inert={sidebarOpen || notificationsOpen}>
          {!focus && (
            <Header
              key={accountKey}
              {...headerProps}
              commune={communeName}
              showCommune={headerProps?.showCommune === true && Boolean(communeName)}
              notificationCount={notificationCount ?? headerProps?.notificationCount}
              onNotificationsClick={headerProps?.onNotificationsClick ?? (() => setNotificationsOwner(accountKey))}
              user={user}
              isAdmin={isAdmin}
              setSidebarOpen={setSidebarOpen}
              // The collapsible rail stays on screen from the tablet on; the plain sidebar needs a desktop.
              navigationFrom={collapsibleSidebar ? 'sm' : 'lg'}
              menuButtonRef={menuButtonRef}
              onPageChange={headerCanNavigate ? navigate : undefined}
              onLogout={onLogout}
              profileHref={profileHref}
              showProfile={canNavigate('profile') || canNavigate('settings')}
              showSettings={canNavigate('settings')}
              showAdministration={headerProps?.showAdministration === true && canNavigate('admin')}
              searchSource={searchSource ?? headerProps?.searchSource}
              searchResultHref={searchResultHref ?? headerProps?.searchResultHref ?? ((item, module) => (module === 'agents' && !isAdmin ? undefined : globalSearchHref(item, module, hrefs)))}
              onSearchNavigate={headerProps?.onSearchNavigate ?? (onNavigate ? (href) => (isAbsoluteWebUrl(href) ? window.location.assign(href) : onNavigate(href, 'search')) : undefined)}
            />
          )}
          {focus && bar !== undefined && <header className="app-focus-bar">{bar}</header>}
          {focus && hasAside && <FocusAside label={asideLabel ?? 'Sommaire'} open={asideOpen} onToggle={() => setAsideOpen((open) => !open)}>{aside}</FocusAside>}
          <main id={mainId} ref={mainRef} tabIndex={-1} data-layout={focus ? undefined : mainLayout} className={mainClassName}>
            {focus ? content ?? children : children}
          </main>
          {focus ? footer !== undefined && <div className="app-focus-footer">{footer}</div> : defaultFooter && <Footer {...footerProps} variant="horizontal" />}
        </div>
      </div>
      {!focus && showFooter && collapsibleSidebar && <div className="app-shell-footer shrink-0" inert={sidebarOpen || notificationsOpen}>
        <Footer {...footerProps} className={joinClasses('app-accessible-footer', footerProps?.className)} variant="horizontal" />
      </div>}
    </div>
  );
};
