// Fonctionne sans réseau : pages depuis le réseau si possible, images depuis le cache.
importScripts('data.js');
const CACHE = 'seance-1';
const PAGES = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'manifest.webmanifest', 'fonts/lexend-400.woff2', 'fonts/lexend-700.woff2', 'icones/192.png'];
const IMAGES = [...new Set([...BASE.mots.map(m => m.img), ...BASE.actions.map(a => a.img), ...BASE.paires.flatMap(p => [p.a, p.b])])].map(f => `img/${f}.webp`);
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll([...PAGES, ...IMAGES])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('seance-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const reseau = () => fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return r; });
  e.respondWith(/\.(webp|woff2|png)$/.test(u.pathname)
    ? caches.match(e.request).then(r => r || reseau())
    : reseau().catch(() => caches.match(e.request, { ignoreSearch: true })));
});
