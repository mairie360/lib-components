import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { act, render, screen, fireEvent } from '@testing-library/react';
import { ToolTip } from './ToolTip';
import { Modal } from '../Modal';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../DropdownMenu';

const renderTooltip = () =>
  render(
    <ToolTip text="Tooltip content">
      <button type="button">Hover me</button>
    </ToolTip>
  );

describe('ToolTip component', () => {
  it('renders child element', () => {
    renderTooltip();
    expect(screen.getByText('Hover me')).toBeInTheDocument();
  });

  it('does not show tooltip text initially', () => {
    renderTooltip();
    expect(screen.queryByRole('tooltip')).toBeNull();
    expect(screen.getByText('Tooltip content')).not.toBeVisible();
  });

  it('shows tooltip text on mouse enter and hides on mouse leave', () => {
    renderTooltip();
    const trigger = screen.getByText('Hover me');

    fireEvent.mouseEnter(trigger);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Tooltip content');

    fireEvent.mouseLeave(trigger);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  describe('MAIR-473 RGAA 10.13 / 12.11', () => {
    it('shows the tooltip on keyboard focus and hides it on blur', () => {
      renderTooltip();
      const trigger = screen.getByRole('button', { name: 'Hover me' });

      fireEvent.focus(trigger);
      expect(screen.getByRole('tooltip')).toBeVisible();

      fireEvent.blur(trigger);
      expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('hides the tooltip on Escape wherever the focus is', () => {
      renderTooltip();
      fireEvent.mouseEnter(screen.getByText('Hover me'));
      expect(screen.getByRole('tooltip')).toBeVisible();

      fireEvent.keyDown(document.body, { key: 'Escape' });
      expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('stays shown while the pointer crosses the gap to the bubble: the gap is padding of the tooltip, not a margin', () => {
      renderTooltip();
      fireEvent.mouseEnter(screen.getByText('Hover me'));
      const tooltip = screen.getByRole('tooltip');
      expect(tooltip).toHaveClass(tooltip.dataset.placement === 'bottom' ? 'pt-2' : 'pb-2');
      expect(tooltip.className).not.toMatch(/\bm[bt]?-\d/);
      fireEvent.mouseOver(tooltip);
      expect(screen.getByRole('tooltip')).toBeVisible();
    });

    it('stays shown when the pointer leaves while the trigger keeps the focus (CodeRabbit on #508)', () => {
      renderTooltip();
      const trigger = screen.getByRole('button', { name: 'Hover me' });
      fireEvent.focus(trigger);
      fireEvent.mouseEnter(trigger);
      fireEvent.mouseLeave(trigger);
      expect(screen.getByRole('tooltip')).toBeVisible();
      fireEvent.keyDown(document.body, { key: 'Escape' });
      expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('describes the trigger with the tooltip and keeps an existing description', () => {
      render(
        <ToolTip text="Tooltip content">
          <button type="button" aria-describedby="other">Hover me</button>
        </ToolTip>
      );
      const trigger = screen.getByRole('button', { name: 'Hover me' });
      const ids = trigger.getAttribute('aria-describedby')?.split(' ') ?? [];
      expect(ids[0]).toBe('other');
      expect(document.getElementById(ids[1])).toHaveTextContent('Tooltip content');
    });
  });

  it('MAIR-1095 shows at once with the 80 ms fade on the neutral solid tokens', () => {
    renderTooltip();
    fireEvent.mouseEnter(screen.getByText('Hover me'));
    const bubble = screen.getByRole('tooltip').firstElementChild as HTMLElement;
    expect(bubble).toHaveClass('mairie-tooltip-bubble', 'bg-[var(--mairie-neutral-action)]', 'text-[var(--mairie-on-neutral)]');
    const css = readFileSync(join(__dirname, '../../styles/municipal-theme.css'), 'utf8');
    expect(css).toMatch(/\.mairie-tooltip-bubble \{ animation: mairie-tooltip-in var\(--mairie-motion-instant\) var\(--mairie-ease-standard\) var\(--mairie-tooltip-delay\) both; \}/);
    expect(css).toContain('--mairie-tooltip-delay: 0ms;');
  });

  const placeTrigger = (rect: Partial<DOMRect>) => {
    jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0, x: 0, y: 0, toJSON: () => ({}), ...rect } as DOMRect);
  };
  afterEach(() => jest.restoreAllMocks());

  it('MAIR-1225 sits above and from the start of the trigger by default', () => {
    placeTrigger({ top: 200, bottom: 232, left: 40, right: 72 });
    render(<ToolTip text="Info"><button type="button">Trigger</button></ToolTip>);
    fireEvent.mouseEnter(screen.getByRole('button', { name: 'Trigger' }));
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveClass('pb-2');
    expect(tooltip).toHaveAttribute('data-placement', 'top');
    expect(tooltip.style.bottom).toBe(`${document.documentElement.clientHeight - 200}px`);
    expect(tooltip.style.left).toBe('40px');
  });

  it('MAIR-1225 sits under the trigger and lines up with its end when asked, still bridging the gap with padding', () => {
    placeTrigger({ top: 200, bottom: 232, left: 40, right: 72 });
    render(<ToolTip text="Nouvelle conversation" placement="bottom" align="end"><button type="button">+</button></ToolTip>);
    fireEvent.mouseEnter(screen.getByRole('button', { name: '+' }));
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveClass('pt-2');
    expect(tooltip).not.toHaveClass('pb-2');
    expect(tooltip.className).not.toMatch(/\bm[bt]?-\d/);
    expect(tooltip).toHaveAttribute('data-placement', 'bottom');
    expect(tooltip).toHaveAttribute('data-align', 'end');
    expect(tooltip.style.top).toBe('232px');
    expect(tooltip.style.right).toBe(`${document.documentElement.clientWidth - 72}px`);
  });

  describe('MAIR-1215 RGAA 10.13: a bubble inside a panel that clips its overflow', () => {
    const renderClipped = () => render(
      <section style={{ overflow: 'hidden' }} data-testid="panel">
        <ToolTip text="Appeler"><button type="button">Appel</button></ToolTip>
      </section>,
    );

    it('renders the bubble outside the clipping panel, in a fixed layer on the page', () => {
      placeTrigger({ top: 200, bottom: 232, left: 40, right: 72 });
      renderClipped();
      fireEvent.mouseEnter(screen.getByRole('button', { name: 'Appel' }));
      const tooltip = screen.getByRole('tooltip');
      expect(screen.getByTestId('panel')).not.toContainElement(tooltip);
      expect(tooltip.parentElement).toBe(document.body);
      expect(tooltip).toHaveClass('fixed');
    });

    it('stays shown when the pointer leaves the trigger for the bubble', () => {
      placeTrigger({ top: 200, bottom: 232, left: 40, right: 72 });
      renderClipped();
      const trigger = screen.getByRole('button', { name: 'Appel' });
      fireEvent.mouseEnter(trigger);
      const tooltip = screen.getByRole('tooltip');
      fireEvent.mouseLeave(trigger, { relatedTarget: tooltip });
      fireEvent.mouseEnter(tooltip, { relatedTarget: trigger });
      expect(screen.getByRole('tooltip')).toBeVisible();
      fireEvent.mouseLeave(tooltip, { relatedTarget: document.body });
      expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('moves under a trigger at the top of the window, where a bubble above would be cut', () => {
      placeTrigger({ top: 8, bottom: 40, left: 40, right: 72 });
      renderClipped();
      fireEvent.mouseEnter(screen.getByRole('button', { name: 'Appel' }));
      const tooltip = screen.getByRole('tooltip');
      expect(tooltip).toHaveAttribute('data-placement', 'bottom');
      expect(tooltip.style.top).toBe('40px');
    });

    it('measures the viewport without its scrollbar, the containing block of a fixed bubble', () => {
      placeTrigger({ top: 200, bottom: 232, left: 40, right: 72 });
      jest.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(1009);
      jest.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(753);
      render(<ToolTip text="Actions" align="end"><button type="button">…</button></ToolTip>);
      fireEvent.mouseEnter(screen.getByRole('button', { name: '…' }));
      const tooltip = screen.getByRole('tooltip');
      expect(tooltip.style.right).toBe(`${1009 - 72}px`);
      expect(tooltip.style.bottom).toBe(`${753 - 200}px`);
    });

    it('follows the trigger when it changes size, and stops watching it once hidden', () => {
      const observed: { callback: ResizeObserverCallback; disconnect: jest.Mock }[] = [];
      class FakeResizeObserver {
        disconnect = jest.fn();
        constructor(callback: ResizeObserverCallback) { observed.push({ callback, disconnect: this.disconnect }); }
        observe() {}
        unobserve() {}
      }
      const original = (globalThis as { ResizeObserver?: unknown }).ResizeObserver;
      (globalThis as { ResizeObserver?: unknown }).ResizeObserver = FakeResizeObserver;
      try {
        placeTrigger({ top: 200, bottom: 232, left: 40, right: 72 });
        render(<ToolTip text="Actions" align="end"><button type="button">Court</button></ToolTip>);
        const trigger = screen.getByRole('button', { name: 'Court' });
        fireEvent.focus(trigger);
        expect(screen.getByRole('tooltip').style.right).toBe(`${document.documentElement.clientWidth - 72}px`);
        placeTrigger({ top: 200, bottom: 232, left: 40, right: 140 });
        act(() => observed[0].callback([], {} as ResizeObserver));
        expect(screen.getByRole('tooltip').style.right).toBe(`${document.documentElement.clientWidth - 140}px`);
        fireEvent.blur(trigger);
        expect(observed[0].disconnect).toHaveBeenCalled();
      } finally {
        (globalThis as { ResizeObserver?: unknown }).ResizeObserver = original;
      }
    });

    it('keeps the trigger described while the bubble is hidden, and renders no bubble on the server', () => {
      renderClipped();
      const trigger = screen.getByRole('button', { name: 'Appel' });
      const description = document.getElementById(trigger.getAttribute('aria-describedby') ?? '');
      expect(description).toHaveTextContent('Appeler');
      expect(screen.queryByRole('tooltip')).toBeNull();
    });
  });

  describe('MAIR-1215: the bubble never covers what its trigger opens', () => {
    const renderMenuTrigger = () =>
      render(
        <>
          <ToolTip text="Actions">
            <button type="button">Ouvrir le menu</button>
          </ToolTip>
          <button type="button">Ailleurs</button>
        </>
      );

    it('hides the bubble when the trigger is clicked, though the pointer and the focus stay on it', () => {
      renderMenuTrigger();
      const trigger = screen.getByRole('button', { name: 'Ouvrir le menu' });
      fireEvent.mouseEnter(trigger);
      act(() => trigger.focus());
      expect(screen.getByRole('tooltip')).toHaveTextContent('Actions');
      fireEvent.click(trigger);
      expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('shows it again when the pointer comes back or the focus returns from elsewhere', () => {
      renderMenuTrigger();
      const trigger = screen.getByRole('button', { name: 'Ouvrir le menu' });
      fireEvent.mouseEnter(trigger);
      fireEvent.click(trigger);
      fireEvent.mouseLeave(trigger);
      fireEvent.mouseEnter(trigger);
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
      fireEvent.click(trigger);
      fireEvent.mouseLeave(trigger);
      act(() => screen.getByRole('button', { name: 'Ailleurs' }).focus());
      act(() => trigger.focus());
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });

    it('hides it over the menu of a menu trigger, which stops the propagation of its click', () => {
      render(
        <DropdownMenu>
          <ToolTip text="Actions">
            <DropdownMenuTrigger asChild>
              <button type="button">Actions pour Plan de mobilité</button>
            </DropdownMenuTrigger>
          </ToolTip>
          <DropdownMenuContent>
            <DropdownMenuItem>Modifier</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
      const trigger = screen.getByRole('button', { name: 'Actions pour Plan de mobilité' });
      fireEvent.mouseEnter(trigger);
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
      fireEvent.click(trigger);
      expect(screen.getByText('Modifier')).toBeInTheDocument();
      expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('keeps it shown on a click of the bubble itself', () => {
      renderMenuTrigger();
      const trigger = screen.getByRole('button', { name: 'Ouvrir le menu' });
      fireEvent.mouseEnter(trigger);
      fireEvent.click(screen.getByRole('tooltip'));
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });
  });
});

// MAIR-1420: from a focused trigger inside a Modal, Escape hides the tooltip only; the next Escape closes the window.
describe('MAIR-1420 Échap sur une infobulle dans une fenêtre', () => {
  it('hides the tooltip first, then closes the window', () => {
    const onClose = jest.fn();
    render(<Modal open title="Fiche" onClose={onClose}><ToolTip text="Aide"><button type="button">Info</button></ToolTip></Modal>);
    const trigger = screen.getByRole('button', { name: 'Info' });
    act(() => trigger.focus());
    fireEvent.focus(trigger);
    expect(screen.getByRole('tooltip')).toBeVisible();
    fireEvent.keyDown(trigger, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).toBeNull();
    expect(onClose).not.toHaveBeenCalled();
    fireEvent.keyDown(trigger, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
