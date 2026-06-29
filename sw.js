const CACHE_NAME = 'red-nodos-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// 1. Instalar el guardián y guardar en caché los archivos vitales
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// 2. Activar y limpiar cachés viejas si actualizas el código algún día
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      );
    })
  );
});

// 3. Interceptar peticiones: Si no hay internet, servir desde la caché
self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
