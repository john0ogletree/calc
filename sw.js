// Keeps the calculator page, its shared stylesheet and the shared data files
// so it opens and shows the global footer with no network.
// The calculator itself needs no network.

const CACHE = 'calc-page-v2';
const CSS = 'https://css.jao.life/kernel.css';
const DATA_SCRIPT = 'https://data.jao.life/site.js';
const DATA_JSON = 'https://data.jao.life/site.json';
const SHARED = [DATA_SCRIPT, DATA_JSON];
const FILES = ['./', './index.html'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    // Keep the shared stylesheet too, so the page keeps its look offline.
    // An opaque answer is enough; a failure here does not stop the page cache.
    try {
      const style = await fetch(CSS, { mode: 'no-cors', cache: 'no-cache' });
      if (style.ok || style.type === 'opaque') await cache.put(CSS, style);
    } catch (error) {}
    // Keep the shared data script and data file too, for the global footer.
    try {
      const script = await fetch(DATA_SCRIPT, { mode: 'no-cors', cache: 'no-cache' });
      if (script.ok || script.type === 'opaque') await cache.put(DATA_SCRIPT, script);
    } catch (error) {}
    try {
      const data = await fetch(DATA_JSON, { cache: 'no-cache' });
      if (data.ok) await cache.put(DATA_JSON, data);
    } catch (error) {}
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
  } else if (request.url === CSS || SHARED.includes(request.url)) {
    event.respondWith(shared(request, request.url));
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

// The network first for the shared stylesheet and data files too. The stored
// copy answers when there is no network.
async function shared(request, key) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request, { cache: 'no-cache' });
    if (fresh.ok || fresh.type === 'opaque') await cache.put(key, fresh.clone());
    return fresh;
  } catch (error) {
    const kept = await cache.match(key, { ignoreVary: true });
    if (kept) return kept;
    throw error;
  }
}
