export const NONCE_REQUEST_HEADER = "x-nonce";

// Politique appliquée par le middleware à chaque page. Les scripts sont limités au
// nonce de la requête ('strict-dynamic' propage la confiance aux chunks chargés par
// Next.js). Les feuilles de style sont limitées à l'origine et au nonce ; seuls les
// attributs style (posés par les composants de @mairie360/lib-components) gardent
// 'unsafe-inline' via style-src-attr.
export type ContentSecurityPolicyOptions = {
  /**
   * Origins the page may also send requests to (`connect-src`), such as the object storage a
   * browser uploads a file to through a presigned URL. Each value is reduced to its origin; a
   * value that is not an absolute http(s) URL, or carries credentials, is ignored.
   */
  connectSources?: readonly (string | undefined)[];
};

/** The origin of an absolute http(s) URL without credentials, else undefined. */
export function cspSourceOrigin(value: string | undefined): string | undefined {
  if (typeof value !== "string" || /[\s;,'"*]/.test(value.trim()) || !value.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    if (!["https:", "http:"].includes(url.protocol) || !url.hostname || url.username || url.password) return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

export function buildContentSecurityPolicy(nonce: string, isDevelopment = false, options: ContentSecurityPolicyOptions = {}) {
  const scriptSources = ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'"];
  const connectSources = ["'self'"];
  for (const value of options.connectSources ?? []) {
    const origin = cspSourceOrigin(value);
    if (origin && !connectSources.includes(origin)) connectSources.push(origin);
  }

  // Le rafraîchissement à chaud de `next dev` évalue du code à la volée.
  if (isDevelopment) scriptSources.push("'unsafe-eval'");

  return [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    `style-src 'self' 'nonce-${nonce}'`,
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src ${connectSources.join(" ")}`,
    // Declared rather than left to the script-src fallback: scanners (ZAP 10055)
    // treat an undefined worker-src as a wildcard. No front starts a worker from
    // another origin, blob: or data:.
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

export function createNonce() {
  return btoa(crypto.randomUUID());
}
