// Rede primeiro, para quem testa receber a versão nova; sem internet, usa o que já abriu.
const CACHE = 'juarafit-98';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r)
      .then((res) => {
        if (res.ok) {
          const copia = res.clone();
          caches.open(CACHE).then((c) => c.put(r, copia));
        }
        return res;
      })
      .catch(() => caches.match(r).then((c) => c || caches.match('./')))
  );
});
