const CACHE_NAME = 'fluency-flow-v2';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.url.includes('api.groq.com')) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
  ));
});
