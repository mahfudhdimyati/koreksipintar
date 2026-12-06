// Service Worker untuk mengaktifkan fitur instalasi PWA Koreksi Pintar di HP
const CACHE_NAME = 'koreksi-pintar-v2';

// Tahap instalasi Service Worker
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

// Tahap aktivasi dan pengambilan kontrol halaman
self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

// Strategi Network-First dengan fallback cache agar PWA valid untuk diinstal
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
