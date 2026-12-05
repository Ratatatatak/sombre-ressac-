/* Service worker de Sombres Ressacs : rend l'app installable et jouable hors ligne.
   Changez VERSION à chaque fois que vous voulez forcer le rafraîchissement des images. */
const VERSION = 'sr-v1';
const COEUR = [
  './',
  'index.html',
  'manifest.webmanifest',
  "carte-osmanlie.webp",
  "icones/apple-touch-icon.png",
  "icones/icon-192.png",
  "icones/icon-512.png",
  "icones/icon-maskable-512.png",
  "illus/desert.webp",
  "illus/osmanlie-nuit.webp",
  "illus/t1-cite.webp",
  "illus/t1-ruines.webp",
  "illus/t2-paysage-169.webp",
  "illus/varna.webp",
  "tome2-avis-recherche.webp",
  "tome2-pieces-91.webp",
  "tome2-puzzle-91/p01.webp",
  "tome2-puzzle-91/p02.webp",
  "tome2-puzzle-91/p03.webp",
  "tome2-puzzle-91/p04.webp",
  "tome2-puzzle-91/p05.webp",
  "tome2-puzzle-91/p06.webp",
  "tome2-puzzle-91/p07.webp",
  "tome2-puzzle-91/p08.webp",
  "tome2-puzzle-91/p09.webp",
  "tome2-puzzle-91/p10.webp",
  "tome2-puzzle-91/p11.webp",
  "tome2-puzzle-91/p12.webp",
  "tome2-puzzle-91/p13.webp",
  "tome2-puzzle-91/p14.webp",
  "tome2-puzzle-91/p15.webp",
  "tome2-puzzle-91/p16.webp",
  "tome2-puzzle-91/p17.webp",
  "tome2-puzzle-91/p18.webp",
  "tome2-puzzle-91/p19.webp",
  "tome2-puzzle-91/p20.webp",
  "tome2-puzzle-91/p21.webp",
  "tome2-puzzle-91/p22.webp",
  "tome2-puzzle-91/p23.webp",
  "tome2-puzzle-91/p24.webp",
  "tome2-schema-35.webp",
];
const CDN = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(COEUR)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(cles => Promise.all(cles.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // La page : réseau d'abord (pour recevoir les mises à jour), cache si hors ligne
  if (req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('/index.html'))) {
    e.respondWith(
      fetch(req).then(r => {
        const copie = r.clone();
        caches.open(VERSION).then(c => c.put('index.html', copie));
        return r;
      }).catch(() => caches.match('index.html'))
    );
    return;
  }

  // Images et fichiers du site : cache d'abord
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => {
      if (r.ok) { const copie = r.clone(); caches.open(VERSION).then(c => c.put(req, copie)); }
      return r;
    })));
    return;
  }

  // Polices et bibliothèque Supabase : cache, rafraîchi en arrière-plan
  if (CDN.includes(url.hostname)) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req).then(m => {
      const reseau = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => m);
      return m || reseau;
    })));
  }
  // Tout le reste (connexion et sauvegardes Supabase) passe directement au réseau.
});
