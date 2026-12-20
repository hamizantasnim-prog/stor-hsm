const C='hsm-online-v1',OK=[location.origin,'https://cdnjs.cloudflare.com','https://www.gstatic.com'];
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!OK.some(o=>r.url.startsWith(o)))return;e.respondWith(fetch(r).then(n=>{const k=n.clone();caches.open(C).then(c=>c.put(r,k));return n}).catch(()=>caches.match(r)))});
