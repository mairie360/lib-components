import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { DataState } from './DataState';
import { flushAnnouncements } from '../../test-utils/announcements';

it('names an empty region, defaults its French text and delegates its create action without focusing it', async () => {
  const user = userEvent.setup(); const create = jest.fn();
  const { container, rerender } = render(<DataState state="empty" onCreate={create} createLabel="Créer un dossier" />);
  expect(screen.getByRole('region', { name: 'Aucun élément à afficher.' })).toHaveTextContent('Les éléments apparaîtront ici dès qu’ils seront créés.');
  expect(create).not.toHaveBeenCalled(); expect(document.body).toHaveFocus();
  await user.tab(); await user.keyboard('{Enter}'); expect(create).toHaveBeenCalledTimes(1);
  expect((await axe(container)).violations).toEqual([]);
  const retry = jest.fn();
  rerender(<DataState state="unavailable" title="Calendrier indisponible" onRetry={retry} />);
  await user.click(screen.getByRole('button', { name: 'Réessayer' })); expect(retry).toHaveBeenCalledTimes(1);
  rerender(<DataState state="error" onRetry={retry} />);
  expect(screen.getByRole('region', { name: 'Une erreur est survenue.' })).toBeInTheDocument();
  rerender(<DataState state="loading" title="Chargement des projets" />);
  await flushAnnouncements();
  expect(screen.getByRole('status')).toHaveTextContent('Chargement des projets');
  // MAIR-1221: no aria-busy on the status region, it would hold its announcement back.
  expect(screen.getByRole('status')).not.toHaveAttribute('aria-busy');
});

describe('MAIR-1098 DataState', () => {
  it('illustrates the empty state at m and l, keeps the icon at s', () => {
    const { container, rerender } = render(<DataState state="empty" />);
    expect(container.querySelector('[data-illustration="empty"]')).not.toBeNull();
    rerender(<DataState state="empty" size="l" />);
    expect(container.querySelector('[data-illustration="empty"]')).toHaveAttribute('width', '176');
    rerender(<DataState state="empty" size="s" />);
    expect(container.querySelector('[data-illustration="empty"]')).toBeNull();
    expect(container.querySelector('svg.mairie-icon')).not.toBeNull();
    rerender(<DataState state="error" size="l" />);
    expect(container.querySelector('[data-illustration="empty"]')).toBeNull();
  });

  it('loads with three rising dots instead of a skeleton', async () => {
    const { container } = render(<DataState state="loading" />);
    expect(container.querySelectorAll('.mairie-loading-dot')).toHaveLength(3);
    expect(container.querySelector('.mairie-skeleton')).toBeNull();
    expect((await axe(container)).violations).toEqual([]);
  });
});

describe('MAIR-1221 the loading state is announced (RGAA 7.5)', () => {
  it('mounts the status region empty, then writes its title into it', async () => {
    const { renderToStaticMarkup } = jest.requireActual<typeof import('react-dom/server')>('react-dom/server');
    const markup = renderToStaticMarkup(<DataState state="loading" title="Chargement du groupe…" />);
    expect(markup).toContain('role="status"');
    expect(markup).not.toContain('Chargement du groupe');
    render(<DataState state="loading" title="Chargement du groupe…" />);
    await flushAnnouncements();
    expect(screen.getByRole('status')).toHaveTextContent('Chargement du groupe…');
  });

  it('announces again when an existing data area goes back to loading', async () => {
    const { container, rerender } = render(<DataState state="empty" title="Aucun agent" />);
    const delivered: MutationRecord[] = [];
    const observer = new MutationObserver((records) => delivered.push(...records));
    observer.observe(container, { childList: true, subtree: true });
    rerender(<DataState state="loading" title="Chargement des agents…" />);
    const status = screen.getByRole('status');
    const message = status.querySelector('.sr-only');
    const writesMessage = (records: MutationRecord[]) =>
      records.some((record) => record.target === message && [...record.addedNodes].some((node) => node.nodeType === Node.TEXT_NODE));
    // MAIR-1215: nothing is written in the task that inserted the region, the message comes in a later change.
    expect(writesMessage(observer.takeRecords())).toBe(false);
    expect(status).toHaveTextContent('');
    await flushAnnouncements();
    expect(writesMessage([...delivered, ...observer.takeRecords()])).toBe(true);
    observer.disconnect();
    expect(status).toHaveTextContent('Chargement des agents…');
  });

  it('keeps the other states readable at once', () => {
    const { renderToStaticMarkup } = jest.requireActual<typeof import('react-dom/server')>('react-dom/server');
    expect(renderToStaticMarkup(<DataState state="empty" title="Aucun agent" />)).toContain('Aucun agent');
  });
});

describe('MAIR-1215 the title follows the heading levels of the page (RGAA 9.1)', () => {
  it('is an h3 by default and takes the level of the page where it sits right under the page title', () => {
    const { rerender } = render(<DataState state="empty" title="Aucun utilisateur ne correspond" />);
    expect(screen.getByRole('heading', { name: 'Aucun utilisateur ne correspond', level: 3 })).toBeInTheDocument();
    rerender(<DataState state="empty" title="Aucun utilisateur ne correspond" titleAs="h2" />);
    expect(screen.getByRole('heading', { name: 'Aucun utilisateur ne correspond', level: 2 })).toBeInTheDocument();
    rerender(<DataState state="error" titleAs="h4" />);
    expect(screen.getByRole('heading', { name: 'Une erreur est survenue.', level: 4 })).toBeInTheDocument();
  });
});


it('MAIR-1479 draws the sign of a failed area at m and l, keeps the icon at s, and retries in the secondary tone', () => {
  const { container, rerender } = render(<DataState state="error" onRetry={() => undefined} />);
  expect(container.querySelector('[data-illustration="error"]')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Réessayer' })).toHaveAttribute('data-tone', 'secondary');
  rerender(<DataState state="unavailable" size="l" />);
  expect(container.querySelector('[data-illustration="unavailable"]')).toHaveAttribute('width', '88');
  rerender(<DataState state="unavailable" size="s" />);
  expect(container.querySelector('[data-illustration]')).toBeNull();
  expect(container.querySelector('svg')).toBeInTheDocument();
});
