const C='lighthouse-v3';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-180.png','icon-512.png']))));
self.addEventListener('fetch',e=>new URL(e.request.url).origin==location.origin&&e.respondWith(fetch(e.request).then(r=>{if(r.ok&&e.request.method=='GET'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request))));
