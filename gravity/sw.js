const CACHE='mtb-gravity-070-shell-v3'
const files=['./','./index.html','./style.css','./ride.css','./app.js','./radar.js','./engine.js','./store.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./vala.webp',...Array.from({length:6},(_,i)=>'./t'+i+'.webp')]
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(req,{ignoreSearch:true}))||fetch(req)))
})
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
