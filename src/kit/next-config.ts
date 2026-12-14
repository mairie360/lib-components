import type { NextConfig } from 'next';

/**
 * Headers every front sets on every answer (pages, assets, relayed routes). The Content-Security-Policy depends on a
 * per-request nonce: the front's middleware sets it (`@mairie360/lib-components/guard`).
 */
export const frontSecurityHeaders: ReadonlyArray<{ key: string; value: string }> = Object.freeze([
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  // Every resource of the page is served by this origin.
  { key: 'Cross-Origin-Embedder-Policy', value: 'require-corp' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
]);

export type FrontNextConfigOptions = {
  /** The published OpenAPI packages the front imports: they ship TypeScript sources, so Next must compile them. */
  transpilePackages: string[];
};

/**
 * The Next configuration shared by the fronts (MAIR-1246): standalone output (the Dockerfile copies it), no
 * `X-Powered-By`, the static security headers on every route, the lib barrel optimised, and browser source maps only
 * in the isolated CI measurement build that proves the bundle (`MAIRIE360_BUNDLE_PROVENANCE=1` on GitHub Actions).
 * Read when Next loads `next.config.ts`, so the environment is the build's.
 */
export function createFrontNextConfig(options: FrontNextConfigOptions): NextConfig {
  return {
    productionBrowserSourceMaps: process.env.GITHUB_ACTIONS === 'true' && process.env.MAIRIE360_BUNDLE_PROVENANCE === '1',
    // Let Next optimize the published UI barrel; subpath adoption follows its release.
    experimental: { optimizePackageImports: ['@mairie360/lib-components'] },
    output: 'standalone',
    poweredByHeader: false,
    transpilePackages: [...options.transpilePackages],
    async headers() {
      return [{ source: '/:path*', headers: frontSecurityHeaders.map(header => ({ ...header })) }];
    },
  };
}
