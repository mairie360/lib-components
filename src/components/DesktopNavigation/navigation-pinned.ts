/** Display choice of this browser: the navigation stays open. Holds no personal data. */
export const PINNED_ENTRY = 'mairie360.navigation-pinned';

/** False when the storage is refused (private browsing, blocked site data). */
export function readNavigationPinned(): boolean {
  try { return window.localStorage.getItem(PINNED_ENTRY) === '1'; } catch { return false; }
}

export function saveNavigationPinned(pinned: boolean) {
  try {
    if (pinned) window.localStorage.setItem(PINNED_ENTRY, '1');
    else window.localStorage.removeItem(PINNED_ENTRY);
  } catch { /* The choice then lasts until the page is reloaded. */ }
}
