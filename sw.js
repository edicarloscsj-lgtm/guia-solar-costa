/* Guia Solar da Costa — service worker (PWA)
   Estratégia: páginas = network-first (sempre fresco, cache offline);
   assets estáticos = stale-while-revalidate. APIs (Firebase, clima,
   notícias) nunca são cacheadas. Suba a versão ao mudar o site. */
const VERSION = "guia-solar-v3"; // v3: aba Passatempo (jogos offline no index)
const CORE = [
  "./", "./index.html", "./sobre.html", "./privacidade.html",
  "./contato.html", "./termos.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png",
  "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const { request } = e;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  // Nunca cachear APIs/dados ao vivo
  if (url.origin !== location.origin) return;

  if (request.mode === "navigate") {
    e.respondWith(
      fetch(request)
        .then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(request, copy)); return r; })
        .catch(() => caches.match(request).then(r => r || caches.match("./index.html")))
    );
    return;
  }
  e.respondWith(
    caches.match(request).then(cached => {
      const network = fetch(request).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(request, copy)); }
        return r;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
