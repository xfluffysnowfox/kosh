// Kosh moved to https://kosh-shivansh.github.io/. This replaces the old service worker,
// deletes Kosh's old caches (never Base+'s), removes itself, and reloads open pages so they show the "moved" page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k.startsWith('kosh-')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const ws = await self.clients.matchAll({ type: 'window' });
    ws.forEach(w => w.navigate(w.url));
  })());
});
