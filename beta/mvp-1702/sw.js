const BUILD='1707'
const CACHE='mtb-gravity-shell-'+self.registration.scope+'-'+BUILD
const files=['confidentialite.html','FONCTIONNALITES.md','index.html','boot.js','style.css','alpine.css','account.js','account-config.js','sync.js','vendor/auth.js','appearance.js','theme.js','tokens.css','components.css','technical.js','assets/ridge.svg','assets/fork.svg','assets/shock.svg','assets/topo-crete-alpine-v3-01.svg','ride.css','app.js','radar.js','engine.js','store.js','catalog.js','weather.js','editions.js','manifest.webmanifest','icon-192.png','icon-512.png','vala.webp',...Array.from({length:6},(_,i)=>'t'+i+'.webp')]
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 await Promise.all(files.map(async file=>{
   const url=new URL(file,self.registration.scope)
   const response=await fetch(url.href+'?build='+BUILD,{cache:'reload'})
   if(!response.ok)throw Error('Mise à jour impossible · '+file)
   if(file==='app.js'&&!(await response.clone().text()).includes('Gravity 0.17.0-rc.2'))throw Error('Ancienne version')
   await cache.put(url.href,response)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const req=event.request,scope=self.registration.scope
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 const url=new URL(req.url)
 url.search='';url.hash=''
 if(url.href===scope)url.pathname+='index.html'
 if(!files.includes(url.href.slice(scope.length)))return
 event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(url.href))||fetch(req)))
})

