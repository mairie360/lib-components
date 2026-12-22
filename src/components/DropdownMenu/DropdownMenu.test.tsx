import { createRef, useState } from 'react';
import { Modal } from '../Modal';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent } from './DropdownMenu';
import { axe } from 'jest-axe';

it('opens with a custom trigger callback, activates an action with keyboard and dismisses with Escape/outside', async () => {
  const user = userEvent.setup(); const onTrigger = jest.fn(); const onSelect = jest.fn(); const { container } = render(<DropdownMenu><DropdownMenuTrigger onClick={onTrigger}>Actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuGroup><DropdownMenuLabel>Compte</DropdownMenuLabel><DropdownMenuItem asChild onClick={onSelect}><button>Ouvrir le profil</button></DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuShortcut>Ctrl+P</DropdownMenuShortcut></DropdownMenuGroup></DropdownMenuContent></DropdownMenu>);
  await user.click(screen.getByRole('button', { name: 'Actions' })); expect(onTrigger).toHaveBeenCalledTimes(1); screen.getByRole('menuitem', { name: 'Ouvrir le profil' }).focus(); await user.keyboard('{Enter}'); expect(onSelect).toHaveBeenCalledTimes(1); expect(screen.queryByText('Compte')).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Actions' })); await user.keyboard('{Escape}'); expect(screen.queryByText('Compte')).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Actions' })); await user.click(document.body); expect(screen.queryByText('Compte')).not.toBeInTheDocument(); expect((await axe(container)).violations).toEqual([]);
});
it('does not dispatch disabled child actions and supports a controlled menu', async () => {
  const onChild = jest.fn(); const onItem = jest.fn(); const onOpenChange = jest.fn();
  render(<DropdownMenu open onOpenChange={onOpenChange}><DropdownMenuTrigger asChild><button>Actions</button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem asChild disabled onClick={onItem}><button onClick={onChild}>Refusé</button></DropdownMenuItem></DropdownMenuContent></DropdownMenu>);
  fireEvent.click(screen.getByRole('menuitem', { name: 'Refusé' })); expect(onChild).not.toHaveBeenCalled(); expect(onItem).not.toHaveBeenCalled(); expect(onOpenChange).not.toHaveBeenCalled();
});
it('delegates checked and radio choices and ignores disabled choices', () => {
  const onClick = jest.fn(); const onValueChange = jest.fn(); render(<DropdownMenu open><DropdownMenuContent><DropdownMenuCheckboxItem checked onClick={onClick}>Notifications</DropdownMenuCheckboxItem><DropdownMenuRadioGroup value="a" onValueChange={onValueChange}><DropdownMenuRadioItem value="a">Accueil</DropdownMenuRadioItem><DropdownMenuRadioItem value="b">Budget</DropdownMenuRadioItem><DropdownMenuRadioItem value="c" disabled>Archives</DropdownMenuRadioItem></DropdownMenuRadioGroup></DropdownMenuContent></DropdownMenu>);
  fireEvent.click(screen.getByText('Notifications')); expect(onClick).toHaveBeenCalledTimes(1); fireEvent.click(screen.getByText('Budget')); expect(onValueChange).toHaveBeenCalledWith('b'); fireEvent.click(screen.getByText('Archives')); expect(onValueChange).toHaveBeenCalledTimes(1);
});

// MAIR-1420: Escape in a menu opened inside a Modal closes the menu only; the next Escape closes the window.
it('MAIR-1420 Échap dans le menu ferme le menu, pas la fenêtre', async () => {
  const user = userEvent.setup(); const onClose = jest.fn();
  function Form() {
    const [open, setOpen] = useState(true);
    return <Modal open={open} title="Fiche" onClose={() => { onClose(); setOpen(false); }}><DropdownMenu><DropdownMenuTrigger>Actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem asChild><button>Archiver</button></DropdownMenuItem></DropdownMenuContent></DropdownMenu></Modal>;
  }
  render(<Form />);
  await user.click(screen.getByRole('button', { name: 'Actions' })); screen.getByRole('menuitem', { name: 'Archiver' }).focus();
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('menuitem', { name: 'Archiver' })).not.toBeInTheDocument(); expect(onClose).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Actions' })).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(onClose).toHaveBeenCalledTimes(1); expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

// An Escape pressed in a Modal opened while the menu stays open belongs to that Modal.
it('MAIR-1420 Échap dans une fenêtre ouverte par-dessus le menu ferme la fenêtre, pas le menu', async () => {
  const user = userEvent.setup(); const onClose = jest.fn();
  function Page() {
    const [open, setOpen] = useState(true);
    return <><DropdownMenu open><DropdownMenuTrigger>Actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem asChild><button>Archiver</button></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
      <Modal open={open} title="Confirmation" onClose={() => { onClose(); setOpen(false); }}><button>Confirmer</button></Modal></>;
  }
  render(<Page />);
  screen.getByRole('button', { name: 'Confirmer' }).focus();
  await user.keyboard('{Escape}');
  expect(onClose).toHaveBeenCalledTimes(1); expect(screen.getByRole('menuitem', { name: 'Archiver' })).toBeInTheDocument();
});

// MAIR-1506: WAI-ARIA menu button pattern. The entries were bare `div`s, out of reach of the keyboard.
describe('MAIR-1506 menu au clavier', () => {
  const item = (name: string) => screen.getByRole('menuitem', { name });
  const trigger = () => screen.getByRole('button', { name: 'Compte' });
  const setup = () => {
    const user = userEvent.setup(); const onSettings = jest.fn(); const onLocked = jest.fn(); const onLogout = jest.fn();
    const view = render(<><DropdownMenu><DropdownMenuTrigger>Compte</DropdownMenuTrigger><DropdownMenuContent>
      <DropdownMenuItem disabled onClick={onLocked}>Verrouillé</DropdownMenuItem>
      <DropdownMenuItem onClick={onSettings}>Paramètres</DropdownMenuItem>
      <DropdownMenuItem asChild><a href="#profil">Mon profil</a></DropdownMenuItem>
      <DropdownMenuItem asChild disabled onClick={onLocked}><a href="#refuse">Refusé</a></DropdownMenuItem>
      <DropdownMenuItem onClick={onLogout}>Se déconnecter</DropdownMenuItem>
    </DropdownMenuContent></DropdownMenu><button>Après</button></>);
    return { ...view, user, onSettings, onLocked, onLogout };
  };

  it.each(['{Enter}', ' ', '{ArrowDown}'])('opens with %p on the first enabled entry, in a menu named by its trigger', async (key) => {
    const { user, container } = setup();
    await user.tab(); expect(trigger()).toHaveFocus();
    expect(trigger()).toHaveAttribute('aria-haspopup', 'menu'); expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    await user.keyboard(key);
    expect(screen.getByRole('menu', { name: 'Compte' })).toBeInTheDocument();
    expect(trigger()).toHaveAttribute('aria-expanded', 'true'); expect(item('Paramètres')).toHaveFocus();
    expect((await axe(container)).violations).toEqual([]);
  });

  it('opens on the last entry with ArrowUp, then moves with the arrows, Home and End over the enabled entries', async () => {
    const { user } = setup();
    await user.tab(); await user.keyboard('{ArrowUp}'); expect(item('Se déconnecter')).toHaveFocus();
    await user.keyboard('{ArrowDown}'); expect(item('Paramètres')).toHaveFocus();
    await user.keyboard('{ArrowDown}'); expect(item('Mon profil')).toHaveFocus();
    await user.keyboard('{ArrowDown}'); expect(item('Se déconnecter')).toHaveFocus();
    await user.keyboard('{ArrowUp}'); expect(item('Mon profil')).toHaveFocus();
    await user.keyboard('{Home}'); expect(item('Paramètres')).toHaveFocus();
    await user.keyboard('{ArrowUp}'); expect(item('Se déconnecter')).toHaveFocus();
    await user.keyboard('{Home}{End}'); expect(item('Se déconnecter')).toHaveFocus();
  });

  it.each(['{Enter}', ' '])('activates the entry once with %p, closes and gives the focus back to the trigger', async (key) => {
    const { user, onLogout, onSettings } = setup();
    await user.tab(); await user.keyboard(`{Enter}{End}${key}`);
    expect(onLogout).toHaveBeenCalledTimes(1); expect(onSettings).not.toHaveBeenCalled();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument(); expect(trigger()).toHaveFocus();
  });

  it.each(['{Escape}', '{Tab}', '{Shift>}{Tab}{/Shift}'])('closes with %p and gives the focus back to the trigger', async (key) => {
    const { user, onSettings } = setup();
    await user.tab(); await user.keyboard(`{Enter}${key}`);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument(); expect(trigger()).toHaveFocus();
    expect(trigger()).toHaveAttribute('aria-expanded', 'false'); expect(onSettings).not.toHaveBeenCalled();
  });

  it.each(['Verrouillé', 'Refusé'])('announces the disabled entry « %s » and never activates it', async (name) => {
    const { user, onLocked } = setup();
    await user.tab(); await user.keyboard('{Enter}');
    expect(item(name)).toHaveAttribute('aria-disabled', 'true');
    item(name).focus(); await user.keyboard('{Enter} '); fireEvent.click(item(name));
    expect(onLocked).not.toHaveBeenCalled(); expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('does not choose the first entry while the Enter that opened the menu is held down', async () => {
    const { user, onSettings } = setup();
    await user.tab(); await user.keyboard('{Enter>5/}');
    expect(item('Paramètres')).toHaveFocus(); expect(onSettings).not.toHaveBeenCalled();
  });

  it('keeps the focus on the current entry when the parent renders again with an inline onOpenChange', async () => {
    const user = userEvent.setup();
    const menu = () => <DropdownMenu onOpenChange={() => undefined}><DropdownMenuTrigger>Compte</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Un</DropdownMenuItem><DropdownMenuItem>Deux</DropdownMenuItem></DropdownMenuContent></DropdownMenu>;
    const { rerender } = render(menu());
    await user.tab(); await user.keyboard('{Enter}{ArrowDown}'); rerender(menu());
    expect(item('Deux')).toHaveFocus();
  });

  it('asChild: the trigger announces its state and keeps the ref, id and handlers of its child', async () => {
    const user = userEvent.setup(); const ref = createRef<HTMLButtonElement>(); const onClick = jest.fn(); const onKeyDown = jest.fn(); const onTrigger = jest.fn();
    render(<DropdownMenu><DropdownMenuTrigger asChild onClick={onTrigger}><button ref={ref} id="compte" onClick={onClick} onKeyDown={onKeyDown}>Compte</button></DropdownMenuTrigger>
      <DropdownMenuContent><DropdownMenuItem>Paramètres</DropdownMenuItem></DropdownMenuContent></DropdownMenu>);
    expect(ref.current).toBe(trigger()); expect(trigger()).toHaveAttribute('id', 'compte');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false'); expect(trigger()).toHaveAttribute('aria-haspopup', 'menu');
    await user.tab(); await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1); expect(onTrigger).toHaveBeenCalledTimes(1); expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(trigger()).toHaveAttribute('aria-expanded', 'true'); expect(screen.getByRole('menu', { name: 'Compte' })).toBeInTheDocument();
    await user.keyboard('{Escape}'); expect(trigger()).toHaveFocus(); expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  });

  it.each([['{Enter}', 'link'], [' ', 'link'], ['{Enter}', 'button'], [' ', 'button'], ['{Enter}', 'nested'], [' ', 'nested']])('%p follows a %s entry once', async (key, kind) => {
    const user = userEvent.setup(); const onChild = jest.fn((event: React.MouseEvent) => event.preventDefault()); const onSelect = jest.fn();
    render(<DropdownMenu><DropdownMenuTrigger>Compte</DropdownMenuTrigger><DropdownMenuContent>
      {kind === 'nested' ? <DropdownMenuItem onClick={onSelect}><a href="#a" onClick={onChild}>Ouvrir</a></DropdownMenuItem>
        : <DropdownMenuItem asChild onClick={onSelect}>{kind === 'link' ? <a href="#a" onClick={onChild}>Ouvrir</a> : <button onClick={onChild}>Ouvrir</button>}</DropdownMenuItem>}
    </DropdownMenuContent></DropdownMenu>);
    await user.tab(); await user.keyboard(`{Enter}${key}`);
    expect(onChild).toHaveBeenCalledTimes(1); expect(onSelect).toHaveBeenCalledTimes(1); expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  // Mairie360_Web_Service already adds roles and keys around the lib (`use-menu-keyboard.ts`, the project menus).
  it('lets the keys, roles and name of the caller come first', async () => {
    const user = userEvent.setup(); const onChoose = jest.fn(); const onOther = jest.fn();
    render(<DropdownMenu open><DropdownMenuTrigger>Compte</DropdownMenuTrigger><DropdownMenuContent aria-label="Actions" onKeyDown={(event) => { if (event.key === 'ArrowDown') { event.preventDefault(); screen.getByText('Trois').focus(); } }}>
      <DropdownMenuItem tabIndex={0} onClick={onChoose} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); event.currentTarget.click(); } }}>Un</DropdownMenuItem>
      <DropdownMenuItem onClick={onOther}>Deux</DropdownMenuItem><DropdownMenuItem>Trois</DropdownMenuItem></DropdownMenuContent></DropdownMenu>);
    expect(screen.getByRole('menu', { name: 'Actions' })).toBeInTheDocument(); expect(item('Un')).toHaveFocus(); expect(item('Un')).toHaveAttribute('tabindex', '0');
    await user.keyboard('{Enter}'); expect(onChoose).toHaveBeenCalledTimes(1);
    item('Un').focus(); await user.keyboard('{ArrowDown}'); expect(item('Trois')).toHaveFocus(); expect(onOther).not.toHaveBeenCalled();
  });

  it('reaches the checkbox, radio and sub entries, with their state', async () => {
    const user = userEvent.setup(); const onCheck = jest.fn(); const onLocked = jest.fn(); const onValueChange = jest.fn(); const onArchive = jest.fn();
    const { container } = render(<DropdownMenu><DropdownMenuTrigger>Compte</DropdownMenuTrigger><DropdownMenuContent>
      <DropdownMenuCheckboxItem checked onClick={onCheck}>Terminées</DropdownMenuCheckboxItem><DropdownMenuCheckboxItem disabled onClick={onLocked}>Masquées</DropdownMenuCheckboxItem><DropdownMenuSeparator />
      <DropdownMenuRadioGroup value="a" onValueChange={onValueChange}><DropdownMenuRadioItem value="a">Liste</DropdownMenuRadioItem><DropdownMenuRadioItem value="b">Tableau</DropdownMenuRadioItem><DropdownMenuRadioItem value="c" disabled>Frise</DropdownMenuRadioItem></DropdownMenuRadioGroup>
      <DropdownMenuSub><DropdownMenuSubTrigger>Plus</DropdownMenuSubTrigger><DropdownMenuSubContent><DropdownMenuItem onClick={onArchive}>Archiver</DropdownMenuItem></DropdownMenuSubContent></DropdownMenuSub>
    </DropdownMenuContent></DropdownMenu>);
    await user.tab(); await user.keyboard('{Enter}');
    expect(screen.getByRole('menuitemcheckbox', { name: 'Terminées' })).toHaveFocus(); expect(screen.getByRole('menuitemcheckbox', { name: 'Terminées' })).toBeChecked();
    expect((await axe(container)).violations).toEqual([]);
    await user.keyboard(' '); expect(onCheck).toHaveBeenCalledTimes(1);
    await user.keyboard('{ArrowDown}'); expect(screen.getByRole('menuitemradio', { name: 'Liste' })).toHaveFocus(); expect(screen.getByRole('menuitemradio', { name: 'Liste' })).toBeChecked();
    await user.keyboard('{ArrowDown}{Enter}'); expect(onValueChange).toHaveBeenCalledTimes(1); expect(onValueChange).toHaveBeenCalledWith('b');
    screen.getByRole('menuitemcheckbox', { name: 'Masquées' }).focus(); await user.keyboard('{Enter}'); fireEvent.click(screen.getByText('Masquées')); expect(onLocked).not.toHaveBeenCalled();
    await user.keyboard('{End}{Enter}'); expect(onArchive).toHaveBeenCalledTimes(1); expect(trigger()).toHaveFocus();
  });

  it('reaches an entry whose caller gave it another role, and passes over the hidden ones', async () => {
    const user = userEvent.setup();
    // jsdom focuses a hidden element, which a browser refuses.
    const refuse = (node: HTMLElement | null) => { if (node) node.focus = () => undefined; };
    render(<DropdownMenu><DropdownMenuTrigger>Compte</DropdownMenuTrigger><DropdownMenuContent>
      <DropdownMenuItem asChild><button ref={refuse}>Caché</button></DropdownMenuItem>
      <DropdownMenuItem asChild><button role="button">Ouvrir</button></DropdownMenuItem>
      <DropdownMenuItem asChild><button ref={refuse}>Caché aussi</button></DropdownMenuItem>
      <DropdownMenuItem>Fermer</DropdownMenuItem>
    </DropdownMenuContent></DropdownMenu>);
    await user.tab(); await user.keyboard('{Enter}'); expect(screen.getByRole('button', { name: 'Ouvrir' })).toHaveFocus();
    await user.keyboard('{ArrowDown}'); expect(item('Fermer')).toHaveFocus();
    await user.keyboard('{ArrowDown}'); expect(screen.getByRole('button', { name: 'Ouvrir' })).toHaveFocus();
    await user.keyboard('{ArrowUp}'); expect(item('Fermer')).toHaveFocus();
  });

  it.each(['{Enter}', ' '])('%p opens the menu once from a focusable child that is not a button', async (key) => {
    const user = userEvent.setup(); const onOpenChange = jest.fn();
    render(<DropdownMenu onOpenChange={onOpenChange}><DropdownMenuTrigger asChild><span role="button" tabIndex={0}>Compte</span></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Un</DropdownMenuItem></DropdownMenuContent></DropdownMenu>);
    await user.tab(); await user.keyboard(key);
    expect(onOpenChange.mock.calls).toEqual([[true]]); expect(item('Un')).toHaveFocus();
  });

  it.each(['{Enter}', ' '])('%p opens the menu once from a link', async (key) => {
    const user = userEvent.setup(); const onOpenChange = jest.fn();
    render(<DropdownMenu onOpenChange={onOpenChange}><DropdownMenuTrigger asChild><a href="#compte">Compte</a></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Un</DropdownMenuItem></DropdownMenuContent></DropdownMenu>);
    await user.tab(); await user.keyboard(key);
    expect(onOpenChange.mock.calls).toEqual([[true]]); expect(item('Un')).toHaveFocus();
  });

  it('keeps the focus where the handler of an entry sends it', async () => {
    const user = userEvent.setup();
    render(<DropdownMenu><DropdownMenuTrigger>Compte</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Un</DropdownMenuItem><DropdownMenuItem onFocus={() => screen.getByRole('textbox').focus()}>Deux<input aria-label="Filtre" /></DropdownMenuItem><DropdownMenuItem>Trois</DropdownMenuItem></DropdownMenuContent></DropdownMenu>);
    await user.tab(); await user.keyboard('{Enter}{Home}'); expect(item('Un')).toHaveFocus();
    await user.keyboard('{ArrowDown}'); expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('RGAA 11.6: only a named wrapper is a group', () => {
    render(<DropdownMenu open><DropdownMenuContent><DropdownMenuGroup><DropdownMenuItem>Un</DropdownMenuItem></DropdownMenuGroup><DropdownMenuRadioGroup aria-label="Vue" value="a"><DropdownMenuRadioItem value="a">Liste</DropdownMenuRadioItem></DropdownMenuRadioGroup><DropdownMenuSub><DropdownMenuSubContent>Plus</DropdownMenuSubContent></DropdownMenuSub></DropdownMenuContent></DropdownMenu>);
    expect(screen.getAllByRole('group')).toEqual([screen.getByRole('group', { name: 'Vue' })]);
  });

  it('a sub trigger with an action is an entry, disabled or not', async () => {
    const user = userEvent.setup(); const onMore = jest.fn();
    const menu = (disabled: boolean) => <DropdownMenu open><DropdownMenuContent><DropdownMenuSub><DropdownMenuSubTrigger disabled={disabled} onClick={onMore}>Plus</DropdownMenuSubTrigger></DropdownMenuSub></DropdownMenuContent></DropdownMenu>;
    const { rerender } = render(menu(false));
    expect(item('Plus')).toHaveFocus(); await user.keyboard('{Enter}'); expect(onMore).toHaveBeenCalledTimes(1);
    rerender(menu(true)); await user.keyboard('{Enter}'); fireEvent.click(item('Plus')); expect(onMore).toHaveBeenCalledTimes(1);
  });

  const inModal = (menu: React.ReactNode) => <Modal open title="Fiche" onClose={() => undefined}>{menu}</Modal>;

  it.each(['{Tab}', '{Shift>}{Tab}{/Shift}'])('%p on the last control of a Modal closes the menu and goes back to its trigger', async (key) => {
    const user = userEvent.setup();
    render(inModal(<DropdownMenu><DropdownMenuTrigger>Compte</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem asChild><button>Archiver</button></DropdownMenuItem></DropdownMenuContent></DropdownMenu>));
    trigger().focus(); await user.keyboard('{Enter}'); expect(item('Archiver')).toHaveFocus();
    await user.keyboard(key);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument(); expect(trigger()).toHaveFocus();
  });

  it('in a Modal, does not undo the focus move a caller makes on Tab', async () => {
    const user = userEvent.setup();
    render(inModal(<><button>Ailleurs</button><DropdownMenu><DropdownMenuTrigger>Compte</DropdownMenuTrigger><DropdownMenuContent>
      <DropdownMenuItem asChild><button onKeyDown={(event) => { if (event.key === 'Tab') { event.preventDefault(); screen.getByText('Ailleurs').focus(); } }}>Archiver</button></DropdownMenuItem></DropdownMenuContent></DropdownMenu></>));
    trigger().focus(); await user.keyboard('{Enter}{Tab}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument(); expect(screen.getByRole('button', { name: 'Ailleurs' })).toHaveFocus();
  });

  it('leaves the focus in the Modal when the trigger of the menu is outside it', async () => {
    const user = userEvent.setup();
    render(<DropdownMenu open><DropdownMenuTrigger>Compte</DropdownMenuTrigger>{inModal(<DropdownMenuContent><DropdownMenuItem asChild><button>Archiver</button></DropdownMenuItem></DropdownMenuContent>)}</DropdownMenu>);
    item('Archiver').focus(); await user.keyboard('{Tab}');
    expect(screen.getByRole('button', { name: 'Fermer la fenêtre' })).toHaveFocus();
  });

  it('leaves the keys of a field or of a dialog inside the menu to them', async () => {
    const user = userEvent.setup();
    render(<DropdownMenu open><DropdownMenuContent><input aria-label="Filtre" /><DropdownMenuItem>Un</DropdownMenuItem><Modal open title="Au-dessus" onClose={() => undefined}><button>Confirmer</button></Modal></DropdownMenuContent></DropdownMenu>);
    const field = screen.getByRole('textbox', { name: 'Filtre' }); field.focus(); await user.keyboard('{ArrowDown}'); expect(field).toHaveFocus();
    const confirm = screen.getByRole('button', { name: 'Confirmer' }); confirm.focus(); await user.keyboard('{ArrowDown}'); expect(confirm).toHaveFocus();
  });

  it('still opens, chooses and closes with the mouse', async () => {
    const { user, onSettings } = setup();
    await user.click(trigger()); await user.click(item('Paramètres'));
    expect(onSettings).toHaveBeenCalledTimes(1); expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    await user.click(trigger()); await user.click(screen.getByRole('button', { name: 'Après' }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument(); expect(screen.getByRole('button', { name: 'Après' })).toHaveFocus();
  });
});
