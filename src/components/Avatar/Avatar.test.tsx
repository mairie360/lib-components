import { fireEvent, render, screen } from '@testing-library/react';
import { Avatar, avatarColourOf, avatarColours, initialsOf } from './Avatar';

it('shows the photo, falls back to initials on the avatar scale after a failed load', () => {
  expect(initialsOf('Marie Martin')).toBe('MM'); expect(initialsOf('marie.martin@mairie.fr')).toBe('MM'); expect(initialsOf('')).toBe('?');
  const { container } = render(<Avatar src="/marie.png" alt="Marie Martin" size="l" />);
  expect(screen.getByRole('img', { name: 'Marie Martin' })).toHaveAttribute('src', '/marie.png');
  fireEvent.error(screen.getByRole('img'));
  expect(screen.getByRole('img', { name: 'Marie Martin' })).toHaveTextContent('MM');
  expect((container.firstChild as HTMLElement).style.width).toBe('var(--mairie-avatar-l)');
});

it('gives initials a stable module colour derived from the name', () => {
  expect(avatarColourOf('Marie Martin')).toBe(avatarColourOf('  marie martin '));
  expect(avatarColours).toContain(avatarColourOf('Marie Martin'));
  const colours = new Set(['Marie Martin', 'Jean Dupont', 'Sophie Bernard', 'Luc Moreau', 'Anne Petit', 'Paul Roux', 'Claire Fournier', 'Hugo Girard'].map(avatarColourOf));
  expect(colours.size).toBeGreaterThan(2);
  render(<Avatar alt="Marie Martin" />);
  const fallback = screen.getByRole('img', { name: 'Marie Martin' });
  expect(fallback).toHaveAttribute('data-colour', avatarColourOf('Marie Martin'));
  expect(fallback.style.backgroundColor).toBe(`var(--mairie-avatar-${avatarColourOf('Marie Martin')}-background)`);
  expect(fallback.style.color).toBe(`var(--mairie-on-avatar-${avatarColourOf('Marie Martin')})`);
});

it('MAIR-1377: initials are 12 px, weight 650, up to size m (artifact « Front unique Mairie360 »)', () => {
  for (const size of ['xs', 's', 'm'] as const) {
    const { unmount } = render(<Avatar alt="Claire Martin" size={size} />);
    const fallback = screen.getByRole('img', { name: 'Claire Martin' });
    expect(fallback.style.fontSize).toBe('var(--mairie-text-xs)');
    expect(fallback.style.fontWeight).toBe('650');
    unmount();
  }
});
