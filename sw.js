// Minimal Service Worker to enable "Install App" (PWA) on Android & Desktop Chrome
const CACHE_NAME = "project-box-pwa-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Always let API/cloud sync requests hit the network directly
  if (event.request.url.includes("workers.dev")) return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
