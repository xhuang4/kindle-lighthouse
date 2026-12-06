const cacheName = 'drowned-lighthouse-shell-v1';
const entry = new URL('index.html', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.add(entry)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate' && [entry,self.registration.scope].includes(event.request.url.split(/[?#]/)[0])) {
    event.respondWith(fetch(event.request).catch(() => caches.open(cacheName).then(cache => cache.match(entry))));
  }
});
