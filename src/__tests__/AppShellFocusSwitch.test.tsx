import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { renderToString } from 'react-dom/server';

import { AppShell } from '../components/AppShell';

const hrefs = { dashboard: '/', 'e-learning': '/e-learning' };

describe('MAIR-1264 server rendering of both shell layouts', () => {
  it('renders the default layout with its header and navigation on the server', () => {
    const html = renderToString(<AppShell collapsibleSidebar hrefs={hrefs}><p>Catalogue</p></AppShell>);
    expect(html).not.toContain('data-layout="focus"');
    expect(html).toContain('app-desktop-navigation');
    expect(html).toContain('Catalogue');
    expect(html.match(/<main/g)).toHaveLength(1);
  });

  it('renders the focus layout directly, without header nor navigation, before hydration', () => {
    const html = renderToString(
      <AppShell collapsibleSidebar layout="focus" hrefs={hrefs} bar={<h1>Lecture</h1>} aside={<p>Plan</p>} footer={<span>Actions</span>}>
        <p>Leçon</p>
      </AppShell>,
    );
    expect(html).toContain('data-layout="focus"');
    expect(html).not.toContain('app-desktop-navigation');
    expect(html).not.toContain('<header class="sticky');
    expect(html).toContain('app-focus-bar');
    expect(html).toContain('Leçon');
    expect(html).toContain('Actions');
    expect(html.match(/<main/g)).toHaveLength(1);
  });
});

describe('MAIR-1264 business journey: review draft survives the reader', () => {
  function Catalogue({ onPlay }: { onPlay: () => void }) {
    const [draft, setDraft] = React.useState('');
    return (
      <div>
        <h2>Catalogue</h2>
        <button type="button" onClick={onPlay}>Lire la formation</button>
        <textarea aria-label="Avis" value={draft} onChange={(event) => setDraft(event.target.value)} />
      </div>
    );
  }
  function Section() {
    const [playing, setPlaying] = React.useState(false);
    return (
      <AppShell
        collapsibleSidebar
        layout={playing ? 'focus' : 'default'}
        hrefs={hrefs}
        bar={<><h1>Formation</h1><button type="button" onClick={() => setPlaying(false)}>Quitter</button></>}
      >
        <Catalogue onPlay={() => setPlaying(true)} />
      </AppShell>
    );
  }

  it('keeps the typed review when the reader opens and closes, with one main throughout', () => {
    const { container } = render(<Section />);
    const review = screen.getByRole('textbox', { name: 'Avis' });
    fireEvent.change(review, { target: { value: 'Excellent module' } });
    fireEvent.click(screen.getByRole('button', { name: 'Lire la formation' }));
    expect(container.firstElementChild).toHaveAttribute('data-layout', 'focus');
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('textbox', { name: 'Avis' })).toBe(review);
    expect(review).toHaveValue('Excellent module');
    fireEvent.click(screen.getByRole('button', { name: 'Quitter' }));
    expect(container.firstElementChild).not.toHaveAttribute('data-layout');
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('textbox', { name: 'Avis' })).toBe(review);
    expect(review).toHaveValue('Excellent module');
  });
});
