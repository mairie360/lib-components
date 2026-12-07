import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { DescriptionList } from './DescriptionList';

describe('DescriptionList (MAIR-930)', () => {
  it('pairs each label with its value in a dl, long values wrapping', async () => {
    const { container } = render(<DescriptionList items={[{ label: 'Navigateur', value: 'Firefox 132' }, { label: 'Système', value: 'Windows', id: 'os' }]} labelWidth={200} />);
    const terms = screen.getAllByRole('term');
    expect(terms.map(term => term.textContent)).toEqual(['Navigateur', 'Système']);
    expect(screen.getAllByRole('definition')[0]).toHaveTextContent('Firefox 132');
    expect(screen.getAllByRole('definition')[0]).toHaveClass('break-words');
    expect(terms[0]).toHaveClass('w-[min(100%,var(--mairie-description-label-width,160px))]');
    expect(container.querySelector('dl')!.style.getPropertyValue('--mairie-description-label-width')).toBe('200px');
    expect((await axe(container)).violations).toEqual([]);
  });

  it('MAIR-1260: stacked layout keeps the label above the value at every width', () => {
    const { container } = render(<DescriptionList layout="stacked" items={[{ label: 'Service', value: 'Direction générale' }]} />);
    const row = screen.getByRole('term').parentElement as HTMLElement;
    expect(container.querySelector('dl')).toHaveAttribute('data-layout', 'stacked');
    expect(row.className).not.toContain('sm:flex-row');
    expect(screen.getByRole('term').className).not.toContain('w-[');
  });

  it('MAIR-1260: the default layout is still inline', () => {
    const { container } = render(<DescriptionList items={[{ label: 'Service', value: 'Direction générale' }]} />);
    expect(container.querySelector('dl')).toHaveAttribute('data-layout', 'inline');
    expect((screen.getByRole('term').parentElement as HTMLElement).className).toContain('sm:flex-row');
  });
});
