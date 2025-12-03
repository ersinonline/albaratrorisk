self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Optional: pass-through fetch; can be extended to cache assets
self.addEventListener('fetch', () => {});