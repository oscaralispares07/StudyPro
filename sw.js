// La app se ha mudado a https://studypro-ade.github.io/
// Este service worker borra la copia guardada de la dirección antigua y lleva a la nueva.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://studypro-ade.github.io/');
  })());
});
