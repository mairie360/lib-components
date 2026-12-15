'use strict';
/**
 * MAIR-1387: the values each component renders with in the light theme, on a 1440 px wide page whose
 * body carries `mairie-ui`. One list for two checks:
 * - src/__tests__/ComputedStyle.test.tsx reads them through the cascade of the compiled stylesheet (jsdom);
 * - scripts/check-standalone-stylesheet.mjs renders the built components in Chromium with dist/styles.css
 *   alone, so the published sheet is proven to render them the same way, and the jsdom cascade to agree with
 *   a browser.
 * A visual change of a component is a deliberate change of this file, never a side effect.
 *
 * `cases(React, lib, icons)` takes the components (from src in the test, from dist in the script).
 */
const cases = (React, lib, icons) => {
  const h = React.createElement;
  return [
    {
      name: 'Avatar',
      element: h(lib.Avatar, { fallback: 'CM', alt: 'Claire Martin', size: 'm' }),
      checks: [{ selector: '[data-m360-component~="Avatar"]', style: { width: '32px', height: '32px' } }],
    },
    {
      name: 'StatusPill',
      element: h(lib.StatusPill, { label: 'En cours', tone: 'primary' }),
      checks: [{ selector: '[data-m360-component~="StatusPill"]', style: { height: '26px', 'font-size': '12px', 'font-weight': '600', 'border-radius': '6px', 'background-color': '#eef8f6', color: '#2d786c' } }],
    },
    {
      name: 'Tag',
      // MAIR-1377: a pill by default (its fully rounded radius is `calc(infinity * 1px)`, which jsdom and Chromium
      // resolve to different numbers: the radius is checked on the `rounded` shape below).
      element: h(lib.Tag, { label: 'Voirie' }),
      checks: [{ selector: '[data-m360-component~="Tag"]', style: { height: '30px', 'font-size': '14px', 'font-weight': '400', color: '#383f51' } }],
    },
    {
      name: 'Tag rounded',
      element: h(lib.Tag, { label: 'Voirie', shape: 'rounded' }),
      checks: [{ selector: '[data-m360-component~="Tag"]', style: { 'border-radius': '6px' } }],
    },
    {
      name: 'Button',
      element: h(lib.Button, null, 'Enregistrer'),
      checks: [{ selector: '[data-m360-component~="Button"]', style: { height: '40px', 'font-size': '16px', 'font-weight': '550', 'border-radius': '8px', 'background-color': '#8ad0c4', color: '#2a303f' } }],
    },
    {
      name: 'LinkButton',
      element: h(lib.LinkButton, { href: '/projets' }, 'Voir tout'),
      checks: [{ selector: '[data-m360-component~="LinkButton"]', style: { 'font-size': '16px', 'font-weight': '550', color: '#2d786c' } }],
    },
    {
      name: 'Field',
      element: h(lib.TextField, { label: 'Nom' }),
      checks: [
        { selector: '[data-m360-component~="Field"] label', style: { 'font-size': '14px', 'font-weight': '550', color: '#383f51' } },
        { selector: '[data-m360-component~="TextField"] input', parent: true, style: { 'min-height': '40px', 'border-radius': '8px', 'background-color': '#ffffff' } },
      ],
    },
    {
      name: 'Card',
      element: h(lib.Card, { title: 'Résumé' }, 'contenu'),
      checks: [{ selector: '[data-m360-component~="Card"]', style: { 'border-radius': '8px', 'background-color': '#ffffff' } }],
    },
    {
      name: 'Panel',
      element: h(lib.Panel, { title: 'Projets récents' }, 'contenu'),
      checks: [
        { selector: '[data-m360-component~="Panel"]', style: { 'border-radius': '12px', 'background-color': '#ffffff' } },
        { selector: '[data-m360-component~="Panel"] h2', style: { 'font-size': '18px', 'font-weight': '600' } },
      ],
    },
    {
      name: 'SegmentedControl',
      element: h(lib.SegmentedControl, { label: 'Vue', options: [{ key: 'kanban', label: 'Kanban' }, { key: 'table', label: 'Tableau' }], value: 'kanban', onChange: () => undefined }),
      checks: [
        { selector: '[data-m360-component~="SegmentedControl"]', style: { 'border-radius': '9px', 'background-color': '#f1f6f5' } },
        { selector: '[role="radio"][aria-checked="true"]', style: { height: '30px', 'border-radius': '6px', 'font-size': '14px', 'font-weight': '550' } },
      ],
    },
    {
      name: 'Tabs',
      element: h(lib.Tabs, { label: 'Sections', items: [{ key: 'profil', label: 'Profil' }, { key: 'securite', label: 'Sécurité' }], value: 'profil', onChange: () => undefined }),
      checks: [{ selector: '[role="tab"][aria-selected="true"]', style: { height: '40px', 'font-size': '16px', 'font-weight': '600', color: '#1f5c52' } }],
    },
    {
      name: 'DataTable',
      element: h(lib.DataTable, { label: 'Agents', rowKey: row => row.id, rows: [{ id: '1', name: 'Claire Martin' }], columns: [{ key: 'name', header: 'Nom', render: row => row.name }] }),
      checks: [
        { selector: '[data-m360-component~="DataTable"] th', style: { 'font-size': '12px', 'font-weight': '600', color: '#5a6072' } },
        { selector: '[data-m360-component~="DataTable"] td', style: { 'font-size': '14px', color: '#383f51' } },
      ],
    },
    {
      name: 'PageHero',
      element: h(lib.PageHero, { title: 'Claire Martin', subtitle: 'Agente · Urbanisme', stats: h(lib.PageHero.Stat, { icon: icons.Inbox, label: 'Projets', value: '12' }) }),
      checks: [
        { selector: '[data-m360-component~="PageHero"]', style: { 'border-radius': '16px', 'background-color': '#383f51', color: '#ffffff' } },
        { selector: '[data-m360-component~="PageHero"] h1', style: { 'font-size': '20px', 'font-weight': '700' } },
        { selector: '[data-m360-component~="PageHero"] h1 + p', style: { 'font-size': '14px', color: '#c9ccd4' } },
      ],
    },
    {
      name: 'PageHeroStat',
      element: h(lib.PageHero, { title: 'Claire Martin', stats: h(lib.PageHero.Stat, { icon: icons.Inbox, label: 'Projets', value: '12' }) }),
      checks: [{ selector: '[data-m360-component~="PageHeroStat"]', style: { 'background-color': '#484e5f' } }],
    },
  ];
};

/** Writes a colour as `#rrggbb` (`#fff`, `rgb(…)` and `rgba(…, 1)` alike), anything else as it is. */
const normalizeColour = value => {
  const text = String(value).trim().toLowerCase();
  const short = /^#([\da-f])([\da-f])([\da-f])$/.exec(text);
  if (short) return `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}`;
  const rgb = /^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:\s*[,/]\s*(1|1\.0+))?\s*\)$/.exec(text);
  if (rgb) return `#${rgb.slice(1, 4).map(n => Number(n).toString(16).padStart(2, '0')).join('')}`;
  return text;
};

module.exports = { cases, normalizeColour };
