import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { compile } from 'tailwindcss';

// MAIR-1227: the page subtitle rule (`main h1 + p`, muted grey) caught the PageHero subtitle and put
// #5a6072 on the slate band (contrast 1.67, RGAA 3.2). The band keeps its own on-hero colour.
let stylesheet: HTMLStyleElement;
beforeAll(async () => {
  const source = readFileSync(resolve(process.cwd(), 'src/styles/municipal-theme.css'), 'utf8');
  stylesheet = document.createElement('style');
  stylesheet.textContent = (await compile(source)).build([]);
  document.head.appendChild(stylesheet);
});
afterAll(() => stylesheet.remove());
afterEach(() => { document.body.innerHTML = ''; document.body.className = ''; });

it('MAIR-1227 keeps the muted page subtitle out of the PageHero band (RGAA 3.2)', () => {
  document.body.className = 'mairie-ui';
  document.body.innerHTML = '<main><h1>Paramètres</h1><p id="page">Mardi</p>'
    + '<section data-m360-component="PageHero"><div><h1>Camille Martin</h1><p id="hero">camille@mairie.fr</p></div></section>'
    // A caller marker composes the value (« SettingsHero PageHero »): the band still keeps its colour.
    + '<section data-m360-component="SettingsHero PageHero"><div><h1>Anne</h1><p id="marked">anne@mairie.fr</p></div></section></main>';
  // MAIR-1387: the page subtitle rule is gone with the rest of the tag layer; a page subtitle is muted by its
  // component (PageHeader's Help), so the sheet colours neither paragraph.
  expect(getComputedStyle(document.getElementById('page')!).color).not.toBe('var(--mairie-muted)');
  expect(getComputedStyle(document.getElementById('hero')!).color).not.toBe('var(--mairie-muted)');
  expect(getComputedStyle(document.getElementById('marked')!).color).not.toBe('var(--mairie-muted)');
});

it('MAIR-1307 leaves the size of a library Text heading to its classes, no longer to an inline style', () => {
  document.body.className = 'mairie-ui';
  document.body.innerHTML = '<main><h1 id="legacy">Projets</h1><p id="legacy-subtitle">Mardi</p>'
    + '<h1 id="text" data-m360-component="PageTitle Text">Projets</h1><p id="text-subtitle" data-m360-component="Help Text">Mardi</p></main>';
  // MAIR-1387: the tag layer is gone, so the sheet sizes no heading or subtitle by its tag any more, legacy or not
  // (MAIR-1377's 28 px title and 14 px subtitle live on PageTitle / PageHeader, not on `main h1`).
  for (const id of ['legacy', 'text']) {
    expect(['36px', '28px']).not.toContain(getComputedStyle(document.getElementById(id)!).fontSize);
  }
  for (const id of ['legacy-subtitle', 'text-subtitle']) {
    expect(['18px', '14px']).not.toContain(getComputedStyle(document.getElementById(id)!).fontSize);
  }
});
