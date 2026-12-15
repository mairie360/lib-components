import { render, screen, fireEvent } from '@testing-library/react';
import { Footer } from './Footer';
import '@testing-library/jest-dom';

describe('Footer component', () => {
  it('renders copyright without inventing a version or dead links', () => {
    render(<Footer year={2026} />);

    expect(screen.getByText('© 2026 Mairie360')).toBeInTheDocument();
    expect(screen.queryByText(/Version/)).not.toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Liens du pied de page' })).not.toBeInTheDocument();
  });

  it('supports custom product information', () => {
    render(<Footer productName="Ville Connectée" year={2027} version="3.0.0" />);

    expect(screen.getByText('© 2027 Ville Connectée')).toBeInTheDocument();
    expect(screen.getByText('Version 3.0.0')).toBeInTheDocument();
  });

  it('renders links as anchors when href is provided', () => {
    render(<Footer links={[{ label: 'Documentation', href: '/docs' }]} />);

    expect(screen.getByRole('link', { name: 'Documentation' })).toHaveAttribute('href', '/docs');
  });

  it('links to the legal notice and the privacy policy after the other links (MAIR-292)', () => {
    render(
      <Footer
        links={[{ label: 'Documentation', href: '/docs' }]}
        legalLinks={{ legalNotice: 'https://login.example.fr/mentions-legales', privacyPolicy: 'https://login.example.fr/confidentialite' }}
      />,
    );

    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Documentation', 'Mentions légales', 'Politique de confidentialité']);
    expect(screen.getByRole('link', { name: 'Mentions légales' })).toHaveAttribute('href', 'https://login.example.fr/mentions-legales');
    expect(screen.getByRole('link', { name: 'Politique de confidentialité' })).toHaveAttribute('href', 'https://login.example.fr/confidentialite');
  });

  it('calls link onClick handlers', () => {
    const onSupportClick = jest.fn();
    render(<Footer links={[{ label: 'Support technique', onClick: onSupportClick }]} />);

    fireEvent.click(screen.getByRole('button', { name: 'Support technique' }));

    expect(onSupportClick).toHaveBeenCalledTimes(1);
  });

  it('omits links without a destination or handler', () => {
    render(<Footer links={[{ label: 'Unavailable' }, { label: 'Documentation', href: '/docs' }]} />);

    expect(screen.queryByText('Unavailable')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Documentation' })).toBeInTheDocument();
  });

  it('uses a compact dark-sidebar presentation without changing supplied information', () => {
    render(<Footer variant="sidebar" year={2027} productName="Ville Connectée" links={[{label: 'Documentation', href: '/docs'}]} />);

    const sidebarFooter = screen.getByText('© 2027 Ville Connectée').parentElement!.parentElement!;
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
    expect(sidebarFooter.tagName).toBe('DIV');
    expect(sidebarFooter).toHaveClass('bg-transparent', 'text-[var(--mairie-navigation-text)]');
    expect(sidebarFooter).not.toHaveClass('min-h-16', 'bg-white');
    expect(screen.getByText('© 2027 Ville Connectée')).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Documentation'})).toHaveClass('text-[var(--mairie-navigation-text)]');
  });

  describe('accessibility mention (MAIR-1318)', () => {
    it.each([
      ['full', 'Accessibilité : totalement conforme'],
      ['partial', 'Accessibilité : partiellement conforme'],
      ['none', 'Accessibilité : non conforme'],
    ] as const)('shows the %s status and links to the statement', (status, label) => {
      render(<Footer accessibility={{ status, statement: '/accessibilite' }} />);

      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', '/accessibilite');
    });

    it('sits right after the legal notice, before the privacy policy', () => {
      render(
        <Footer
          links={[{ label: 'Documentation', href: '/docs' }]}
          legalLinks={{ legalNotice: '/mentions-legales', privacyPolicy: '/confidentialite' }}
          accessibility={{ status: 'partial', statement: '/accessibilite' }}
        />,
      );

      expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual([
        'Documentation',
        'Mentions légales',
        'Accessibilité : partiellement conforme',
        'Politique de confidentialité',
      ]);
    });

    it('is shown without legal links, in the sidebar variant too', () => {
      render(<Footer variant="sidebar" accessibility={{ status: 'none', statement: 'https://login.example.fr/accessibilite' }} />);

      expect(screen.getByRole('navigation', { name: 'Liens du pied de page' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Accessibilité : non conforme' })).toHaveAttribute(
        'href',
        'https://login.example.fr/accessibilite',
      );
    });

    it('adds no mention when the instance gives no statement', () => {
      render(<Footer legalLinks={{ legalNotice: '/mentions-legales', privacyPolicy: '/confidentialite' }} />);

      expect(screen.queryByText(/Accessibilité/)).not.toBeInTheDocument();
    });
  });
});
