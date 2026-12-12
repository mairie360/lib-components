import React from 'react';
import { componentMarker } from '../component-marker';

export type FooterLink = {
  label: string;
  href?: string;
  onClick?: () => void;
};

/** Addresses of the legal notice and of the privacy policy of the instance (MAIR-292). */
export type FooterLegalLinks = {
  legalNotice: string;
  privacyPolicy: string;
};

/** Compliance status of the instance with the RGAA (art. 47 of law 2005-102). */
export type AccessibilityStatus = 'full' | 'partial' | 'none';

/** Wording of each status, as the statement and the footer mention must show it. */
export const ACCESSIBILITY_STATUS_LABELS: Record<AccessibilityStatus, string> = {
  full: 'totalement conforme',
  partial: 'partiellement conforme',
  none: 'non conforme',
};

/** Accessibility mention of the instance: its status and the address of its accessibility statement. */
export type FooterAccessibility = {
  status: AccessibilityStatus;
  statement: string;
};

export interface FooterProps {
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
  /**
   * Accessibility mention « Accessibilité : <status> », linking to the accessibility statement. Shown
   * right after the legal notice (or after `links` without `legalLinks`), on every page of the front.
   */
  accessibility?: FooterAccessibility;
  /** Compact application information on the dark sidebar, or the standalone horizontal footer. */
  variant?: 'horizontal' | 'sidebar';
  /** Additional CSS classes for the footer container */
  className?: string;
}

export const Footer = ({
  productName = 'Mairie360',
  year = new Date().getFullYear(),
  version,
  links = [],
  legalLinks,
  accessibility,
  variant = 'horizontal',
  className = '',
}: FooterProps) => {
  const accessibilityLink: FooterLink[] = accessibility
    ? [{ label: `Accessibilité : ${ACCESSIBILITY_STATUS_LABELS[accessibility.status]}`, href: accessibility.statement }]
    : [];
  const actionableLinks = [
    ...links,
    ...(legalLinks
      ? [
          { label: 'Mentions légales', href: legalLinks.legalNotice },
          ...accessibilityLink,
          { label: 'Politique de confidentialité', href: legalLinks.privacyPolicy },
        ]
      : accessibilityLink),
  ].filter((link) => Boolean(link.href || link.onClick));
  const isSidebar = variant === 'sidebar';
  const FooterContainer = isSidebar ? 'div' : 'footer';
  const renderLink = (link: FooterLink) => {
    const className = isSidebar
      ? 'rounded-sm text-xs font-medium text-[var(--mairie-navigation-text)] transition-colors hover:text-[var(--mairie-navigation-active-text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-navigation-text)]'
      : 'text-sm font-medium text-[var(--mairie-muted)] transition-colors hover:text-[var(--mairie-text)] hover:underline hover:underline-offset-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-text)] rounded-sm';

    if (link.href) {
      return (
        <a href={link.href} className={className}>
          {link.label}
        </a>
      );
    }

    return (
      <button type="button" className={className} onClick={link.onClick}>
        {link.label}
      </button>
    );
  };

  return (
    <FooterContainer
      {...componentMarker('Footer')}
      role={isSidebar ? undefined : 'contentinfo'}
      className={`${isSidebar
        ? 'flex w-full flex-col items-center gap-3 border-t border-[var(--mairie-navigation-border)] bg-transparent px-4 py-5 text-[var(--mairie-navigation-text)]'
        : 'flex min-h-16 w-full flex-col gap-3 border-t border-[var(--mairie-shell-bar-border)] bg-[var(--mairie-shell-bar-background)] px-6 py-4 text-[var(--mairie-muted)] sm:flex-row sm:items-center sm:justify-between sm:gap-6'} ${className}`}
    >
      <div className={isSidebar ? 'flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-xs' : 'flex flex-wrap items-center gap-x-4 gap-y-2 text-sm'}>
        <span>{`© ${year} ${productName}`}</span>
        {version && (
          <>
            <span className={isSidebar ? 'text-[var(--mairie-navigation-text)]' : 'text-[var(--mairie-muted)]'} aria-hidden="true">•</span>
            <span>{`Version ${version}`}</span>
          </>
        )}
      </div>

      {actionableLinks.length > 0 && <nav aria-label="Liens du pied de page" className={`flex flex-wrap items-center gap-y-2 ${isSidebar ? 'justify-center gap-x-2' : 'gap-x-4'}`}>
        {actionableLinks.map((link, index) => (
          <React.Fragment key={`${link.label}-${index}`}>
            {index > 0 && (
              <span className={isSidebar ? 'text-[var(--mairie-navigation-text)]' : 'text-[var(--mairie-muted)]'} aria-hidden="true">
                •
              </span>
            )}
            {renderLink(link)}
          </React.Fragment>
        ))}
      </nav>}
    </FooterContainer>
  );
};
