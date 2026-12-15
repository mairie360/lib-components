import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Switch } from './Switch';

describe('Switch (MAIR-608)', () => {
  it('toggles and keeps a hidden form value', async () => {
    const user = userEvent.setup(); const onSwitch = jest.fn();
    const { container } = render(<Switch label="Ouverture automatique" name="auto_open" onChange={onSwitch} />);
    const toggle = screen.getByRole('switch', { name: 'Ouverture automatique' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(onSwitch).toHaveBeenCalledWith(true);
    expect(container.querySelector('input[name="auto_open"]')).toHaveValue('true');
  });

  it('MAIR-1260: size m is a 44×26 accent track with a 20 px knob inset by 3 px', () => {
    render(<Switch label="Alertes de connexion" checked />);
    const toggle = screen.getByRole('switch', { name: 'Alertes de connexion' });
    expect(toggle).toHaveClass('w-[44px]', 'h-[26px]', 'p-[3px]');
    expect(toggle.className).toContain('bg-[var(--mairie-accent)]');
    const knob = toggle.querySelector('span') as HTMLElement;
    expect(knob).toHaveClass('size-[20px]', 'translate-x-[18px]');
  });

  it('MAIR-1260: other sizes keep their 2 px inset', () => {
    render(<Switch label="Petit" size="s" />);
    expect(screen.getByRole('switch', { name: 'Petit' })).toHaveClass('w-[36px]', 'h-[20px]', 'p-[2px]');
  });
});
