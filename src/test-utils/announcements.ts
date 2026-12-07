import { act } from '@testing-library/react';

/**
 * Lets the live regions of the rendered tree receive their message: `useMountedAnnouncement` writes it on the
 * next animation frame after the region is mounted (RGAA 7.5).
 */
export async function flushAnnouncements(): Promise<void> {
  await act(async () => {
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  });
}
