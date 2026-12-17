import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Settings, Shield } from 'lucide-react';
import { DesktopNavigation } from '../components/DesktopNavigation';
import type { SidebarItem } from '../components/Sidebar';

const settings: SidebarItem = { id: 'settings', label: 'Paramètres', icon: Settings, badge: '3' };
const administration: SidebarItem = { id: 'admin', label: 'Administration', icon: Shield, adminOnly: true };

beforeEach(() => { document.cookie = 'mairie360_sidebar=; Max-Age=0; Path=/'; });
afterEach(() => { jest.restoreAllMocks(); });

it('MAIR-548 routes a collapsed command from the keyboard and expands while focus is inside', async () => {
  const keyboard = userEvent.setup();
  const onNavigate = jest.fn();
  const onItemSelect = jest.fn();
  const onCollapsedChange = jest.fn();
  const { container } = render(<DesktopNavigation activeItem="settings" hrefs={{ settings: ' /settings?tab=profile ' }} onNavigate={onNavigate}
    sidebarProps={{ items: [settings], onItemSelect }} onCollapsedChange={onCollapsedChange} />);
  const aside = container.querySelector('aside.app-desktop-navigation')!;
  expect(aside).toHaveAttribute('data-expanded', 'false');
  expect(onCollapsedChange).toHaveBeenLastCalledWith(true);

  await keyboard.tab();
  const command = screen.getByRole('button', { name: 'Paramètres 3 à traiter' });
  expect(command).toHaveFocus();
  expect(command).toHaveAttribute('aria-current', 'page');
  expect(aside).toHaveAttribute('data-expanded', 'true');
  expect(onCollapsedChange).toHaveBeenLastCalledWith(false);
  await keyboard.keyboard('{Enter}');
  expect(onNavigate).toHaveBeenCalledWith('/settings?tab=profile', 'settings');
  expect(onItemSelect).toHaveBeenCalledWith(settings);
  expect(onNavigate).toHaveBeenCalledTimes(1);
  // MAIR-1377: the « Déplier » button closes the band; past it, focus leaves the navigation.
  await keyboard.tab();
  expect(screen.getByRole('button', { name: 'Déplier la navigation' })).toHaveFocus();
  await keyboard.tab();
  expect(aside).toHaveAttribute('data-expanded', 'false');
  expect(onCollapsedChange).toHaveBeenLastCalledWith(true);
});

it('MAIR-548 expands on pointer hover and collapses when the pointer leaves, without a tooltip', () => {
  const onCollapsedChange = jest.fn();
  const { container } = render(<DesktopNavigation hrefs={{ settings: '/settings' }} onCollapsedChange={onCollapsedChange} />);
  const aside = container.querySelector('aside.app-desktop-navigation')!;
  fireEvent.pointerMove(aside);
  expect(aside).toHaveAttribute('data-expanded', 'true');
  expect(onCollapsedChange).toHaveBeenLastCalledWith(false);
  fireEvent.mouseLeave(aside);
  expect(aside).toHaveAttribute('data-expanded', 'false');
  expect(onCollapsedChange).toHaveBeenLastCalledWith(true);
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
});

it('MAIR-1377 keeps the band open with « Déplier » and closes it with « Replier »', () => {
  const onCollapsedChange = jest.fn();
  const { container } = render(<DesktopNavigation hrefs={{ settings: '/settings' }} onCollapsedChange={onCollapsedChange} />);
  const aside = container.querySelector('aside.app-desktop-navigation')!;
  const toggle = screen.getByRole('button', { name: 'Déplier la navigation' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.pointerDown(toggle);
  fireEvent.click(toggle);
  expect(aside).toHaveAttribute('data-expanded', 'true');
  expect(onCollapsedChange).toHaveBeenLastCalledWith(false);
  fireEvent.mouseLeave(aside);
  expect(aside).toHaveAttribute('data-expanded', 'true');
  const close = screen.getByRole('button', { name: 'Replier la navigation' });
  expect(close).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(close);
  fireEvent.mouseLeave(aside);
  expect(aside).toHaveAttribute('data-expanded', 'false');
});

it('MAIR-1377 colours each module icon with its module colour', () => {
  render(<DesktopNavigation hrefs={{ dashboard: '/', projects: '/p', calendar: '/c', messages: '/m', training: '/e', settings: '/s' }} onCollapsedChange={() => undefined} />);
  const icon = (name: string) => screen.getByRole('button', { name }).querySelector('svg') as SVGElement;
  expect(icon('Tableau de bord')).toHaveClass('text-[var(--mairie-module-dashboard)]');
  expect(icon('Projets')).toHaveClass('text-[var(--mairie-module-projects)]');
  expect(icon('Calendrier')).toHaveClass('text-[var(--mairie-module-calendar)]');
  expect(icon('Messagerie')).toHaveClass('text-[var(--mairie-module-messaging)]');
  expect(icon('E-learning')).toHaveClass('text-[var(--mairie-module-training)]');
  expect(icon('Paramètres')).toHaveClass('text-[var(--mairie-text)]');
  expect(icon('Projets')).not.toHaveAttribute('style');
});

// MAIR-1423: Chrome sends boundary events (mouseover / mouseenter, no move) to a pointer that never
// moved, parked at 0,0 over the band, whenever the layout changes. They opened the band over the
// module and held it open, so the prod RGAA clicks on the module (card menu, user record) never landed.
it('MAIR-1423 a pointer that never moves over the band does not open it; a pointer move does, leaving closes it', () => {
  const onCollapsedChange = jest.fn();
  const { container } = render(<DesktopNavigation hrefs={{ settings: '/settings' }} onCollapsedChange={onCollapsedChange} />);
  const aside = container.querySelector('aside.app-desktop-navigation')!;
  const brand = aside.querySelector('.app-navigation-brand')!;
  fireEvent.mouseOver(brand, { clientX: 0, clientY: 0 });
  fireEvent.mouseEnter(aside, { clientX: 0, clientY: 0 });
  fireEvent.pointerOver(brand, { clientX: 0, clientY: 0 });
  fireEvent.pointerEnter(aside, { clientX: 0, clientY: 0 });
  expect(aside).toHaveAttribute('data-expanded', 'false');
  expect(onCollapsedChange).not.toHaveBeenCalledWith(false);
  fireEvent.pointerMove(brand, { clientX: 20, clientY: 20 });
  expect(aside).toHaveAttribute('data-expanded', 'true');
  expect(onCollapsedChange).toHaveBeenLastCalledWith(false);
  fireEvent.mouseLeave(aside);
  expect(aside).toHaveAttribute('data-expanded', 'false');
  expect(onCollapsedChange).toHaveBeenLastCalledWith(true);
});

it('MAIR-548 stays collapsed while inactive and ignores a saved collapse preference', () => {
  document.cookie = 'mairie360_sidebar=v1:expanded; Path=/';
  const { container, rerender } = render(<DesktopNavigation hrefs={{ settings: '/settings' }} onCollapsedChange={() => undefined} inactive />);
  const aside = container.querySelector('aside.app-desktop-navigation')!;
  fireEvent.pointerMove(aside);
  expect(aside).toHaveAttribute('data-expanded', 'false');
  expect(aside).toHaveAttribute('inert');
  rerender(<DesktopNavigation hrefs={{ settings: '/settings' }} onCollapsedChange={() => undefined} />);
  expect(aside).toHaveAttribute('data-expanded', 'true');
  fireEvent.mouseLeave(aside);
  expect(aside).toHaveAttribute('data-expanded', 'false');
});

it('MAIR-548 shows « Commune » (MAIR-1377) with the commune name only when a brand label is supplied', () => {
  const { rerender } = render(<DesktopNavigation hrefs={{ settings: '/settings' }} onCollapsedChange={() => undefined} />);
  expect(screen.queryByText('Commune')).not.toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Logo Mairie360' })).toHaveClass('app-navigation-logo');
  rerender(<DesktopNavigation hrefs={{ settings: '/settings' }} sidebarProps={{ brandLabel: 'Saint-André-de-la-Roche-sur-Yon' }} onCollapsedChange={() => undefined} />);
  expect(screen.getByText('Commune')).toBeInTheDocument();
  expect(screen.getByText('Saint-André-de-la-Roche-sur-Yon')).toHaveClass('app-navigation-commune-name');
});

it.each([
  ['https://ville.fr/settings', true],
  ['HTTP://ville.fr/settings', true],
  ['https://user:secret@ville.fr/settings', false],
  ['https://[', false],
  ['//ville.fr/settings', false],
  ['https://ville.fr\\settings', false],
  ['javascript:alert(1)', false],
  [undefined, false],
] as const)('only offers a usable destination for %s', (destination, offered) => {
  render(<DesktopNavigation activeItem="settings" hrefs={{ settings: destination }} sidebarProps={{ items: [settings] }} onCollapsedChange={() => undefined} />);
  expect(screen.queryByRole('button', { name: 'Paramètres 3 à traiter' }) !== null).toBe(offered);
});

it('allows an item callback to handle an unavailable destination without inventing a current page', async () => {
  const keyboard = userEvent.setup();
  const onPageChange = jest.fn();
  const onNavigate = jest.fn();
  render(<DesktopNavigation activeItem="unknown" hrefs={{ settings: 'javascript:alert(1)' }} onPageChange={onPageChange} onNavigate={onNavigate}
    sidebarProps={{ items: [settings] }} onCollapsedChange={() => undefined} />);
  const navigation = screen.getByRole('navigation', { name: 'Menu principal' });
  const command = within(navigation).getByRole('button', { name: 'Paramètres 3 à traiter' });
  expect(command).not.toHaveAttribute('aria-current');
  await keyboard.tab();
  await keyboard.keyboard('{Enter}');
  expect(onPageChange).toHaveBeenCalledWith('settings');
  expect(onNavigate).not.toHaveBeenCalled();
});

it('requires the trusted administrator flag and falls back to the supplied brand initial after a logo error', () => {
  const props = { hrefs: { settings: '/settings', admin: '/admin' }, sidebarProps: { items: [settings, administration], brandLogoSrc: '/ville.svg', brandLogoAlt: 'Logo de la ville', brandInitial: 'V', brandLabel: 'Ville connectée' }, onCollapsedChange: () => undefined };
  const { rerender } = render(<DesktopNavigation {...props} />);
  expect(screen.queryByRole('button', { name: 'Administration' })).not.toBeInTheDocument();
  fireEvent.error(screen.getByRole('img', { name: 'Logo de la ville' }));
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
  expect(screen.getByText('V')).toBeVisible();
  expect(screen.getByText('Ville connectée')).toBeVisible();
  rerender(<DesktopNavigation {...props} isAdmin />);
  expect(screen.getByRole('button', { name: 'Administration' })).toBeVisible();
});

// CodeRabbit on #500: clicking a command focuses it, but the band must collapse once the pointer leaves.
it('MAIR-548 collapses after a click once the pointer leaves, and still expands on keyboard focus', async () => {
  const user = userEvent.setup();
  const onCollapsedChange = jest.fn();
  const { container } = render(<DesktopNavigation hrefs={{ settings: '/settings' }} onPageChange={() => undefined} onCollapsedChange={onCollapsedChange} />);
  const aside = container.querySelector('aside.app-desktop-navigation')!;
  const command = within(aside as HTMLElement).getAllByRole('button')[0];
  await user.hover(aside);
  await user.click(command);
  expect(command).toHaveFocus();
  await user.unhover(aside);
  expect(aside).toHaveAttribute('data-expanded', 'false');
  expect(onCollapsedChange).toHaveBeenLastCalledWith(true);
  await user.keyboard('{Tab}');
  expect(aside).toHaveAttribute('data-expanded', 'true');
});

describe('MAIR-1479 navigation kept open', () => {
  const nav = () => <DesktopNavigation hrefs={{ settings: '/settings' }} onCollapsedChange={() => undefined} />;
  afterEach(() => { window.localStorage.clear(); jest.restoreAllMocks(); });

  it('takes its place beside the module only when pinned, not under a passing pointer', () => {
    const { container } = render(nav());
    const aside = container.querySelector('aside.app-desktop-navigation')!;
    fireEvent.pointerMove(aside);
    expect(aside).toHaveAttribute('data-expanded', 'true');
    expect(aside).not.toHaveAttribute('data-pinned');
    fireEvent.click(screen.getByRole('button', { name: 'Déplier la navigation' }));
    expect(aside).toHaveAttribute('data-pinned', 'true');
  });

  it('is still open after a reload, and forgets it once folded', () => {
    const first = render(nav());
    fireEvent.click(screen.getByRole('button', { name: 'Déplier la navigation' }));
    first.unmount();
    const second = render(nav());
    expect(second.container.querySelector('aside')).toHaveAttribute('data-pinned', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Replier la navigation' }));
    expect(window.localStorage).toHaveLength(0);
  });

  it('still opens when the browser refuses the storage', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('denied'); });
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('denied'); });
    const { container } = render(nav());
    fireEvent.click(screen.getByRole('button', { name: 'Déplier la navigation' }));
    expect(container.querySelector('aside')).toHaveAttribute('data-pinned', 'true');
  });
});
