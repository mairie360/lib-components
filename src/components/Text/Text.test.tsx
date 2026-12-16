import { render, screen } from '@testing-library/react';
import { Body, Caption, ErrorText, Label, Link, Overline, PageTitle, SectionTitle, Text, TextPresets } from './Text';

describe('Text (MAIR-608, Figma Base/Text)', () => {
  it('binds size, weight and tone to the charte tokens and lets presets choose the element', () => {
    const { container } = render(<>
      <Text size="l" weight="bold" tone="danger">Base</Text>
      <PageTitle>Tableau de bord</PageTitle><SectionTitle>Projets récents</SectionTitle>
      <Body>Corps</Body><Caption>il y a 5 min</Caption><Overline>Colonne</Overline><ErrorText>Champ requis</ErrorText>
      <Label htmlFor="x">Nom</Label><Link href="/aide">Aide</Link>
    </>);
    const base = screen.getByText('Base');
    expect(base.tagName).toBe('SPAN'); expect(base).toHaveClass('text-[length:var(--mairie-text-l)]', 'font-bold', 'text-[var(--mairie-error-text)]'); expect(base).not.toHaveAttribute('style');
    expect(screen.getByRole('heading', { level: 1, name: 'Tableau de bord' })).toHaveAttribute('data-preset', 'PageTitle');
    expect(screen.getByRole('heading', { level: 2, name: 'Projets récents' })).toBeInTheDocument();
    expect(screen.getByText('Corps').tagName).toBe('P');
    expect(screen.getByText('Colonne')).toHaveClass('uppercase');
    expect(screen.getByText('Champ requis')).toHaveClass('text-[var(--mairie-error-text)]');
    expect(screen.getByText('Nom').tagName).toBe('LABEL');
    expect(screen.getByRole('link', { name: 'Aide' })).toHaveAttribute('href', '/aide');
    expect(container.querySelectorAll('[data-size]')).toHaveLength(9);
    expect(Object.keys(TextPresets)).toHaveLength(13);
  });
  it('keeps the preset defaults when an override is undefined and overrides them otherwise', () => {
    render(<><PageTitle size={undefined}>A</PageTitle><PageTitle as="h2" tone="muted">B</PageTitle><PageTitle size="l" weight="semibold">C</PageTitle></>);
    // MAIR-1377: the page title of the artifact, 28 px at weight 650; an explicit size or weight keeps the scale.
    expect(screen.getByText('A')).toHaveClass('!text-[length:28px]', '!font-[650]', 'tracking-[-0.015em]');
    expect(screen.getByText('C')).toHaveClass('text-[length:var(--mairie-text-l)]', 'font-semibold');
    expect(screen.getByText('C')).not.toHaveClass('!text-[length:28px]');
    expect(screen.getByText('C')).not.toHaveClass('!font-[650]');
    expect(screen.getByText('B').tagName).toBe('H2'); expect(screen.getByText('B')).toHaveClass('text-[var(--mairie-muted)]');
  });
  it('sets the title line height without !important, so a user text spacing wins (RGAA 10.12)', () => {
    render(<><PageTitle>Titre</PageTitle><PageTitle size="l">Échelle</PageTitle><Text>Base</Text></>);
    const title = screen.getByText('Titre');
    expect(title).toHaveClass('leading-[1.25]');
    expect(title).not.toHaveClass('leading-[1.5]');
    expect(title.className).not.toMatch(/(^|\s)!(leading|tracking)-/);
    expect(screen.getByText('Échelle')).toHaveClass('leading-[1.5]');
    expect(screen.getByText('Base')).toHaveClass('leading-[1.5]');
  });
  it('merges consumer classes on a link (CodeRabbit on #467)', () => {
    render(<Link href="/aide" className="ml-2">Aide</Link>);
    expect(screen.getByRole('link', { name: 'Aide' })).toHaveClass('ml-2', 'underline');
  });
});
