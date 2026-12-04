// Service worker: werkt offline en toont pushmeldingen.
const CACHE = 'talen-v1';
const BASIS = [
  './',
  './index.html',
  './css/style.css',
  './manifest.webmanifest',
  './js/app.js',
  './js/plan.js',
  './js/config.js',
  './js/werkwoorden.js',
  './js/kanji-uitleg.js',
  './js/data/kanji.js',
  './js/data/lesplan.js',
  './js/data/dagboek.js',
  './js/data/startlog.js',
  './js/data/werkwoorden-data.js',
  './js/data/woorden.js',
  './icons/icon-192.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASIS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

// Eerst het netwerk (zodat updates meteen binnenkomen), anders de cache.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const kopie = res.clone();
          caches.open(CACHE).then((c) => c.put(req, kopie));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./index.html')))
  );
});

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { tekst: event.data ? event.data.text() : '' };
  }
  const titel = data.titel || 'Talen oefenen';
  event.waitUntil(
    self.registration.showNotification(titel, {
      body: data.tekst || 'Tijd om te oefenen!',
      icon: 'icons/icon-192.png',
      badge: 'icons/icon-192.png',
      tag: data.tag || 'talen',
      data: { url: data.url || './' },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const doel = new URL(event.notification.data?.url || './', self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((lijst) => {
      for (const c of lijst) {
        if (c.url.startsWith(self.registration.scope) && 'focus' in c) {
          c.navigate(doel).catch(() => {});
          return c.focus();
        }
      }
      return self.clients.openWindow(doel);
    })
  );
});
