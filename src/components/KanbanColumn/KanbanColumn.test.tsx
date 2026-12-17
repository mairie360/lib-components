import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';

import { KanbanColumn } from './KanbanColumn';

// MAIR-1130: Figma `Base/KanbanColumn`.
describe('MAIR-1130 KanbanColumn', () => {
  it('names the column by its title and count, and adds a card with « + »', async () => {
    const user = userEvent.setup(); const add = jest.fn();
    const { container } = render(<KanbanColumn title="En cours" tone="info" count={2} onAdd={add}><article>Relevé des compteurs</article><article>Devis toiture</article></KanbanColumn>);
    expect(screen.getByRole('region', { name: 'En cours , 2 cartes' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ajouter dans En cours' }));
    expect(add).toHaveBeenCalledTimes(1);
    expect((await axe(container)).violations).toEqual([]);
  });

  it('folds up to its header, hides the content from the tab order and assistive technology', async () => {
    const user = userEvent.setup(); const change = jest.fn();
    const { container } = render(<KanbanColumn title="À faire" collapsible onCollapsedChange={change}><button type="button">Carte</button></KanbanColumn>);
    const toggle = screen.getByRole('button', { name: 'Replier la colonne À faire' });
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await user.click(toggle);
    expect(change).toHaveBeenCalledWith(true);
    const content = container.querySelector<HTMLElement>('[data-kanban-content]')!;
    expect(content).toHaveAttribute('aria-hidden', 'true');
    expect(content).toHaveAttribute('inert');
    expect(content).toHaveClass('grid-rows-[0fr]');
    expect(content).toHaveClass('motion-reduce:transition-none');
    expect(screen.getByRole('button', { name: 'Déplier la colonne À faire' })).toHaveAttribute('aria-expanded', 'false');
    expect((await axe(container)).violations).toEqual([]);
  });

  it('follows a controlled fold state', async () => {
    const user = userEvent.setup(); const change = jest.fn();
    render(<KanbanColumn title="Terminé" collapsible collapsed onCollapsedChange={change} />);
    await user.click(screen.getByRole('button', { name: 'Déplier la colonne Terminé' }));
    expect(change).toHaveBeenCalledWith(false);
    expect(screen.getByRole('button', { name: 'Déplier la colonne Terminé' })).toBeInTheDocument();
  });

  it('shows the empty label, the footer and the drop target, folded or not', () => {
    const { container, rerender } = render(<KanbanColumn title="Bloqué" footer={<button type="button">Ajouter une carte</button>} />);
    expect(screen.getByText('Aucune carte')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ajouter une carte' })).toBeInTheDocument();
    rerender(<KanbanColumn title="Bloqué" collapsible collapsed dropActive emptyLabel="Rien de bloqué" />);
    expect(screen.getByRole('status')).toHaveTextContent('Déposez ici');
    expect(container.firstElementChild).toHaveAttribute('data-drop-active', 'true');
    expect(container.firstElementChild).toHaveClass('border-dashed');
  });
});

describe('MAIR-1215 an open column does not cut its cards (RGAA 10.4 / 10.12)', () => {
  const content = () => document.querySelector('[data-kanban-content] > div') as HTMLElement;

  it('lets an open column show text enlarged to 200 % or spaced out, and clips it only while folded', () => {
    jest.useFakeTimers();
    try {
      render(<KanbanColumn title="À faire" collapsible><article>Rénovation de la salle des fêtes</article></KanbanColumn>);
      expect(content()).not.toHaveClass('overflow-hidden');
      fireEvent.click(screen.getByRole('button', { name: 'Replier la colonne À faire' }));
      expect(content()).toHaveClass('overflow-hidden');
      fireEvent.click(screen.getByRole('button', { name: 'Déplier la colonne À faire' }));
      // Still clipped while the rows grow back, so the cards do not spill out of the animation.
      expect(content()).toHaveClass('overflow-hidden');
      act(() => { jest.advanceTimersByTime(280); });
      expect(content()).not.toHaveClass('overflow-hidden');
    } finally {
      jest.useRealTimers();
    }
  });

  it('clips a column that starts folded or is folded by its owner', () => {
    const { rerender } = render(<KanbanColumn title="Terminé" collapsible collapsed><article>Archive</article></KanbanColumn>);
    expect(content()).toHaveClass('overflow-hidden');
    rerender(<KanbanColumn title="Terminé" collapsible collapsed={false}><article>Archive</article></KanbanColumn>);
    expect(content()).toHaveAttribute('data-clipped');
  });
});


it('MAIR-1479 keeps the height of its cards, dots its status and points the chevron up while open', () => {
  const { container, rerender } = render(<KanbanColumn title="À faire" collapsible><article>Carte</article></KanbanColumn>);
  const column = container.querySelector('section')!;
  expect(column).toHaveClass('self-start');
  expect(column.querySelector('h3 [aria-hidden="true"].rounded-full')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Replier la colonne À faire' }).querySelector('svg')).toHaveClass('[transform:rotate(180deg)]');
  rerender(<KanbanColumn title="À faire" collapsible collapsed><article>Carte</article></KanbanColumn>);
  expect(screen.getByRole('button', { name: 'Déplier la colonne À faire' }).querySelector('svg')).toHaveClass('[transform:none]');
});
