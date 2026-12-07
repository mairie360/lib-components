import React__default from 'react';
import { LucideIcon } from 'lucide-react';
import { Tone, Size } from '@mairie360/lib-components/theme';
import { a as NotificationItem } from './NotificationCenter-B7IuJwPJ.cjs';

type AlertSize = Extract<Size, 's' | 'm' | 'l'>;
interface AlertProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
    title: string;
    description?: React__default.ReactNode;
    tone?: Tone;
    size?: AlertSize;
    icon?: LucideIcon;
    /** Inline action (« Réessayer », « Voir ») rendered as an outline button of the tone. */
    actionLabel?: string;
    onAction?: () => void;
    /** Shows the close button. */
    onDismiss?: () => void;
    dismissLabel?: string;
}
/**
 * In-page banner at the place of its subject, kept while the situation lasts
 * (MAIR-608, Figma `Base/Alert`). Danger alerts are announced assertively.
 * Prefer `ErrorAlert`, `WarningAlert`, `InfoAlert`, `SuccessAlert`, `UnavailableAlert`.
 */
declare const Alert: React__default.ForwardRefExoticComponent<AlertProps & React__default.RefAttributes<HTMLDivElement>>;
type AlertPresetProps = Omit<AlertProps, 'tone' | 'title'> & {
    title?: string;
};
/** Failure shown at the place of the problem. */
declare const ErrorAlert: React__default.ForwardRefExoticComponent<Omit<AlertProps, "title" | "tone"> & {
    title?: string;
} & React__default.RefAttributes<HTMLDivElement>>;
/** Warning before an action. */
declare const WarningAlert: React__default.ForwardRefExoticComponent<Omit<AlertProps, "title" | "tone"> & {
    title?: string;
} & React__default.RefAttributes<HTMLDivElement>>;
declare const InfoAlert: React__default.ForwardRefExoticComponent<Omit<AlertProps, "title" | "tone"> & {
    title?: string;
} & React__default.RefAttributes<HTMLDivElement>>;
/** In-page confirmation. */
declare const SuccessAlert: React__default.ForwardRefExoticComponent<Omit<AlertProps, "title" | "tone"> & {
    title?: string;
} & React__default.RefAttributes<HTMLDivElement>>;
/** Service unavailable with a retry action: pass `onAction`. */
declare const UnavailableAlert: React__default.ForwardRefExoticComponent<Omit<AlertProps, "title" | "tone"> & {
    title?: string;
} & React__default.RefAttributes<HTMLDivElement>>;
declare const AlertPresets: {
    readonly error: React__default.ForwardRefExoticComponent<Omit<AlertProps, "title" | "tone"> & {
        title?: string;
    } & React__default.RefAttributes<HTMLDivElement>>;
    readonly warning: React__default.ForwardRefExoticComponent<Omit<AlertProps, "title" | "tone"> & {
        title?: string;
    } & React__default.RefAttributes<HTMLDivElement>>;
    readonly info: React__default.ForwardRefExoticComponent<Omit<AlertProps, "title" | "tone"> & {
        title?: string;
    } & React__default.RefAttributes<HTMLDivElement>>;
    readonly success: React__default.ForwardRefExoticComponent<Omit<AlertProps, "title" | "tone"> & {
        title?: string;
    } & React__default.RefAttributes<HTMLDivElement>>;
    readonly unavailable: React__default.ForwardRefExoticComponent<Omit<AlertProps, "title" | "tone"> & {
        title?: string;
    } & React__default.RefAttributes<HTMLDivElement>>;
};

interface AvatarProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children'> {
    src?: string;
    /** Person's name: alt text of the photo and source of the initials. */
    alt?: string;
    /** Replaces the initials computed from `alt` when the image is missing or fails. */
    fallback?: React__default.ReactNode;
    /** Diameter on the shared avatar scale (xs 20 … xl 56 px). */
    size?: Size;
}
/** « Marie Martin » → « MM », « marie.martin@mairie.fr » → « M ». */
declare function initialsOf(name: string | undefined): string;
/** Module identity colours an initials avatar can take; the initials use `--mairie-on-avatar-<colour>` (4.5:1 in Light and Dark). */
declare const avatarColours: readonly ["dashboard", "projects", "calendar", "messaging", "training"];
/** Stable colour of a person: the same name always gets the same module colour. */
declare function avatarColourOf(name: string | undefined): (typeof avatarColours)[number];
/** A person's avatar: photo or initials on a colour derived from the name, on the shared scale (MAIR-608, Figma `Base/Avatar`). Brick of UserIdentity and AvatarStack. */
declare function Avatar({ className, src, alt, fallback, size, style, ...props }: AvatarProps): React__default.JSX.Element;

type AvatarStackSize = Extract<Size, 's' | 'm' | 'l'>;
interface AvatarStackPerson {
    name: string;
    src?: string;
}
interface AvatarStackProps extends Omit<React__default.HTMLAttributes<HTMLUListElement>, 'children'> {
    /** Accessible name, e.g. « Membres du projet ». */
    label: string;
    people: AvatarStackPerson[];
    /** Avatars shown before the « +n » counter. */
    max?: number;
    size?: AvatarStackSize;
}
/** Overlapping avatars with « +n » (MAIR-608, Figma `Base/AvatarStack`). Every person stays in the list for assistive technology. */
declare const AvatarStack: ({ label, people, max, size, className, ...props }: AvatarStackProps) => React__default.JSX.Element;

type AvatarGroupSize = 's' | 'm';
interface AvatarGroupProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'children' | 'onClick'> {
    /** The people shown (photo, else initials of the name). */
    people: AvatarStackPerson[];
    /** Avatars shown before the overflow; 3 by default. */
    max?: number;
    /** Total shown after the avatars (« 6 »), e.g. when `people` is only a sample. Without it the stack shows « +n ». */
    count?: number;
    size?: AvatarGroupSize;
    /** The group is a button (opens the member management). */
    onClick?: React__default.MouseEventHandler<HTMLElement>;
    /** The group is a link to the member management. */
    href?: string;
    /** Accessible name; default « 6 membres » (static) or « 6 membres, gérer les membres » (button or link). */
    label?: string;
}
/**
 * Members of a group, a project or an event (MAIR-1153, Figma `AvatarGroup`): overlapping avatars (−8 px,
 * 2 px surface outline, through AvatarStack) with or without the total. With `onClick` / `href` the whole
 * group is one accessible button or link (« 6 membres, gérer les membres »), its avatars decorative.
 */
declare const AvatarGroup: ({ people, max, count, size, onClick, href, label, className, style, ...props }: AvatarGroupProps) => React__default.JSX.Element;

type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'link';
interface ButtonProps extends Omit<React__default.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** Text of the button; `children` may replace it for rich content. */
    label?: string;
    children?: React__default.ReactNode;
    /** solid = main action, outline = secondary action, ghost = discreet action, link = looks like a link. */
    variant?: ButtonVariant;
    /** Semantic colour; the normalised presets (CreateButton, DeleteButton…) pick it for you. */
    tone?: Tone;
    /** Height, padding, text and icon follow the shared scale (xs 24 px … xl 56 px). */
    size?: Size;
    /** Shows a spinner, sets aria-busy and disables the button while an action is pending. */
    loading?: boolean;
    /** Leading (default) or trailing lucide icon. */
    icon?: LucideIcon;
    iconPosition?: 'start' | 'end';
    fullWidth?: boolean;
    /**
     * MAIR-842: navigation target. With `href` (and not disabled nor loading) the button renders a
     * real `<a>` with the same look: new tab, address on hover, link role for screen readers.
     */
    href?: string;
    target?: React__default.AnchorHTMLAttributes<HTMLAnchorElement>['target'];
    rel?: string;
    download?: React__default.AnchorHTMLAttributes<HTMLAnchorElement>['download'];
}
/** Classes and inline tokens of one variant × tone; shared with IconButton and LinkButton. */
declare function buttonAppearance(variant: ButtonVariant, tone: Tone): {
    className: string;
    style: React__default.CSSProperties;
};
/** Inline size tokens shared by every button-like control. */
declare function buttonSizing(size: Size, square?: boolean): React__default.CSSProperties;
/**
 * The one button of the fronts (MAIR-608, Figma `Base/Button/*`). Prefer the
 * normalised presets (`CreateButton`, `SaveButton`, `DeleteButton`…) and fall
 * back to this base for a new case.
 */
declare const Button: React__default.ForwardRefExoticComponent<ButtonProps & React__default.RefAttributes<HTMLButtonElement>>;

/** A preset fixes the label, icon, variant and tone of a button role; every prop can still be overridden. */
type ButtonPresetProps = Omit<ButtonProps, 'label'> & {
    label?: string;
};
/** Créer / Nouveau: opens a creation form or modal. */
declare const CreateButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Enregistrer: submits a form; pass `loading` while saving. */
declare const SaveButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Annuler: leaves without saving. */
declare const CancelButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Modifier: switches an item to edit mode. */
declare const EditButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/**
 * The red rule (MAIR-1095): red is kept for deletions, always on the danger tokens. Solid = critical
 * (ConfirmDeleteButton, inside the confirmation), outline = not critical (DeleteButton), ghost =
 * discreet (DeleteGhostButton, in a list or a toolbar).
 */
/** Supprimer / Retirer: asks for a deletion, always followed by a ConfirmModal. */
declare const DeleteButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** MAIR-1095: Supprimer, discreet (Figma `Button/DeleteGhost`): a deletion inside a row, a card or a toolbar. */
declare const DeleteGhostButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Confirmer la suppression: the final confirmation inside the dialog. */
declare const ConfirmDeleteButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Actualiser: reloads the data of a panel. */
declare const RefreshButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Réessayer: retries after an error or unavailable state. */
declare const RetryButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Fermer: closes a modal, drawer or notice. */
declare const CloseButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Retour / Retour à la connexion. */
declare const BackButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Envoyer: sends a message or a request. */
declare const SendButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Télécharger: downloads a file or an export. */
declare const DownloadButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** MAIR-1071: Se connecter avec une passkey (Figma `Button/Passkey`): signs in with a WebAuthn credential. */
declare const PasskeyButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** MAIR-1071: Créer une passkey (Figma `Button/CreatePasskey`): registers a WebAuthn credential. */
declare const CreatePasskeyButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** Déconnexion. */
declare const LogoutButton: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
    label?: string;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** The presets by role, for consumers that pick one by name (`ButtonPresets.delete`). */
declare const ButtonPresets: {
    readonly create: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly save: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly cancel: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly edit: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly delete: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly deleteGhost: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly confirmDelete: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly refresh: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly retry: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly close: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly back: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly send: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly download: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly logout: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly passkey: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
    readonly createPasskey: React__default.ForwardRefExoticComponent<Omit<ButtonProps, "label"> & {
        label?: string;
    } & React__default.RefAttributes<HTMLButtonElement>>;
};

/**
 * Date maths of Calendar, DatePicker and DateRangePicker (MAIR-1099). Calendar days only, in local time:
 * values travel as ISO `YYYY-MM-DD` strings, never through `Date.toISOString()` (which shifts to UTC and
 * can move the day). No dependency: native `Date` built from year, month and day.
 */
/** Ways a day can be refused: a list of ISO days or a predicate. */
type DisabledDates = readonly string[] | ((iso: string) => boolean);
interface DateBounds {
    /** First selectable day (ISO), included. */
    min?: string | null;
    /** Last selectable day (ISO), included. */
    max?: string | null;
    disabledDates?: DisabledDates;
}
/** French month names, January first (« janvier »…). */
declare const frenchMonths: readonly ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
/** French weekday names, Monday first (the French week). */
declare const frenchWeekdays: readonly ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
/** Abbreviations of the column headers, Monday first. */
declare const frenchWeekdayInitials: readonly ["L", "M", "M", "J", "V", "S", "D"];
/** Parses `YYYY-MM-DD` as a local date at midnight; null for anything else or an impossible day (2026-02-30). */
declare function parseIsoDate(value: string | null | undefined): Date | null;
/** ISO `YYYY-MM-DD` of a local date. */
declare function toIsoDate(date: Date): string;
/** Today in local time, as ISO. */
declare const todayIso: (now?: Date) => string;
/** `days` days after (or before, when negative) an ISO day. */
declare function addDays(iso: string, days: number): string;
/** Same day `months` months later, clamped to the end of the target month (31 janvier + 1 mois = 28/29 février). */
declare function addMonths(iso: string, months: number): string;
/** Monday of the week of an ISO day. */
declare function startOfWeek(iso: string): string;
/** 0 for Monday … 6 for Sunday. */
declare function weekdayIndex(iso: string): number;
/** First day of the month of an ISO day. */
declare const startOfMonth: (iso: string) => string;
/** Last day of the month of an ISO day. */
declare function endOfMonth(iso: string): string;
/** The 6 weeks × 7 days (Monday first) shown for the month of an ISO day: same height whatever the month. */
declare function monthWeeks(iso: string): string[][];
/** Number of calendar days from `start` to `end`, both included (3 → 9 déc. = 7). */
declare function rangeDayCount(start: string, end: string): number;
/** ISO strings compare as text; the smaller one first. */
declare const minIso: (a: string, b: string) => string;
declare const maxIso: (a: string, b: string) => string;
/** Day outside `min`/`max` or listed / matched by `disabledDates`. */
declare function isDateDisabled(iso: string, { min, max, disabledDates }?: DateBounds): boolean;
/** Brings an ISO day back inside `min`/`max` (keyboard focus never leaves the bounds). */
declare function clampIso(iso: string, { min, max }?: DateBounds): string;
/** Date written in full: « jeudi 3 décembre 2026 » (« 1er » on the first of the month). */
declare function formatFullDate(iso: string): string;
/** Short form for narrow fields: « 3 déc. 2026 ». */
declare function formatShortDate(iso: string): string;
/** Title of a month: « décembre 2026 ». */
declare function formatMonthYear(iso: string): string;
/** A period in short: « 3 – 9 déc. 2026 », « 28 nov. – 3 déc. 2026 », « 28 déc. 2026 – 3 janv. 2027 », or one day. */
declare function formatDateRange(start: string, end: string): string;
/** « 1 jour », « 7 jours ». */
declare const formatDayCount: (count: number) => string;

type CalendarView = 'days' | 'months' | 'years';
interface CalendarProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'>, DateBounds {
    /** Chosen day (ISO `YYYY-MM-DD`). */
    value?: string | null;
    /** Called with the ISO day picked (click or Entrée); disabled days are never sent. */
    onChange?: (iso: string) => void;
    /** First day of a period (DateRangePicker). */
    rangeStart?: string | null;
    /** Last day of a period; with `rangePreview` it is the hovered day, not a choice yet. */
    rangeEnd?: string | null;
    rangePreview?: boolean;
    /** Hovered or focused day (null when the pointer leaves the grid), for the period preview. */
    onDayHover?: (iso: string | null) => void;
    /** Days that carry events: a dot under the number. */
    events?: readonly string[];
    /** View shown first: `years` for a birth date. */
    defaultView?: CalendarView;
    /** A day of the month shown first; the chosen day, else today, by default. */
    defaultMonth?: string | null;
    /** Moves the focus to the active day when mounted (inside a popover). */
    autoFocus?: boolean;
    /** Accessible name of the whole calendar. */
    label?: string;
}
/**
 * Month calendar (MAIR-1099, Figma `Calendar`): weeks from Monday, days / months / years views, event dots,
 * `min` / `max` / `disabledDates` (struck through), full keyboard on a roving tab stop — arrows, Page
 * préc./suiv. (month, Maj = year), Début / Fin (week), Entrée to choose, Échap back to the days. Used alone or
 * inside DatePicker and DateRangePicker. Values are ISO `YYYY-MM-DD` in local time.
 */
declare function Calendar({ value, onChange, rangeStart, rangeEnd, rangePreview, onDayHover, events, defaultView, defaultMonth, autoFocus, label, min, max, disabledDates, className, style, onKeyDown, ...props }: CalendarProps): React__default.JSX.Element;

interface CardProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title'> {
    title?: React__default.ReactNode;
    children: React__default.ReactNode;
}
declare const Card: ({ title, children, className, ...props }: CardProps) => React__default.JSX.Element;

interface CheckboxProps extends Omit<React__default.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
    label: React__default.ReactNode;
    hint?: React__default.ReactNode;
    error?: React__default.ReactNode;
    size?: Size;
}
/** Checkbox with label (MAIR-608, Figma `Base/Checkbox`): multiple choice or an option saved with the form. */
declare const Checkbox: React__default.ForwardRefExoticComponent<CheckboxProps & React__default.RefAttributes<HTMLInputElement>>;

interface StepProgressStep {
    label: string;
    /** Shown as « (facultative) » in the accessible name of the step. */
    optional?: boolean;
}
type StepProgressTone = 'accent' | 'dashboard' | 'projects' | 'calendar' | 'messaging' | 'workflows' | 'training';
type StepProgressSize = 's' | 'm';
interface StepProgressProps extends Omit<React__default.HTMLAttributes<HTMLOListElement>, 'onChange'> {
    /** The steps: a count (« Étape 1 », « Étape 2 »…) or their names; any number of steps. */
    steps: number | readonly (string | StepProgressStep)[];
    /** Index of the current step, from 0. */
    current: number;
    /** Makes every dash a button that moves to its step (arrow keys move from step to step). */
    onStepChange?: (index: number) => void;
    /** Fill colour: the accent, or the identity colour of a module. */
    tone?: StepProgressTone;
    /** Dash height: s 4 px, m 8 px. */
    size?: StepProgressSize;
    /** Accessible name of the list. */
    label?: string;
}
/** The steps as named objects, whatever form `steps` takes. */
declare function stepProgressSteps(steps: StepProgressProps['steps']): StepProgressStep[];
/**
 * Progress through a sequence of steps (MAIR-1097, Figma `Base/StepProgress`): one rounded dash per step,
 * filled up to the current one in the accent or a module colour. With `onStepChange` every dash is a
 * button; the current step carries `aria-current="step"`. Used by Onboarding and the Modal step header.
 */
declare function StepProgress({ steps, current, onStepChange, tone, size, label, className, style, ...props }: StepProgressProps): React__default.JSX.Element;

interface ModalProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
    open: boolean;
    /** Dialog name; rich content (a live status under the title) is allowed. */
    title: React__default.ReactNode;
    /** Short text under the title, linked through aria-describedby. */
    description?: React__default.ReactNode;
    onClose: () => void;
    /** Max width: xs 320, s 400, m 520, l 720, xl 960 px. */
    size?: Size;
    /** Actions row; use `FormActions` or the preset buttons. */
    footer?: React__default.ReactNode;
    /** MAIR-1131: actions pinned to the start of the footer (« Précédent », a secondary link). */
    footerStart?: React__default.ReactNode;
    /** MAIR-1131: actions at the end of the footer, after `footer` (the main action). */
    footerEnd?: React__default.ReactNode;
    /** MAIR-1131: a multi-step dialog: StepProgress, « Étape n sur N » and the step name under the title. */
    steps?: readonly StepProgressStep[];
    /** Index of the current step, from 0. */
    currentStep?: number;
    /** Makes the steps clickable. */
    onStepChange?: (index: number) => void;
    /** Initial focus; defaults to the first focusable control, then the close button. */
    initialFocusRef?: React__default.RefObject<HTMLElement | null>;
    closeLabel?: string;
    /** Rendered inside the dialog, inline (no portal: the dialog follows the page's providers and tests). */
    children?: React__default.ReactNode;
    /** Clicking the backdrop closes the dialog (default true). */
    closeOnBackdrop?: boolean;
    /** `alertdialog` for a confirmation that interrupts the user (logout, deletion). */
    role?: 'dialog' | 'alertdialog';
}
/** MAIR-857: max widths of the Figma `Base/Modal` sizes (the user sheet uses l, 800 px). */
declare const modalWidths: Record<Size, number>;
/** MAIR-857: the veil of Modal, ConfirmModal and Drawer (Figma `Overlay`, --mairie-overlay-background at 35 %). */
declare const dialogBackdropClass = "fixed inset-0 z-50 bg-[var(--mairie-overlay-background)]/35";
/** Keeps Tab inside the panel and restores focus to the opener on close. */
declare function useDialogFocus(open: boolean, panel: React__default.RefObject<HTMLElement | null>, onClose: () => void, initialFocusRef?: React__default.RefObject<HTMLElement | null>): void;
/** Centred window over a veil: header (title, close), free content, actions footer (MAIR-608, Figma `Base/Modal`). */
declare const Modal: ({ open, title, description, onClose, size, footer, footerStart, footerEnd, steps, currentStep, onStepChange, initialFocusRef, closeLabel, children, closeOnBackdrop, role, className, style, ...props }: ModalProps) => React__default.JSX.Element | null;

interface ConfirmModalProps extends Omit<ModalProps, 'children' | 'footer' | 'open' | 'onClose'> {
    /** Defaults to `onCancel`. */
    onClose?: () => void;
    /** Question or consequence shown to the user. */
    message: React__default.ReactNode;
    onCancel: () => void;
    onConfirm: () => void;
    /** @deprecated use `open`. */
    isOpen?: boolean;
    open?: boolean;
    /** « Supprimer » by default; `destructive=false` gives a primary confirm button. */
    confirmLabel?: string;
    cancelLabel?: string;
    destructive?: boolean;
    /** Disables both buttons and shows a spinner on confirm while the request runs. */
    busy?: boolean;
    /** Icon of the primary confirm button (`destructive={false}`), e.g. LogOut. */
    confirmIcon?: LucideIcon;
    /** Initial focus: the first control (default) or « Annuler », the safe choice (MAIR-834). */
    initialFocus?: 'first' | 'cancel';
}
/** Confirmation of an irreversible action, on `Modal` size xs (MAIR-608, Figma `Modal/Confirm`). */
declare const ConfirmModal: ({ message, onCancel, onConfirm, isOpen, open, confirmLabel, cancelLabel, destructive, busy, onClose, size, closeOnBackdrop, confirmIcon, initialFocus, initialFocusRef, ...props }: ConfirmModalProps) => React__default.JSX.Element;

interface CopyFieldProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children'> {
    label: React__default.ReactNode;
    /** The text that is copied. */
    value: string;
    /** What is shown instead of `value` (grouped by 4 characters, for example); `value` is still what is copied. */
    display?: string;
    /** Accessible name of the button (« Copier » by default). */
    copyLabel?: string;
    /** Feedback shown and announced after a copy (« Copié » by default). */
    copiedLabel?: string;
    /** Called after the text reached the clipboard. */
    onCopy?: () => void;
    /** Keeps the label for assistive technologies only, when the surroundings already show one (a description list). */
    hideLabel?: boolean;
}
/**
 * Read-only value with a « Copier » button (MAIR-1069, Figma `Base/CopyField`): monospace, selectable, a check
 * and « Copié » for about 1.5 s, announced in a polite live region. When the browser refuses the clipboard
 * the text is selected so that it can be copied by hand. Extracted from `SessionDetails`; used for the TOTP key.
 */
declare function CopyField({ label, value, display, copyLabel, copiedLabel, onCopy, hideLabel, className, style, ...props }: CopyFieldProps): React__default.JSX.Element;

interface CounterProps extends Omit<React__default.HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** Number to show; 0 to 9 as is, « 9+ » above (`max` changes the cap). Negative or missing values render nothing. */
    value: number;
    /** Highest value shown as is (9 by default). */
    max?: number;
    /** Accessible name, e.g. « 3 notifications non lues »; without it the counter is decorative (the parent names it). */
    label?: string;
    /** Plays the short pop of the Figma motion when the value appears or grows. */
    animate?: boolean;
}
/** Text of a counter: the value up to `max`, then `max+`. */
declare function counterText(value: number, max?: number): string;
/**
 * Notification counter (MAIR-1094, Figma `Base/Counter`): a round badge 0–9, « 9+ » above, on
 * `--mairie-counter-background` / `--mairie-on-counter` with a 2 px ring in the surface colour. Used by the
 * bell of the Header and the navigation entries. Renders nothing for 0 or less.
 */
declare function Counter({ value, max, label, animate, className, style, ...props }: CounterProps): React__default.JSX.Element | null;

type DataStateKind = 'loading' | 'empty' | 'unavailable' | 'error';
type DataStateSize = Extract<Size, 's' | 'm' | 'l'>;
interface DataStateProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title' | 'children'> {
    state: DataStateKind;
    /** Defaults to the French text of the state. */
    title?: string;
    description?: React__default.ReactNode;
    size?: DataStateSize;
    /** `unavailable` and `error` render a RetryButton calling this. */
    onRetry?: () => void;
    /** `empty` renders a CreateButton calling this. */
    onCreate?: () => void;
    createLabel?: string;
    /** Replaces the default button. */
    action?: React__default.ReactNode;
}
/**
 * The one block for a data area without content: loading, empty, unavailable, error
 * (MAIR-608, Figma `Base/DataState`). Loading is a live status; the other states name a region.
 * MAIR-1098: loading shows three rising dots; empty at m and l shows the town hall illustration
 * (an icon at s). Animations are cut under prefers-reduced-motion.
 */
declare const DataState: ({ state, title, description, size, onRetry, onCreate, createLabel, action, className, style, ...props }: DataStateProps) => React__default.JSX.Element;

type SortDirection = 'asc' | 'desc';
/** Cell value a column sorts on; empty values (`null`, `undefined`, `''`) always go last. */
type SortValue = string | number | Date | boolean | null | undefined;
interface DataTableColumn<Row> {
    key: string;
    header: React__default.ReactNode;
    /** Cell content; defaults to `row[key]`. */
    cell?: (row: Row) => React__default.ReactNode;
    /** Sortable header; with the table-level `sortable`, a column opts out with `sortable: false`. */
    sortable?: boolean;
    /** MAIR-1129: value the table sorts this column on (default `row[key]`). */
    sortValue?: (row: Row) => SortValue;
    align?: 'start' | 'end';
    /** Column width hint (CSS). */
    width?: string;
    /** Visually hidden header, e.g. the actions column (`header` stays the accessible name). */
    hideHeader?: boolean;
    /**
     * MAIR-869, Figma `Base/DataTable/Cell` Kind: `text` (default), `strong` (semibold, the row's main
     * value), `content` (any child: tag, pill, user identity) or `actions` (end aligned, its buttons never
     * open the row).
     */
    kind?: 'text' | 'strong' | 'content' | 'actions';
}
interface DataTableProps<Row> extends Omit<React__default.TableHTMLAttributes<HTMLTableElement>, 'children'> {
    /** Accessible name (caption) of the table, e.g. « Utilisateurs ». */
    label: string;
    columns: DataTableColumn<Row>[];
    rows: Row[];
    rowKey: (row: Row) => string;
    state?: 'default' | 'loading' | 'empty' | 'error';
    /** Props of the DataState shown for `empty` / `error`. */
    stateProps?: Partial<Omit<DataStateProps, 'state'>>;
    /** Server-side sort (the rows arrive sorted): current sort of the header, `onSort` asks for another. */
    sort?: {
        key: string;
        direction: SortDirection;
    };
    onSort?: (key: string, direction: SortDirection) => void;
    /**
     * MAIR-1129: the table sorts its rows itself (empty values last). `sortable` makes every column
     * sortable (`sortable: false` on a column opts out); `sortKey` / `sortDirection` control the sort,
     * otherwise the table keeps it; `onSortChange` reports each change. First click ascending, second descending.
     */
    sortable?: boolean;
    sortKey?: string | null;
    sortDirection?: SortDirection | null;
    onSortChange?: (key: string, direction: SortDirection) => void;
    /** Skeleton rows while loading. */
    skeletonRows?: number;
    /**
     * MAIR-850: opens the row's detail. The row gets the Figma Hover state on hover and keyboard focus,
     * is focusable and opens on Entrée / Espace; buttons, links and fields inside it keep their own click.
     */
    onRowClick?: (row: Row) => void;
    /** Accessible name of an interactive row (« Ouvrir la fiche de Marie Martin »). */
    rowLabel?: (row: Row) => string;
    /** Extra attributes per row, e.g. `data-status`. */
    rowProps?: (row: Row) => React__default.HTMLAttributes<HTMLTableRowElement>;
}
declare function DataTable<Row>({ label, columns, rows, rowKey, state, stateProps, sort, onSort, sortable, sortKey, sortDirection, onSortChange, skeletonRows, onRowClick, rowLabel, rowProps, className, style, ...props }: DataTableProps<Row>): React__default.JSX.Element;

interface DateShortcut {
    id: string;
    label: string;
    /** ISO day the shortcut picks. */
    value: string;
}

type DateDisplay = 'auto' | 'long' | 'short';

interface DatePickerProps extends DateBounds, Omit<React__default.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
    label: string;
    hint?: React__default.ReactNode;
    error?: React__default.ReactNode;
    required?: boolean;
    disabled?: boolean;
    size?: Size;
    /** Id of the trigger (the label points to it); generated by default. */
    id?: string;
    /** Name of the hidden input carrying the ISO value in a native form. */
    name?: string;
    /** Chosen day, ISO `YYYY-MM-DD` (controlled); null for none. */
    value?: string | null;
    /** Initial day when uncontrolled. */
    defaultValue?: string | null;
    /** Called with the ISO day chosen, or null when cleared. */
    onChange?: (value: string | null) => void;
    placeholder?: string;
    /** View the calendar opens on: `years` for a birth date. */
    startView?: CalendarView;
    /** Shows the shortcuts Aujourd’hui, Demain, Lundi prochain, Dans une semaine (default true). */
    shortcuts?: boolean;
    /** Days carrying events: a dot in the calendar. */
    events?: readonly string[];
    /** `auto`: date in full, short form when the field is narrow. */
    display?: DateDisplay;
}
/** The four shortcuts of DatePicker, from `today` (ISO): Aujourd’hui, Demain, Lundi prochain (always after today), Dans une semaine. */
declare function datePickerShortcuts(today?: string): DateShortcut[];
/**
 * Date field with a calendar (MAIR-1099, Figma `DatePicker`; replaces `DateField`): the date written in full
 * (« jeudi 3 décembre 2026 », « 3 déc. 2026 » when narrow), a popover with shortcuts and Calendar, a clear
 * button, `min` / `max` / `disabledDates`. Value ISO `YYYY-MM-DD`. Échap or a choice closes the popover and
 * gives the focus back to the field.
 */
declare function DatePicker({ label, hint, error, required, disabled, size, id, name, value, defaultValue, onChange, placeholder, startView, shortcuts, events, display, min, max, disabledDates, className, ...props }: DatePickerProps): React__default.JSX.Element;

interface DateRangePreset {
    id: string;
    label: string;
    /** First day (ISO). */
    start: string;
    /** Last day (ISO), included. */
    end: string;
}

/** A period, both days ISO `YYYY-MM-DD` and included. */
interface DateRange {
    start: string;
    end: string;
}
interface DateRangePickerProps extends DateBounds, Omit<React__default.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
    label: string;
    hint?: React__default.ReactNode;
    error?: React__default.ReactNode;
    required?: boolean;
    disabled?: boolean;
    size?: Size;
    id?: string;
    /** Names of the hidden inputs carrying the two ISO days in a native form. */
    startName?: string;
    endName?: string;
    /** Chosen period (controlled); null for none. */
    value?: DateRange | null;
    defaultValue?: DateRange | null;
    /** Called on Appliquer with the period, and on Effacer with null. */
    onChange?: (value: DateRange | null) => void;
    placeholder?: string;
    /** Ready-made periods; `dateRangePresets()` by default, `false` for none. */
    presets?: readonly DateRangePreset[] | false;
    events?: readonly string[];
    display?: DateDisplay;
}
/**
 * The default periods from `today` (ISO): Aujourd’hui, 7 derniers jours, 30 derniers jours, Ce mois-ci,
 * Mois dernier, Mois prochain, Cette année.
 */
declare function dateRangePresets(today?: string): DateRangePreset[];
/**
 * Period field with a calendar (MAIR-1099, Figma `DateRangePicker`): a first click chooses the start, the
 * hovered days preview the period, a second click chooses the end; presets, the number of days, Effacer /
 * Appliquer. Nothing changes until Appliquer; Échap closes without applying. Days ISO `YYYY-MM-DD`.
 */
declare function DateRangePicker({ label, hint, error, required, disabled, size, id, startName, endName, value, defaultValue, onChange, placeholder, presets, events, display, min, max, disabledDates, className, ...props }: DateRangePickerProps): React__default.JSX.Element;

type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';
type TextTone = 'default' | 'muted' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'inverse';
type TextElement = 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'label' | 'a' | 'dt' | 'dd' | 'time' | 'strong';
interface TextProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'color'> {
    /** Rendered element; presets choose a sensible one (h1 for a page title, p for body…). */
    as?: TextElement;
    /** Font size on the shared scale (xs 12 px … xl 20 px). */
    size?: Size;
    weight?: TextWeight;
    tone?: TextTone;
    /** Uppercase letter-spaced text (column headers, overlines). */
    uppercase?: boolean;
    /** Single line with an ellipsis. */
    truncate?: boolean;
    htmlFor?: string;
    href?: string;
    dateTime?: string;
    children?: React__default.ReactNode;
}
/**
 * The only text primitive of the fronts (MAIR-608, Figma `Base/Text`): size on the
 * shared scale, weight and semantic tone bound to the charte tokens. Prefer the
 * presets (`PageTitle`, `Body`, `Help`, `ErrorText`…) and keep this base for a new case.
 */
declare const Text: React__default.ForwardRefExoticComponent<TextProps & React__default.RefAttributes<HTMLElement>>;
type TextPresetProps = Omit<TextProps, 'size' | 'weight'> & {
    size?: Size;
    weight?: TextWeight;
};
/** h1 of a page (Figma Text/PageTitle). */
declare const PageTitle: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** h2 of a section or a panel (Text/SectionTitle). */
declare const SectionTitle: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** h3 of a card (Text/PanelTitle). */
declare const PanelTitle: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** Title of a modal or a drawer (Text/ModalTitle). */
declare const ModalTitle: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** Running text (Text/Body). */
declare const Body: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** Secondary text: cells, lists (Text/BodySmall). */
declare const BodySmall: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** Help under a field, description (Text/Help). */
declare const Help: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** Field error message (Text/Error). */
declare const ErrorText: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** Caption, timestamp, counter (Text/Caption). */
declare const Caption: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** Field label (Text/Label). */
declare const Label: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** Column header, uppercase overline (Text/Overline). */
declare const Overline: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** Link inside a text (Text/Link). */
declare const Link: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
/** Numeric value of an indicator (Text/Metric). */
declare const Metric: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
    size?: Size;
    weight?: TextWeight;
} & React__default.RefAttributes<HTMLElement>>;
declare const TextPresets: {
    readonly pageTitle: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly sectionTitle: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly panelTitle: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly modalTitle: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly body: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly bodySmall: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly help: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly error: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly caption: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly label: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly overline: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly link: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
    readonly metric: React__default.ForwardRefExoticComponent<Omit<TextProps, "size" | "weight"> & {
        size?: Size;
        weight?: TextWeight;
    } & React__default.RefAttributes<HTMLElement>>;
};

type DateTimeFormat = 'short' | 'medium' | 'long' | 'relative' | 'dateOnly';
interface DateTimeProps extends Omit<TextProps, 'as' | 'children' | 'dateTime'> {
    /** ISO 8601 string, Date or epoch ms; an invalid value renders « Indisponible ». */
    value: string | number | Date | null | undefined;
    format?: DateTimeFormat;
    /** Reference time for `relative`; defaults to now. */
    now?: Date;
    timeZone?: string;
    unavailableText?: string;
}
declare function parseDateValue(value: DateTimeProps['value']): Date | null;
/** French relative wording (« il y a 5 min », « dans 2 jours »), capped at days. */
declare function formatRelative(date: Date, now?: Date): string;
declare function formatDateTime(value: DateTimeProps['value'], format?: DateTimeFormat, timeZone?: string, now?: Date): string | null;
/** A date or time in the instance time zone (MAIR-608, Figma `Base/DateTime`); machine-readable `<time>`. */
declare const DateTime: ({ value, format, now, timeZone, unavailableText, size, tone, ...props }: DateTimeProps) => React__default.JSX.Element;

interface DescriptionItem {
    label: React__default.ReactNode;
    value: React__default.ReactNode;
    /** Stable key when labels repeat. */
    id?: string;
}
interface DescriptionListProps extends React__default.HTMLAttributes<HTMLDListElement> {
    items: readonly DescriptionItem[];
    /** Width of the label column on wide screens, in px (160 by default). */
    labelWidth?: number;
    /**
     * `inline` (default): label column beside the value from `sm` up. `stacked` (MAIR-1260, Figma
     * `DescriptionList/Item` Layout=Stacked): the label stays above the value at every width.
     */
    layout?: 'inline' | 'stacked';
}
/**
 * Label / value pairs separated by a hairline (MAIR-930, Figma `DescriptionList`): a `dl` with `dt` / `dd`,
 * long values wrap. The label column stacks above the value on narrow screens.
 */
declare function DescriptionList({ items, labelWidth, layout, className, style, ...props }: DescriptionListProps): React__default.JSX.Element;

interface DividerProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'children'> {
    /** Text in the middle of the line (« ou »); without it the divider is a plain line. */
    label?: string;
    orientation?: 'horizontal' | 'vertical';
}
/**
 * Separator (MAIR-1072, Figma `Base/Divider`): a plain line (`<hr>` when horizontal) or a line with a
 * centred label such as « ou » (`role="separator"`, the label is its accessible name). It replaces the
 * « ou » line that was local to the Login front.
 */
declare function Divider({ label, orientation, className, style, ...props }: DividerProps): React__default.JSX.Element;

type DrawerSize = Extract<Size, 's' | 'm' | 'l'>;
interface DrawerProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
    open: boolean;
    title: string;
    onClose: () => void;
    /** s 420 px (MAIR-1260: the artifacts' side panels), m 480 px, l 720 px. */
    size?: DrawerSize;
    footer?: React__default.ReactNode;
    closeLabel?: string;
    children?: React__default.ReactNode;
}
declare const drawerWidths: Record<DrawerSize, number>;
/** Right side panel, full height, for a detail sheet read without leaving the list (MAIR-608, Figma `Base/Drawer`). */
declare const Drawer: ({ open, title, onClose, size, footer, closeLabel, children, className, style, ...props }: DrawerProps) => React__default.JSX.Element | null;

interface DropdownMenuProps {
    children: React__default.ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}
declare function DropdownMenu({ children, open: controlledOpen, onOpenChange }: DropdownMenuProps): React__default.JSX.Element;
interface DropdownMenuTriggerProps extends React__default.ButtonHTMLAttributes<HTMLButtonElement> {
    asChild?: boolean;
    children: React__default.ReactNode;
}
declare function DropdownMenuTrigger({ children, asChild, ...props }: DropdownMenuTriggerProps): React__default.JSX.Element;
interface DropdownMenuContentProps extends React__default.HTMLAttributes<HTMLDivElement> {
    sideOffset?: number;
    align?: "start" | "center" | "end";
    side?: "top" | "right" | "bottom" | "left";
}
declare function DropdownMenuContent({ className, sideOffset, align, side, children, ...props }: DropdownMenuContentProps): React__default.JSX.Element | null;
interface DropdownMenuItemProps extends React__default.HTMLAttributes<HTMLElement> {
    asChild?: boolean;
    inset?: boolean;
    variant?: "default" | "destructive";
    disabled?: boolean;
}
declare function DropdownMenuItem({ className, asChild, inset, variant, disabled, onClick, children, ...props }: DropdownMenuItemProps): React__default.JSX.Element;
interface DropdownMenuLabelProps extends React__default.HTMLAttributes<HTMLDivElement> {
    inset?: boolean;
}
declare function DropdownMenuLabel({ className, inset, children, ...props }: DropdownMenuLabelProps): React__default.JSX.Element;
type DropdownMenuSeparatorProps = React__default.HTMLAttributes<HTMLDivElement>;
declare function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps): React__default.JSX.Element;
type DropdownMenuGroupProps = React__default.HTMLAttributes<HTMLDivElement>;
declare function DropdownMenuGroup({ children, ...props }: DropdownMenuGroupProps): React__default.JSX.Element;
type DropdownMenuShortcutProps = React__default.HTMLAttributes<HTMLSpanElement>;
declare function DropdownMenuShortcut({ className, ...props }: DropdownMenuShortcutProps): React__default.JSX.Element;
interface DropdownMenuCheckboxItemProps extends React__default.HTMLAttributes<HTMLDivElement> {
    checked?: boolean;
    disabled?: boolean;
}
declare function DropdownMenuCheckboxItem({ className, children, checked, disabled, onClick, ...props }: DropdownMenuCheckboxItemProps): React__default.JSX.Element;
interface DropdownMenuRadioGroupProps extends React__default.HTMLAttributes<HTMLDivElement> {
    value?: string;
    onValueChange?: (value: string) => void;
}
declare function DropdownMenuRadioGroup({ value, onValueChange, children, ...props }: DropdownMenuRadioGroupProps): React__default.JSX.Element;
interface DropdownMenuRadioItemProps extends React__default.HTMLAttributes<HTMLDivElement> {
    value: string;
    disabled?: boolean;
}
declare function DropdownMenuRadioItem({ className, children, value, disabled, ...props }: DropdownMenuRadioItemProps): React__default.JSX.Element;
interface DropdownMenuSubProps {
    children: React__default.ReactNode;
}
declare function DropdownMenuSub({ children }: DropdownMenuSubProps): React__default.JSX.Element;
interface DropdownMenuSubTriggerProps extends React__default.HTMLAttributes<HTMLDivElement> {
    inset?: boolean;
    disabled?: boolean;
}
declare function DropdownMenuSubTrigger({ className, inset, disabled, children, ...props }: DropdownMenuSubTriggerProps): React__default.JSX.Element;
type DropdownMenuSubContentProps = React__default.HTMLAttributes<HTMLDivElement>;
declare function DropdownMenuSubContent({ className, children, ...props }: DropdownMenuSubContentProps): React__default.JSX.Element;
declare function DropdownMenuPortal({ children }: {
    children: React__default.ReactNode;
}): React__default.JSX.Element;

interface FieldProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Id of the control the label points to. */
    htmlFor: string;
    label: React__default.ReactNode;
    hint?: React__default.ReactNode;
    /** Error message; rendered with role=alert and linked through aria-describedby by the field components. */
    error?: React__default.ReactNode;
    required?: boolean;
    size?: Size;
    disabled?: boolean;
    children: React__default.ReactNode;
}
/**
 * Ids a field component links to the control through aria-describedby. The error replaces the hint
 * (Field renders only one of them), so it never points at a hint that is not in the page (MAIR-1104).
 */
declare function fieldDescriptionIds(id: string, hint: unknown, error: unknown): string | undefined;
/**
 * Label, hint and error around a form control (MAIR-608, Figma anatomy of every
 * `Base/*Field`). Field components render it; use it directly only for a custom control.
 */
declare const Field: ({ htmlFor, label, hint, error, required, size, disabled, children, className, ...props }: FieldProps) => React__default.JSX.Element;
/** Shared classes of the bordered control boxes (inputs, selects, textareas). */
declare function controlClass(invalid: boolean): string;
declare function controlStyle(size: Size): React__default.CSSProperties;

type TextFieldType = 'text' | 'password' | 'email' | 'search' | 'number' | 'date' | 'time' | 'tel';
interface TextFieldProps extends Omit<React__default.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
    label: React__default.ReactNode;
    hint?: React__default.ReactNode;
    error?: React__default.ReactNode;
    type?: TextFieldType;
    size?: Size;
    /** Overrides the icon the type implies (mail, lock, phone, calendar, search). */
    icon?: LucideIcon | null;
    /** Search fields: called when the clear button is pressed (shown while a value is present). */
    onClear?: () => void;
    /** Extra control rendered after the input, inside the box. */
    trailing?: React__default.ReactNode;
}
/**
 * Single-line field with label, hint, error and required marker (MAIR-608, Figma
 * `Base/TextField`). Forwards its ref and spreads native props, so it works as-is
 * with react-hook-form's `register`. Prefer the presets (EmailField, PasswordField…).
 */
declare const TextField: React__default.ForwardRefExoticComponent<TextFieldProps & React__default.RefAttributes<HTMLInputElement>>;

type FieldPresetProps = Omit<TextFieldProps, 'type' | 'label'> & {
    label?: React__default.ReactNode;
};
/** Adresse e-mail: login, user forms, profile. */
declare const EmailField: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
    label?: React__default.ReactNode;
} & React__default.RefAttributes<HTMLInputElement>>;
/** Mot de passe with the visibility toggle. */
declare const PasswordField: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
    label?: React__default.ReactNode;
} & React__default.RefAttributes<HTMLInputElement>>;
/**
 * MAIR-837: « Nouveau mot de passe » (first connection, reset, change): new-password autocomplete and the
 * rule as help text. Check the value with `checkNewPassword` (`@mairie360/lib-components/shared`) and pass
 * its message as `error`.
 */
declare const NewPasswordField: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
    label?: React__default.ReactNode;
} & React__default.RefAttributes<HTMLInputElement>>;
/** Rechercher: list toolbars; pass `onClear` for the clear button. */
declare const SearchField: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
    label?: React__default.ReactNode;
} & React__default.RefAttributes<HTMLInputElement>>;
/** Téléphone (French format accepted with spaces). */
declare const PhoneField: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
    label?: React__default.ReactNode;
} & React__default.RefAttributes<HTMLInputElement>>;
/**
 * Date in the instance time zone (native date input, Figma `Field/Date`).
 * @deprecated MAIR-1099: use `DatePicker` (date in full, calendar, shortcuts, `min` / `max` / `disabledDates`).
 */
declare const DateField: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
    label?: React__default.ReactNode;
} & React__default.RefAttributes<HTMLInputElement>>;
/** MAIR-839: Heure (`min`, `max`, `step` are passed to the native input). */
declare const TimeField: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
    label?: React__default.ReactNode;
} & React__default.RefAttributes<HTMLInputElement>>;
/** Quantité / numeric value. */
declare const NumberField: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
    label?: React__default.ReactNode;
} & React__default.RefAttributes<HTMLInputElement>>;
/** Nom / prénom. */
declare const NameField: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
    label?: React__default.ReactNode;
} & React__default.RefAttributes<HTMLInputElement>>;
declare const FieldPresets: {
    readonly email: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
        label?: React__default.ReactNode;
    } & React__default.RefAttributes<HTMLInputElement>>;
    readonly password: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
        label?: React__default.ReactNode;
    } & React__default.RefAttributes<HTMLInputElement>>;
    readonly newPassword: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
        label?: React__default.ReactNode;
    } & React__default.RefAttributes<HTMLInputElement>>;
    readonly time: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
        label?: React__default.ReactNode;
    } & React__default.RefAttributes<HTMLInputElement>>;
    readonly search: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
        label?: React__default.ReactNode;
    } & React__default.RefAttributes<HTMLInputElement>>;
    readonly phone: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
        label?: React__default.ReactNode;
    } & React__default.RefAttributes<HTMLInputElement>>;
    readonly date: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
        label?: React__default.ReactNode;
    } & React__default.RefAttributes<HTMLInputElement>>;
    readonly number: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
        label?: React__default.ReactNode;
    } & React__default.RefAttributes<HTMLInputElement>>;
    readonly name: React__default.ForwardRefExoticComponent<Omit<TextFieldProps, "type" | "label"> & {
        label?: React__default.ReactNode;
    } & React__default.RefAttributes<HTMLInputElement>>;
};

interface FileFieldProps extends Omit<React__default.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange' | 'value'> {
    label: React__default.ReactNode;
    hint?: React__default.ReactNode;
    error?: React__default.ReactNode;
    size?: Size;
    /** Selected files (controlled by the consumer, who validates size and type). */
    files?: readonly File[];
    onChange?: (files: File[]) => void;
    /** Preview URL of the first file (e.g. an object URL of a photo). */
    previewSrc?: string;
    prompt?: string;
    /** Human-readable constraint shown under the prompt, e.g. "PNG, JPG · 2 Mo max". */
    constraint?: React__default.ReactNode;
}
/** File input with drop zone and preview (MAIR-608, Figma `Base/FileField`). */
declare const FileField: React__default.ForwardRefExoticComponent<FileFieldProps & React__default.RefAttributes<HTMLInputElement>>;

interface SelectOption<T extends string = string> {
    value: T;
    label: string;
    disabled?: boolean;
}
interface SelectFieldProps<T extends string = string> extends Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'value' | 'defaultValue' | 'onChange'> {
    label: React__default.ReactNode;
    options: readonly SelectOption<T>[];
    value?: T | '';
    defaultValue?: T | '';
    onChange?: (value: T) => void;
    /** First entry ("Choisir…"), not selectable when required; `null` omits it when every value is a real choice. */
    placeholder?: string | null;
    hint?: React__default.ReactNode;
    error?: React__default.ReactNode;
    size?: Size;
}
/** Single choice with label, hint and error (MAIR-608, Figma `Base/Select`): a native select, keyboard and form friendly. */
declare const SelectField: <T extends string = string>(props: SelectFieldProps<T> & {
    ref?: React__default.ForwardedRef<HTMLSelectElement>;
}) => React__default.ReactElement;

interface FilterSelectProps<T extends string = string> extends Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'value' | 'defaultValue' | 'onChange'> {
    /** Filter name shown before the value ("Statut"), also the accessible name. */
    label: string;
    options: readonly SelectOption<T>[];
    /** Empty string = no filter. */
    value: T | '';
    onChange: (value: T | '') => void;
    /** Label of the "no filter" entry. */
    allLabel?: string;
    size?: Extract<Size, 's' | 'm' | 'l'>;
    /**
     * MAIR-849: `native` (default) lays an invisible native select over the button (simple, best on
     * mobile); `menu` opens the Figma `Base/FilterSelect` State=Open menu: the filter name as group label
     * and one radio choice per option, the same on every browser.
     */
    mode?: 'native' | 'menu';
    /** MAIR-1260: the leading funnel icon (default true); the artifacts' selects have none. */
    icon?: boolean;
    /** MAIR-1260: without a value the button reads « <label> : <allLabel> » (« Rôle : tous ») instead of the bare label. */
    showAllLabel?: boolean;
}
/** Compact filter of a list toolbar (MAIR-608, Figma `Base/FilterSelect`): active look while a value is chosen. */
declare function FilterSelect<T extends string = string>({ mode, ...props }: FilterSelectProps<T>): React__default.JSX.Element;

interface FormActionsProps extends React__default.HTMLAttributes<HTMLDivElement> {
    /** Status text on the left ("Aucune modification à enregistrer.", "Enregistré."). */
    status?: React__default.ReactNode;
    /** Shown while the form submits: the save button spins, cancel is disabled. */
    busy?: boolean;
    /** Disables the save button (pristine or invalid form). */
    saveDisabled?: boolean;
    saveLabel?: string;
    cancelLabel?: string;
    onCancel?: () => void;
    /**
     * MAIR-1118: unsaved changes. `true` = the bar stands out (accent surface and border) with its buttons
     * enabled; `false` = both buttons disabled and the status reads « Aucune modification à enregistrer. »
     * unless `status` says otherwise (« 2 champs modifiés. »). Omitted, the bar looks as before.
     */
    dirty?: boolean;
    /** MAIR-1118: the bar sticks to the bottom of its scrolling container. */
    sticky?: boolean;
    /** Replaces the default Cancel + Save pair. */
    children?: React__default.ReactNode;
}
/** Bottom bar of a form (MAIR-608, Figma `FormActions`): status on the left, Cancel + Save on the right. */
declare const FormActions: ({ status, busy, saveDisabled, saveLabel, cancelLabel, onCancel, dirty, sticky, children, className, style, ...props }: FormActionsProps) => React__default.JSX.Element;

interface FormSectionProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title'> {
    title: React__default.ReactNode;
    description?: React__default.ReactNode;
    /** Disables every control while the form submits (a `fieldset`). */
    busy?: boolean;
    /** Usually a `FormActions`. */
    footer?: React__default.ReactNode;
    children: React__default.ReactNode;
}
/** Card grouping the fields of one form (MAIR-608, Figma `FormSection`): title, description, fields, actions. */
declare const FormSection: ({ title, description, busy, footer, children, className, style, ...props }: FormSectionProps) => React__default.JSX.Element;

/** Dates of the planning (MAIR-891): a `YYYY-MM-DD` day or any ISO 8601 instant, or a Date. */
type GanttDate = Date | string;
/** Position of a date between `from` and `to`, as a percentage clamped to 0–100. */
declare function ganttPercent(value: GanttDate, from: GanttDate, to: GanttDate): number;
/** « 12 nov. 2026 » in UTC, the zone the calendar days are read in. */
declare function formatGanttDate(value: GanttDate): string;
type GanttState = 'todo' | 'doing' | 'done' | 'late';
/** Colour and label of each state (Figma `Gantt/Bar`). */
declare const ganttStates: Record<GanttState, {
    label: string;
    color: string;
}>;

interface GanttBarProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'onClick'> {
    state: GanttState;
    start: GanttDate;
    end: GanttDate;
    /** Task name: with the state and the dates it makes the accessible name. */
    label: string;
    /** Initials of the assignee, drawn at the end of the bar. */
    assigneeInitials?: string;
    /** Opens the task: the bar becomes a button. */
    onClick?: () => void;
}
/** One task over its dates (MAIR-891, Figma `Gantt/Bar`): focusable, named by task, state and dates. */
declare function GanttBar({ state, start, end, label, assigneeInitials, onClick, className, style, ...props }: GanttBarProps): React__default.JSX.Element;

interface GanttMilestoneProps extends React__default.HTMLAttributes<HTMLSpanElement> {
    date: GanttDate;
    /** Reached milestones are filled, the next ones outlined. */
    reached?: boolean;
    label: string;
}
/** A milestone (MAIR-891, Figma `Gantt/Milestone`): a --mairie-secondary diamond with its tooltip on hover and focus. */
declare function GanttMilestone({ date, reached, label, className, ...props }: GanttMilestoneProps): React__default.JSX.Element;

interface GanttTodayProps extends React__default.HTMLAttributes<HTMLDivElement> {
    label?: string;
}
/** The « aujourd'hui » marker (MAIR-891, Figma `Gantt/Today`): a vertical --mairie-error-text line with its caption. */
declare function GanttToday({ label, className, ...props }: GanttTodayProps): React__default.JSX.Element;

interface GanttRow {
    id: string;
    /** Task name, shown in the first column and in the bar's accessible name. */
    label: string;
    state: GanttState;
    start: GanttDate;
    end: GanttDate;
    assigneeInitials?: string;
}
interface GanttMilestoneItem {
    id: string;
    label: string;
    date: GanttDate;
    reached?: boolean;
}
interface GanttProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Accessible name of the planning (« Planning du projet »). */
    label?: string;
    from: GanttDate;
    to: GanttDate;
    rows: readonly GanttRow[];
    milestones?: readonly GanttMilestoneItem[];
    /** Position of the « aujourd'hui » marker; hidden when outside the period or omitted. */
    today?: GanttDate;
    /** Opens a task: its bar becomes a button. */
    onRowClick?: (row: GanttRow) => void;
    /** Minimum width of one month, in px, before the planning scrolls horizontally (120 by default). */
    monthWidth?: number;
}
/**
 * Planning of tasks and milestones (MAIR-891, Figma `Gantt`): months header, milestones line, one line per
 * task, legend; scrolls horizontally. Bars and milestones are focusable and named.
 */
declare function Gantt({ label, from, to, rows, milestones, today, onRowClick, monthWidth, className, style, ...props }: GanttProps): React__default.JSX.Element;

interface IconProps extends Omit<React__default.SVGProps<SVGSVGElement>, 'ref' | 'width' | 'height'> {
    /** A lucide icon component, e.g. `Calendar` from `lucide-react`. */
    icon: LucideIcon;
    /** Size on the shared scale (12 / 16 / 20 / 24 / 32 px), `m` by default. */
    size?: Size;
    /** Accessible name; without it the icon is decorative (hidden from assistive technology). */
    label?: string;
    /** MAIR-1151: turns the glyph (e.g. `icons['loader-circle']`) while something is in progress; still under `prefers-reduced-motion`. */
    spin?: boolean;
}
/**
 * The only way to render an icon in the fronts (MAIR-608, Figma `Base/Icon`):
 * lucide glyph, typed size bound to the `--mairie-icon-*` tokens, current text colour.
 */
declare const Icon: ({ icon: Glyph, size, label, spin, className, style, ...props }: IconProps) => React__default.JSX.Element;
/**
 * MAIR-1071: the passkey glyph (Figma `Icon/key-round`). The FIDO Alliance passkey icon is not used until its
 * licence is cleared; the lucide key stands in everywhere (`<Icon icon={passkeyIcon} />`).
 */
declare const passkeyIcon: LucideIcon;

/**
 * The lucide glyphs the Figma library publishes as `Icon/<name>` beyond the ones the components import
 * themselves, under their lucide name: `<Icon icon={icons['monitor-smartphone']} />`.
 * MAIR-1108: camera (profile photo) and monitor-smartphone (sessions). MAIR-1151: the Messagerie glyphs
 * (actions, mentions, links, statuses). MAIR-992: at-sign and hash. MAIR-1129: the sort arrows.
 * MAIR-1260: party-popper and landmark (Calendar statistics: Animations, Cérémonies).
 */
declare const icons: {
    readonly 'arrow-down': LucideIcon;
    readonly 'arrow-up': LucideIcon;
    readonly 'arrow-up-down': LucideIcon;
    readonly 'arrow-up-right': LucideIcon;
    readonly 'at-sign': LucideIcon;
    readonly ban: LucideIcon;
    readonly 'building-2': LucideIcon;
    readonly camera: LucideIcon;
    readonly 'check-check': LucideIcon;
    readonly 'circle-alert': LucideIcon;
    readonly 'corner-up-left': LucideIcon;
    readonly 'file-spreadsheet': LucideIcon;
    readonly 'file-up': LucideIcon;
    readonly 'folder-kanban': LucideIcon;
    readonly 'folder-open': LucideIcon;
    readonly hash: LucideIcon;
    readonly landmark: LucideIcon;
    readonly link: LucideIcon;
    readonly 'list-checks': LucideIcon;
    readonly 'loader-circle': LucideIcon;
    readonly 'message-square-plus': LucideIcon;
    readonly 'monitor-smartphone': LucideIcon;
    readonly 'party-popper': LucideIcon;
    readonly 'refresh-cw': LucideIcon;
    readonly 'smile-plus': LucideIcon;
    readonly 'text-search': LucideIcon;
    readonly 'user-round': LucideIcon;
    readonly 'user-round-minus': LucideIcon;
    readonly 'user-round-plus': LucideIcon;
    readonly 'users-round': LucideIcon;
};

type IconButtonPreset = 'close' | 'more' | 'edit' | 'delete' | 'previous' | 'next' | 'search' | 'notifications';
type IconButtonTone = Extract<Tone, 'neutral' | 'primary' | 'danger'>;
interface IconButtonProps extends Omit<React__default.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** Normalised role: icon, accessible name and tone come from it. */
    preset?: IconButtonPreset;
    /** Required without a preset. */
    icon?: LucideIcon;
    /** Accessible name (aria-label); required without a preset. */
    label?: string;
    tone?: IconButtonTone;
    size?: Size;
    loading?: boolean;
    /** Pressed state for toggles (aria-pressed). */
    pressed?: boolean;
}
/** Square, icon-only button (MAIR-608, Figma `Base/IconButton` and `IconButton/*`). */
declare const IconButton: React__default.ForwardRefExoticComponent<IconButtonProps & React__default.RefAttributes<HTMLButtonElement>>;
type IconButtonPresetProps = Omit<IconButtonProps, 'preset' | 'icon'> & {
    icon?: LucideIcon;
};
/** MAIR-843: Figma `IconButton/*` presets as components; every prop of IconButton can still be overridden. */
declare const CloseIconButton: React__default.ForwardRefExoticComponent<Omit<IconButtonProps, "icon" | "preset"> & {
    icon?: LucideIcon;
} & React__default.RefAttributes<HTMLButtonElement>>;
declare const MoreIconButton: React__default.ForwardRefExoticComponent<Omit<IconButtonProps, "icon" | "preset"> & {
    icon?: LucideIcon;
} & React__default.RefAttributes<HTMLButtonElement>>;
declare const EditIconButton: React__default.ForwardRefExoticComponent<Omit<IconButtonProps, "icon" | "preset"> & {
    icon?: LucideIcon;
} & React__default.RefAttributes<HTMLButtonElement>>;
declare const DeleteIconButton: React__default.ForwardRefExoticComponent<Omit<IconButtonProps, "icon" | "preset"> & {
    icon?: LucideIcon;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** « Période précédente »: period navigation (calendar toolbar, pagination, carousels). */
declare const PreviousIconButton: React__default.ForwardRefExoticComponent<Omit<IconButtonProps, "icon" | "preset"> & {
    icon?: LucideIcon;
} & React__default.RefAttributes<HTMLButtonElement>>;
/** « Période suivante ». */
declare const NextIconButton: React__default.ForwardRefExoticComponent<Omit<IconButtonProps, "icon" | "preset"> & {
    icon?: LucideIcon;
} & React__default.RefAttributes<HTMLButtonElement>>;
declare const SearchIconButton: React__default.ForwardRefExoticComponent<Omit<IconButtonProps, "icon" | "preset"> & {
    icon?: LucideIcon;
} & React__default.RefAttributes<HTMLButtonElement>>;
declare const NotificationsIconButton: React__default.ForwardRefExoticComponent<Omit<IconButtonProps, "icon" | "preset"> & {
    icon?: LucideIcon;
} & React__default.RefAttributes<HTMLButtonElement>>;

/** The module identity colours of the theme (`--mairie-module-*`). */
declare const iconChipModules: readonly ["dashboard", "projects", "calendar", "messaging", "workflows", "training"];
type IconChipModule = (typeof iconChipModules)[number];
type IconChipTone = 'neutral' | 'module';
type IconChipSize = 's' | 'm' | 'l';
/** A module name, or any theme token (`var(--mairie-warning-text)`) for an exceptional chip. */
type IconChipColor = IconChipModule | `var(--mairie-${string})`;
interface IconChipProps extends Omit<React__default.HTMLAttributes<HTMLSpanElement>, 'children' | 'color'> {
    icon: LucideIcon;
    /** `neutral` (default): accent icon on the accent surface. `module`: the module colour behind an `--mairie-on-module` icon. */
    tone?: IconChipTone;
    /** s = 28 px (radius m, 16 px icon: the artifacts' metric chips, MAIR-1260), m = 36 px (radius m), l = 40 px (radius l). */
    size?: IconChipSize;
    /** Background of a `module` chip; `dashboard` by default. Ignored by the neutral tone. */
    color?: IconChipColor;
}
/**
 * Decorative icon chip in front of a panel title, a setting or a metric (MAIR-1108, Figma `Base/IconChip`).
 * Always `aria-hidden`: the text next to it carries the meaning.
 */
declare const IconChip: ({ icon, tone, size, color, className, style, ...props }: IconChipProps) => React__default.JSX.Element;

/** MAIR-1124: the shared tones plus `purple` and `secondary-strong` (categories without a semantic colour). */
type StatusPillTone = Tone | 'purple' | 'secondary-strong';
interface StatusPillProps extends Omit<React__default.HTMLAttributes<HTMLSpanElement>, 'children'> {
    label: string;
    tone?: StatusPillTone;
    size?: Size;
    /** Leading dot in the tone colour. */
    dot?: boolean;
}
/** Status or category pill (MAIR-608, Figma `Base/StatusPill`). Prefer `StatusPill status=` and `PriorityPill`. */
declare const StatusPill: React__default.ForwardRefExoticComponent<StatusPillProps & React__default.RefAttributes<HTMLSpanElement>>;
/** One colour per business status in every front (Figma Status/*). */
declare const statuses: {
    readonly active: {
        readonly label: "Actif";
        readonly tone: "success";
    };
    readonly inactive: {
        readonly label: "Inactif";
        readonly tone: "neutral";
    };
    readonly invited: {
        readonly label: "Invité";
        readonly tone: "info";
    };
    readonly expired: {
        readonly label: "Expiré";
        readonly tone: "neutral";
    };
    readonly revoked: {
        readonly label: "Révoqué";
        readonly tone: "danger";
    };
    readonly todo: {
        readonly label: "À faire";
        readonly tone: "neutral";
    };
    readonly inprogress: {
        readonly label: "En cours";
        readonly tone: "primary";
    };
    readonly review: {
        readonly label: "En revue";
        readonly tone: "secondary";
    };
    readonly paused: {
        readonly label: "Suspendu";
        readonly tone: "warning";
    };
    readonly done: {
        readonly label: "Terminé";
        readonly tone: "success";
    };
    readonly late: {
        readonly label: "En retard";
        readonly tone: "danger";
    };
    readonly draft: {
        readonly label: "Brouillon";
        readonly tone: "neutral";
    };
    readonly published: {
        readonly label: "Publié";
        readonly tone: "success";
    };
    readonly unknown: {
        readonly label: "Inconnu";
        readonly tone: "secondary";
    };
};
type Status = keyof typeof statuses;
interface StatusBadgeProps extends Omit<StatusPillProps, 'label' | 'tone'> {
    status: Status;
    /** Override the French label (e.g. a count), the colour stays the status colour. */
    label?: string;
}
/** `<StatusBadge status="active" />`: the status presets of Figma Status/*. */
declare const StatusBadge: React__default.ForwardRefExoticComponent<StatusBadgeProps & React__default.RefAttributes<HTMLSpanElement>>;
declare const priorities: {
    readonly high: {
        readonly label: "Haute";
        readonly tone: "danger";
    };
    readonly medium: {
        readonly label: "Moyenne";
        readonly tone: "warning";
    };
    readonly low: {
        readonly label: "Basse";
        readonly tone: "info";
    };
};
type Priority = keyof typeof priorities;
interface PriorityPillProps extends Omit<StatusPillProps, 'label' | 'tone'> {
    level: Priority;
    label?: string;
}
/** `<PriorityPill level="high" />` (Figma Priority/*). */
declare const PriorityPill: React__default.ForwardRefExoticComponent<PriorityPillProps & React__default.RefAttributes<HTMLSpanElement>>;

interface KanbanColumnProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title'> {
    /** Column name, shown in a StatusPill of `tone`. */
    title: string;
    tone?: StatusPillTone;
    /** Number of cards, shown next to the title. */
    count?: number;
    /** Shows the « + » button (« Ajouter dans <titre> »). */
    onAdd?: () => void;
    /** Adds the fold button; the column keeps its width, only the header stays. */
    collapsible?: boolean;
    /** Controlled fold state. */
    collapsed?: boolean;
    defaultCollapsed?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    /** A card is dragged over the column: accent border and surface, « Déposez ici ». A folded column accepts it too. */
    dropActive?: boolean;
    /** Text of a column without cards. */
    emptyLabel?: string;
    /** The cards. */
    children?: React__default.ReactNode;
    /** Under the cards (e.g. « Ajouter une carte »). */
    footer?: React__default.ReactNode;
}
/**
 * A column of a kanban board (MAIR-1130, Figma `Base/KanbanColumn`): StatusPill title, count, « + », fold
 * button and the cards. Folding keeps the header and the width; the content folds up (rows 1fr → 0fr and
 * opacity, 280 ms, standard easing, no motion under prefers-reduced-motion) and leaves the tab order.
 */
declare function KanbanColumn({ title, tone, count, onAdd, collapsible, collapsed, defaultCollapsed, onCollapsedChange, dropActive, emptyLabel, children, footer, className, style, ...props }: KanbanColumnProps): React__default.JSX.Element;

interface LinkButtonProps extends Omit<React__default.AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
    /** Renders an anchor when given, a button otherwise (same look). */
    href?: string;
    label?: string;
    children?: React__default.ReactNode;
    tone?: Tone;
    size?: Size;
    /** Leading icon (Content = TextIcon) or the only content when `iconOnly` (Content = Icon, label becomes the accessible name). */
    icon?: LucideIcon;
    iconOnly?: boolean;
    /** Clickable image with its caption (Content = Image). */
    image?: {
        src: string;
        alt: string;
    };
    onClick?: React__default.MouseEventHandler<HTMLElement>;
    disabled?: boolean;
}
/** An action that looks like a link (MAIR-608, Figma `Base/Button/Link`): text, icon + text, icon only or image. */
declare const LinkButton: React__default.ForwardRefExoticComponent<LinkButtonProps & React__default.RefAttributes<HTMLAnchorElement | HTMLButtonElement>>;

type MetricSize = Extract<Size, 's' | 'm' | 'l'>;
type MetricLayout = 'stacked' | 'inline';
interface MetricCardProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'children' | 'onClick'> {
    label: string;
    /** Already formatted value (« 1 284 », « 64 % »). */
    value: React__default.ReactNode;
    icon?: LucideIcon;
    size?: MetricSize;
    /** Direction of the trend arrow; `none` shows only the trend label (freshness). */
    trend?: 'none' | 'up' | 'down';
    /** « +12 % ce mois », « Mis à jour il y a 5 min »… */
    trendLabel?: string;
    loading?: boolean;
    /**
     * MAIR-1117: `stacked` (default) = label, value and trend with the icon on the right; `inline` = IconChip l,
     * then the value over the label, no trend (compact cards in a row of four).
     */
    layout?: MetricLayout;
    /** MAIR-1117: tone of the inline chip (`neutral` by default). */
    iconTone?: IconChipTone;
    /** MAIR-1117: colour of a `module` inline chip (a module or a theme token, e.g. `var(--mairie-warning-text)`). */
    iconColor?: IconChipColor;
    /** MAIR-1140: the whole card is a link. */
    href?: string;
    /** MAIR-1140: the whole card is a button (a filter, a drawer…). */
    onClick?: React__default.MouseEventHandler<HTMLElement>;
    /** MAIR-1140: selected card (the filter it applies is on); a button card given `active` is a toggle (`aria-pressed`). */
    active?: boolean;
    /** MAIR-1260, `stacked`: `upper` (default, Overline) or `normal` (the artifacts: sentence case, 14 px muted). */
    labelCase?: 'upper' | 'normal';
    /** MAIR-1260, `stacked`: a progress bar under the value, 0–100 (« Avancement 67 % »). */
    progress?: number;
    /** MAIR-1260: tone of the progress bar (`primary` by default). */
    progressTone?: MetricProgressTone;
}
type MetricProgressTone = 'primary' | 'success' | 'warning' | 'danger';
/**
 * Numeric indicator card: label, icon, value, trend or freshness (MAIR-608, Figma `Base/MetricCard`).
 * MAIR-1117 inline layout; MAIR-1140 clickable card (`href` = link, `onClick` = button, `active`).
 */
declare const MetricCard: ({ label, value, icon, size, trend, trendLabel, loading, layout, iconTone, iconColor, href, onClick, active, labelCase, progress, progressTone, className, style, ...props }: MetricCardProps) => React__default.JSX.Element;

interface MultiSelectProps<T extends string = string> {
    label: React__default.ReactNode;
    options: readonly SelectOption<T>[];
    value: readonly T[];
    onChange: (value: T[]) => void;
    hint?: React__default.ReactNode;
    error?: React__default.ReactNode;
    size?: Size;
    required?: boolean;
    disabled?: boolean;
    /** Placeholder of the search box filtering the options. */
    searchPlaceholder?: string;
    /** Native form name (one hidden input per selected value). */
    name?: string;
    id?: string;
    className?: string;
    /** Height of the option list, in options. */
    visibleOptions?: number;
}
/**
 * Several choices with chips and a filtered checkbox list (MAIR-608, Figma
 * `Base/Select` Kind=multi): always visible, so keyboard users never lose context.
 */
declare function MultiSelect<T extends string = string>({ label, options, value, onChange, hint, error, size, required, disabled, searchPlaceholder, name, id, className, visibleOptions }: MultiSelectProps<T>): React__default.JSX.Element;

type NotificationListVariant = 'panel' | 'page' | 'drawer';
type NotificationListState = 'ready' | 'loading' | 'error' | 'unavailable';
type NotificationListFilter = 'all' | 'unread';
interface NotificationListProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title'> {
    /** The notifications, newest first; the list groups them by `date`. */
    items: readonly NotificationItem[];
    /** `panel` the popover of the bell (360 px), `page` the « Toutes les notifications » page, `drawer` a side panel. */
    variant?: NotificationListVariant;
    /** Data state of the source; `ready` shows the items (or the empty state). */
    state?: NotificationListState;
    /** Rows shown at first, then « Afficher plus » shows as many more. All by default. */
    limit?: number;
    title?: string;
    /** Called with the target of a clickable row instead of the browser navigation (e.g. `router.push`). */
    onNavigate?: (href: string, item: NotificationItem) => void;
    /** Marks rows read: a clicked row, « Marquer comme lu », or every unread row when `onMarkAllRead` is absent. */
    onMarkRead?: (ids: string[]) => void;
    onMarkAllRead?: () => void;
    /** `error` and `unavailable` offer « Réessayer ». */
    onRetry?: () => void;
    /** Close button of the panel, closing of the drawer. */
    onClose?: () => void;
    /** `drawer` only: whether the drawer is shown (default true). */
    open?: boolean;
    /** Reference time of the groups and relative dates (tests, stories); now by default. */
    now?: Date;
}
/**
 * The standard list of notifications (MAIR-1096, Figma `NotificationList`): one look in the bell panel, on
 * the notifications page and in a drawer. Header with the unread Counter and « Tout marquer comme lu »,
 * Toutes / Non lues filter, groups Aujourd’hui / Hier / Plus tôt, loading / empty / error through DataState.
 * The fronts only provide the data and the callbacks; the list is controlled (it never marks a row itself).
 */
declare function NotificationList({ items, variant, state, limit, title, onNavigate, onMarkRead, onMarkAllRead, onRetry, onClose, open, now, className, style, ...props }: NotificationListProps): React__default.JSX.Element;

type NotificationGroup = 'today' | 'yesterday' | 'earlier';
declare const notificationGroupLabels: Record<NotificationGroup, string>;
/** Group of a notification, by calendar day in the browser's time zone; no or an unreadable date is « Plus tôt ». */
declare function notificationGroup(date: string | undefined, now: Date): NotificationGroup;
/** The non-empty groups in display order, each keeping the order the items were given in. */
declare function groupNotifications<T extends Pick<NotificationItem, 'date'>>(items: readonly T[], now: Date): {
    group: NotificationGroup;
    label: string;
    items: T[];
}[];

type OnboardingArtName = 'welcome' | 'dashboard' | 'projects' | 'messaging' | 'training';

type OnboardingResult = 'done' | 'skip';
interface OnboardingSlide {
    title: string;
    text: string;
    /** One of the lib illustrations, or your own node (decorative). */
    art?: OnboardingArtName | React__default.ReactNode;
}
/** The five slides of the Mairie360 tour (Figma « Onboarding »). */
declare const onboardingSlides: readonly OnboardingSlide[];
interface OnboardingProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title'> {
    /** `done` after « Commencer » on the last slide, `skip` after « Passer » or Escape. */
    onDone: (result: OnboardingResult) => void;
    slides?: readonly OnboardingSlide[];
    initialSlide?: number;
    /** Shows the tour as a modal dialog over a veil (focus kept inside, Escape = Passer). */
    modal?: boolean;
    /** Colour of the step dashes. */
    tone?: StepProgressTone;
}
/**
 * Presentation of the tool in slides (MAIR-1097, Figma `Onboarding`): illustration on
 * `--mairie-illustration-background`, title and text, clickable StepProgress, Précédent / Suivant
 * (« Commencer » on the last slide) and « Passer ». Arrow keys change slide, Escape skips. The first slide
 * plays the logo intro once; slides slide in from the side of the move, never under reduced motion.
 */
declare function Onboarding({ onDone, slides, initialSlide, modal, tone, className, style, onKeyDown, ...props }: OnboardingProps): React__default.JSX.Element;

type OneTimeCodeKind = 'totp' | 'recovery';
interface OneTimeCodeFieldProps extends Omit<TextFieldProps, 'type' | 'icon' | 'label' | 'onClear' | 'trailing'> {
    /** `totp`: the 6 digits of the authenticator app; `recovery`: a code of the recovery list (`A1B2-C3D4`). */
    kind?: OneTimeCodeKind;
    label?: React__default.ReactNode;
    /** Called with the cleaned value after each change (digits only, or `A1B2-C3D4`). */
    onValueChange?: (value: string) => void;
    /** TOTP only: called once the sixth digit is typed or pasted, so the form can submit. */
    onComplete?: (value: string) => void;
    /** MAIR-1104: error message (« Code incorrect. »), shown under the field in place of the hint. */
    error?: React__default.ReactNode;
}
/**
 * Field for a one-time code (MAIR-1067, Figma `Field/OneTimeCode`): the authenticator code (6 digits, spaced
 * placeholder, numeric keypad, `autocomplete="one-time-code"`) or a recovery code (`A1B2-C3D4`, monospace).
 * Typed and pasted text is cleaned on the way in (spaces, dashes, case), so the value is always ready to send.
 * Works controlled, uncontrolled or with react-hook-form `register`.
 * MAIR-1104: `error` (Figma `State=Error`) gives the error border, replaces the hint with the error message
 * (role=alert) and sets `aria-invalid` + `aria-describedby` on the code, like every Field.
 */
declare const OneTimeCodeField: React__default.ForwardRefExoticComponent<OneTimeCodeFieldProps & React__default.RefAttributes<HTMLInputElement>>;

interface PageHeaderProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title' | 'children'> {
    title: React__default.ReactNode;
    subtitle?: React__default.ReactNode;
    /** Shows today's date (instance time zone) on the right, before the actions. */
    showDate?: boolean;
    /** Right side: preset buttons (`CreateButton`…). */
    actions?: React__default.ReactNode;
    /**
     * MAIR-1113: `default` (PageTitle 20 px) or `welcome` (« Bonjour Marie »: 34 px bold title, -2 % letter
     * spacing, 14 px muted subtitle 2 px below; the charte's one exception to the 20 px limit). Still the page's single h1.
     */
    variant?: 'default' | 'welcome';
    /** MAIR-1260, `default` variant: `m` (PageTitle 20 px) or `l` (the artifacts' page title: 26 px, weight 650, -1.5 % letter spacing). */
    size?: 'm' | 'l';
}
/** Top of a page: h1 and subtitle, today's date and actions on the right (MAIR-608, Figma `Base/PageHeader`). */
declare const PageHeader: ({ title, subtitle, showDate, actions, variant, size, className, ...props }: PageHeaderProps) => React__default.JSX.Element;

type PageHeroStatDot = 'success' | 'warning' | 'danger';
interface PageHeroStatBase {
    icon?: LucideIcon;
    label: string;
    value: React__default.ReactNode;
    /** Status dot next to the value (e.g. double authentification active). Decorative: say it in `value` too. */
    dot?: PageHeroStatDot;
    /** Accessible name; by default the visible text names the tile (« libellé valeur », WCAG 2.5.3). It must start with that text. */
    'aria-label'?: string;
    className?: string;
}
type PageHeroStatProps = PageHeroStatBase & (({
    href: string;
    onClick?: React__default.MouseEventHandler<HTMLAnchorElement>;
} & Omit<React__default.AnchorHTMLAttributes<HTMLAnchorElement>, keyof PageHeroStatBase | 'href' | 'onClick'>) | ({
    href?: undefined;
    onClick?: React__default.MouseEventHandler<HTMLButtonElement>;
} & Omit<React__default.ButtonHTMLAttributes<HTMLButtonElement>, keyof PageHeroStatBase | 'onClick'>));
/**
 * One indicator of PageHero (MAIR-1105, Figma `PageHero/Stat`): the whole tile is the link (`href`) or the
 * button (`onClick`), named by its visible text. Default, hover (lighter tile) and visible focus states.
 */
declare function PageHeroStat({ icon, label, value, dot, className, ...props }: PageHeroStatProps): React__default.JSX.Element;

interface PageHeroProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title'> {
    /** Small line above the title (« Mon compte »). */
    overline?: React__default.ReactNode;
    /** The page title (h1), e.g. the agent's name. */
    title: React__default.ReactNode;
    /** Line under the title: rôle · service · e-mail. */
    subtitle?: React__default.ReactNode;
    /** An `Avatar` (size xl), shown before the identity. */
    avatar?: React__default.ReactNode;
    /** The indicators: `PageHero.Stat` tiles. `children` are accepted as well. */
    stats?: React__default.ReactNode;
}
/**
 * Slate header band of a page (MAIR-1105, Figma `Base/PageHero`): avatar, overline, title, subtitle and
 * clickable indicators (`PageHero.Stat`). Under 1100 px the tiles go below the identity in a 3-column grid,
 * under 640 px in one column. White text on `--mairie-hero-background` (AA in both themes).
 */
declare function PageHeroRoot({ overline, title, subtitle, avatar, stats, children, className, style, ...props }: PageHeroProps): React__default.JSX.Element;
/** PageHero with its tile: `<PageHero stats={<><PageHero.Stat … /></>} />`. */
declare const PageHero: typeof PageHeroRoot & {
    Stat: typeof PageHeroStat;
};

interface PaginationProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'onChange'> {
    /** 1-based current page. */
    page: number;
    pageSize: number;
    total: number;
    onChange: (page: number) => void;
    /** Disables the controls while a page loads. */
    loading?: boolean;
    /** Plural noun for the summary: « 21 – 40 sur 128 éléments ». */
    itemsLabel?: string;
    label?: string;
    /**
     * `compact` (default): « Page 2 / 7 » between previous and next. `numbers` (MAIR-1260, Figma
     * `Base/Pagination` Style=Numbers): one button per page, the first, last and current ±1 pages
     * with « … » for the gaps.
     */
    variant?: 'compact' | 'numbers';
}
declare function paginationSummary(page: number, pageSize: number, total: number, itemsLabel?: string): string;
/** List pagination: shown range, previous/next, current page (MAIR-608, Figma `Base/Pagination`). */
declare const Pagination: ({ page, pageSize, total, onChange, loading, itemsLabel, label, variant, className, ...props }: PaginationProps) => React__default.JSX.Element;

type PanelState = 'default' | 'loading' | 'empty' | 'unavailable';
interface PanelProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title' | 'children'> {
    title: React__default.ReactNode;
    description?: React__default.ReactNode;
    /** Right side of the header (a preset button, a link…). */
    action?: React__default.ReactNode;
    /** `loading`, `empty` and `unavailable` replace the content with a DataState. */
    state?: PanelState;
    /** Props of the DataState shown for the non-default states (title, description, action, onRetry). */
    stateProps?: Partial<Omit<DataStateProps, 'state'>>;
    /** No inner padding: tables and lists fill the panel. */
    flush?: boolean;
    /** MAIR-1114: icon chip (IconChip l, neutral) left of the title and description. */
    icon?: LucideIcon;
    /** MAIR-1114: the panel fills the height of its grid row; the content stretches so its actions sit at the bottom. */
    fill?: boolean;
    /** MAIR-1260: a rule under the header (the artifacts' dashboard panels). */
    divider?: boolean;
    children?: React__default.ReactNode;
}
/**
 * Page block with a header (title, description, action) and content; states through DataState (MAIR-608, Figma `Base/Panel`).
 * MAIR-1114: radius 16 (`--mairie-radius-xl`) in every state, optional icon chip and `fill`.
 */
declare const Panel: ({ title, description, action, state, stateProps, flush, icon, fill, divider, children, className, style, ...props }: PanelProps) => React__default.JSX.Element;

interface PendingFeatureNoticeProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title' | 'children'> {
    /** Name of the feature, e.g. « Pièces jointes ». */
    feature?: string;
    title?: string;
    description?: React__default.ReactNode;
}
/** Placeholder of a feature the backend does not serve yet (HTTP 501), same wording in every front (MAIR-608, Figma `Base/PendingFeatureNotice`). */
declare const PendingFeatureNotice: ({ feature, title, description, className, style, ...props }: PendingFeatureNoticeProps) => React__default.JSX.Element;

interface ProfilePhotoFieldProps extends Omit<React__default.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange' | 'value' | 'accept' | 'multiple'> {
    label: React__default.ReactNode;
    /** URL of the current photo (preview); without it the initials are shown. */
    value?: string | null;
    /** Initials shown when there is no photo (« QT »). */
    initials: string;
    /** Called with the accepted file, or `null` on « Retirer ». Rejected files never reach it. */
    onChange: (file: File | null) => void;
    /** Accepted MIME types (JPG and PNG by default). */
    accept?: readonly string[];
    /** Maximum size in bytes (2 Mo by default). */
    maxSize?: number;
    /** Error from the front (upload refused by the server…); shown before the built-in checks. */
    error?: React__default.ReactNode;
    hint?: React__default.ReactNode;
}
declare const PROFILE_PHOTO_FORMAT_ERROR = "Ce format n\u2019est pas accept\u00E9. Choisissez un fichier JPG ou PNG.";
declare const PROFILE_PHOTO_SIZE_ERROR = "Ce fichier d\u00E9passe 2 Mo. Choisissez une image plus l\u00E9g\u00E8re.";
/**
 * Profile photo (MAIR-936, Figma `FileField/ProfilePhoto`): the avatar (photo or initials) next to a drop
 * zone. Empty: « Glisser un fichier ou parcourir ». With a photo: file name and weight, « Remplacer · Retirer ».
 * Format and size are checked here with the shared messages.
 */
declare const ProfilePhotoField: React__default.ForwardRefExoticComponent<ProfilePhotoFieldProps & React__default.RefAttributes<HTMLInputElement>>;

type ProgressSize = Extract<Size, 's' | 'm' | 'l'>;
/** MAIR-1115: the module identity colours a meter can take (`--mairie-module-*`). */
type ProgressModuleTone = 'module-dashboard' | 'module-projects' | 'module-calendar' | 'module-messaging' | 'module-training';
type ProgressTone = Extract<Tone, 'primary' | 'success' | 'warning' | 'danger'> | ProgressModuleTone;
interface ProgressMeterProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children'> {
    label: string;
    /** 0–100; values outside are clamped. */
    value: number;
    size?: ProgressSize;
    tone?: ProgressTone;
    /** Hide the « 64 % » text (the meter still exposes it). */
    showValue?: boolean;
}
/** Progress bar with label and percentage (MAIR-608, Figma `Base/ProgressMeter`). */
declare const ProgressMeter: ({ label, value, size, tone, showValue, className, ...props }: ProgressMeterProps) => React__default.JSX.Element;

interface QrCodeProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The text encoded (an `otpauth://` URI for the authenticator app). */
    value: string;
    /** Side of the square in px, quiet zone included (192 by default). */
    size?: number;
    /** Accessible name of the image. */
    label?: string;
    /** Error correction level (M by default). */
    errorCorrection?: 'L' | 'M' | 'Q' | 'H';
}
/**
 * QR code drawn as an inline SVG (MAIR-1068, Figma `Base/QrCode`): no network, no image request, the value
 * never leaves the page. Always black on white, in light and dark mode, because scanners need the contrast.
 * Meant for the authenticator-app setup: pair it with a `CopyField` that shows the same secret as text.
 */
declare function QrCode({ value, size, label, errorCorrection, className, style, ...props }: QrCodeProps): React__default.JSX.Element;

interface RadioOption<T extends string = string> {
    value: T;
    label: React__default.ReactNode;
    hint?: React__default.ReactNode;
    disabled?: boolean;
    /** `card` variant: glyph before the label. */
    icon?: LucideIcon;
    /** `card` variant: short success pill after the label (« Recommandé »). */
    badge?: string;
    /** MAIR-1132, `card` variant: an Avatar or an icon before the text, in place of `icon`; it pops when the card gets selected. */
    leading?: React__default.ReactNode;
    /** MAIR-1132, `card` variant: content under the hint (e.g. a ProgressMeter xs with the load read as text). */
    footer?: React__default.ReactNode;
}
interface RadioGroupProps<T extends string = string> extends Omit<React__default.FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange'> {
    /** Legend of the group (e.g. "Thème"). */
    label: React__default.ReactNode;
    name: string;
    options: readonly RadioOption<T>[];
    value?: T;
    defaultValue?: T;
    onChange?: (value: T) => void;
    hint?: React__default.ReactNode;
    error?: React__default.ReactNode;
    size?: Size;
    /** Lay the options side by side. */
    inline?: boolean;
    /** `card` (MAIR-1073, Figma `Base/RadioGroup/Card`): each option is a bordered card with an optional icon, badge and help text; the selected card gets the accent border. */
    variant?: 'default' | 'card';
    required?: boolean;
}
/** Exclusive choice (MAIR-608, Figma `Base/Radio`): a fieldset of native radios, controlled or uncontrolled. */
declare function RadioGroup<T extends string = string>({ label, name, options, value, defaultValue, onChange, hint, error, size, inline, variant, required, disabled, className, style, ...props }: RadioGroupProps<T>): React__default.JSX.Element;

type RatingSize = 's' | 'm' | 'l';
interface RatingProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
    /** Accessible name of the rating (e.g. « Note de la formation »). */
    label: string;
    /** Current mark, 0 to `max`; decimals are shown in the display variant (« 4,8 »). */
    value?: number;
    max?: number;
    /** Makes the rating an input: five stars in a radiogroup. Without it the rating is read only. */
    onChange?: (value: number) => void;
    readOnly?: boolean;
    disabled?: boolean;
    size?: RatingSize;
    /** Display variant: shows the value next to the star (default true). */
    showValue?: boolean;
    /** Form name of the radios (input variant). */
    name?: string;
}
/**
 * Star rating (MAIR-841, Figma `Base/Rating`). Display: one star and the mark, for tiles and sheets.
 * Input (with `onChange`): a labelled radiogroup of `max` stars, arrow keys, visible focus.
 */
declare const Rating: React__default.ForwardRefExoticComponent<RatingProps & React__default.RefAttributes<HTMLDivElement>>;

interface RecoveryCodesProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children'> {
    /** The codes, shown in two numbered columns. */
    codes: readonly string[];
    /** Name of the downloaded text file. */
    filename?: string;
    /** Called after the codes reached the clipboard. */
    onCopy?: () => void;
    /** Called after the file download was started. */
    onDownload?: () => void;
}
/**
 * One-time recovery codes (MAIR-1070, Figma `Base/RecoveryCodes`): numbered monospace list in two columns,
 * « Copier les codes » and « Télécharger (.txt) ». The codes stay in the page: no network call here.
 */
declare function RecoveryCodes({ codes, filename, onCopy, onDownload, className, style, ...props }: RecoveryCodesProps): React__default.JSX.Element;

type SegmentedSize = Extract<Size, 's' | 'm' | 'l'>;
interface SegmentedOption<Key extends string = string> {
    key: Key;
    label: string;
    icon?: LucideIcon;
    disabled?: boolean;
}
interface SegmentedControlProps<Key extends string = string> extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** Accessible name, e.g. « Vue des projets ». */
    label: string;
    options: SegmentedOption<Key>[];
    value: Key;
    onChange: (key: Key) => void;
    size?: SegmentedSize;
}
/** Exclusive choice between 2–4 views or filters (MAIR-608, Figma `Base/SegmentedControl`). A radio group for assistive technology. */
declare function SegmentedControl<Key extends string = string>({ label, options, value, onChange, size, className, style, ...props }: SegmentedControlProps<Key>): React__default.JSX.Element;

interface SessionRecord {
    id: string;
    device_info: string;
    ip_address: string;
    created_at: string;
    expires_at: string | null;
    revoked_at?: string | null;
    /** Approximate place of the connection, when the BFF knows it. */
    location?: string | null;
    /** Last request seen for the session (ISO 8601). */
    last_active_at?: string | null;
}
type SessionState = 'active' | 'expired' | 'revoked' | 'unknown';
type SessionDates = Pick<SessionRecord, 'expires_at' | 'revoked_at'>;
/** Revoked wins over expiry; an unparsable expiry is reported, never guessed. */
declare function sessionState(session: SessionDates, now: number): SessionState;
/** Delay until the next session flips to expired: one timer for the whole list, no polling. */
declare function nextSessionExpiryDelay(sessions: readonly SessionDates[], now: number): number | null;
declare const sessionStateLabels: Record<SessionState, string>;
declare const sessionStateStatuses: Record<SessionState, Status>;
interface SessionListProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children' | 'onSelect'> {
    /** `null` means the sessions could not be loaded (unavailable state); `[]` is the empty state. */
    sessions: readonly SessionRecord[] | null;
    /** Skeleton rows while the first load is in flight. */
    loading?: boolean;
    /** The caller's own session: « Cet appareil » badge, never revocable from here. */
    currentSessionId?: string | null;
    /** MAIR-1000: the current session comes first (default true). */
    currentFirst?: boolean;
    /** When provided, active sessions get a "Déconnecter" action. */
    onRevoke?: (session: SessionRecord) => void;
    /** Session whose revocation is in flight: its action is disabled. */
    revokingId?: string | null;
    /** MAIR-1000: opens the session detail; the device becomes a button and the whole row is clickable. */
    onSelect?: (session: SessionRecord) => void;
    /** MAIR-845: `compact` (two lines per session, no header row) for a sheet or a side panel. */
    layout?: 'default' | 'compact';
    /** Device shown for a session (the raw user-agent by default), e.g. from `describeUserAgent`. */
    deviceLabel?: (session: SessionRecord) => React__default.ReactNode;
    /** Icon of the device in the compact layout (computer, phone or tablet guessed from the user-agent by default). */
    deviceIcon?: (session: SessionRecord) => LucideIcon;
    /** Header of the end-date column: « Expiration » by default, « Fin » for a history. */
    dateColumnLabel?: string;
    /** Unavailable state: « Réessayer » when provided. */
    onRetry?: () => void;
    emptyTitle?: string;
    emptyDescription?: string;
    unavailableTitle?: string;
    unavailableDescription?: string;
    /** @deprecated use `emptyTitle`. */
    emptyMessage?: string;
    /** @deprecated use `unavailableTitle`. */
    unavailableMessage?: string;
    /** Column label for the identifier shown under the device, omitted for end users. */
    showIds?: boolean;
    timeZone?: string;
    /** Title of the table (RGAA 5.4), read by screen readers only: the page heading shows it on screen. */
    caption?: string;
    /** Test hook: the instant used to compute states; defaults to the live clock with one expiry timer. */
    now?: number;
}
/**
 * The shared session display (MAIR-607): Administrator lists the sessions of a
 * user, Settings lists the caller's own sessions with a revoke action. Same
 * columns, same state badges, same empty / loading / unavailable states.
 * MAIR-845 adds the compact layout, MAIR-1000 the clickable rows, the « Cet appareil »
 * badge, the history column and the configurable states.
 */
declare const SessionList: ({ sessions, loading, currentSessionId, currentFirst, onRevoke, revokingId, onSelect, layout, deviceLabel, deviceIcon, dateColumnLabel, onRetry, emptyMessage, emptyTitle, emptyDescription, unavailableMessage, unavailableTitle, unavailableDescription, showIds, timeZone, caption, now: fixedNow, className, ...props }: SessionListProps) => React__default.JSX.Element;

/**
 * Strict ISO 8601 parse shared by the state, the timer and the date column, so the
 * three never disagree: `NaN` when missing, non-ISO, or an impossible calendar day
 * (Date would roll "2026-02-30" over to March).
 */
declare function parseSessionTimestamp(value: string | null | undefined): number;

interface SessionDetailsProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children'> {
    session: SessionRecord;
    /** The session of this device: « Cet appareil » badge and « Session en cours » notice. */
    current?: boolean;
    /** Time zone of the dates (the instance time zone by default). */
    timeZone?: string;
    /** Reference time of the state badge (now by default; fixed in tests and stories). */
    now?: number;
}
/**
 * Detail of one session (MAIR-930, Figma `SessionDetails`): state, « Cet appareil », the readable device
 * (describeUserAgent) and the dates, in a DescriptionList; the identifier can be copied.
 */
declare function SessionDetails({ session, current, timeZone, now, className, ...props }: SessionDetailsProps): React__default.JSX.Element;

/** Readable device of a session, from its raw user-agent (MAIR-930). */
interface DescribedUserAgent {
    /** « Firefox 132 », or the raw user-agent when the browser is not recognised. */
    browser: string;
    /** « Windows », « macOS 14.4 », « Android 14 »… or « Système inconnu ». */
    os: string;
    deviceType: 'Ordinateur' | 'Téléphone' | 'Tablette';
}
/** `describeUserAgent(ua)` → `{ browser: 'Firefox 132', os: 'Windows', deviceType: 'Ordinateur' }`. */
declare function describeUserAgent(userAgent: string | null | undefined): DescribedUserAgent;

interface SessionExpiredNoticeProps extends Omit<React__default.HTMLAttributes<HTMLElement>, 'title' | 'children'> {
    /** Sign-in page URL (Login front) with the return path already encoded. */
    loginHref?: string;
    onReconnect?: () => void;
    title?: string;
    description?: React__default.ReactNode;
    reconnectLabel?: string;
}
/** Full-page notice when the session expired: same words in every front (MAIR-608, Figma `Base/SessionExpiredNotice`). */
declare const SessionExpiredNotice: ({ loginHref, onReconnect, title, description, reconnectLabel, className, style, ...props }: SessionExpiredNoticeProps) => React__default.JSX.Element;

interface SettingToggleProps {
    label: React__default.ReactNode;
    /** What the setting changes, linked to the switch by aria-describedby. */
    description?: React__default.ReactNode;
    /** Saved value. */
    checked: boolean;
    /**
     * Saves the new value at once. While the promise runs the switch is locked (aria-busy); when it
     * rejects the switch goes back to its previous value and `onError` receives the error.
     */
    onChange: (checked: boolean) => void | Promise<void>;
    /** The front reports the failure, usually with `useToast().error`. */
    onError?: (error: unknown) => void;
    disabled?: boolean;
    id?: string;
    className?: string;
    /** MAIR-1116: icon chip (IconChip m) left of the label. */
    icon?: LucideIcon;
    /** `neutral` (default) or `module` (notification types take their module colour). */
    iconTone?: IconChipTone;
    /** Module colour of a `module` chip. */
    iconColor?: IconChipColor;
}
/**
 * A setting applied immediately: switch, label and description on one line (MAIR-941, Figma `Base/SettingToggle`).
 * MAIR-1116: the whole row toggles the switch (one toggle per click, the label stays bound to the switch),
 * with a hover background; the row adds no tab stop and has no hover while disabled or saving.
 */
declare function SettingToggle({ label, description, checked, onChange, onError, disabled, id, className, icon, iconTone, iconColor }: SettingToggleProps): React__default.JSX.Element;
interface SettingToggleGroupProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Optional Overline title (« Types de notifications »), the accessible name of the group. */
    title?: React__default.ReactNode;
    children: React__default.ReactNode;
}
/** Settings of one kind under an optional title, separated by a hairline (MAIR-941, Figma `SettingToggleGroup`). */
declare function SettingToggleGroup({ title, children, className, ...props }: SettingToggleGroupProps): React__default.JSX.Element;

type SkeletonShape = 'line' | 'block' | 'circle';
interface SkeletonProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children' | 'role'> {
    shape?: SkeletonShape;
    /** Line height / block height / circle diameter on the shared scale. */
    size?: Size;
    /** Omit for a decorative placeholder; supply localized loading text to announce it. */
    label?: string;
    /** Shimmer, only for users allowing motion. */
    animated?: boolean;
}
/** Loading bone with a shimmer (MAIR-608, Figma `Base/Skeleton`). Prefer `Skeleton.TextBlock`, `.Card`, `.TableRow`, `.UserIdentity`. */
declare function SkeletonBase({ shape, size, label, animated, className, style, ...props }: SkeletonProps): React__default.JSX.Element;
type PresetProps = Pick<SkeletonProps, 'label' | 'animated' | 'className'>;
declare const Skeleton: typeof SkeletonBase & {
    TextBlock: ({ label, animated, className }: PresetProps) => React__default.JSX.Element;
    Card: ({ label, animated, className }: PresetProps) => React__default.JSX.Element;
    TableRow: ({ label, animated, className, columns }: PresetProps & {
        columns?: number;
    }) => React__default.JSX.Element;
    UserIdentity: ({ label, animated, className }: PresetProps) => React__default.JSX.Element;
};

interface SliderProps extends Omit<React__default.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'value' | 'defaultValue' | 'onChange'> {
    label: React__default.ReactNode;
    min: number;
    max: number;
    step?: number;
    value?: number;
    defaultValue?: number;
    onChange?: (value: number) => void;
    /** Formats the displayed value, e.g. `v => `${v} px``. */
    format?: (value: number) => React__default.ReactNode;
    hint?: React__default.ReactNode;
    size?: Size;
}
/** Range input with label and live value (MAIR-608, Figma `Base/Slider`). */
declare const Slider: React__default.ForwardRefExoticComponent<SliderProps & React__default.RefAttributes<HTMLInputElement>>;

interface SpinnerProps extends Omit<React__default.HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** Diameter on the icon scale (xs 12 … xl 32 px). */
    size?: Size;
    /** Announced text; without it the spinner is decorative (the parent carries aria-busy). */
    label?: string;
}
/** Circular activity indicator for a short wait (MAIR-608, Figma `Base/Spinner`). */
declare const Spinner: ({ size, label, className, style, ...props }: SpinnerProps) => React__default.JSX.Element;

interface SwitchProps extends Omit<React__default.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'type'> {
    label: React__default.ReactNode;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    hint?: React__default.ReactNode;
    size?: Size;
    /** Native form name: a hidden input carries the value for plain form posts and react-hook-form. */
    name?: string;
    /**
     * `inline` (default): switch then label, hint below. `row` (MAIR-941, settings lines): label and
     * hint on the left, the switch on the right of a full-width row.
     */
    layout?: 'inline' | 'row';
}
/** Toggle applied immediately (MAIR-608, Figma `Base/Switch`): a `role=switch` button, keyboard and form friendly. */
declare const Switch: React__default.ForwardRefExoticComponent<SwitchProps & React__default.RefAttributes<HTMLButtonElement>>;

type TabsSize = Extract<Size, 's' | 'm' | 'l'>;
interface TabItem<Key extends string = string> {
    key: Key;
    label: string;
    icon?: LucideIcon;
    disabled?: boolean; /** Optional counter shown after the label. */
    count?: number;
}
interface TabsProps<Key extends string = string> extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'onChange'> {
    /** Accessible name of the tab list, e.g. « Sections de l’administration ». */
    label: string;
    items: TabItem<Key>[];
    value: Key;
    onChange: (key: Key) => void;
    size?: TabsSize;
    /** The tab panels, keyed by tab; omit when the page renders them itself. */
    panels?: Partial<Record<Key, React__default.ReactNode>>;
    /** Stable id base (`<id>-tab-<key>` / `<id>-panel-<key>`); defaults to a React id. */
    id?: string;
    /** The host renders `<div id="<id>-panel-<key>" role="tabpanel">` itself: the selected tab still points to it. */
    hostPanel?: boolean;
    /**
     * MAIR-1111: `underline` (default) or `pill` (Figma `Base/Tabs` Style=Pill): a floating bar (surface, border,
     * radius l, shadow) whose active pill slides to the selected tab.
     */
    variant?: 'underline' | 'pill';
    /** MAIR-1111, `pill` only: the bar sticks to the top of its scrolling container. */
    sticky?: boolean;
}
declare const tabsIds: (id: string, key: string) => {
    tab: string;
    panel: string;
};
/**
 * Page tabs to switch views on one screen; arrow keys move between tabs (MAIR-608, Figma `Base/Tabs`).
 * MAIR-1111 `variant="pill"`: the active pill slides (`--mairie-motion-base`, `--mairie-ease-standard`, none
 * under reduced motion); until it is measured the selected tab carries the pill itself.
 */
declare function Tabs<Key extends string = string>({ label, items, value, onChange, size, panels, id: idProp, hostPanel, variant, sticky, className, style, ...props }: TabsProps<Key>): React__default.JSX.Element;

type TagSize = Extract<Size, 's' | 'm' | 'l'>;
interface TagProps extends Omit<React__default.HTMLAttributes<HTMLSpanElement>, 'children'> {
    label: string;
    size?: TagSize;
    /** Shows the remove button; its accessible name is « Retirer <label> ». */
    onRemove?: () => void;
    removeLabel?: string;
    /** MAIR-1260: `rounded` (default, radius 6) or `pill` (fully rounded, the artifacts' role tags). */
    shape?: 'rounded' | 'pill';
    /** MAIR-1260: `neutral` (default, bordered) or `purple` (tinted, no border: « Administrateur »). */
    tone?: 'neutral' | 'purple';
}
/** Free label (keyword, theme), removable or not (MAIR-608, Figma `Base/Tag`). */
declare const Tag: React__default.ForwardRefExoticComponent<TagProps & React__default.RefAttributes<HTMLSpanElement>>;
interface TagListProps extends Omit<React__default.HTMLAttributes<HTMLUListElement>, 'children'> {
    /** Accessible name of the list, e.g. « Étiquettes du projet ». */
    label: string;
    items: string[];
    size?: TagSize;
    onRemove?: (item: string) => void;
    /** Rendered when `items` is empty. */
    emptyText?: string;
}
/** Horizontal list of tags (Figma `Base/TagList`). */
declare const TagList: ({ label, items, size, onRemove, emptyText, className, ...props }: TagListProps) => React__default.JSX.Element | null;

interface TextAreaProps extends Omit<React__default.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
    label: React__default.ReactNode;
    hint?: React__default.ReactNode;
    error?: React__default.ReactNode;
    size?: Size;
}
/** Multi-line field with the TextField anatomy (MAIR-608, Figma `Base/TextArea`). */
declare const TextArea: React__default.ForwardRefExoticComponent<TextAreaProps & React__default.RefAttributes<HTMLTextAreaElement>>;

interface SelectProps {
    children: React__default.ReactNode;
    value?: string;
    onValueChange?: (value: string) => void;
    defaultValue?: string;
}
interface SelectTriggerProps extends React__default.ButtonHTMLAttributes<HTMLButtonElement> {
    size?: "sm" | "default";
    placeholder?: string;
}
declare function SelectTrigger({ className, size, children, placeholder, ...props }: SelectTriggerProps): React__default.JSX.Element;
interface SelectValueProps {
    placeholder?: string;
}
declare function SelectValue({ placeholder }: SelectValueProps): React__default.JSX.Element;
interface SelectContentProps extends React__default.HTMLAttributes<HTMLDivElement> {
    position?: "popper" | "item-aligned";
}
declare function SelectContent({ className, children, position, ...props }: SelectContentProps): React__default.JSX.Element | null;
interface SelectItemProps extends React__default.HTMLAttributes<HTMLDivElement> {
    value: string;
    children: React__default.ReactNode;
}
declare function SelectItem({ className, value, children, ...props }: SelectItemProps): React__default.JSX.Element;
type SelectLabelProps = React__default.HTMLAttributes<HTMLDivElement>;
declare function SelectLabel({ className, ...props }: SelectLabelProps): React__default.JSX.Element;
type SelectSeparatorProps = React__default.HTMLAttributes<HTMLDivElement>;
declare function SelectSeparator({ className, ...props }: SelectSeparatorProps): React__default.JSX.Element;
type SelectGroupProps = React__default.HTMLAttributes<HTMLDivElement>;
declare function SelectGroup({ ...props }: SelectGroupProps): React__default.JSX.Element;
declare function SelectScrollUpButton(): null;
declare function SelectScrollDownButton(): null;
declare function SelectWithProvider(props: SelectProps): React__default.JSX.Element;

/** @deprecated MAIR-608: use `tone` (`error` maps to `danger`). */
type ToastVariant = 'info' | 'success' | 'warning' | 'error';
interface ToastProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'role'> {
    message: string;
    title?: string;
    tone?: Tone;
    /** @deprecated use `tone`. */
    variant?: ToastVariant;
    closeLabel?: string;
    onClose?: () => void;
    /** 0–1 remaining share of the display time; renders the countdown bar. */
    progress?: number;
    /** Duration of the countdown transition (ms), 0 while paused. */
    progressDuration?: number;
    /**
     * MAIR-903: optional action of a reversible operation (« Annuler la suppression »). Rendered as a
     * ghost button; it runs `onClick` then closes the toast.
     */
    action?: ToastAction;
}
interface ToastAction {
    label: string;
    onClick: () => void;
}
/** Ephemeral overlay notification after an action (MAIR-608, Figma `Base/Toast`). Use `useToast().error/success/warning/info`. */
declare const Toast: React__default.ForwardRefExoticComponent<ToastProps & React__default.RefAttributes<HTMLDivElement>>;

interface ToastOptions extends Pick<ToastProps, 'message' | 'title' | 'tone' | 'variant' | 'closeLabel' | 'action'> {
    /** Persistent by default. Danger toasts always remain until dismissed. */
    duration?: number | null;
    /** Countdown bar under a timed toast (default: shown when a duration applies). */
    showProgress?: boolean;
}
type ToneShortcut = Omit<ToastOptions, 'tone' | 'variant' | 'message'> & {
    message?: string;
};
interface ToastContextValue {
    notify: (options: ToastOptions) => string;
    dismiss: (id: string) => void;
    /** Figma Toast/Error: persistent, announced assertively. */
    error: (message: string, options?: ToneShortcut) => string;
    /** Figma Toast/Success: 5 s with countdown. */
    success: (message: string, options?: ToneShortcut) => string;
    /** Figma Toast/Warning: persistent. */
    warning: (message: string, options?: ToneShortcut) => string;
    /** Figma Toast/Info: 5 s with countdown. */
    info: (message: string, options?: ToneShortcut) => string;
}
declare const TOAST_DEFAULT_DURATION = 5000;
interface ToastProviderProps {
    children: React__default.ReactNode;
    regionLabel: string;
    closeLabel?: string;
    defaultDuration?: number | null;
    /**
     * MAIR-906: where the toasts float, over the page without moving it. `bottom-end` (default) sits
     * bottom right, above the AppShell footer; `top-end` sits top right, under the top bar.
     */
    placement?: ToastPlacement;
}
type ToastPlacement = 'bottom-end' | 'top-end';
declare function ToastProvider({ children, regionLabel, closeLabel, defaultDuration, placement }: ToastProviderProps): React__default.JSX.Element;
declare function useToast(): ToastContextValue;

interface TooltipProps {
    /** Texte à afficher dans l’infobulle */
    text: string;
    /**
     * Trigger of the tooltip: a single focusable element (a button, a link). It receives
     * `aria-describedby`; a wrapper (`span`, fragment) around the focusable control would leave the
     * control undescribed.
     */
    children: React__default.ReactNode;
    /**
     * Side of the trigger the bubble sits on: `top` (default) or `bottom`, for a trigger at the top edge of a
     * clipped panel or under a top bar, where a bubble above would be cut or hidden.
     */
    placement?: 'top' | 'bottom';
    /** Edge of the trigger the bubble lines up with: `start` (default) or `end`, for a trigger at the right edge. */
    align?: 'start' | 'end';
}
/**
 * RGAA 10.13 / 12.11 (MAIR-473): the tooltip shows on hover and on keyboard focus, stays while the
 * pointer moves onto it (it sits inside the hovered wrapper), and Escape hides it wherever the
 * focus is. Hover and focus are tracked apart, so leaving with the pointer keeps it shown while the
 * trigger still has the focus. The trigger is described by it (`aria-describedby`).
 */
declare const ToolTip: ({ text, children, placement, align, ...props }: TooltipProps) => React__default.JSX.Element;

type UserIdentityVariant = 'full' | 'nameOnly' | 'photo';
interface UserIdentityProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, 'children'> {
    name: string;
    email?: string;
    avatarSrc?: string;
    size?: Size;
    /** full = avatar + name + e-mail, nameOnly = avatar + name, photo = avatar only (name as accessible label). */
    variant?: UserIdentityVariant;
    /** MAIR-1260: a mail icon before the e-mail (`full` only), as in the artifacts' user tables. */
    emailIcon?: boolean;
}
/** One way to show a person everywhere: avatar + name + e-mail (MAIR-608, Figma `Base/UserIdentity`). */
declare const UserIdentity: ({ name, email, avatarSrc, size, variant, emailIcon, className, ...props }: UserIdentityProps) => React__default.JSX.Element;

export { type GanttDate as $, Alert as A, BackButton as B, Calendar as C, DataState as D, DeleteGhostButton as E, DeleteIconButton as F, type DescribedUserAgent as G, type DescriptionItem as H, DescriptionList as I, type DescriptionListProps as J, Divider as K, DownloadButton as L, Drawer as M, DropdownMenu as N, EditButton as O, EditIconButton as P, EmailField as Q, ErrorAlert as R, ErrorText as S, Field as T, FieldPresets as U, FileField as V, FilterSelect as W, FormActions as X, FormSection as Y, Gantt as Z, GanttBar as _, AlertPresets as a, Rating as a$, GanttMilestone as a0, type GanttMilestoneItem as a1, type GanttProps as a2, type GanttRow as a3, type GanttState as a4, GanttToday as a5, Help as a6, Icon as a7, IconButton as a8, IconChip as a9, type OnboardingProps as aA, type OnboardingResult as aB, type OnboardingSlide as aC, OneTimeCodeField as aD, Overline as aE, PROFILE_PHOTO_FORMAT_ERROR as aF, PROFILE_PHOTO_SIZE_ERROR as aG, PageHeader as aH, PageHero as aI, type PageHeroProps as aJ, type PageHeroStatDot as aK, type PageHeroStatProps as aL, PageTitle as aM, Pagination as aN, Panel as aO, PanelTitle as aP, PasskeyButton as aQ, PasswordField as aR, PendingFeatureNotice as aS, PhoneField as aT, PreviousIconButton as aU, PriorityPill as aV, ProfilePhotoField as aW, type ProfilePhotoFieldProps as aX, ProgressMeter as aY, QrCode as aZ, RadioGroup as a_, InfoAlert as aa, KanbanColumn as ab, type KanbanColumnProps as ac, Label as ad, Link as ae, LinkButton as af, LogoutButton as ag, Metric as ah, MetricCard as ai, Modal as aj, ModalTitle as ak, MoreIconButton as al, MultiSelect as am, NameField as an, NewPasswordField as ao, NextIconButton as ap, type NotificationGroup as aq, NotificationList as ar, type NotificationListFilter as as, type NotificationListProps as at, type NotificationListState as au, type NotificationListVariant as av, NotificationsIconButton as aw, NumberField as ax, Onboarding as ay, type OnboardingArtName as az, Avatar as b, formatDateTime as b$, type RatingProps as b0, RecoveryCodes as b1, RefreshButton as b2, RetryButton as b3, SaveButton as b4, SearchField as b5, SearchIconButton as b6, SectionTitle as b7, SegmentedControl as b8, SelectWithProvider as b9, TOAST_DEFAULT_DURATION as bA, Tabs as bB, Tag as bC, TagList as bD, Text as bE, TextArea as bF, TextField as bG, TextPresets as bH, TimeField as bI, Toast as bJ, type ToastAction as bK, type ToastContextValue as bL, type ToastOptions as bM, type ToastPlacement as bN, type ToastProps as bO, ToastProvider as bP, type ToastProviderProps as bQ, type ToastVariant as bR, ToolTip as bS, UnavailableAlert as bT, UserIdentity as bU, WarningAlert as bV, avatarColourOf as bW, avatarColours as bX, describeUserAgent as bY, dialogBackdropClass as bZ, drawerWidths as b_, SelectField as ba, SendButton as bb, SessionDetails as bc, type SessionDetailsProps as bd, SessionExpiredNotice as be, SessionList as bf, type SessionListProps as bg, type SessionRecord as bh, type SessionState as bi, SettingToggle as bj, SettingToggleGroup as bk, type SettingToggleGroupProps as bl, type SettingToggleProps as bm, Skeleton as bn, type SkeletonProps as bo, Slider as bp, Spinner as bq, StatusBadge as br, StatusPill as bs, StepProgress as bt, type StepProgressProps as bu, type StepProgressSize as bv, type StepProgressStep as bw, type StepProgressTone as bx, SuccessAlert as by, Switch as bz, AvatarGroup as c, DropdownMenuContent as c$, formatGanttDate as c0, formatRelative as c1, ganttPercent as c2, ganttStates as c3, groupNotifications as c4, icons as c5, initialsOf as c6, modalWidths as c7, nextSessionExpiryDelay as c8, notificationGroup as c9, type ButtonVariant as cA, type CalendarProps as cB, type CalendarView as cC, type CardProps as cD, type CheckboxProps as cE, type ConfirmModalProps as cF, type CopyFieldProps as cG, type CounterProps as cH, type DataStateKind as cI, type DataStateProps as cJ, type DataStateSize as cK, type DataTableColumn as cL, type DataTableProps as cM, type DateBounds as cN, type DateDisplay as cO, type DatePickerProps as cP, type DateRange as cQ, type DateRangePickerProps as cR, type DateRangePreset as cS, type DateShortcut as cT, type DateTimeFormat as cU, type DateTimeProps as cV, type DisabledDates as cW, type DividerProps as cX, type DrawerProps as cY, type DrawerSize as cZ, DropdownMenuCheckboxItem as c_, notificationGroupLabels as ca, onboardingSlides as cb, paginationSummary as cc, parseDateValue as cd, parseSessionTimestamp as ce, passkeyIcon as cf, priorities as cg, sessionState as ch, sessionStateLabels as ci, sessionStateStatuses as cj, statuses as ck, stepProgressSteps as cl, tabsIds as cm, useDialogFocus as cn, useToast as co, type AlertPresetProps as cp, type AlertProps as cq, type AlertSize as cr, type AvatarGroupProps as cs, type AvatarGroupSize as ct, type AvatarProps as cu, type AvatarStackPerson as cv, type AvatarStackProps as cw, type AvatarStackSize as cx, type ButtonPresetProps as cy, type ButtonProps as cz, AvatarStack as d, SelectScrollDownButton as d$, DropdownMenuGroup as d0, DropdownMenuItem as d1, DropdownMenuLabel as d2, DropdownMenuPortal as d3, DropdownMenuRadioGroup as d4, DropdownMenuRadioItem as d5, DropdownMenuSeparator as d6, DropdownMenuShortcut as d7, DropdownMenuSub as d8, DropdownMenuSubContent as d9, type OneTimeCodeFieldProps as dA, type OneTimeCodeKind as dB, type PageHeaderProps as dC, type PaginationProps as dD, type PanelProps as dE, type PanelState as dF, type PendingFeatureNoticeProps as dG, type Priority as dH, type PriorityPillProps as dI, type ProgressMeterProps as dJ, type ProgressModuleTone as dK, type ProgressSize as dL, type ProgressTone as dM, type QrCodeProps as dN, type RadioGroupProps as dO, type RadioOption as dP, type RatingSize as dQ, type RecoveryCodesProps as dR, type SegmentedControlProps as dS, type SegmentedOption as dT, type SegmentedSize as dU, SelectContent as dV, type SelectFieldProps as dW, SelectGroup as dX, SelectItem as dY, SelectLabel as dZ, type SelectOption as d_, DropdownMenuSubTrigger as da, DropdownMenuTrigger as db, type FieldPresetProps as dc, type FieldProps as dd, type FileFieldProps as de, type FilterSelectProps as df, type FormActionsProps as dg, type FormSectionProps as dh, type IconButtonPreset as di, type IconButtonPresetProps as dj, type IconButtonProps as dk, type IconButtonTone as dl, type IconChipColor as dm, type IconChipModule as dn, type IconChipProps as dp, type IconChipSize as dq, type IconChipTone as dr, type IconProps as ds, type LinkButtonProps as dt, type MetricCardProps as du, type MetricLayout as dv, type MetricProgressTone as dw, type MetricSize as dx, type ModalProps as dy, type MultiSelectProps as dz, Body as e, SelectScrollUpButton as e0, SelectSeparator as e1, SelectTrigger as e2, SelectValue as e3, type SessionExpiredNoticeProps as e4, type SkeletonShape as e5, type SliderProps as e6, type SortDirection as e7, type SortValue as e8, type SpinnerProps as e9, clampIso as eA, controlClass as eB, controlStyle as eC, counterText as eD, datePickerShortcuts as eE, dateRangePresets as eF, endOfMonth as eG, fieldDescriptionIds as eH, formatDateRange as eI, formatDayCount as eJ, formatFullDate as eK, formatMonthYear as eL, formatShortDate as eM, frenchMonths as eN, frenchWeekdayInitials as eO, frenchWeekdays as eP, isDateDisabled as eQ, maxIso as eR, minIso as eS, monthWeeks as eT, parseIsoDate as eU, rangeDayCount as eV, startOfMonth as eW, startOfWeek as eX, toIsoDate as eY, todayIso as eZ, weekdayIndex as e_, type Status as ea, type StatusBadgeProps as eb, type StatusPillProps as ec, type StatusPillTone as ed, type SwitchProps as ee, type TabItem as ef, type TabsProps as eg, type TabsSize as eh, type TagListProps as ei, type TagProps as ej, type TagSize as ek, type TextAreaProps as el, type TextElement as em, type TextFieldProps as en, type TextFieldType as eo, type TextPresetProps as ep, type TextProps as eq, type TextTone as er, type TextWeight as es, type TooltipProps as et, type UserIdentityProps as eu, type UserIdentityVariant as ev, addDays as ew, addMonths as ex, buttonAppearance as ey, buttonSizing as ez, BodySmall as f, Button as g, ButtonPresets as h, CancelButton as i, Caption as j, Card as k, Checkbox as l, CloseButton as m, CloseIconButton as n, ConfirmDeleteButton as o, ConfirmModal as p, CopyField as q, Counter as r, CreateButton as s, CreatePasskeyButton as t, DataTable as u, DateField as v, DatePicker as w, DateRangePicker as x, DateTime as y, DeleteButton as z };
