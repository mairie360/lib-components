/** The client address headers a front relays to its upstream (the authentication API counts its limits per agent). */
const CLIENT_IP_HEADERS = ['x-forwarded-for', 'x-real-ip'];

/**
 * Client-IP headers are only trustworthy when the front can be reached exclusively through an ingress that owns
 * them (`TRUST_INGRESS_IP_HEADERS=true`, set by the chart behind that ingress). Keep the opt-in disabled for direct
 * or local requests, where a browser can forge them. Blank values are dropped. MAIR-1246: shared by both fronts.
 */
export function trustedClientIpHeaders(request: Pick<Request, 'headers'>): Record<string, string> {
  if (process.env.TRUST_INGRESS_IP_HEADERS !== 'true') return {};
  const headers: Record<string, string> = {};
  for (const name of CLIENT_IP_HEADERS) {
    const value = request.headers.get(name);
    if (value?.trim()) headers[name] = value;
  }
  return headers;
}
