self.addEventListener('install', function() {
  self.skipWaiting();
});
self.addEventListener('activate', function(event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function() {
  // Sin cache agresivo: Blogger, Firebase y streams siempre se cargan en vivo.
});