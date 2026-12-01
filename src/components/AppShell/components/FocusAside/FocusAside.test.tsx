import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import { FocusAside } from './FocusAside';

describe('FocusAside (MAIR-1264)', () => {
  it('names the navigation and its disclosure button after the label', () => {
    render(<FocusAside label="Étapes" open={false} onToggle={() => undefined}><a href="#a">Section A</a></FocusAside>);
    const nav = screen.getByRole('navigation', { name: 'Étapes' });
    const toggle = screen.getByRole('button', { name: 'Étapes' });
    expect(nav).toContainElement(screen.getByRole('link', { name: 'Section A' }));
    expect(toggle).toHaveAttribute('aria-controls', nav.id);
  });

  it('reflects the open state and reports the toggle without owning it', () => {
    const onToggle = jest.fn();
    const { rerender } = render(<FocusAside label="Sommaire" open={false} onToggle={onToggle}><p>Plan</p></FocusAside>);
    const toggle = screen.getByRole('button', { name: 'Sommaire' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    rerender(<FocusAside label="Sommaire" open onToggle={onToggle}><p>Plan</p></FocusAside>);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
  });
});
