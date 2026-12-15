/** @jest-environment node */
import { serviceBase, publicOrigin } from '../server/config';

it.each([
  [undefined, '', undefined], ['', '', undefined], ['bad URL', '', undefined], ['file:///etc/passwd', '', undefined],
  ['https://name:secret@api.test', '', undefined], ['https://api.test/path?token=value', '', undefined], ['https://api.test/path#private', '', undefined],
  ['  https://api.mairie.test/base///  ', 'https://api.mairie.test/base', 'https://api.mairie.test'],
  ['http://localhost:8080/', 'http://localhost:8080', 'http://localhost:8080'],
])('validates configured services and derives the public origin from %s', (input, base, origin) => {
  expect(serviceBase(input)).toBe(base); expect(publicOrigin(input)).toBe(origin);
});

// MAIR-1246: the relay URL and the client address headers the two fronts used to copy.
import { configuredServiceUrl } from '../server/config';
import { trustedClientIpHeaders } from '../server/trusted-client-ip';

describe('shared front runtime (MAIR-1246)', () => {
  const names = ['MAIRIE360_BFF_URL', 'BFF_MAIRIE360_BASE_URL', 'TRUST_INGRESS_IP_HEADERS'];
  const saved = Object.fromEntries(names.map(name => [name, process.env[name]]));
  const set = (values: Record<string, string | undefined>) => {
    for (const name of names) {
      if (values[name] === undefined) delete process.env[name];
      else process.env[name] = values[name];
    }
  };
  afterEach(() => set(saved));

  it.each([
    [undefined, undefined, ''], ['', 'http://bff:4000', ''], ['not-a-url', undefined, ''], ['http://user:secret@bff', undefined, ''],
    ['http://bff?debug=1', undefined, ''], ['ftp://bff', undefined, ''],
    [undefined, ' http://bff:4000/// ', 'http://bff:4000'], ['https://Bff.Example:443/base/', 'http://ignored', 'https://Bff.Example:443/base'],
  ])('reads the first variable set (%s, %s) as written', (primary, fallback, expected) => {
    set({ MAIRIE360_BFF_URL: primary, BFF_MAIRIE360_BASE_URL: fallback });
    expect(configuredServiceUrl('MAIRIE360_BFF_URL', 'BFF_MAIRIE360_BASE_URL')).toBe(expected);
  });

  it('relays the client address headers only behind the trusted ingress', () => {
    const request = new Request('http://front.test/', { headers: { 'x-forwarded-for': '203.0.113.7, 10.0.0.2', 'x-real-ip': ' ' } });
    set({ TRUST_INGRESS_IP_HEADERS: 'yes' });
    expect(trustedClientIpHeaders(request)).toEqual({});
    set({ TRUST_INGRESS_IP_HEADERS: 'true' });
    expect(trustedClientIpHeaders(request)).toEqual({ 'x-forwarded-for': '203.0.113.7, 10.0.0.2' });
  });
});
