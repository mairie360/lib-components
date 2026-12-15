/** The URL a configured service base parses to, or undefined when it could send requests elsewhere. */
function parsedServiceUrl(value: string | undefined): URL | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) return undefined;
    return url;
  } catch { return undefined; }
}

/** Configured HTTP(S) service bases must never accept caller-controlled destinations. */
export function serviceBase(value: string | undefined): string {
  const url = parsedServiceUrl(value);
  return url ? url.href.replace(/\/+$/, '') : '';
}

/**
 * The upstream a front's server calls, read per request from the first of `names` that is set (`??`: an empty value
 * stops the search). It answers the configured value as written, trimmed and without trailing slashes, or `''` when
 * it is missing or could send requests elsewhere (not HTTP(S), credentials, query string or fragment): the caller
 * then answers an uncached 503 without any upstream call. MAIR-1246: `configuredAuthApiUrl` of Login and
 * `configuredBffUrl` of the single front.
 */
export function configuredServiceUrl(...names: string[]): string {
  let raw: string | undefined;
  for (const name of names) {
    raw = process.env[name];
    if (raw !== undefined) break;
  }
  const value = raw?.trim();
  if (!value || !parsedServiceUrl(value)) return '';
  return value.replace(/\/+$/, '');
}

export function publicOrigin(value: string | undefined): string | undefined {
  const base = serviceBase(value);
  return base ? new URL(base).origin : undefined;
}
