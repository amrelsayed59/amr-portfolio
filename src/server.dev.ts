import { AngularAppEngine, createRequestHandler } from '@angular/ssr';

const engine = new AngularAppEngine();

// A custom SSR entry replaces the CLI's HTML fallback. Keep deep links working
// without returning the portfolio for missing files or JSON-only requests.
function isPageRequest(request: Request): boolean {
  const accept = request.headers.get('accept');
  return (
    (request.method === 'GET' || request.method === 'HEAD') &&
    (!accept || ['text/html', 'text/*', '*/*'].some((type) => accept.includes(type))) &&
    !/\/[^/]*\.[^/]+$/.test(new URL(request.url).pathname)
  );
}

export const reqHandler = createRequestHandler(async (request) => {
  // Retain the CLI's render deadline and distinguish it from the client disconnecting.
  const signal = AbortSignal.any([request.signal, AbortSignal.timeout(30_000)]);
  const renderRequest = new Request(request, { signal });
  try {
    const response = await engine.handle(renderRequest);
    if (!response && !signal.aborted && isPageRequest(request)) {
      return await engine.handle(new Request(new URL('/', request.url), renderRequest));
    }
    return response;
  } catch (error) {
    if (
      request.signal.aborted &&
      signal.reason === request.signal.reason &&
      error instanceof DOMException &&
      error.name === 'AbortError'
    ) {
      // The client has already closed the connection. There is no page to send.
      return new Response(null, { status: 499, statusText: 'Client Closed Request' });
    }
    throw error;
  }
});
