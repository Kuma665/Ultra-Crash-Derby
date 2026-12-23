// Minimaler Service-Worker: nur für die Installierbarkeit. Fragt bei jedem Start beim Server nach der neuesten Version (no-cache = am 10-Minuten-Cache vorbei), lädt die Seite aber nur neu, wenn sie sich geändert hat.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => fetch(e.request)));
});
