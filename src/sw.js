// Arcana Narrativa - GPL-3.0-or-later. La versione viene inserita da build.py.
const CACHE = 'arcana-narrativa-@@VERSIONE@@';
const FILE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(
  k.filter(n => n.startsWith('arcana-narrativa-') && n !== CACHE).map(n => caches.delete(n))))));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET') e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
