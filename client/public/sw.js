/*
 * Aegis offline shell: caches the application shell and runtime assets locally.
 * Financial data remains in browser localStorage and is never read or transmitted here.
 */
const CACHE_NAME = "aegis-runway-shell-v1";
const APP_SHELL = [
  "/",
  "/manifest.json",
  "/manus-storage/aegis-shield-mark_44e4f4cd.png",
  "/manus-storage/aegis-terminal-horizon_5cbfd14a.png",
  "/manus-storage/aegis-runway-arc_573fc866.png",
  "/manus-storage/aegis-reserve-grid_c15c25d9.png",
  "/manus-storage/aegis-reserve-badge_8bbe9667.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(cacheNames
        .filter((cacheName) => cacheName.startsWith("aegis-runway-") && cacheName !== CACHE_NAME)
        .map((cacheName) => caches.delete(cacheName))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const responseCopy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("/", responseCopy));
          return response;
        })
        .catch(() => caches.match("/"))
    );
    return;
  }

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request)
      .then((cached) => cached || fetch(request).then((response) => {
        if (response.ok && (requestUrl.pathname.startsWith("/assets/") || requestUrl.pathname.startsWith("/manus-storage/"))) {
          const responseCopy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, responseCopy));
        }
        return response;
      }))
  );
});
