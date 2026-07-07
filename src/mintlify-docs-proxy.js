const DOCS_PATH_PREFIX = /^\/docs(?:\/|$)/;
const DOCS_URL = "mintlify-9cb22cd3.mintlify.dev";
const CUSTOM_URL = "mdx";

addEventListener("fetch", (event) => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  try {
    const url = new URL(request.url);

    if (DOCS_PATH_PREFIX.test(url.pathname)) {
      url.hostname = DOCS_URL;

      const proxyRequest = new Request(url, request);
      proxyRequest.headers.set("Host", DOCS_URL);
      proxyRequest.headers.set("X-Forwarded-Host", CUSTOM_URL);
      proxyRequest.headers.set("X-Forwarded-Proto", "https");

      return await fetch(proxyRequest);
    }
  } catch (error) {
    return await fetch(request);
  }

  return await fetch(request);
}
