// Najpierw odpowiedź z pamięci, w tle odświeżenie: działa bez zasięgu.
const NAME = 'gniazdko-4';
const FILES = ['./', 'index.html', 'app.js', 'lessons.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('gniazdko-') && n !== NAME && n !== 'gniazdko-voice1').map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('/voice1/')) return; // nagrania zapisuje app.js
  e.respondWith(caches.open(NAME).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: e.request.mode === 'navigate' });
    const net = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => { })); return hit; }
    return net;
  }));
});
