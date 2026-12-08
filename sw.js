// Service worker sem cache: apenas permite instalar o app. Os dados vêm sempre do Firestore.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
