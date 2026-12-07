import * as React from 'react';
import React__default from 'react';
import { LucideIcon } from 'lucide-react';
import { b as NotificationSource } from './NotificationCenter-B7IuJwPJ.cjs';
import { Size } from '@mairie360/lib-components/theme';

type FooterLink = {
    label: string;
    href?: string;
    onClick?: () => void;
};
/** Addresses of the legal notice and of the privacy policy of the instance (MAIR-292). */
type FooterLegalLinks = {
    legalNotice: string;
    privacyPolicy: string;
};
interface FooterProps {
    /** Product or application name */
    productName?: string;
    /** Copyright year */
    year?: number;
    /** Product version displayed in the footer */
    version?: string;
    /** Links displayed on the right side */
    links?: FooterLink[];
    /**
     * Legal notice and privacy policy links (GDPR, MAIR-292), shown after `links` on every page.
     * The fronts pass the addresses of the login front's pages (`<LOGIN_FRONT_URL>/mentions-legales`
     * and `/confidentialite`).
     */
    legalLinks?: FooterLegalLinks;
    /** Compact application information on the dark sidebar, or the standalone horizontal footer. */
    variant?: 'horizontal' | 'sidebar';
    /** Additional CSS classes for the footer container */
    className?: string;
}
declare const Footer: ({ productName, year, version, links, legalLinks, variant, className, }: FooterProps) => React__default.JSX.Element;

/**
 * Global search of the header: the result shape served by every BFF's `GET /search`, the default
 * source calling it on the front's own origin, and the links built from the shell destinations.
 */
type GlobalSearchModule = 'agents' | 'projects' | 'calendar' | 'messages' | 'elearning';
type GlobalSearchKind = 'agent' | 'project' | 'task' | 'event' | 'conversation' | 'message' | 'course';
interface GlobalSearchItem {
    kind: GlobalSearchKind;
    id: number;
    title: string;
    excerpt?: string | null;
    parent_id?: number | null;
    updated_at?: string | null;
}
interface GlobalSearchGroup {
    module: GlobalSearchModule;
    items: GlobalSearchItem[];
}
/** Answer of a BFF `GET /search`: results grouped by module, and the modules that could not answer. */
interface GlobalSearchResult {
    groups: GlobalSearchGroup[];
    unavailable: GlobalSearchModule[];
}
/** Supplied by the front: searches `query` and rejects when the search itself failed. `signal` aborts a stale call. */
type GlobalSearchSource = (query: string, signal: AbortSignal) => Promise<GlobalSearchResult>;
/** Builds the destination of a result, or `undefined` when it has none (the result is shown without a link). */
type GlobalSearchResultHref = (item: GlobalSearchItem, module: GlobalSearchModule) => string | undefined;
declare const globalSearchModuleLabels: Record<GlobalSearchModule, string>;
interface BffSearchSourceOptions {
    /** Same-origin path of the BFF route, proxied by the front (default `/search`). */
    path?: string;
    /** Most results per module, 1 to 20 (BFF default when omitted). */
    limit?: number;
    fetch?: typeof fetch;
}
/** Source calling the front's same-origin `GET /search`, which its proxy forwards to its BFF with the session. */
declare function createBffSearchSource({ path, limit, fetch: fetchImpl }?: BffSearchSourceOptions): GlobalSearchSource;
/**
 * Default link of a result: the module's shell destination (`hrefs`) with the target in its query,
 * e.g. `projects?project=7&task=9` or `calendar?date=2026-12-03&event=4`. `undefined` when the
 * shell has no safe destination for the module (Administration hidden from an agent).
 */
declare function globalSearchHref(item: GlobalSearchItem, module: GlobalSearchModule, hrefs: Record<string, string | undefined>): string | undefined;

type User = {
    name?: string;
    first_name?: string;
    last_name?: string;
    avatar?: string;
    avatarUrl?: string;
    email?: string;
    role?: string;
    service?: string;
};
interface HeaderProps {
    /** Current user information, if logged in */
    user?: User;
    /** Callback to toggle the sidebar */
    setSidebarOpen?: (open: boolean) => void;
    /** Ref to the button that opens the mobile navigation. */
    menuButtonRef?: React__default.Ref<HTMLButtonElement>;
    /** Function to handle page navigation from header */
    onPageChange?: (page: string) => void;
    /** URL of the user profile page. Used when no client-side page handler is provided. */
    profileHref?: string | null;
    /** Callback function to handle user logout; a returned promise keeps « Se déconnecter » loading. */
    onLogout?: () => void | Promise<unknown>;
    /**
     * MAIR-834: « Déconnexion » first opens a confirmation (default true); `false` calls `onLogout` at once.
     */
    confirmLogout?: boolean;
    /** Indicates if the logged-in user is an administrator */
    isAdmin?: boolean;
    /** Called when the search form is submitted (Entrée). */
    onSearch?: (query: string) => void;
    /** MAIR-835: called on every keystroke and with '' when the search is cleared (✕ or Échap). */
    onSearchChange?: (query: string) => void;
    /** Controlled search value (with `onSearchChange`). */
    searchValue?: string;
    /** Accessible name of the search field (default « Rechercher »). */
    searchLabel?: string;
    searchPlaceholder?: string;
    /**
     * Global search: the field shows on every front and lists the results of every module, grouped by
     * module (`createBffSearchSource()` calls the front's `/search`). `onSearch` then stays available as
     * the first option « Rechercher « q » dans <searchScopeLabel> ».
     */
    searchSource?: GlobalSearchSource;
    /** Name of the module `onSearch` searches, shown in that first option (« Calendrier »). */
    searchScopeLabel?: string;
    /** Destination of a global search result (`globalSearchHref` with the shell `hrefs` in `AppShell`). */
    searchResultHref?: GlobalSearchResultHref;
    /** Opens a global search result (full-page navigation by default). */
    onSearchNavigate?: (href: string) => void;
    onNotificationsClick?: () => void;
    notificationCount?: number;
    showProfile?: boolean;
    showSettings?: boolean;
    showAdministration?: boolean;
    /** MAIR-1109: shows the commune block (« Mairie de » + name) left of the search; true by default. */
    showCommune?: boolean;
    /** Commune name, supplied by the application (tenant or commune configuration). Blank or omitted: no commune block. */
    commune?: string;
    /** Shows the date at the start of the right zone (from `md`); true by default. */
    showDate?: boolean;
    /** Date text to show; today's date in the instance time zone (`CurrentDate`) when omitted. */
    date?: string;
}
declare const Header: ({ user, setSidebarOpen, menuButtonRef, onPageChange, profileHref, onLogout, confirmLogout, isAdmin, onSearch, onSearchChange, searchValue, searchLabel, searchPlaceholder, searchSource, searchScopeLabel, searchResultHref, onSearchNavigate, onNotificationsClick, notificationCount, showProfile, showSettings, showAdministration, showCommune, commune, showDate, date, }: HeaderProps) => React__default.JSX.Element;

/**
 * Hover animation of a navigation icon (MAIR-1093, 400 ms, `--mairie-ease-spring`, none under
 * prefers-reduced-motion): tiles cascade, briefcase rummage, page turn, talking bubble, cap toss,
 * shield straightening, gear spin. Keyed by the `data-nav-anim` attribute of the entry.
 */
type NavigationAnimation = 'dashboard' | 'projects' | 'calendar' | 'messages' | 'training' | 'admin' | 'settings' | 'none';
type SidebarItem = {
    id: string;
    label: string;
    icon: LucideIcon;
    adminOnly?: boolean;
    /** Items to handle, shown with `Counter` (0–9, « 9+ » above). */
    count?: number;
    /** @deprecated Use `count`; a numeric badge is shown with `Counter`, any other text is ignored. */
    badge?: string;
    /** Icon animation on hover or keyboard focus; defaults to the item id (the default destinations have one each). */
    animation?: NavigationAnimation;
};
interface SidebarProps {
    /** Currently selected navigation item id */
    activeItem?: string;
    /** Indicates if the logged-in user is an administrator */
    isAdmin?: boolean;
    /** Navigation items to display. Admin-only items are filtered automatically. */
    items?: SidebarItem[];
    /** Callback called when a navigation item is selected */
    onItemSelect?: (item: SidebarItem) => void;
    /**
     * Commune name, shown under « Commune de » next to the logo. Without it the legacy « Mairie360 » label is shown.
     * Inside `AppShell` / `AccessibleShell`, pass the shell's `commune` instead: it feeds the header and the navigation.
     */
    brandLabel?: string;
    /**
     * Sidebar logo source. Defaults to the bundled Mairie360 logo. Set to null to use the brand initial fallback.
     * @deprecated Ignored inside `AppShell` / `AccessibleShell`, which always show the bundled logo so every front looks the same.
     */
    brandLogoSrc?: string | null;
    /** Sidebar logo alternative text */
    brandLogoAlt?: string;
    /** Sidebar brand initial */
    brandInitial?: string;
    /** Application information placed below the independently scrollable navigation. */
    footer?: React__default.ReactNode;
    /** Additional CSS classes for the sidebar container */
    className?: string;
}
declare const defaultSidebarItems: SidebarItem[];
declare const Sidebar: ({ activeItem, isAdmin, items, onItemSelect, brandLabel, brandLogoSrc, brandLogoAlt, brandInitial, footer, className, }: SidebarProps) => React__default.JSX.Element;

interface AppShellProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'onNavigate' | 'content'> {
    /**
     * MAIR-1139: `default` is the application shell (navigation band, Header); `focus` is a focused task
     * without navigation band nor Header, built from the `bar`, `aside`, `content` and `footer` slots.
     * Both layouts are one React tree: switching `layout` never remounts the content, only the
     * chrome around it changes (Header and navigation are unmounted in `focus`), with a single `main`.
     */
    layout?: 'default' | 'focus';
    /** Focus layout: top bar (64 px). */
    bar?: React__default.ReactNode;
    /** Focus layout: optional table of contents column (300 px), folded behind « Sommaire » below 900 px. */
    aside?: React__default.ReactNode;
    /** Focus layout: name of the table of contents (« Sommaire » by default). */
    asideLabel?: string;
    /** Focus layout: main content; `children` when omitted. */
    content?: React__default.ReactNode;
    /** Focus layout: sticky action bar. */
    footer?: React__default.ReactNode;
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
    desktopNavigation?: React__default.ReactNode;
    /** Disable the shared skip link while a consumer-managed modal is open, without disabling main content. */
    skipLinkInactive?: boolean;
    /** @deprecated The desktop navigation no longer stores a collapse preference; kept for compatibility. */
    sidebarCookieDomain?: string;
    /**
     * Name of the commune, the single source of the header's « Mairie de » block and of the navigation's
     * « Commune de » caption. Blank or omitted: neither shows a commune (no placeholder name).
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
    children?: React__default.ReactNode;
}
declare const AppShell: ({ layout, bar, aside, asideLabel, content, footer, showFooter, collapsibleSidebar, sidebarCookieDomain, desktopNavigation, skipLinkInactive, commune, activeItem, isAdmin, user, onLogout, mainLayout, hrefs, onNavigate, onPageChange, headerProps, notificationsSource, searchSource, searchResultHref, sidebarProps, footerProps, footerPlacement, children, className, ...props }: AppShellProps) => React__default.JSX.Element;

type AccessibleShellProps = Omit<AppShellProps, 'collapsibleSidebar' | 'desktopNavigation' | 'skipLinkInactive' | 'isAdmin' | 'footerPlacement'> & {
    /**
     * MAIR-1103: `ribbons` lays `PublicBackdrop` behind the content area. The shell cannot tell a public
     * page from a signed-in one (it always renders the navigation of the instance), so the default is
     * `none`: a public page asks for the ribbons explicitly.
     */
    backdrop?: 'ribbons' | 'none';
};
/**
 * The shared application shell as every front consumes it: the collapsible
 * desktop navigation, the administration entry driven by the trusted instance
 * role, the content footer, and a shell kept inert (skip link included) while a
 * dialog or alert dialog opened inside the frame owns the focus.
 */
declare const AccessibleShell: ({ children, footerProps, sidebarProps, backdrop, className, ...props }: AccessibleShellProps) => React__default.JSX.Element;

interface CurrentDateProps extends Omit<React__default.HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** Instant to display; the current date when omitted. */
    date?: Date;
}
/** Today's date in French, in the instance time zone, as the page title rows display it ("Mardi 20 octobre 2026"). */
declare function formatCurrentDate(date?: Date, timeZone?: string): string;
/** Rendered empty on the server and filled on the client, so the label always uses the browser's current instant. */
declare const CurrentDate: ({ date, className, ...props }: CurrentDateProps) => React__default.JSX.Element;

type Props = Pick<AppShellProps, 'activeItem' | 'isAdmin' | 'onNavigate' | 'onPageChange' | 'sidebarProps'> & {
    hrefs: NonNullable<AppShellProps['hrefs']>;
    /** Called with `true` while the navigation rests collapsed and `false` while hover or keyboard focus expands it. */
    onCollapsedChange: (value: boolean) => void;
    inactive?: boolean;
};
/**
 * Desktop navigation of the shared shell (MAIR-548, Figma `DesktopNavigation`).
 * It rests collapsed at 72 px (logo and module icons) and opens to 248 px in 280 ms, labels
 * fading in with a delay (MAIR-1092), while the pointer is over it or keyboard focus is inside it (a click
 * focuses a command without keeping the band open once the pointer leaves), pushing
 * the module aside rather than covering it. Mobile navigation stays in AppShell.
 */
declare function DesktopNavigation({ activeItem, isAdmin, hrefs, onNavigate, onPageChange, sidebarProps, onCollapsedChange, inactive }: Props): React.JSX.Element;

interface LogoProps extends Omit<React__default.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height' | 'alt'> {
    /** Height on the logo scale (16 / 24 / 32 / 48 / 64 px): `l` in the sidebar, `xl` on the login page, `m` in compact bars. */
    size?: Size;
    /** Accessible name; "Mairie 360" by default, empty string for a decorative repeat. */
    alt?: string;
    /** Overrides the bundled asset (a front may serve its own `/mairie360-logo.png`). */
    src?: string;
}
/** The Mairie 360 logo at one of the five charte heights (MAIR-608, Figma `Base/Logo`). */
declare const Logo: ({ size, alt, src, className, style, ...props }: LogoProps) => React__default.JSX.Element;

interface PublicBackdropProps extends Omit<React__default.SVGAttributes<SVGSVGElement>, 'children'> {
    /** Lets the ribbons wave (default true); the drawing stays still under prefers-reduced-motion anyway. */
    animated?: boolean;
}
/**
 * Backdrop of the public pages (MAIR-1103, Figma Login « Rubans fluides »): four flat ribbons crossing
 * the page diagonally and waving slowly (one cycle of 22 to 33 s per ribbon, alternate directions; geometry of the Login artifact, MAIR-1260).
 * Decorative: fixed behind the content, hidden from assistive technologies, never catches the pointer.
 * The waves pause while the tab is hidden and are not drawn at all under prefers-reduced-motion, nor
 * before hydration, so the server renders the still image.
 */
declare function PublicBackdrop({ animated, className, style, ...props }: PublicBackdropProps): React__default.JSX.Element;

declare const mairie360LogoSrc: string;

export { AccessibleShell as A, CurrentDate as C, DesktopNavigation as D, Footer as F, type GlobalSearchGroup as G, Header as H, Logo as L, type NavigationAnimation as N, PublicBackdrop as P, Sidebar as S, AppShell as a, type AppShellProps as b, type GlobalSearchItem as c, type GlobalSearchKind as d, type GlobalSearchModule as e, type GlobalSearchResult as f, type GlobalSearchResultHref as g, type GlobalSearchSource as h, createBffSearchSource as i, defaultSidebarItems as j, globalSearchHref as k, globalSearchModuleLabels as l, mairie360LogoSrc as m, type AccessibleShellProps as n, type CurrentDateProps as o, type FooterLegalLinks as p, type FooterLink as q, type FooterProps as r, type HeaderProps as s, type LogoProps as t, type PublicBackdropProps as u, type SidebarItem as v, type SidebarProps as w, formatCurrentDate as x };
