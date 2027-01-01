const C='water-shell-1',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('.m4a'))return;
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
