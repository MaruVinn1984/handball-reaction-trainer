const CACHE_NAME = 'handball-reaction-trainer-v024';
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-512.png',
  './apple-touch-icon.png',
  './assets/snap-down-1.jpg','./assets/snap-down-2.jpg','./assets/snap-down-3.jpg',
  './assets/squat-jump-1.jpg','./assets/squat-jump-2.jpg','./assets/squat-jump-3.jpg',
  './assets/standweitsprung-1.jpg','./assets/standweitsprung-2.jpg','./assets/standweitsprung-3.jpg',
  './assets/pogo-jumps-1.jpg','./assets/pogo-jumps-2.jpg','./assets/pogo-jumps-3.jpg'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('handball-reaction-trainer-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    if (response.ok && new URL(event.request.url).origin === self.location.origin) caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match('./index.html'))));
});
