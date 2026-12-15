export const NONCE_REQUEST_HEADER = "x-nonce";

/** Name of the Reporting API endpoint the policy reports to (`report-to`). */
export const CSP_REPORT_GROUP = "csp-endpoint";
/** Same-origin path receiving the violation reports by default. */
export const DEFAULT_CSP_REPORT_PATH = "/api/csp-report";

export interface ContentSecurityPolicyOptions {
  /**
   * Same-origin path receiving the violation reports (`report-to` through the
   * `Reporting-Endpoints` header, `report-uri` for browsers without the Reporting
   * API). `false` declares no report endpoint.
   */
  reportPath?: string | false;
}

// Policy set by the middleware on every page. Scripts are limited to the request
// nonce ('strict-dynamic' extends the trust to the chunks Next.js loads). Style
// sheets are limited to the origin and the nonce, and style attributes are refused
// (style-src-attr 'none', explicit rather than left to the style-src fallback): the
// @mairie360/lib-components components style through classes, and the few computed
// values (widths, offsets) are set through the CSSOM, which CSP does not restrict.
// Violations are reported to `reportPath` (see `buildReportingEndpoints`).
export function buildContentSecurityPolicy(nonce: string, isDevelopment = false, { reportPath = DEFAULT_CSP_REPORT_PATH }: ContentSecurityPolicyOptions = {}) {
  const scriptSources = ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'"];

  // Hot reload of `next dev` evaluates code on the fly.
  if (isDevelopment) scriptSources.push("'unsafe-eval'");

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    `style-src 'self' 'nonce-${nonce}'`,
    "style-src-attr 'none'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    // Declared rather than left to the script-src fallback: scanners (ZAP 10055)
    // treat an undefined worker-src as a wildcard. No front starts a worker from
    // another origin, blob: or data:.
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ];
  if (reportPath) directives.push(`report-to ${CSP_REPORT_GROUP}`, `report-uri ${reportPath}`);
  return directives.join("; ");
}

/**
 * Value of the `Reporting-Endpoints` header matching the policy's `report-to`
 * (`csp-endpoint="/api/csp-report"`). Set it on the same response as the policy.
 */
export function buildReportingEndpoints(reportPath: string = DEFAULT_CSP_REPORT_PATH) {
  return `${CSP_REPORT_GROUP}="${reportPath}"`;
}

export function createNonce() {
  return btoa(crypto.randomUUID());
}
