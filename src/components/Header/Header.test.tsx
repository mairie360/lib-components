import { act, render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { Header, notificationsLabel } from './Header';
import '@testing-library/jest-dom';

const adminUser = {
  name: 'Admin Système',
  avatarUrl: '/avatar.jpg',
  email: 'admin@mairie360.fr',
  role: 'admin',
};

describe('Header component', () => {
  it.each([undefined, {}, { role: 'admin' }])('does not expose account actions without a user identity (%p)', (user) => {
    const setSidebarOpen = jest.fn();
    render(<Header user={user} isAdmin onPageChange={jest.fn()} onLogout={jest.fn()} setSidebarOpen={setSidebarOpen} />);

    expect(screen.queryByText('Utilisateur')).not.toBeInTheDocument();
    expect(screen.queryByText('Profil')).not.toBeInTheDocument();
    expect(screen.queryByText('Déconnexion')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir la navigation' }));
    expect(setSidebarOpen).toHaveBeenCalledWith(true);
  });

  it('uses the email as the visible identity when no name is provided', () => {
    render(<Header user={{ email: 'agent@mairie.fr' }} />);

    expect(screen.getByRole('button', { name: /agent@mairie.fr/ })).toBeInTheDocument();
    expect(screen.queryByText('Utilisateur')).not.toBeInTheDocument();
  });

  it('does not invent search, notifications, or a notification count', () => {
    render(<Header user={adminUser} isAdmin />);

    expect(screen.queryByPlaceholderText('Rechercher...')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Notifications' })).not.toBeInTheDocument();
    expect(screen.getByText('Admin Système')).toBeInTheDocument();
  });

  it('wires configured search and notifications to handlers', () => {
    const onSearch = jest.fn();
    const onNotificationsClick = jest.fn();
    render(<Header user={adminUser} onSearch={onSearch} onNotificationsClick={onNotificationsClick} notificationCount={2} />);

    fireEvent.change(screen.getByRole('searchbox', { name: 'Rechercher' }), { target: { value: 'projet' } });
    fireEvent.submit(screen.getByRole('search'));
    fireEvent.click(screen.getByRole('button', { name: 'Notifications, 2 non lues' }));

    expect(onSearch).toHaveBeenCalledWith('projet');
    expect(onNotificationsClick).toHaveBeenCalledTimes(1);
    // MAIR-1094: the bell counter is the Counter component (counter tokens, never --mairie-on-action).
    const counter = screen.getByText('2');
    expect(counter).toHaveAttribute('data-m360-component', 'Counter');
    expect(counter).toHaveClass('bg-[var(--mairie-counter-background)]', 'text-[var(--mairie-on-counter)]');
    expect(counter.className).not.toContain('--mairie-on-action');
  });

  it('MAIR-1094 caps the bell counter at « 9+ » and names it', () => {
    const { rerender } = render(<Header onNotificationsClick={jest.fn()} notificationCount={12} />);
    expect(screen.getByRole('button', { name: 'Notifications, plus de 9 non lues' })).toHaveTextContent('9+');
    rerender(<Header onNotificationsClick={jest.fn()} notificationCount={0} />);
    expect(screen.getByRole('button', { name: 'Notifications' }).querySelector('[data-m360-component~="Counter"]')).toBeNull();
    expect(notificationsLabel(3)).toBe('Notifications, 3 non lues');
    expect(notificationsLabel(undefined)).toBe('Notifications');
  });

  it('opens the sidebar from the navigation button', () => {
    const setSidebarOpen = jest.fn();
    render(<Header user={adminUser} setSidebarOpen={setSidebarOpen} />);

    fireEvent.click(screen.getByRole('button', { name: 'Ouvrir la navigation' }));

    expect(setSidebarOpen).toHaveBeenCalledWith(true);
  });

  it('renders the profile dropdown content', () => {
    render(<Header user={adminUser} isAdmin onPageChange={jest.fn()} onLogout={jest.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /Admin Système/ }));

    // MAIR-1377: the artifact's account menu: the e-mail as label, « Mon profil », « Paramètres », « Se déconnecter ».
    expect(screen.getAllByText('Admin Système')).toHaveLength(1);
    expect(screen.queryByText('Nom')).not.toBeInTheDocument();
    expect(screen.queryByText('Rôle')).not.toBeInTheDocument();
    expect(screen.getByText('admin@mairie360.fr')).toBeInTheDocument();
    expect(screen.getAllByText('Administrateur')).toHaveLength(1);
    expect(screen.getByText('Mon profil')).toBeInTheDocument();
    expect(screen.getByText('Paramètres')).toBeInTheDocument();
    expect(screen.queryByText('Administration')).not.toBeInTheDocument();
    expect(screen.getByText('Se déconnecter')).toBeInTheDocument();
    expect(screen.getByText('Se déconnecter').className).not.toContain('error-text');
  });

  it('calls onPageChange from dropdown actions', () => {
    const onPageChange = jest.fn();
    render(<Header user={adminUser} isAdmin onPageChange={onPageChange} showAdministration />);

    fireEvent.click(screen.getByRole('button', { name: /Admin Système/ }));
    fireEvent.click(screen.getByText('Mon profil'));
    expect(onPageChange).toHaveBeenCalledWith('profile');

    fireEvent.click(screen.getByRole('button', { name: /Admin Système/ }));
    fireEvent.click(screen.getByText('Paramètres'));
    expect(onPageChange).toHaveBeenCalledWith('settings');

    fireEvent.click(screen.getByRole('button', { name: /Admin Système/ }));
    fireEvent.click(screen.getByText('Administration'));
    expect(onPageChange).toHaveBeenCalledWith('admin');
  });

  it('links the profile action to the profile page', () => {
    render(<Header user={adminUser} profileHref="/profil" />);

    fireEvent.click(screen.getByRole('button', { name: /Admin Système/ }));

    expect(screen.getByRole('menuitem', { name: /Mon profil/ })).toHaveAttribute('href', '/profil');
  });

  it('calls onLogout at once when the confirmation is turned off', () => {
    const onLogout = jest.fn();
    render(<Header user={adminUser} onLogout={onLogout} confirmLogout={false} />);

    fireEvent.click(screen.getByRole('button', { name: /Admin Système/ }));
    fireEvent.click(screen.getByText('Se déconnecter'));

    expect(onLogout).toHaveBeenCalled();
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });

  // MAIR-834: « Déconnexion » asks for confirmation first (Figma « Proposition — fenêtre de déconnexion »).
  describe('logout confirmation (MAIR-834)', () => {
    const open = () => {
      fireEvent.click(screen.getByRole('button', { name: /Admin Système/ }));
      fireEvent.click(screen.getByText('Se déconnecter'));
      return screen.getByRole('alertdialog', { name: 'Se déconnecter ?' });
    };

    it('opens an alert dialog focused on Annuler and calls onLogout only after « Se déconnecter »', () => {
      const onLogout = jest.fn();
      render(<Header user={adminUser} onLogout={onLogout} />);
      const dialog = open();
      expect(onLogout).not.toHaveBeenCalled();
      expect(dialog).toHaveAttribute('aria-modal', 'true');
      expect(dialog).toHaveTextContent('Vous allez être déconnecté de Mairie360 sur cet appareil. Pensez à enregistrer vos modifications en cours.');
      expect(screen.getByRole('button', { name: 'Annuler' })).toHaveFocus();
      fireEvent.click(screen.getByRole('button', { name: 'Se déconnecter' }));
      expect(onLogout).toHaveBeenCalledTimes(1);
    });

    it.each([
      ['Annuler', () => fireEvent.click(screen.getByRole('button', { name: 'Annuler' }))],
      ['the close button', () => fireEvent.click(screen.getByRole('button', { name: 'Fermer la fenêtre' }))],
      ['Escape', () => fireEvent.keyDown(screen.getByRole('alertdialog'), { key: 'Escape' })],
    ])('closes on %s and gives focus back to the account menu', (_name, dismiss) => {
      const onLogout = jest.fn();
      render(<Header user={adminUser} onLogout={onLogout} />);
      open();
      dismiss();
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Admin Système/ })).toHaveFocus();
      expect(onLogout).not.toHaveBeenCalled();
    });

    it('keeps « Se déconnecter » loading while the returned promise runs, and stays open when it fails', async () => {
      let finish!: (value?: unknown) => void; let fail!: (error: Error) => void;
      const onLogout = jest.fn()
        .mockImplementationOnce(() => new Promise((_resolve, reject) => { fail = reject; }))
        .mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }));
      render(<Header user={adminUser} onLogout={onLogout} />);
      open();
      fireEvent.click(screen.getByRole('button', { name: 'Se déconnecter' }));
      expect(screen.getByRole('button', { name: /Se déconnecter/ })).toHaveAttribute('aria-busy', 'true');
      expect(screen.getByRole('button', { name: 'Annuler' })).toBeDisabled();
      await act(async () => { fail(new Error('réseau')); });
      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: 'Se déconnecter' }));
      await act(async () => { finish(); });
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    });
  });

  // MAIR-1506: « Paramètres » and « Se déconnecter » could not be reached from the keyboard.
  describe('account menu from the keyboard (MAIR-1506)', () => {
    const openMenu = async (props: Partial<React.ComponentProps<typeof Header>>) => {
      const user = userEvent.setup();
      const view = render(<Header user={adminUser} profileHref="/profil" onPageChange={jest.fn()} onLogout={jest.fn()} {...props} />);
      const trigger = screen.getByRole('button', { name: /Admin Système/ });
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      trigger.focus(); await user.keyboard('{Enter}');
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      return { ...view, user, trigger };
    };

    it('opens on « Mon profil », announces the account and reaches « Paramètres »', async () => {
      const onPageChange = jest.fn();
      const { user, trigger, container } = await openMenu({ onPageChange });
      expect(screen.getByRole('menu', { name: /Admin Système/ })).toHaveAccessibleDescription('admin@mairie360.fr');
      expect(screen.getByRole('menuitem', { name: 'Mon profil' })).toHaveFocus();
      expect((await axe(container)).violations).toEqual([]);
      await user.keyboard('{ArrowDown}'); expect(screen.getByRole('menuitem', { name: 'Paramètres' })).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(onPageChange).toHaveBeenCalledTimes(1); expect(onPageChange).toHaveBeenCalledWith('settings');
      expect(screen.queryByRole('menu')).not.toBeInTheDocument(); expect(trigger).toHaveFocus();
    });

    it('signs out: « Se déconnecter », confirmation on Annuler, Escape back on the account button, then confirms', async () => {
      const onLogout = jest.fn();
      const { user, trigger } = await openMenu({ onLogout });
      await user.keyboard('{End}{Enter}');
      expect(screen.getByRole('alertdialog', { name: 'Se déconnecter ?' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Annuler' })).toHaveFocus(); expect(onLogout).not.toHaveBeenCalled();
      await user.keyboard('{Escape}'); expect(trigger).toHaveFocus();
      await user.keyboard('{Enter}{End} ');
      screen.getByRole('button', { name: 'Se déconnecter' }).focus(); await user.keyboard('{Enter}');
      expect(onLogout).toHaveBeenCalledTimes(1);
    });

    it('closes with Escape and gives the focus back to the account button', async () => {
      const { user, trigger } = await openMenu({});
      await user.keyboard('{Escape}');
      expect(screen.queryByRole('menu')).not.toBeInTheDocument(); expect(trigger).toHaveFocus();
    });
  });

  // MAIR-835: search as you type from the top bar.
  describe('search as you type (MAIR-835)', () => {
    it('reports every keystroke, clears with ✕ or Escape and keeps onSearch on submit', () => {
      const onSearchChange = jest.fn(); const onSearch = jest.fn();
      render(<Header user={adminUser} onSearch={onSearch} onSearchChange={onSearchChange} searchLabel="Rechercher un événement" />);
      const field = screen.getByRole('searchbox', { name: 'Rechercher un événement' });
      expect(screen.getByRole('search', { name: 'Rechercher un événement' })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Effacer la recherche' })).not.toBeInTheDocument();
      fireEvent.change(field, { target: { value: 'conseil' } });
      expect(onSearchChange).toHaveBeenLastCalledWith('conseil');
      fireEvent.submit(screen.getByRole('search'));
      expect(onSearch).toHaveBeenCalledWith('conseil');
      fireEvent.click(screen.getByRole('button', { name: 'Effacer la recherche' }));
      expect(onSearchChange).toHaveBeenLastCalledWith('');
      expect(field).toHaveValue('');
      expect(field).toHaveFocus();
      fireEvent.change(field, { target: { value: 'salle' } });
      fireEvent.keyDown(field, { key: 'Escape' });
      expect(onSearchChange).toHaveBeenLastCalledWith('');
      expect(field).toHaveValue('');
    });

    it('shows the search with onSearchChange alone and follows a controlled value', () => {
      const onSearchChange = jest.fn();
      const { rerender } = render(<Header user={adminUser} onSearchChange={onSearchChange} searchValue="mairie" />);
      expect(screen.getByRole('searchbox', { name: 'Rechercher' })).toHaveValue('mairie');
      fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'mairie annexe' } });
      expect(onSearchChange).toHaveBeenCalledWith('mairie annexe');
      expect(screen.getByRole('searchbox')).toHaveValue('mairie');
      rerender(<Header user={adminUser} onSearchChange={onSearchChange} searchValue="" />);
      expect(screen.getByRole('searchbox')).toHaveValue('');
    });
  });

  it('renders the provided avatar image', () => {
    render(<Header user={adminUser} />);

    const avatarImg = screen.getByAltText('Admin Système') as HTMLImageElement;

    expect(avatarImg).toBeInTheDocument();
    expect(avatarImg).toHaveAttribute('src', adminUser.avatarUrl);
  });

  it('renders initials when no avatar is provided', () => {
    render(<Header user={{ name: 'John Doe' }} />);

    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('hides administration for non-admin users', () => {
    render(<Header user={{ name: 'Jean User', role: 'user' }} />);

    fireEvent.click(screen.getByRole('button', { name: /Jean User/ }));

    expect(screen.getAllByText('Utilisateur')).toHaveLength(1);
    expect(screen.queryByText('Administration')).not.toBeInTheDocument();
  });

  it('formats an API user response instead of rendering raw identity data', () => {
    render(
      <Header
        user={{
          first_name: 'Admin',
          last_name: 'User',
          email: 'template.email@gmail.com',
          role: 'Admin',
          service: 'Direction générale',
        }}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /Admin User/ }));

    expect(screen.getAllByText('Admin User')).toHaveLength(1);
    expect(screen.getAllByText('Administrateur')).toHaveLength(1);
    expect(screen.getByText('template.email@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('Direction générale')).toBeInTheDocument();
    expect(screen.queryByText('[object Object]')).not.toBeInTheDocument();
  });

  describe('commune and date (MAIR-1109)', () => {
    it('shows « Mairie de Saint-André » left of the search, with a separator', () => {
      const { container } = render(<Header commune="Saint-André" showCommune onSearch={jest.fn()} />);
      const block = container.querySelector('[data-header-commune]')!;
      expect(block).toHaveTextContent('Mairie de Saint-André');
      expect(screen.getByText('Saint-André').tagName).toBe('STRONG');
      expect(screen.getByText('Saint-André')).toHaveClass('truncate', 'sm:text-xl');
      expect(block.compareDocumentPosition(screen.getByRole('search')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(container.querySelector('[data-header-separator]')).toHaveAttribute('aria-hidden', 'true');
    });

    it('MAIR-1218 shows no placeholder commune when none is given', () => {
      const { container } = render(<Header onSearch={jest.fn()} />);
      expect(container.querySelector('[data-header-commune]')).toBeNull();
      expect(container.querySelector('[data-header-separator]')).toBeNull();
      expect(screen.queryByText('Saint-André')).toBeNull();
    });

    it('keeps the caption for assistive technologies on mobile and truncates a long name', () => {
      render(<Header commune="Saint-Remy-en-Bouzemont-Saint-Genest-et-Isson" showCommune />);
      expect(screen.getByText('Mairie de')).toHaveClass('sr-only', 'sm:not-sr-only');
      expect(screen.getByText('Saint-Remy-en-Bouzemont-Saint-Genest-et-Isson')).toHaveClass('truncate');
      expect(screen.getByText('Saint-Remy-en-Bouzemont-Saint-Genest-et-Isson').parentElement).toHaveClass('min-w-0');
    });

    it('hides the commune block on demand and without separator when there is no search', () => {
      const { container, rerender } = render(<Header commune="Saint-André" showCommune={false} onSearch={jest.fn()} />);
      expect(container.querySelector('[data-header-commune]')).toBeNull();
      expect(container.querySelector('[data-header-separator]')).toBeNull();
      // MAIR-1377: hidden by default, the artifact shows the commune in the open navigation only.
      rerender(<Header commune="Saint-André" />);
      expect(container.querySelector('[data-header-commune]')).toBeNull();
      rerender(<Header commune="Saint-André" showCommune />);
      expect(container.querySelector('[data-header-commune]')).not.toBeNull();
      expect(container.querySelector('[data-header-separator]')).toBeNull();
    });

    it('shows the date by default at the start of the right zone and hides it on demand', () => {
      const { container, rerender } = render(<Header showDate={false} date="jeudi 19 novembre" onNotificationsClick={jest.fn()} />);
      expect(screen.queryByText('jeudi 19 novembre')).toBeNull();
      rerender(<Header date="jeudi 19 novembre" onNotificationsClick={jest.fn()} />);
      const date = screen.getByText('jeudi 19 novembre');
      expect(date).toHaveClass('text-sm', 'text-[var(--mairie-muted)]');
      expect(date.parentElement!.firstElementChild).toBe(date);
      expect(container.querySelector('[data-header-date]')).toBe(date);
    });

    it('falls back to today in the instance time zone when no date text is given', () => {
      const { container } = render(<Header showDate />);
      const date = container.querySelector('[data-header-date]')!;
      expect(date).toHaveAttribute('data-m360-component', 'CurrentDate');
      expect(date.textContent).not.toBe('');
    });

    it('shows the role under the name in the account button', () => {
      const { container } = render(<Header user={{ first_name: 'Marie', last_name: 'Martin', email: 'marie@mairie.fr', role: 'admin' }} />);
      const identity = container.querySelector('[data-header-identity]')!;
      expect(identity).toHaveClass('hidden', 'sm:flex', 'flex-col');
      expect(identity.textContent).toBe('Marie MartinAdministrateur');
      expect(container.querySelector('[data-header-role]')).toHaveTextContent('Administrateur');
    });

    it('truncates a long role in the account button (MAIR-1377: the menu shows the e-mail, not the role)', () => {
      const role = 'Responsable de la coordination des services techniques et de l’urbanisme';
      const { container } = render(<Header user={{ first_name: 'Marie', last_name: 'Martin', role }} />);
      expect(container.querySelector('[data-header-identity]')).toHaveClass('max-w-[12rem]', 'min-w-0');
      expect(container.querySelector('[data-header-role]')).toHaveClass('truncate');
      fireEvent.click(screen.getByRole('button', { name: /Marie Martin/ }));
      expect(screen.getAllByText(role)).toHaveLength(1);
    });

    it('omits the role line when the user has no role', () => {
      const { container } = render(<Header user={{ first_name: 'Marie', last_name: 'Martin' }} />);
      expect(container.querySelector('[data-header-role]')).toBeNull();
    });

    it('uses the shared search placeholder by default', () => {
      render(<Header onSearch={jest.fn()} />);
      expect(screen.getByPlaceholderText('Rechercher un dossier, un agent…')).toBeInTheDocument();
    });

    it('has no axe violation', async () => {
      const { container } = render(<Header showDate date="jeudi 19 novembre" onSearch={jest.fn()} onNotificationsClick={jest.fn()} notificationCount={4} />);
      expect((await axe(container)).violations).toEqual([]);
    });
  });
});
