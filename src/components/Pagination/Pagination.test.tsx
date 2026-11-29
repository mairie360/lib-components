import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination, paginationPages, paginationSummary } from './Pagination';

describe('Pagination (MAIR-608)', () => {
  it('summarises the range and disables the edges', async () => {
    const user = userEvent.setup(); const change = jest.fn();
    const { rerender } = render(<Pagination page={2} pageSize={20} total={128} onChange={change} itemsLabel="utilisateurs" />);
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toHaveTextContent('21 – 40 sur 128 utilisateurs'); expect(screen.getByText('Page 2 / 7')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Suivant' })); expect(change).toHaveBeenCalledWith(3);
    rerender(<Pagination page={1} pageSize={20} total={128} onChange={change} />);
    expect(screen.getByRole('button', { name: 'Précédent' })).toBeDisabled(); expect(screen.getByRole('navigation')).toHaveAttribute('data-state', 'first');
    rerender(<Pagination page={7} pageSize={20} total={128} onChange={change} loading />);
    expect(screen.getByRole('button', { name: 'Suivant' })).toBeDisabled(); expect(screen.getByRole('navigation')).toHaveAttribute('data-state', 'loading');
    expect(paginationSummary(1, 20, 0)).toBe('0 éléments');
  });
});

describe('MAIR-1221 page changes are announced (RGAA 7.5)', () => {
  it('reads the first page in place and announces a page change from a region mounted before it', () => {
    const { rerender } = render(<Pagination page={1} pageSize={10} total={30} onChange={() => undefined} />);
    const status = screen.getByRole('status');
    expect(status).toBeEmptyDOMElement();
    expect(screen.getByText('Page 1 / 3')).not.toHaveAttribute('aria-live');
    rerender(<Pagination page={2} pageSize={10} total={30} onChange={() => undefined} />);
    expect(screen.getByRole('status')).toBe(status);
    expect(status).toHaveTextContent('Page 2 / 3');
  });
});

describe('MAIR-1260 numbered pagination (Figma Style=Numbers)', () => {
  it('shows first, last and current ±1 pages with gaps, and jumps to a page', async () => {
    const user = userEvent.setup(); const change = jest.fn();
    render(<Pagination variant="numbers" page={4} pageSize={10} total={95} onChange={change} />);
    const nav = screen.getByRole('navigation', { name: 'Pagination' });
    expect(nav).toHaveAttribute('data-variant', 'numbers');
    expect(screen.getAllByRole('button', { name: /^Page \d+$/ }).map(b => b.textContent)).toEqual(['1', '3', '4', '5', '10']);
    expect(screen.getByRole('button', { name: 'Page 4' })).toHaveAttribute('aria-current', 'page');
    expect(screen.queryByText('Page 4 / 10')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Page 10' })); expect(change).toHaveBeenCalledWith(10);
    await user.click(screen.getByRole('button', { name: 'Page 4' })); expect(change).toHaveBeenCalledTimes(1);
  });

  it('collapses gaps only where pages are skipped', () => {
    expect(paginationPages(1, 1)).toEqual([1]);
    expect(paginationPages(2, 4)).toEqual([1, 2, 3, 4]);
    expect(paginationPages(1, 7)).toEqual([1, 2, null, 7]);
  });

  it('keeps the compact « Page n / m » by default', () => {
    render(<Pagination page={2} pageSize={20} total={128} onChange={jest.fn()} />);
    expect(screen.getByRole('navigation')).toHaveAttribute('data-variant', 'compact');
    expect(screen.getByText('Page 2 / 7')).toBeInTheDocument();
  });
});
