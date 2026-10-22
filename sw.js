const CACHE_PREFIX = 'glass-translate-visual-';
const CACHE_NAME = CACHE_PREFIX + 'v4';
const STATIC_ASSETS = ['./','index.html','demo.html','translate-utils.js','manifest.json','icon-192.png','icon-512.png',
  'locales/en.json','locales/es.json','locales/fr.json','locales/de.json','locales/ja.json','locales/ko.json','locales/zh.json','locales/pt.json','locales/it.json','locales/ar.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(STATIC_ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request)));
});
