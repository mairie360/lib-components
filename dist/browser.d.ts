type SessionFetch = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
/** The cookie-scoped refresh route is same-origin; a retry never exposes credentials. */
declare function createSessionFetch(fetcher?: typeof fetch): SessionFetch;
declare const sessionFetch: SessionFetch;

export { type SessionFetch, createSessionFetch, sessionFetch };
