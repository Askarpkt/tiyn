// Держит приложение в телефоне, чтобы открывалось без интернета. Ваших данных здесь нет.
const VER = 'traty-84f460392e31', FILES = ["./","./index.html","./app.js","./pdf.js","./pdf.worker.js","./style.css","./icon.svg","./icon-180.png","./icon-512.png","./manifest.json"];
self.addEventListener('install', e => e.waitUntil(caches.open(VER).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('traty-') && k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.open(VER).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
