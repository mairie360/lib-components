import { fireEvent, render, screen } from '@testing-library/react';
import { Calendar } from 'lucide-react';
import '@testing-library/jest-dom';

import { Button } from './Button';
import { ButtonPresets, CancelButton, ConfirmDeleteButton, CreateButton, DeleteButton, SaveButton } from '../ButtonPresets';
import { IconButton } from '../IconButton';
import { LinkButton } from '../LinkButton';
import { sizes, tones } from '../../kit/theme';

describe('Button (MAIR-608)', () => {
  it('renders a solid primary medium button by default and reports the click', () => {
    const onClick = jest.fn();
    render(<Button label="Créer" onClick={onClick} />);
    const button = screen.getByRole('button', { name: 'Créer' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-variant', 'solid');
    expect(button).toHaveAttribute('data-tone', 'primary');
    expect(button).toHaveAttribute('data-size', 'm');
    expect(button).toHaveClass('h-[var(--mairie-control-m)]', 'text-[length:var(--mairie-text-m)]');
    expect(button.className).toContain('bg-[var(--mairie-action-background)]');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it.each(sizes)('binds the %s size to the control and text tokens', (size) => {
    render(<Button label={size} size={size} icon={Calendar} />);
    const button = screen.getByRole('button', { name: size });
    expect(button).toHaveClass(`h-[var(--mairie-control-${size})]`);
    // MAIR-1479: next to a text the icon is 16 px from s to l, as in the artifact.
    expect(button.querySelector('svg')).toHaveClass(`size-[var(--mairie-icon-${{ xs: 'xs', s: 's', m: 's', l: 's', xl: 'm' }[size]})]`);
  });

  it.each(tones)('accepts the %s tone on every variant', (tone) => {
    for (const variant of ['solid', 'outline', 'ghost', 'link'] as const) {
      const { unmount } = render(<Button label={`${variant} ${tone}`} variant={variant} tone={tone} />);
      const button = screen.getByRole('button', { name: `${variant} ${tone}` });
      expect(button).toHaveAttribute('data-variant', variant);
      expect(button).toHaveAttribute('data-tone', tone);
      if (variant !== 'solid') expect(button.className).toMatch(/(^| )text-\[var\(--mairie-/);
      unmount();
    }
  });

  it('disables itself and announces aria-busy while loading, with a spinner instead of the icon', () => {
    render(<Button label="Enregistrer" icon={Calendar} loading />);
    const button = screen.getByRole('button', { name: 'Enregistrer' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button.querySelector('svg')).toBeNull();
    expect(button.querySelector('.animate-spin')).not.toBeNull();
  });

  it('places the icon after the text when asked and keeps rich children', () => {
    render(<Button icon={Calendar} iconPosition="end"><em>Rich</em></Button>);
    const button = screen.getByRole('button', { name: 'Rich' });
    expect(button.lastElementChild!.tagName.toLowerCase()).toBe('svg');
  });
});

describe('Button presets (MAIR-608)', () => {
  it.each([
    [CreateButton, 'Créer', 'solid', 'primary'],
    [SaveButton, 'Enregistrer', 'solid', 'primary'],
    [CancelButton, 'Annuler', 'outline', 'neutral'],
    [DeleteButton, 'Supprimer', 'outline', 'danger'],
    [ConfirmDeleteButton, 'Confirmer la suppression', 'solid', 'danger'],
  ] as const)('%p renders "%s" as %s %s', (Preset, label, variant, tone) => {
    render(<Preset />);
    const button = screen.getByRole('button', { name: label });
    expect(button).toHaveAttribute('data-variant', variant);
    expect(button).toHaveAttribute('data-tone', tone);
  });

  it('lets a consumer override the label, size and loading state', () => {
    render(<SaveButton label="Enregistrer le profil" size="l" loading />);
    const button = screen.getByRole('button', { name: 'Enregistrer le profil' });
    expect(button).toHaveAttribute('data-size', 'l');
    expect(button).toBeDisabled();
  });

  it('exposes every preset by role name', () => {
    expect(Object.keys(ButtonPresets).sort()).toEqual(['back', 'cancel', 'close', 'confirmDelete', 'create', 'createPasskey', 'delete', 'deleteGhost', 'download', 'edit', 'logout', 'passkey', 'refresh', 'retry', 'save', 'send']);
  });
});

describe('IconButton (MAIR-608)', () => {
  it('renders a square ghost button named by its preset', () => {
    render(<IconButton preset="delete" size="s" />);
    const button = screen.getByRole('button', { name: 'Supprimer' });
    expect(button).toHaveAttribute('data-tone', 'danger');
    expect(button).toHaveClass('size-[var(--mairie-control-s)]');
    expect(button.querySelector('svg')).not.toBeNull();
  });

  it('requires an accessible name without a preset and supports a pressed state', () => {
    const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    try {
      expect(() => render(<IconButton icon={Calendar} />)).toThrow(/label/);
    } finally {
      error.mockRestore();
    }
    render(<IconButton icon={Calendar} label="Calendrier" pressed />);
    expect(screen.getByRole('button', { name: 'Calendrier' })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('LinkButton (MAIR-608)', () => {
  it('renders an anchor with an href and a button without', () => {
    render(<><LinkButton href="/aide" label="Centre d’aide" /><LinkButton label="Voir tout" onClick={() => undefined} /></>);
    expect(screen.getByRole('link', { name: 'Centre d’aide' })).toHaveAttribute('data-content', 'text');
    expect(screen.getByRole('button', { name: 'Voir tout' })).toHaveAttribute('data-tone', 'primary');
  });

  it('supports icon-only and image contents', () => {
    render(<><LinkButton icon={Calendar} iconOnly label="Ouvrir le calendrier" href="/calendrier" /><LinkButton href="/doc" image={{ src: '/doc.png', alt: 'Aperçu du document' }} label="Document" /></>);
    expect(screen.getByRole('link', { name: 'Ouvrir le calendrier' })).toHaveAttribute('data-content', 'icon');
    const image = screen.getByRole('link', { name: /Aperçu du document/ });
    expect(image).toHaveAttribute('data-content', 'image');
    expect(image.querySelector('img')).toHaveAttribute('src', '/doc.png');
  });
});

describe('Button href (MAIR-842)', () => {
  it('renders a real link with the button look, and a button without href', async () => {
    const { BackButton } = await import('../ButtonPresets');
    render(<>
      <BackButton href="/login" label="Retour à la connexion" />
      <Button href="https://mairie360.fr/aide" target="_blank" label="Aide" variant="outline" />
      <BackButton label="Retour" />
    </>);
    const link = screen.getByRole('link', { name: 'Retour à la connexion' });
    expect(link).toHaveAttribute('href', '/login');
    expect(link).not.toHaveAttribute('type');
    expect(link).toHaveAttribute('data-variant', 'ghost');
    expect(link).toHaveAttribute('data-m360-component', 'BackButton Button');
    expect(link.querySelector('svg')).not.toBeNull();
    expect(screen.getByRole('link', { name: 'Aide' })).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByRole('button', { name: 'Retour' })).toHaveAttribute('type', 'button');
  });

  it('falls back to a disabled button when disabled or loading', () => {
    render(<><Button href="/a" label="Désactivé" disabled /><Button href="/b" label="En cours" loading /></>);
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.getByRole('button', { name: 'Désactivé' })).toBeDisabled();
    expect(screen.getByRole('button', { name: /En cours/ })).toHaveAttribute('aria-busy', 'true');
  });

  it('keeps the link underline for the link variant only', () => {
    render(<><Button href="/x" label="Lien" variant="link" /><Button href="/y" label="Plein" /></>);
    expect(screen.getByRole('link', { name: 'Lien' }).classList.contains('no-underline')).toBe(false);
    expect(screen.getByRole('link', { name: 'Plein' }).classList.contains('no-underline')).toBe(true);
  });
});
