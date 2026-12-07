/** Public display preferences only. This module never reads authentication data. */
/** Semantic tones; each maps to the `--mairie-*` colour tokens of the theme. */
declare const tones: readonly ["primary", "secondary", "neutral", "success", "warning", "danger", "info"];
type Tone = (typeof tones)[number];
/** The one size scale (controls 24–56 px, icons 12–32 px, text 12–20 px, avatars 20–56 px, spacing 4–32 px, radius 4–16 px, logo 16–64 px). */
declare const sizes: readonly ["xs", "s", "m", "l", "xl"];
type Size = (typeof sizes)[number];
declare const scale: {
    readonly control: {
        readonly xs: 24;
        readonly s: 32;
        readonly m: 40;
        readonly l: 48;
        readonly xl: 56;
    };
    readonly icon: {
        readonly xs: 12;
        readonly s: 16;
        readonly m: 20;
        readonly l: 24;
        readonly xl: 32;
    };
    readonly avatar: {
        readonly xs: 20;
        readonly s: 24;
        readonly m: 32;
        readonly l: 40;
        readonly xl: 56;
    };
    readonly text: {
        readonly xs: 12;
        readonly s: 14;
        readonly m: 16;
        readonly l: 18;
        readonly xl: 20;
    };
    readonly space: {
        readonly xs: 4;
        readonly s: 8;
        readonly m: 16;
        readonly l: 24;
        readonly xl: 32;
    };
    readonly radius: {
        readonly xs: 4;
        readonly s: 6;
        readonly m: 8;
        readonly l: 12;
        readonly xl: 16;
    };
    readonly logo: {
        readonly xs: 16;
        readonly s: 24;
        readonly m: 32;
        readonly l: 48;
        readonly xl: 64;
    };
};
/** The charte colours live only in `src/styles/municipal-theme.css` (one place to change them); code binds the `--mairie-*` tokens. */
declare const charteTokens: {
    readonly primary: "var(--mairie-action-background)";
    readonly onPrimary: "var(--mairie-on-action)";
    readonly secondary: "var(--mairie-secondary)";
    readonly text: "var(--mairie-text)";
    readonly border: "var(--mairie-control-border)";
};
/** CSS custom property of one scale entry, e.g. `var(--mairie-icon-m)`. */
declare function scaleVar(kind: keyof typeof scale, size: Size): string;
/**
 * MAIR-1091 motion tokens (Figma « Jetons et mouvement », lib 2.3): the durations in ms and the easings
 * of `--mairie-motion-*` / `--mairie-ease-*`. Every duration falls to 0 under `prefers-reduced-motion`.
 */
declare const motion: {
    readonly duration: {
        readonly instant: 80;
        readonly fast: 150;
        readonly base: 240;
        readonly slow: 400;
    };
    readonly easing: {
        readonly standard: "cubic-bezier(0.2, 0, 0, 1)";
        readonly enter: "cubic-bezier(0.05, 0.7, 0.1, 1)";
        readonly exit: "cubic-bezier(0.3, 0, 0.8, 0.15)";
        readonly spring: "cubic-bezier(0.34, 1.56, 0.64, 1)";
    };
    readonly tooltipDelay: 0;
};
/** CSS custom property of a motion token, e.g. `motionVar('duration', 'base')` = `var(--mairie-motion-base)`. */
declare function motionVar(kind: 'duration' | 'easing', name: string): string;
/**
 * MAIR-1119: named fonts of the display preference (Settings › Apparence). `geist` is the default; a front
 * that offers Lora loads it (e.g. `next/font/google` with `variable: '--font-lora'`, weights 400–700,
 * `display: 'swap'`); without it the browser falls back to Georgia. MAIR-1128: the closed list of Settings V2
 * (`system`, `geist`, `atkinson`, `lora`) is named here too, so every front draws the same stack:
 * `system` is the operating system's font, `atkinson` Atkinson Hyperlegible (`variable: '--font-atkinson'`).
 */
declare const fontFamilies: {
    readonly system: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";
    readonly geist: "var(--font-geist-sans, \"Geist\"), system-ui, sans-serif";
    readonly atkinson: "var(--font-atkinson, \"Atkinson Hyperlegible\"), system-ui, sans-serif";
    readonly lora: "var(--font-lora, \"Lora\"), Georgia, \"Times New Roman\", serif";
};
type FontFamilyName = keyof typeof fontFamilies;
/** The CSS stack of a preference: a named font (`system`, `geist`, `atkinson`, `lora`) or a validated family list as is. */
declare function resolveFontFamily(value: string): string;
declare function isSize(value: unknown): value is Size;
declare function isTone(value: unknown): value is Tone;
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
declare const APPEARANCE_COOKIE = "mairie360_appearance";
type Environment = {
    document?: Document;
    window?: Window;
    cookieDomain?: string;
};
/** Same parent-host boundary as the existing public sidebar preference. */
declare function validAppearanceCookieDomain(value: string | undefined, hostname: string): string | undefined;
declare function configureAppearanceCookieDomain(value: string | undefined): void;
/** Permit font family names and generic fallbacks, never CSS functions/declarations. */
declare function safeFontFamily(value: unknown): string | undefined;
/** Derive safe display values from a confirmed receipt; a legacy `theme` is validated then dropped (MAIR-933). */
declare function appearanceFromSettings(value: unknown): Appearance | undefined;
declare function parseAppearanceCookie(cookie: string | undefined): Appearance | undefined;
declare function appearancePreferenceCookie(value: unknown, hostname: string, protocol: string, domain?: string | undefined): string;
/** Call only after a validated bootstrap or successful, verified write receipt. */
declare function applyConfirmedAppearance(value: unknown, options?: Environment): boolean;
/** Rehydrate density and font on navigation/focus (the theme no longer follows the OS: MAIR-933). */
declare function startAppearanceSync(options?: Environment & {
    appearance?: Appearance;
}): () => void;

export { APPEARANCE_COOKIE, type Appearance, type AppearanceDensity, type AppearanceTheme, type FontFamilyName, type Size, type Tone, appearanceFromSettings, appearancePreferenceCookie, applyConfirmedAppearance, charteTokens, configureAppearanceCookieDomain, fontFamilies, isSize, isTone, motion, motionVar, parseAppearanceCookie, resolveFontFamily, safeFontFamily, scale, scaleVar, sizes, startAppearanceSync, tones, validAppearanceCookieDomain };
