// Keeps the calculator page, its shared stylesheet, and the shared scripts so it opens with no network.
// The calculator itself needs no network.

const CACHE = 'calc-page-v26';
const CSS = 'https://john0ogletree.github.io/css/kernel.css';
const PAGE_CSS = 'https://john0ogletree.github.io/css/calc.css';
const SCRIPT = 'https://john0ogletree.github.io/js/site.js?v=1';
const SEARCH = 'https://john0ogletree.github.io/search/search.embed.js';
const FILES = ['./', './index.html'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    // Keep the shared stylesheet and scripts too, so the page keeps its look
    // and search box offline. An opaque answer is enough; a failure here does
    // not stop the page cache.
    for (const url of [CSS, PAGE_CSS, SCRIPT, SEARCH]) {
      try {
        const shared = await fetch(url, { mode: 'no-cors', cache: 'no-cache' });
        if (shared.ok || shared.type === 'opaque') await cache.put(url, shared);
      } catch (error) {}
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    event.respondWith(page(request));
  } else if (request.url === CSS || request.url === PAGE_CSS || request.url === SCRIPT || request.url === SEARCH) {
    event.respondWith(style(request));
  }
});

// The network first, so a new page shows when there is a link. The cache
// second, so the page opens with no link at all.
async function page(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request, { cache: 'no-cache' });
    if (fresh.ok) {
      const type = fresh.headers.get('content-type') || '';
      if (type.indexOf('html') !== -1) await cache.put(request.url, fresh.clone());
    }
    return fresh;
  } catch (error) {
    const kept = await cache.match(request, { ignoreSearch: true, ignoreVary: true })
      || await cache.match('./index.html', { ignoreVary: true });
    if (kept) return kept;
    throw error;
  }
}

// The network first for the shared stylesheet and script too. The stored copy
// answers when there is no network.
async function style(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request, { cache: 'no-cache' });
    if (fresh.ok || fresh.type === 'opaque') await cache.put(request.url, fresh.clone());
    return fresh;
  } catch (error) {
    const kept = await cache.match(request.url, { ignoreVary: true });
    if (kept) return kept;
    throw error;
  }
}
