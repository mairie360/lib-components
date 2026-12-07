import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { DataTable, sortRows } from './DataTable';
import { flushAnnouncements } from '../../test-utils/announcements';

type Row = { id: string; name: string; role: string };
const rows: Row[] = [{ id: '1', name: 'Marie Martin', role: 'Admin' }, { id: '2', name: 'Paul Durand', role: 'Agent' }];
const columns = [{ key: 'name', header: 'Nom', sortable: true }, { key: 'role', header: 'Rôle' }, { key: 'actions', header: 'Actions', hideHeader: true, cell: (row: Row) => <button>Modifier {row.name}</button> }];

describe('DataTable (MAIR-608)', () => {
  it('names the table, sorts through the header and renders every state through DataState', async () => {
    const user = userEvent.setup(); const sort = jest.fn(); const click = jest.fn();
    const { container, rerender } = render(<DataTable label="Utilisateurs" columns={columns} rows={rows} rowKey={row => row.id} sort={{ key: 'name', direction: 'asc' }} onSort={sort} onRowClick={click} />);
    expect(screen.getByRole('table', { name: 'Utilisateurs' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: /Nom/ })).toHaveAttribute('aria-sort', 'ascending');
    await user.click(screen.getByRole('button', { name: 'Nom' })); expect(sort).toHaveBeenCalledWith('name', 'desc');
    await user.click(screen.getByText('Paul Durand')); expect(click).toHaveBeenCalledWith(rows[1]);
    expect(screen.getByRole('button', { name: 'Modifier Marie Martin' })).toBeInTheDocument();
    expect((await axe(container)).violations).toEqual([]);
    rerender(<DataTable label="Utilisateurs" columns={columns} rows={[]} rowKey={row => row.id} state="loading" skeletonRows={2} />);
    expect(screen.getByRole('table')).toHaveAttribute('aria-busy', 'true'); expect(container.querySelectorAll('tbody tr[aria-hidden]')).toHaveLength(2);
    rerender(<DataTable label="Utilisateurs" columns={columns} rows={[]} rowKey={row => row.id} stateProps={{ title: 'Aucun utilisateur' }} />);
    expect(screen.getByRole('region', { name: 'Aucun utilisateur' })).toBeInTheDocument();
    rerender(<DataTable label="Utilisateurs" columns={columns} rows={rows} rowKey={row => row.id} state="error" />);
    expect(screen.getByText('Une erreur est survenue.')).toBeInTheDocument(); expect(screen.queryByText('Marie Martin')).not.toBeInTheDocument();
  });
  it('merges consumer styles (CodeRabbit on #467)', () => {
    render(<DataTable label="T" columns={[{ key: 'a', header: 'A' }]} rows={[]} rowKey={() => 'k'} style={{ marginTop: 4 }} />);
    expect(screen.getByRole('table').style.marginTop).toBe('4px');
  });
});

describe('DataTable interactive rows and cell kinds (MAIR-850, MAIR-869)', () => {
  type User = { id: string; name: string; role: string };
  const people: User[] = [{ id: 'u1', name: 'Marie Martin', role: 'Agent' }, { id: 'u2', name: 'Paul Durand', role: 'Maire' }];
  const columns = [
    { key: 'name', header: 'Nom', kind: 'strong' as const, sortable: true },
    { key: 'role', header: 'Rôle', kind: 'content' as const, cell: (row: User) => <span data-testid={`tag-${row.id}`}>{row.role}</span> },
    { key: 'actions', header: 'Actions', kind: 'actions' as const, hideHeader: true, cell: (row: User) => <button type="button" onClick={() => remove(row)}>Supprimer {row.name}</button> },
  ];
  const remove = jest.fn();

  it('opens a row with the mouse, Entrée or Espace, never from its action buttons', async () => {
    const user = userEvent.setup(); const open = jest.fn();
    render(<DataTable label="Utilisateurs" rows={people} rowKey={row => row.id} columns={columns} onRowClick={open} rowLabel={row => `Ouvrir la fiche de ${row.name}`} sort={{ key: 'name', direction: 'asc' }} onSort={jest.fn()} />);
    const row = screen.getByRole('row', { name: 'Ouvrir la fiche de Marie Martin' });
    expect(row).toHaveAttribute('tabindex', '0');
    expect(row).toHaveAttribute('data-interactive', 'true');
    expect(row.className).toContain('focus-visible:bg-[var(--mairie-surface-raised)]');
    await user.click(screen.getByTestId('tag-u1'));
    expect(open).toHaveBeenLastCalledWith(people[0]);
    screen.getByRole('row', { name: 'Ouvrir la fiche de Paul Durand' }).focus();
    await user.keyboard('{Enter}');
    expect(open).toHaveBeenLastCalledWith(people[1]);
    await user.keyboard(' ');
    expect(open).toHaveBeenCalledTimes(3);
    await user.click(screen.getByRole('button', { name: 'Supprimer Marie Martin' }));
    expect(remove).toHaveBeenCalledWith(people[0]);
    screen.getByRole('button', { name: 'Supprimer Paul Durand' }).focus();
    await user.keyboard('{Enter}');
    expect(open).toHaveBeenCalledTimes(3);
    expect(screen.getByRole('columnheader', { name: /Nom/ })).toHaveAttribute('aria-sort', 'ascending');
  });

  it('marks each cell with its kind: strong text, free content, end-aligned actions', () => {
    render(<DataTable label="Utilisateurs" rows={people} rowKey={row => row.id} columns={columns} />);
    const cells = screen.getAllByRole('row')[1].querySelectorAll('td');
    expect(cells[0]).toHaveAttribute('data-kind', 'strong');
    expect(cells[0]).toHaveClass('font-semibold');
    expect(cells[1]).toHaveAttribute('data-kind', 'content');
    expect(cells[2]).toHaveClass('text-right');
    expect(screen.getAllByRole('row')[1]).not.toHaveAttribute('tabindex');
  });
});

describe('MAIR-1129 sortable headers', () => {
  type Person = { id: string; name: string; seen: number | null };
  const people: Person[] = [
    { id: '1', name: 'Paul Durand', seen: 3 },
    { id: '2', name: '', seen: null },
    { id: '3', name: 'Élise Bernard', seen: 10 },
    { id: '4', name: 'Marie Martin', seen: 1 },
  ];
  const cols = [{ key: 'name', header: 'Nom' }, { key: 'seen', header: 'Connexions' }, { key: 'actions', header: 'Actions', sortable: false, hideHeader: true, cell: () => null }];
  const names = () => screen.getAllByRole('row').slice(1).map(row => row.querySelector('td')?.textContent);

  it('sorts ascending on the first click, descending on the second, empty values last', async () => {
    const user = userEvent.setup(); const change = jest.fn();
    const { container } = render(<DataTable label="Agents" sortable columns={cols} rows={people} rowKey={row => row.id} onSortChange={change} />);
    const header = screen.getByRole('columnheader', { name: 'Nom' });
    expect(header).toHaveAttribute('aria-sort', 'none');
    expect(screen.getByRole('columnheader', { name: 'Actions' })).not.toHaveAttribute('aria-sort');
    expect(screen.queryByRole('button', { name: 'Actions' })).toBeNull();
    const button = screen.getByRole('button', { name: 'Nom' });
    expect(button).toHaveAttribute('data-sort', 'none');
    expect(button.querySelector('svg')).toHaveClass('opacity-35', 'group-hover:opacity-80');
    await user.click(button);
    expect(change).toHaveBeenLastCalledWith('name', 'asc');
    expect(header).toHaveAttribute('aria-sort', 'ascending');
    expect(names()).toEqual(['Élise Bernard', 'Marie Martin', 'Paul Durand', '']);
    expect(button).toHaveClass('text-[var(--mairie-text)]');
    await user.click(button);
    expect(change).toHaveBeenLastCalledWith('name', 'desc');
    expect(header).toHaveAttribute('aria-sort', 'descending');
    expect(names()).toEqual(['Paul Durand', 'Marie Martin', 'Élise Bernard', '']);
    expect((await axe(container)).violations).toEqual([]);
  });

  it('follows a controlled sort and is reachable with the keyboard', async () => {
    const user = userEvent.setup(); const change = jest.fn();
    const { rerender } = render(<DataTable label="Agents" sortable columns={cols} rows={people} rowKey={row => row.id} sortKey="seen" sortDirection="desc" onSortChange={change} />);
    expect(screen.getByRole('columnheader', { name: 'Connexions' })).toHaveAttribute('aria-sort', 'descending');
    await user.tab();
    expect(screen.getByRole('button', { name: 'Nom' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(change).toHaveBeenCalledWith('name', 'asc');
    expect(screen.getByRole('columnheader', { name: 'Connexions' })).toHaveAttribute('aria-sort', 'descending');
    rerender(<DataTable label="Agents" sortable columns={cols} rows={people} rowKey={row => row.id} sortKey={null} sortDirection={null} onSortChange={change} />);
    expect(screen.getByRole('columnheader', { name: 'Connexions' })).toHaveAttribute('aria-sort', 'none');
    expect(names()).toEqual(['Paul Durand', '', 'Élise Bernard', 'Marie Martin']);
  });

  it('sortRows compares numbers, dates and French text and keeps empty values last', () => {
    expect(sortRows(people, { key: 'seen' }, 'asc').map(row => row.seen)).toEqual([1, 3, 10, null]);
    expect(sortRows(people, { key: 'seen' }, 'desc').map(row => row.seen)).toEqual([10, 3, 1, null]);
    const dated = [{ d: new Date('2026-03-01') }, { d: undefined }, { d: new Date('2025-01-01') }];
    expect(sortRows(dated, { key: 'd' }, 'asc').map(row => row.d?.getFullYear())).toEqual([2025, 2026, undefined]);
  });
});

describe('MAIR-1112 IconButton hovered in a hovered row', () => {
  it('styles only the non-danger, enabled IconButton under the pointer in a hovered row', () => {
    const css = readFileSync(join(__dirname, '../../styles/municipal-theme.css'), 'utf8');
    const rule = css.match(/\.mairie-data-table tbody tr:hover button\[data-m360-component~="IconButton"\]:not\(\[data-tone="danger"\]\):not\(:disabled\):hover \{([^}]*)\}/);
    expect(rule?.[1]).toContain('background-color: var(--mairie-surface)');
    expect(rule?.[1]).toContain('box-shadow: inset 0 0 0 1px var(--mairie-control-border)');
    const { container } = render(<DataTable label="T" columns={[{ key: 'a', header: 'A' }]} rows={[]} rowKey={() => 'k'} />);
    expect(container.firstElementChild).toHaveClass('mairie-data-table');
  });
});

describe('MAIR-1221 loading is announced (RGAA 7.5)', () => {
  const columns = [{ key: 'name', header: 'Nom', cell: (row: { name: string }) => row.name }];
  it('mounts its status region empty, then announces the table it loads, never the title of its empty state', async () => {
    const { renderToStaticMarkup } = jest.requireActual<typeof import('react-dom/server')>('react-dom/server');
    const table = <DataTable label="Projets sans groupe" columns={columns} rows={[]} rowKey={(row) => row.name} state="loading" stateProps={{ title: 'Tous les projets ont un groupe' }} />;
    const markup = renderToStaticMarkup(table);
    expect(markup).toContain('role="status"');
    expect(markup).not.toContain('chargement…');
    const { rerender } = render(table);
    await flushAnnouncements();
    expect(screen.getByRole('status')).toHaveTextContent('Projets sans groupe : chargement…');
    expect(screen.getByRole('status')).not.toHaveTextContent('Tous les projets ont un groupe');
    rerender(<DataTable label="Projets sans groupe" columns={columns} rows={[{ name: 'Médiathèque' }]} rowKey={(row) => row.name} />);
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });
});
