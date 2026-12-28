// Agenda Manicure Lelê 1.24.0 - funciona sem internet
const CACHE = 'agenda-lele-1.24.0';
const ARQUIVOS = ['./', './index.html', './manifest.webmanifest', './icone-lele-192.png', './icone-lele-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
// apaga só caches antigos DESTA agenda (o endereço é dividido com outros apps)
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('agenda-lele-') && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const guardar = u.origin === location.origin || u.host === 'cdn.tailwindcss.com' || (u.host === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/'));
  if (e.request.method !== 'GET' || !guardar || u.pathname.endsWith('.mp4')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request)));
});
