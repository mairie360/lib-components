import { render } from '@testing-library/react';

import { FailureIllustration } from './FailureIllustration';

it.each([['error', 'm', '64'], ['error', 'l', '88'], ['unavailable', 'm', '64'], ['unavailable', 'l', '88']] as const)('MAIR-1479 draws the decorative %s sign at %s', (state, size, width) => {
  const { container } = render(<FailureIllustration state={state} size={size} />);
  const sign = container.querySelector('svg')!;
  expect(sign).toHaveAttribute('data-illustration', state);
  expect(sign).toHaveAttribute('width', width);
  expect(sign).toHaveAttribute('aria-hidden', 'true');
  expect(container.querySelectorAll(state === 'error' ? '.mairie-ill-error' : '.mairie-ill-muted')).toHaveLength(2);
});
