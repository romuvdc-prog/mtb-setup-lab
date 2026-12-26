const CACHE='mtb-vala-052-r3-shell-v1',FILES=['./','./index.html','./style.css','./app.js','./model.js','./store.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope)){e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)))}});
