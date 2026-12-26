// Version historique. Ne jamais servir son index pour /gravity/, /v05/ ou /vala/.
const CACHE='mtb-lab-v04-2'
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png']
const urls=new Set(ASSETS.map(path=>new URL(path,self.registration.scope).href))
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())
))
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('mtb-lab-v04-')&&key!==CACHE).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim())
))
self.addEventListener('message',event=>{if(event.data==='ACTIVATE')self.skipWaiting()})
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url)
  url.search=''
  if(event.request.method!=='GET'||!urls.has(url.href))return
  event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(url.href))||fetch(event.request)))
})

