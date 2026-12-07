export { A as AccessibleShell, n as AccessibleShellProps, a as AppShell, b as AppShellProps, C as CurrentDate, o as CurrentDateProps, D as DesktopNavigation, F as Footer, p as FooterLegalLinks, q as FooterLink, r as FooterProps, G as GlobalSearchGroup, c as GlobalSearchItem, d as GlobalSearchKind, e as GlobalSearchModule, f as GlobalSearchResult, g as GlobalSearchResultHref, h as GlobalSearchSource, H as Header, s as HeaderProps, L as Logo, t as LogoProps, N as NavigationAnimation, P as PublicBackdrop, u as PublicBackdropProps, S as Sidebar, v as SidebarItem, w as SidebarProps, i as createBffSearchSource, j as defaultSidebarItems, x as formatCurrentDate, k as globalSearchHref, l as globalSearchModuleLabels, m as mairie360LogoSrc } from './logo-Do_fHMQn.cjs';
export { N as NotificationCenter, a as NotificationItem, b as NotificationSource } from './NotificationCenter-B7IuJwPJ.cjs';
import 'react';
import 'lucide-react';
import '@mairie360/lib-components/theme';

declare const SIDEBAR_COOKIE = "mairie360_sidebar";
/** A UI preference may use the configured parent domain, never an unrelated host. */
declare function validSidebarCookieDomain(value: string | undefined, hostname: string): string | undefined;
declare function configureSidebarCookieDomain(value: string | undefined): void;
declare function readSidebarPreference(cookie: string): boolean;
declare function sidebarPreferenceCookie(collapsed: boolean, hostname: string, protocol: string, domain?: string | undefined): string;

export { SIDEBAR_COOKIE, configureSidebarCookieDomain, readSidebarPreference, sidebarPreferenceCookie, validSidebarCookieDomain };
