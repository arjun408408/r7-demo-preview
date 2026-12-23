// Self-destroying SW: old Flutter SW served stale builds in
// Arjun's Chrome despite cb= cache-bust (23 Dec: coin sections
// deployed but invisible). Clear caches, unregister, reload.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({type: 'window'})) c.navigate(c.url);
  })());
});
