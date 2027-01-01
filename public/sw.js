/* Catálogo PWA: conteúdo estático com suporte offline. */
const CACHE_PREFIX = 'catalogo-pessoal-bi-';
const CACHE = CACHE_PREFIX + 'v8';
const base = self.registration.scope;
const assets = [
  './', './manifest.webmanifest', './pwa.js?v=3', './chance.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './assets/fonts/space-regular.ttf',
  './assets/fonts/space-bold.ttf',
  './assets/fonts/playfair-regular.ttf',
  './assets/fonts/inter-regular.ttf',
  './assets/fonts/inter-bold.ttf',
  './assets/art/agua.webp',
  './assets/art/avenida.webp',
  './assets/art/carbono.webp',
  './assets/art/energia.webp',
  './assets/art/igreja.webp',
  './assets/art/jardim.webp',
  './assets/art/mineracao.webp',
  './assets/art/petroleo.webp',
  './assets/art/ponte.webp',
  './assets/art/pontocom.webp',
  './assets/art/praia.webp',
  './assets/art/residencial.webp',
  './assets/art/rua.webp',
  './assets/art/viaduto.webp',
  ...Array.from({length:32}, (_, i) => './assets/chance/'+String(i+1).padStart(2,'0')+'.webp')
].map(path => new URL(path, base).href);
const shell = new URL('./', base).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(assets.map(url => new Request(url, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(base)) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request, {cache: 'no-cache'});
        if (response.ok && response.headers.get('content-type')?.includes('text/html')) {
          // Offline shell is versioned by the service worker; avoid partially mixing versions.
          return response;
        }
      } catch {}
      return (await cache.match(shell)) || new Response('O catálogo ainda não foi armazenado. Conecte-se à internet e abra o endereço do catálogo.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    })());
    return;
  }
  if (assets.includes(url.href)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(request).then(hit => hit || fetch(request))));
  }
});


