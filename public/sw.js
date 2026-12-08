// PWA service worker for /game.html only.
// Safety: this worker is registered from the game page, but its fetch handler
// only ever responds to the game page and its own assets. Every other request
// on this origin (the university database site) is left to the browser default.
const CACHE = 'game-pwa-v1';
const GAME_PATHS = ['/game.html', '/game.webmanifest', '/game-icon-192.png', '/game-icon-512.png', '/game-icon-180.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(GAME_PATHS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('game-pwa-') && k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || !GAME_PATHS.includes(url.pathname)) {
    return; // not ours: let the browser handle it normally
  }
  if (url.pathname === '/game.html') {
    // network-first so game updates arrive promptly; cache is the offline fallback
    event.respondWith(
      fetch(event.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put('/game.html', copy));
        return res;
      }).catch(() => caches.match('/game.html'))
    );
  } else {
    // icons / manifest: cache-first
    event.respondWith(
      caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return res;
      }))
    );
  }
});
