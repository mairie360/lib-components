import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { AccessibleShell } from '../components/AccessibleShell';
import type { NotificationItem, NotificationSource } from '../components/NotificationCenter';
import { InstanceProvider } from '../kit/react';

// MAIR-1374: the shell every front renders, with its collapsible navigation band (DesktopNavigation)
// and the notification center of the bell, so that the RGAA check of the lib plays them. The fronts
// put `mairie-ui` on <body>, which the band's styles are scoped under.
const items: NotificationItem[] = [
  { id: 'n1', category: 'messages', title: 'Nouveau message de Léa Roux', message: '« Le devis de l’éclairage public est arrivé. »', read: false, clickable: true, href: '/messagerie', date: '2026-01-15T09:46:00' },
  { id: 'n2', category: 'projects', title: 'Tâche assignée : relevé des compteurs', message: 'Projet Rénovation de l’école Jules-Ferry.', read: false, clickable: true, href: '/projets', date: '2026-01-15T09:15:00' },
  { id: 'n3', category: 'other', title: 'Maintenance ce soir', message: 'La messagerie sera indisponible de 22 h à 22 h 15.', read: true, date: '2026-01-14T15:40:00' },
];
const source: NotificationSource = { list: async () => items, markRead: async (ids) => ids };

function WithBodyClass({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    document.body.classList.add('mairie-ui');
    return () => document.body.classList.remove('mairie-ui');
  }, []);
  return <>{children}</>;
}

const meta: Meta<typeof AccessibleShell> = {
  title: 'Components/Navigation/AccessibleShell',
  component: AccessibleShell,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <InstanceProvider role="User" timeZone="Europe/Paris"><WithBodyClass><Story /></WithBodyClass></InstanceProvider>],
  args: {
    activeItem: 'projects',
    commune: 'Saint-André',
    user: { name: 'Marie Martin', email: 'marie@example.fr', role: 'user' },
    hrefs: { dashboard: '/', projects: '/projets', calendar: '/calendrier', messages: '/messagerie', training: '/e-learning', settings: '/parametres' },
    notificationsSource: source,
    onNavigate: fn(),
    onLogout: fn(),
    children: <h1 className="text-2xl font-semibold">Projets</h1>,
  },
};

export default meta;
export const Default: StoryObj<typeof AccessibleShell> = {};
