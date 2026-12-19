import type { Meta, StoryObj } from "@storybook/react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuShortcut,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from '../components/DropdownMenu';
import { MoreHorizontal } from "lucide-react";

const meta: Meta<typeof DropdownMenu> = {
  title: "Components/DropdownMenu/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
};

export default meta;

export const Default: StoryObj<typeof DropdownMenu> = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger className="px-4 py-2 text-[var(--mairie-text)] rounded" aria-label="Plus d'actions">
        <MoreHorizontal size={20} />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Option 1</DropdownMenuItem>
        <DropdownMenuItem>Option 2</DropdownMenuItem>
        <DropdownMenuItem>Option 3</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithLabel: StoryObj<typeof DropdownMenu> = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger className="px-4 py-2 bg-[var(--mairie-action-background)] text-[var(--mairie-on-action)] rounded">
        Actions
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Mon Menu</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Modifier</DropdownMenuItem>
        <DropdownMenuItem>Dupliquer</DropdownMenuItem>
        <DropdownMenuItem>Partager</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithDeleteAction: StoryObj<typeof DropdownMenu> = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger className="px-4 py-2 bg-[var(--mairie-action-background)] text-[var(--mairie-on-action)] rounded">
        Options
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Voir les détails</DropdownMenuItem>
        <DropdownMenuItem>Modifier</DropdownMenuItem>
        <DropdownMenuItem>Dupliquer</DropdownMenuItem>
        <DropdownMenuItem>Supprimer</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const WithIcons: StoryObj<typeof DropdownMenu> = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger className="px-4 py-2 bg-[var(--mairie-action-background)] text-[var(--mairie-on-action)] rounded">
        Menu avec icônes
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>📁 Nouveau dossier</DropdownMenuItem>
        <DropdownMenuItem>📄 Nouveau fichier</DropdownMenuItem>
        <DropdownMenuItem>⚙️ Paramètres</DropdownMenuItem>
        <DropdownMenuItem>Supprimer</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

/** MAIR-1374: every part of the menu (group, shortcut, checkbox and radio items, submenu), for the RGAA check of the lib. */
export const AllParts: StoryObj<typeof DropdownMenu> = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger className="px-4 py-2 bg-[var(--mairie-action-background)] text-[var(--mairie-on-action)] rounded">
        Affichage
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Projet</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem>Ouvrir<DropdownMenuShortcut>Ctrl+O</DropdownMenuShortcut></DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked>Afficher les tâches terminées</DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup value="liste">
          <DropdownMenuRadioItem value="liste">Vue liste</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="tableau">Vue tableau</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Plus d’actions</DropdownMenuSubTrigger>
          <DropdownMenuSubContent><DropdownMenuItem>Archiver</DropdownMenuItem></DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
