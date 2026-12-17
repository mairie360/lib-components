/** Display choice of this browser: the navigation stays open. Holds no personal data. */
export const NAVIGATION_PINNED_KEY = 'mairie360.navigation-pinned';

/** False when the storage is refused (private browsing, blocked site data). */
export function readNavigationPinned(): boolean {
  try { return window.localStorage.getItem(NAVIGATION_PINNED_KEY) === '1'; } catch { return false; }
}

export function saveNavigationPinned(pinned: boolean) {
  try {
    if (pinned) window.localStorage.setItem(NAVIGATION_PINNED_KEY, '1');
    else window.localStorage.removeItem(NAVIGATION_PINNED_KEY);
  } catch { /* The choice then lasts until the page is reloaded. */ }
}
