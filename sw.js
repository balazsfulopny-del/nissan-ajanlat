/* 2026-12-03: a régi app megszűnt. Ez a service worker csak a régi app gyorsítótárait törli (a B app nissan-b… tárát nem), majd leveszi magát. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nissan-')&&!x.startsWith('nissan-b')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister()))});
