
const CACHE_NAME = "chemlab-v3";

const ASSETS = [
  "./",
  "./index.html",
  "./manifest.web",
  "./icon.svg",
  "./style.css",
  "./app.js"
];

// INSTALL
self.addEventListener("install", event => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      await Promise.allSettled(
        ASSETS.map(async asset => {
          const response = await fetch(asset, {
            cache: "reload"
          });

          if (response.ok) {
            await cache.put(asset, response);
          }
        })
      );

      await self.skipWaiting();
    })()
  );
});

// ACTIVATE
self.addEventListener("activate", event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(key =>
            key.startsWith("chemlab-") &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

// FETCH
self.addEventListener("fetch", event => {

  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) return;

  // HTML PAGE: NETWORK FIRST
  if (event.request.mode === "navigate") {

    event.respondWith(
      (async () => {
        try {
          const response = await fetch(event.request);

          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put("./index.html", response.clone());
          }

          return response;

        } catch (error) {
          const cached = await caches.match("./index.html");

          if (cached) return cached;

          return new Response(
            "ChemLab is currently offline. Please connect to the internet.",
            {
              status: 503,
              headers: {
                "Content-Type": "text/plain; charset=utf-8"
              }
            }
          );
        }
      })()
    );

    return;
  }

  // OTHER FILES
  event.respondWith(
    (async () => {

      const cached = await caches.match(event.request);

      if (cached) return cached;

      try {
        const response = await fetch(event.request);

        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(event.request, response.clone());
        }

        return response;

      } catch (error) {
        return new Response("File unavailable", {
          status: 503
        });
      }

    })()
  );

});
