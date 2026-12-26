const CACHE_NAME = 'handball-reaction-trainer-v025';
const APP_FILES = ['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-512.png','./apple-touch-icon.png',
'./assets/snap-down-1.jpg','./assets/snap-down-2.jpg','./assets/snap-down-3.jpg',
'./assets/squat-jump-1.jpg','./assets/squat-jump-2.jpg','./assets/squat-jump-3.jpg',
'./assets/standweitsprung-1.jpg','./assets/standweitsprung-2.jpg','./assets/standweitsprung-3.jpg',
'./assets/pogo-jumps-1.jpg','./assets/pogo-jumps-2.jpg','./assets/pogo-jumps-3.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(APP_FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('handball-reaction-trainer-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{const copy=r.clone();if(r.ok&&new URL(e.request.url).origin===self.location.origin)caches.open(CACHE_NAME).then(cache=>cache.put(e.request,copy));return r}).catch(()=>caches.match('./index.html')))))});
