/* global self, caches, fetch, Request */
// offline.ts fills these in and writes the result to dist/sw.js.
const VERSION = '4a15cb0c8eff';
const FILES = ["./assets/index-DigOAA9b.js","./assets/index-Q15ZzkbM.css","./assets/nunito-cyrillic-ext-wght-normal-D4X5GqEv.woff2","./assets/nunito-cyrillic-wght-normal-CY6AOgYE.woff2","./assets/nunito-latin-ext-wght-normal-CXYtwYOx.woff2","./assets/nunito-latin-wght-normal-BzFMHfZw.woff2","./assets/nunito-vietnamese-wght-normal-U01xdrZh.woff2","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/world-BONAVNB3.js","./icon-180.png","./icon-192.png","./icon-512.png","./icon-full.png","./icon.svg","./","./manifest.webmanifest"];

const PREFIX = 'lost-luggage-';
const CACHE = PREFIX + VERSION;

// All of the game is downloaded at once, so it is either ready to play offline or not there at all.
self.addEventListener('install', (event) => {
  const fresh = FILES.map((file) => new Request(file, { cache: 'reload' }));
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(fresh)));
});

// This waits until every window with the old version is closed, so nobody loses files mid-game.
self.addEventListener('activate', (event) => {
  const tidy = async () => {
    for (const key of await caches.keys())
      if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  };
  event.waitUntil(tidy());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const answer = async () => {
    const cache = await caches.open(CACHE);
    const wanted = request.mode === 'navigate' ? './' : request;
    const saved = await cache.match(wanted, { ignoreSearch: true, ignoreVary: true });
    return saved ?? fetch(request);
  };
  event.respondWith(answer());
});
