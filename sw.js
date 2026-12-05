/* Local AI Chat — service worker.
   Keeps a copy of the app's own files so the online version opens with no internet.
   Downloaded AI models are stored separately by the engine (WebLLM's own caches) and are never touched here.
   Bump VERSION whenever index.html, vendor/web-llm.js, the manifest or the icons change. */
const VERSION = 'v1';
const SHELL = 'lac-shell-' + VERSION;
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'vendor/web-llm.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('lac-shell-') && k !== SHELL).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Page: try the network first (so updates show up), fall back to the saved copy after 4 s or when offline.
async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))]);
    if (res.ok) cache.put('index.html', res.clone());
    return res;
  } catch {
    return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
  }
}

// Other app files: use the saved copy, fetch (and save) if missing.
async function cacheFirst(req) {
  const cache = await caches.open(SHELL);
  const hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;   // models, Ollama etc. go straight to the network
  const scope = new URL(self.registration.scope);
  if (!url.pathname.startsWith(scope.pathname)) return;
  const rel = url.pathname.slice(scope.pathname.length);
  if (rel === '' || rel === 'index.html') e.respondWith(networkFirst(req));
  else if (FILES.includes(rel)) e.respondWith(cacheFirst(req));
});
