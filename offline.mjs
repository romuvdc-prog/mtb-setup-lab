import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {conditions,locations} from './gravity/weather.js'
const scope='https://romuvdc-prog.github.io/mtb-setup-lab/gravity/'
const events={},stored=new Map(), self={registration:{scope},clients:{claim(){}},addEventListener:(k,fn)=>events[k]=fn,skipWaiting(){}}
let online=true
function fetch(url){
 if(!online)throw Error('offline')
 assert(url.startsWith(scope))
 return new Response(readFileSync('gravity/'+url.slice(scope.length).split('?')[0]))
}
const caches={open:async()=>({put:(k,v)=>stored.set(k,v),match:k=>stored.get(k)})}
runInNewContext(readFileSync('gravity/sw.js','utf8'),{self,caches,URL,fetch,Promise})
let work
for(const e of ['install','activate']){events[e]({waitUntil:p=>work=p});await work}
online=false
for(const path of ['','#garage','editions.js?build=1300','app.js?build=1300','catalog.js?build=1300','weather.js?build=1300','engine.js?build=1300','ride.css?build=1300','manifest.webmanifest','t5.webp','vala.webp']){
 work=null;events.fetch({request:{url:scope+path,method:'GET'},respondWith:p=>work=p})
 assert((await work).ok)
}
console.log('OK: stockage hors ligne simulé,',stored.size,'fichiers')
globalThis.fetch=async url=>url.hostname==='geocoding-api.open-meteo.com'?Response.json({results:[{name:'Annecy',latitude:45.9,longitude:6.1,elevation:450,timezone:'Europe/Paris'}]}):Response.json({hourly:{time:['2026-03-03T11:00'],weather_code:[3],temperature_2m:[6]}})
const [geo]=await locations('Annecy')
assert.equal((await conditions(geo,'2026-03-03','11:30')).temp,6)
console.log('OK: météo simulée, recherche et heure de sortie')
