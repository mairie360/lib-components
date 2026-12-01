import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import { AccessibleShell } from './AccessibleShell';
import { InstanceProvider } from '../../kit/react';

const hrefs = { dashboard: '/dashboard', admin: '/admin', settings: '/settings' };

function shell(role: 'Admin' | 'User', children: React.ReactNode = <h1>Contenu</h1>, props: Partial<React.ComponentProps<typeof AccessibleShell>> = {}) {
  return render(
    <InstanceProvider role={role} timeZone="Europe/Paris">
      <AccessibleShell activeItem="dashboard" hrefs={hrefs} {...props}>{children}</AccessibleShell>
    </InstanceProvider>,
  );
}

describe('AccessibleShell (MAIR-578)', () => {
  beforeEach(() => { document.cookie = 'mairie360_sidebar=; Max-Age=0; Path=/'; });

  it('derives the administration entry from the trusted instance role, not from props', () => {
    const { unmount } = shell('User');
    expect(screen.queryByRole('button', { name: 'Administration' })).toBeNull();
    unmount();
    shell('Admin');
    expect(screen.getAllByRole('button', { name: 'Administration' }).length).toBeGreaterThan(0);
  });

  it('MAIR-1092 renders no footer by default', () => {
    shell('User');
    expect(screen.queryByRole('contentinfo')).toBeNull();
  });

  it('MAIR-1103 draws no backdrop by default: the shell cannot tell a public page', () => {
    const { container } = shell('User');
    expect(container.querySelector('[data-m360-component~="PublicBackdrop"]')).toBeNull();
    expect(container.querySelector('[data-backdrop]')).toBeNull();
  });

  it('MAIR-1103 lays the ribbons behind the content of a public page', () => {
    const { container } = shell('User', <h1>Connexion</h1>, { backdrop: 'ribbons' });
    const root = container.querySelector('.app-shell-root')!;
    expect(root).toHaveAttribute('data-backdrop', 'ribbons');
    const backdrop = root.querySelector(':scope > [data-m360-component~="PublicBackdrop"]')!;
    expect(backdrop).toHaveAttribute('aria-hidden', 'true');
    expect(backdrop.compareDocumentPosition(screen.getByRole('main')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('renders the collapsible lib shell with the content footer and one main landmark', () => {
    const { container } = shell('User', undefined, { showFooter: true });
    expect(container.querySelector('aside.app-desktop-navigation')).not.toBeNull();
    expect(container.querySelector('.app-main-content')).toHaveTextContent('Contenu');
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('contentinfo')).toHaveClass('app-accessible-footer');
  });

  it('keeps the skip link inert while a consumer alert dialog is open, and restores it afterwards', async () => {
    const { container, rerender } = render(
      <InstanceProvider role="User" timeZone="Europe/Paris">
        <AccessibleShell activeItem="dashboard" hrefs={hrefs}><p>Contenu</p></AccessibleShell>
      </InstanceProvider>,
    );
    const skip = screen.getByRole('link', { name: 'Aller au contenu' });
    expect(skip.parentElement).not.toHaveAttribute('inert');
    rerender(
      <InstanceProvider role="User" timeZone="Europe/Paris">
        <AccessibleShell activeItem="dashboard" hrefs={hrefs}>
          <p>Contenu</p>
          <div role="alertdialog" aria-modal="true" aria-label="Confirmer"><button>Supprimer</button></div>
        </AccessibleShell>
      </InstanceProvider>,
    );
    await act(async () => { await Promise.resolve(); });
    expect(skip.parentElement).toHaveAttribute('inert');
    expect(container.querySelector('aside.app-desktop-navigation')).toHaveAttribute('inert');
    expect(container.querySelector('[data-navigation-inactive]')).not.toBeNull();
    rerender(
      <InstanceProvider role="User" timeZone="Europe/Paris">
        <AccessibleShell activeItem="dashboard" hrefs={hrefs}><p>Contenu</p></AccessibleShell>
      </InstanceProvider>,
    );
    await act(async () => { await Promise.resolve(); });
    expect(skip.parentElement).not.toHaveAttribute('inert');
  });
});

describe('AccessibleShell focus layout (MAIR-1264)', () => {
  function Draft() {
    const [text, setText] = React.useState('');
    return <textarea aria-label="Brouillon" value={text} onChange={(event) => setText(event.target.value)} />;
  }
  const frame = (layout: 'default' | 'focus') => (
    <InstanceProvider role="User" timeZone="Europe/Paris">
      <AccessibleShell activeItem="dashboard" hrefs={hrefs} layout={layout} bar={<h1>Lecture</h1>}><Draft /></AccessibleShell>
    </InstanceProvider>
  );

  it('keeps the draft typed in the content when the shell switches to focus and back', () => {
    const { rerender, container } = render(frame('default'));
    const draft = screen.getByRole('textbox', { name: 'Brouillon' });
    fireEvent.change(draft, { target: { value: 'Très bien' } });
    rerender(frame('focus'));
    expect(screen.getByRole('textbox', { name: 'Brouillon' })).toBe(draft);
    expect(draft).toHaveValue('Très bien');
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(container.querySelector('.app-main-content')).toContainElement(draft);
    expect(container.querySelector('aside.app-desktop-navigation')).toBeNull();
    rerender(frame('default'));
    expect(screen.getByRole('textbox', { name: 'Brouillon' })).toBe(draft);
    expect(draft).toHaveValue('Très bien');
    expect(container.querySelector('aside.app-desktop-navigation')).not.toBeNull();
  });
});
