self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('qp-v8').then(c=>c.addAll(['.','index.html','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=='qp-v8').map(k=>caches.delete(k)))))});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
