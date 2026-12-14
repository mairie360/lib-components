import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tag, TagList } from './Tag';

describe('Tag (MAIR-608)', () => {
  it('removes a tag through an accessible button and lists tags under a name', async () => {
    const user = userEvent.setup(); const remove = jest.fn();
    const { rerender } = render(<TagList label="Étiquettes du projet" items={['Voirie', 'Urgent']} onRemove={remove} />);
    expect(screen.getByRole('list', { name: 'Étiquettes du projet' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Retirer Urgent' })); expect(remove).toHaveBeenCalledWith('Urgent');
    rerender(<TagList label="Étiquettes" items={[]} emptyText="Aucune étiquette" />); expect(screen.getByText('Aucune étiquette')).toBeInTheDocument();
    expect(screen.getByText('Aucune étiquette')).toHaveAttribute('data-preset', 'Help');
    rerender(<Tag label="Lecture seule" />); expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('MAIR-1260 tag shape and tone', () => {
  it('is a neutral pill by default, like the artifact tag (MAIR-1377)', () => {
    render(<><Tag label="Agent" /><Tag label="Coin" shape="rounded" size="s" /></>);
    const tag = screen.getByText('Agent');
    expect(tag).toHaveAttribute('data-shape', 'pill');
    expect(tag).toHaveAttribute('data-tone', 'neutral');
    expect(tag.className).toContain('rounded-full');
    expect(tag.className).toContain('font-normal');
    expect(tag.className).toContain('border-[var(--mairie-border)]');
    expect(screen.getByText('Coin').className).toContain('rounded-md');
    expect(screen.getByText('Coin').style.height).toBe('26px');
    expect(screen.getByText('Coin').style.paddingInline).toBe('10px');
  });
  it('draws the purple role pill', () => {
    render(<Tag label="Administrateur" shape="pill" tone="purple" />);
    const tag = screen.getByText('Administrateur');
    expect(tag.className).toContain('rounded-full');
    expect(tag.className).toContain('--mairie-purple-surface');
    expect(tag.className).not.toContain('rounded-md');
  });
});
