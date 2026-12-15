'use client';

import React from 'react';

import { LogoIntro } from './components/LogoIntro';

export type OnboardingArtName = 'welcome' | 'dashboard' | 'projects' | 'messaging' | 'training';

// Token colours only (colour guard): the shapes of the prototype « Présentation de l’outil ». Classes
// only: the Content-Security-Policy refuses style attributes.
const card = 'fill-[var(--mairie-surface)] stroke-[color:var(--mairie-border)] stroke-[1.5]';
const stroke = 'stroke-[color:var(--mairie-border)] [stroke-linecap:round]';
const line = `${stroke} stroke-[6]`;
const thinLine = `${stroke} stroke-[5]`;
const soft = 'fill-[var(--mairie-accent-surface)]';
const accent = 'fill-[var(--mairie-accent)]';
const moduleFills: Record<string, string> = {
  dashboard: 'fill-[var(--mairie-module-dashboard)]',
  projects: 'fill-[var(--mairie-module-projects)]',
  calendar: 'fill-[var(--mairie-module-calendar)]',
  messaging: 'fill-[var(--mairie-module-messaging)]',
  training: 'fill-[var(--mairie-module-training)]',
};
const moduleFill = (name: string) => moduleFills[name] ?? '';
/**
 * Entrance delays of the scenes, in ms (every value the scenes use, written out for Tailwind). Important:
 * the unlayered `animation` shorthand of `.mairie-onboarding-art .mairie-*` would reset a layered delay.
 */
const delays: Record<number, string> = {
  0: '', 80: '![animation-delay:80ms]', 90: '![animation-delay:90ms]', 120: '![animation-delay:120ms]', 150: '![animation-delay:150ms]',
  160: '![animation-delay:160ms]', 180: '![animation-delay:180ms]', 200: '![animation-delay:200ms]', 240: '![animation-delay:240ms]',
  250: '![animation-delay:250ms]', 270: '![animation-delay:270ms]', 300: '![animation-delay:300ms]', 320: '![animation-delay:320ms]',
  360: '![animation-delay:360ms]', 420: '![animation-delay:420ms]', 440: '![animation-delay:440ms]', 450: '![animation-delay:450ms]',
  480: '![animation-delay:480ms]', 500: '![animation-delay:500ms]', 540: '![animation-delay:540ms]', 600: '![animation-delay:600ms]',
  660: '![animation-delay:660ms]', 700: '![animation-delay:700ms]', 720: '![animation-delay:720ms]', 800: '![animation-delay:800ms]',
};
const delay = (ms: number) => delays[ms] ?? '';
const cx = (...classes: string[]) => classes.filter(Boolean).join(' ');

function Dashboard() {
  const bars = [28, 46, 36, 58, 40, 50, 30, 54];
  const colours = ['projects', 'dashboard', 'messaging', 'calendar'];
  return (
    <>
      {[70, 201, 332].map((x, index) => <rect key={x} className={cx('mairie-rise', card, delay(index * 80))} x={x} y="30" width="118" height="70" rx="10" />)}
      <path className={line} d="M88 52h50M219 52h40M350 52h56" />
      <rect className={cx('mairie-grow-x', moduleFill('dashboard'))} x="88" y="70" width="80" height="12" rx="6" />
      <rect className={cx('mairie-grow-x', moduleFill('projects'), delay(120))} x="219" y="70" width="56" height="12" rx="6" />
      <rect className={cx('mairie-grow-x', moduleFill('calendar'), delay(240))} x="350" y="70" width="70" height="12" rx="6" />
      <rect className={cx('mairie-rise', card, delay(200))} x="70" y="112" width="380" height="80" rx="10" />
      {bars.map((height, index) => <rect key={index} className={cx('mairie-grow-y', moduleFill(colours[index % 4]), delay(300 + index * 60))} x={98 + index * 42} y={178 - height} width="22" height={height} rx="4" />)}
    </>
  );
}

function Projects() {
  const cards: [number, number, string][] = [[0, 0, 'projects'], [0, 1, 'dashboard'], [1, 0, 'calendar'], [2, 0, 'projects'], [1, 1, 'messaging']];
  return (
    <>
      {[0, 1, 2].map(column => <g key={column}><rect className={soft} x={60 + column * 110} y="24" width="98" height="164" rx="10" /><path className={line} d={`M${74 + column * 110} 42h40`} /></g>)}
      {cards.map(([column, row, colour], index) => (
        <g key={index} className={cx('mairie-rise', delay(index * 90))}>
          <rect className={card} x={68 + column * 110} y={56 + row * 58} width="82" height="48" rx="8" />
          <rect className={moduleFill(colour)} x={76 + column * 110} y={66 + row * 58} width="28" height="8" rx="4" />
          <path className={thinLine} d={`M${78 + column * 110} ${88 + row * 58}h48`} />
        </g>
      ))}
      <g className={cx('mairie-rise', delay(450))}>
        <rect className={card} x="400" y="40" width="80" height="84" rx="10" />
        <rect className={moduleFill('calendar')} x="400" y="40" width="80" height="22" rx="10" />
        <rect className={moduleFill('calendar')} x="400" y="52" width="80" height="10" />
        {[0, 1, 2, 3, 4, 5].map(day => <rect key={day} className={day === 4 ? cx('mairie-pop', accent, delay(700)) : soft} x={410 + (day % 3) * 22} y={72 + Math.floor(day / 3) * 22} width="16" height="16" rx="4" />)}
      </g>
    </>
  );
}

function Messaging() {
  return (
    <>
      <g className="mairie-pop"><rect className={card} x="90" y="34" width="190" height="44" rx="14" /><path className={thinLine} d="M108 52h120M108 64h80" /></g>
      <g className={cx('mairie-pop', delay(250))}><rect className={moduleFill('messaging')} x="170" y="92" width="190" height="44" rx="14" /><path className="stroke-[color:var(--mairie-on-module)] stroke-[5] opacity-[0.85] [stroke-linecap:round]" d="M188 110h130M188 122h70" /></g>
      <g className={cx('mairie-pop', delay(500))}><rect className={card} x="90" y="150" width="120" height="36" rx="14" />{[118, 134, 150].map(x => <circle key={x} className={accent} cx={x} cy="168" r="4" />)}</g>
      <g transform="translate(400 70)">
        <path className={card} d="M-30 40c0-24 8-40 30-40s30 16 30 40l7 12h-74z" />
        <path className="fill-none stroke-[color:var(--mairie-accent)] stroke-[3] [stroke-linecap:round]" d="M-8 60a8 8 0 0 0 16 0" />
        <g className={cx('mairie-pop', delay(800))}>
          <rect className="fill-[color:var(--mairie-counter-background)]" x="14" y="-12" width="30" height="22" rx="7" />
          <text x="29" y="4" textAnchor="middle" className="fill-[var(--mairie-on-counter)] [font:700_11px_sans-serif]">9+</text>
        </g>
      </g>
    </>
  );
}

function Training() {
  return (
    <>
      <g className="mairie-rise">
        <rect className={card} x="110" y="40" width="170" height="130" rx="12" />
        <rect className={moduleFill('training')} x="110" y="40" width="170" height="72" rx="12" />
        <rect className={moduleFill('training')} x="110" y="96" width="170" height="16" />
        <circle className="mairie-pop fill-[color:var(--mairie-surface)]" cx="195" cy="76" r="20" />
        <path className={cx('mairie-pop', moduleFill('training'), delay(150))} d="M189 66l16 10-16 10z" />
        <path className={thinLine} d="M126 130h90" />
        <rect className={soft} x="126" y="148" width="138" height="8" rx="4" />
        <rect className={cx('mairie-grow-x', accent, '![animation-delay:400ms] [animation-duration:1200ms]')} x="126" y="148" width="92" height="8" rx="4" />
      </g>
      {[0, 1, 2].map(row => (
        <g key={row} className={cx('mairie-rise', delay(200 + row * 120))}>
          <rect className={card} x="304" y={44 + row * 44} width="130" height="34" rx="9" />
          <circle className={row < 2 ? accent : soft} cx="322" cy={61 + row * 44} r="9" />
          {row < 2 ? <path className="fill-none stroke-[color:var(--mairie-surface)] stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]" d={`M317.5 ${61 + row * 44}l3 3 6-6`} /> : null}
          <path className={thinLine} d={`M340 ${61 + row * 44}h${[70, 54, 62][row]}`} />
        </g>
      ))}
    </>
  );
}

const scenes: Record<Exclude<OnboardingArtName, 'welcome'>, () => React.ReactElement> = { dashboard: Dashboard, projects: Projects, messaging: Messaging, training: Training };

/**
 * The illustration of an Onboarding slide (MAIR-1097), drawn with the theme tokens on
 * `--mairie-illustration-background`. Shapes enter once (no loop) and only for users allowing motion.
 * `welcome` is the logo intro, played when `intro` is on.
 */
export function OnboardingArt({ name, intro = true }: { name: OnboardingArtName; intro?: boolean }) {
  if (name === 'welcome') return <span className="flex h-full w-full items-center justify-center"><LogoIntro animate={intro} /></span>;
  const Scene = scenes[name];
  return <svg aria-hidden="true" focusable="false" data-art={name} className="mairie-onboarding-art block h-full w-full" viewBox="0 0 520 210"><Scene /></svg>;
}
