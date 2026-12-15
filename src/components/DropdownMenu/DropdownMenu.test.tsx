import { useState } from 'react';
import { Modal } from '../Modal';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuSeparator, DropdownMenuShortcut } from './DropdownMenu';
import { axe } from 'jest-axe';

it('opens with a custom trigger callback, activates an action with keyboard and dismisses with Escape/outside', async () => {
  const user = userEvent.setup(); const onTrigger = jest.fn(); const onSelect = jest.fn(); const { container } = render(<DropdownMenu><DropdownMenuTrigger onClick={onTrigger}>Actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuGroup><DropdownMenuLabel>Compte</DropdownMenuLabel><DropdownMenuItem asChild onClick={onSelect}><button>Ouvrir le profil</button></DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuShortcut>Ctrl+P</DropdownMenuShortcut></DropdownMenuGroup></DropdownMenuContent></DropdownMenu>);
  await user.click(screen.getByRole('button', { name: 'Actions' })); expect(onTrigger).toHaveBeenCalledTimes(1); screen.getByRole('button', { name: 'Ouvrir le profil' }).focus(); await user.keyboard('{Enter}'); expect(onSelect).toHaveBeenCalledTimes(1); expect(screen.queryByText('Compte')).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Actions' })); await user.keyboard('{Escape}'); expect(screen.queryByText('Compte')).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Actions' })); await user.click(document.body); expect(screen.queryByText('Compte')).not.toBeInTheDocument(); expect((await axe(container)).violations).toEqual([]);
});
it('does not dispatch disabled child actions and supports a controlled menu', async () => {
  const onChild = jest.fn(); const onItem = jest.fn(); const onOpenChange = jest.fn();
  render(<DropdownMenu open onOpenChange={onOpenChange}><DropdownMenuTrigger asChild><button>Actions</button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem asChild disabled onClick={onItem}><button onClick={onChild}>Refusé</button></DropdownMenuItem></DropdownMenuContent></DropdownMenu>);
  fireEvent.click(screen.getByRole('button', { name: 'Refusé' })); expect(onChild).not.toHaveBeenCalled(); expect(onItem).not.toHaveBeenCalled(); expect(onOpenChange).not.toHaveBeenCalled();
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
  await user.click(screen.getByRole('button', { name: 'Actions' })); screen.getByRole('button', { name: 'Archiver' }).focus();
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('button', { name: 'Archiver' })).not.toBeInTheDocument(); expect(onClose).not.toHaveBeenCalled();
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
  expect(onClose).toHaveBeenCalledTimes(1); expect(screen.getByRole('button', { name: 'Archiver' })).toBeInTheDocument();
});
