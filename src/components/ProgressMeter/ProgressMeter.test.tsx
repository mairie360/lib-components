import { render, screen } from '@testing-library/react';
import { ProgressMeter } from './ProgressMeter';

describe('ProgressMeter (MAIR-608)', () => {
  it('exposes a clamped progressbar with its label and percentage', () => {
    const { rerender } = render(<ProgressMeter label="Avancement" value={64.4} tone="success" />);
    const bar = screen.getByRole('progressbar', { name: 'Avancement' });
    expect(bar).toHaveAttribute('aria-valuenow', '64'); expect(screen.getByText('64 %')).toBeInTheDocument();
    rerender(<ProgressMeter label="Avancement" value={140} showValue={false} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100'); expect(screen.queryByText('100 %')).not.toBeInTheDocument();
    rerender(<ProgressMeter label="Avancement" value={Number.NaN} />); expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });

  it.each(['module-dashboard', 'module-projects', 'module-calendar', 'module-messaging', 'module-training'] as const)('MAIR-1115 fills the track with the %s colour', tone => {
    render(<ProgressMeter label="Mes formations" value={40} tone={tone} />);
    const fill = screen.getByRole('progressbar', { name: 'Mes formations' }).firstElementChild as HTMLElement;
    expect(fill).toHaveClass(`bg-[var(--mairie-${tone})]`);
    expect(screen.getByRole('progressbar').parentElement).toHaveAttribute('data-tone', tone);
  });
});

it('MAIR-1479 writes the percentage at 14 px in semibold', () => {
  render(<ProgressMeter label="Progression" value={67} />);
  expect(screen.getByText('67 %')).toHaveClass('text-[length:var(--mairie-text-s)]', 'font-semibold');
});
