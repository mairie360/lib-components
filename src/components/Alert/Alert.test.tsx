import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Alert, AlertPresets, ErrorAlert, UnavailableAlert, WarningAlert } from './Alert';
import { flushAnnouncements } from '../../test-utils/announcements';

describe('Alert (MAIR-608, Figma Base/Alert + presets)', () => {
  it('announces danger alerts assertively, others as status, with action and dismiss', async () => {
    const user = userEvent.setup(); const action = jest.fn(); const dismiss = jest.fn();
    const { container, rerender } = render(<Alert tone="danger" size="l" title="Échec de l’enregistrement" description="Réessayez." actionLabel="Réessayer" onAction={action} onDismiss={dismiss} />);
    const alert = screen.getByRole('alert');
    expect(alert).toHaveAttribute('data-tone', 'danger'); expect(alert).toHaveAttribute('data-size', 'l'); expect(alert).toHaveTextContent('Réessayez.');
    await user.click(screen.getByRole('button', { name: 'Réessayer' })); expect(action).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole('button', { name: 'Fermer le message' })); expect(dismiss).toHaveBeenCalledTimes(1);
    expect((await axe(container)).violations).toEqual([]);
    rerender(<Alert tone="warning" role="alert" title="Action à vérifier" />);
    expect(screen.getByRole('alert')).toHaveAttribute('data-tone', 'warning');
    rerender(<Alert tone="success" title="Enregistré" />);
    expect(screen.getByRole('status')).toHaveAttribute('data-tone', 'success'); expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
  it('ships the five Figma presets with their default French text', async () => {
    const retry = jest.fn();
    render(<><ErrorAlert /><WarningAlert title="Suppression définitive" /><UnavailableAlert onAction={retry} /></>);
    expect(screen.getByRole('alert')).toHaveTextContent('Une erreur est survenue.');
    await flushAnnouncements();
    expect(screen.getByText('Suppression définitive').closest('[role="status"]')).toHaveAttribute('data-preset', 'Warning');
    fireEvent.click(screen.getByRole('button', { name: 'Réessayer' })); expect(retry).toHaveBeenCalled();
    expect(Object.keys(AlertPresets)).toEqual(['error', 'warning', 'info', 'success', 'unavailable']);
  });

  describe('MAIR-1215 a status banner that appears after an action is announced (RGAA 7.5)', () => {
    it('keeps the whole text in the server HTML', () => {
      const { renderToStaticMarkup } = jest.requireActual<typeof import('react-dom/server')>('react-dom/server');
      const markup = renderToStaticMarkup(<Alert tone="success" title="Projet dupliqué." description="La copie est dans la colonne À faire." />);
      expect(markup).toContain('role="status"');
      expect(markup).toContain('Projet dupliqué.');
      expect(markup).toContain('La copie est dans la colonne À faire.');
    });

    it('is inserted empty when mounted in the browser, then filled in a later DOM change', async () => {
      const { container, rerender } = render(<div />);
      const delivered: MutationRecord[] = [];
      const observer = new MutationObserver((records) => delivered.push(...records));
      observer.observe(container, { childList: true, subtree: true, characterData: true });
      rerender(<div><Alert tone="success" title="Projet dupliqué." /></div>);
      const status = screen.getByRole('status');
      expect(observer.takeRecords().some((record) => [...record.addedNodes].some((node) => node.textContent?.includes('Projet dupliqué.')))).toBe(false);
      expect(status).toHaveTextContent('');
      await flushAnnouncements();
      observer.disconnect();
      expect(status).toHaveTextContent('Projet dupliqué.');
      expect(delivered.some((record) => record.target !== container && [...record.addedNodes].some((node) => node.textContent?.includes('Projet dupliqué.')))).toBe(true);
    });

    it('shows an alert at once: assistive technologies announce an alert when it is inserted', () => {
      render(<Alert tone="danger" title="Échec de la duplication." />);
      expect(screen.getByRole('alert')).toHaveTextContent('Échec de la duplication.');
    });

    it('shows the content at once when a banner still waiting for its frame becomes an alert', () => {
      const { container, rerender } = render(<div />);
      rerender(<div><Alert tone="success" title="Enregistrement…" /></div>);
      expect(screen.getByRole('status')).toHaveTextContent('');
      rerender(<div><Alert tone="danger" title="Échec de l’enregistrement." /></div>);
      expect(screen.getByRole('alert')).toHaveTextContent('Échec de l’enregistrement.');
      expect(container).not.toHaveTextContent('Enregistrement…');
    });
  });
});


it('MAIR-1479 has no side bar: the tone is carried by the surface, the icon and the title', () => {
  render(<ErrorAlert title="Service indisponible" />);
  const alert = screen.getByRole('alert');
  expect(alert.className).not.toMatch(/(^| )border/);
  expect(alert).toHaveClass('bg-[var(--mairie-error-surface)]');
  expect(alert.querySelector('svg')).toBeInTheDocument();
});
