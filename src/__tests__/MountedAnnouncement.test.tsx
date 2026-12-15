/**
 * @jest-environment node
 */
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useMountedAnnouncement } from '../components/use-mounted-announcement';

describe('MAIR-1215 useMountedAnnouncement outside a browser', () => {
  it('schedules the message without a window, as a server-side test renderer runs effects', async () => {
    expect(typeof window).toBe('undefined');
    // The effect of the hook is run by hand, the way a renderer without a DOM runs effects after a pass.
    const effects: (() => void | (() => void))[] = [];
    const reactUseEffect = React.useEffect;
    const spy = jest.spyOn(React, 'useEffect').mockImplementation((effect) => { effects.push(effect); });
    try {
      const Probe = () => <p role="status">{useMountedAnnouncement('Chargement…')}</p>;
      expect(renderToStaticMarkup(<Probe />)).toBe('<p role="status"></p>');
      expect(() => effects.forEach((effect) => effect())).not.toThrow();
      await new Promise((resolve) => setTimeout(resolve, 0));
    } finally {
      spy.mockRestore();
    }
    expect(React.useEffect).toBe(reactUseEffect);
  });
});
