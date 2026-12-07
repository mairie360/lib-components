import * as react from 'react';
import { ReactNode, RefObject } from 'react';

/**
 * @deprecated MAIR-933 (decision of 12/11/2026): the product fronts are always light and the theme choice
 * is gone. A `theme` still sent by an older Settings or read from a v1 cookie is accepted and ignored.
 * Removed at the next major version.
 */
type AppearanceTheme = 'light' | 'dark' | 'system';
type AppearanceDensity = 'compact' | 'normal' | 'comfortable';
type Appearance = {
    /** @deprecated MAIR-933: ignored, the fronts are always light. */
    theme?: AppearanceTheme | null;
    density: AppearanceDensity | null;
    font_family: string | null;
};

type UrlField = {
    defaultValue: string;
    accept: (value: string) => boolean;
};
type UrlSchema = Readonly<Record<string, UrlField>>;

type DisplayRole = 'Admin' | 'Responsable' | 'Maire' | 'User' | 'Guest';

/** Pass a module-level schema so subscriptions stay stable across renders. */
declare function usePageUrlState(schema: UrlSchema, initialSearch?: string): {
    state: Record<string, string>;
    ready: boolean;
    update: (patch: Record<string, string>, mode?: "push" | "replace") => void;
};

declare function InstanceProvider({ role, timeZone, children, appearance, appearanceCookieDomain }: {
    role: DisplayRole;
    timeZone: string;
    children: ReactNode;
    appearance?: Appearance;
    appearanceCookieDomain?: string;
}): react.JSX.Element;
declare function useInstanceRole(): DisplayRole;
declare function useInstanceTimeZone(): string;
/** One frame-local observer supplies modal focus ownership and navigation inactivity. */
declare function useModalFocusScope(frame: RefObject<HTMLElement | null>): boolean;

export { InstanceProvider, useInstanceRole, useInstanceTimeZone, useModalFocusScope, usePageUrlState };
