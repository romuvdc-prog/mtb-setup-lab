import {blank,copy,version,keys,valid,known,cases,terrains,changes,models,budget,six,parts,neutral,presets} from './engine.js?build=1709'
const beta=globalThis.location?.pathname?.includes('/beta/')
const name=beta?'mtb-gravity-beta-1702-demo':'mtb-gravity-08'
const oldName='mtb-lab-v05'
const defaults=()=>{const d={
 schema:3,rev:0,garage:{bike:'Santa Cruz Vala XX AXS RSV',fork:'FOX 38 Factory GRIP X2',forkYear:'2025',forkTravel:160,shock:'FOX Float X Factory',shockYear:'2025',rearTravel:163,motor:'Bosch CX Gen 5',torque:120},
 profile:{weight:75,practice:'Enduro',level:'',expectations:'',terrains:{},preferences:{}},
 A:null,B:blank(),C:null,versions:[],rides:[],pending:null,legacy:null
};d.B=models(d.B,d.garage);return d}
let db
export const initial=defaults
export function convert(raw){
 const d=defaults()
 if(JSON.stringify(raw).includes('"__proto__":'))throw Error('Données invalides')
 if(!raw?.garage||!raw.profile||![1,2,3].includes(raw.schema))throw Error('Format non reconnu')
 if(raw.schema>=2){
   raw=copy(raw)
   if(raw.schema===2){
     raw.schema=3
     raw.B=models(raw.B,raw.garage)
     for(const v of raw.versions)v.set=models(v.set,v.garage)
     for(const r of [...raw.rides,...(raw.pending?[raw.pending]:[])]){
       const g=raw.versions[r.from-1]?.garage||{}
       r.before=models(r.before,g);r.after=models(r.after,g);r.garage=g
       r.legacy06=true
       if(r===raw.pending){r.points=presets.Enduro.slice();r.current=neutral();r.proposed=neutral();r.rated=false;raw.C=copy(r.after)}
     }
   }
   const check=set=>set&&Object.keys(parts).every(s=>set[s]&&typeof set[s]==='object'&&keys(s).every(k=>set[s][k]==null||valid(s,k,set[s][k])))
   const ride=r=>r&&Number.isInteger(r.id)&&cases[r.id]&&Number.isInteger(r.t)&&terrains[r.t]&&check(r.before)&&check(r.after)&&(!r.collection||r.id===12&&r.context&&r.A&&(!r.followUp||check(r.followUp.set)))&&
      Object.hasOwn(parts,r.s)&&keys(r.s).includes(r.k)&& (r.id===12||changes(r.before,r.after).some(c=>c.s===r.s&&c.k===r.k))&&changes(r.before,r.after).filter(c=>!(r.k==='pressure'&&c.s===r.s&&c.k==='sag')).length===(r.id===12?0:1)&&
      ((r.legacy06===true&&r.id<=10&&r.points==null&&r.current==null&&r.proposed==null&&r!==raw.pending)||budget(r.points)&&six(r.current,10)&&six(r.proposed,10))&&(!r.actual||six(r.actual,10))&&
      (!r.context||typeof r.context.place==='string'&&typeof r.context.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.context.date)&&Object.hasOwn(presets,r.context.type))
   if(!check(raw.B)||!Array.isArray(raw.versions)||!Array.isArray(raw.rides)||!raw.versions.every((v,i)=>v.n===i+1&&check(v.set))||!raw.rides.every(r=>ride(r)&&Array.isArray(r.tags))||(raw.pending&&!ride(raw.pending)))throw Error('Données de réglage invalides')
   if(raw.parked){
     const x=raw.parked
     if(!x.w||!check(x.w.set)||!budget(x.w.points)||!six(x.w.current,10)||!x.w.context||!Object.hasOwn(presets,x.w.context.type)||![0,1,2,3].includes(x.stage)||(x.t!==null&&!terrains[x.t])||(x.id!==null&&!cases[x.id]))throw Error('Brouillon invalide')
   }
   if(raw.setups)for(const [type,setup] of Object.entries(raw.setups)){
    if(!Object.hasOwn(presets,type)||!check(setup.set)||!budget(setup.points))throw Error('Préréglage invalide')
   }
   if(raw.others){
     if(!Array.isArray(raw.others)||raw.others.some(x=>x.others||x.schema!==3||!Number.isSafeInteger(x.bikeId)||x.bikeId<1))throw Error('Garage invalide')
     if(new Set(fleet(raw).map(b=>b.id)).size!==raw.others.length+1)throw Error('Vélo en double')
     for(const b of raw.others)convert({...b,profile:raw.profile})
   }
   return copy(raw)
 }
 d.garage={...d.garage,...raw.garage}
 d.profile={...d.profile,...raw.profile}
 d.legacy=raw.legacy
 d.original05=copy(raw)
 d.B=models(blank(),d.garage)
 for(const side of ['front','rear'])for(const k of keys(side)){
   const v=raw.B?.[side]?.[k]
   if(valid(side,k,v))d.B[side][k]=['lever','model'].includes(k)?v:+v
 }
 if(changes(blank(),d.B).length)version(d,d.B,'Import Gravity 0.5')
 return d
}
function open(name,readOld=false){
 return new Promise((ok,fail)=>{
   const req=indexedDB.open(name)
   let settled=false
   const done=(fn,value)=>{if(settled)return false;settled=true;clearTimeout(timer);fn(value);return true}
   const timer=setTimeout(()=>done(fail,Error('STORAGE_OPEN_TIMEOUT')),6000)
   req.onupgradeneeded=()=>{if(readOld||settled)req.transaction.abort();else req.result.createObjectStore('workspace')}
   req.onsuccess=()=>{if(!done(ok,req.result))req.result.close()}
   req.onerror=()=>readOld?done(ok,null):done(fail,req.error)
   req.onblocked=()=>done(fail,Error('Ferme les autres onglets Gravity.'))
 })
}
function get(conn){
 return new Promise((ok,fail)=>{
  const req=conn.transaction('workspace').objectStore('workspace').get('current')
  let settled=false
  const done=(fn,value)=>{if(settled)return;settled=true;clearTimeout(timer);fn(value)}
  const timer=setTimeout(()=>done(fail,Error('STORAGE_READ_TIMEOUT')),6000)
  req.onsuccess=()=>done(ok,req.result)
  req.onerror=()=>done(fail,req.error)
 })
}
export async function load(owner=''){
 const conn=await open(owner?name+'.'+owner:name)
 let current
 try{current=await get(conn)}catch(error){conn.close();throw error}
 db=conn
 if(current)return current
 if(beta)return defaults()
 for(const previous of ['mtb-gravity-07','mtb-gravity-06',oldName]){
 const old=await open(previous,true)
 if(old){
   try{const x=await get(old);if(x){const migrated=convert(x);migrated.rev=0;return migrated}}
   finally{old.close()}
 }
 }
 return defaults()
}
export function save(data){
 if(!db)throw Error('Stockage indisponible')
 return new Promise((ok,fail)=>{
  const t=db.transaction('workspace','readwrite')
  const s=t.objectStore('workspace')
  const last=s.get('current')
  let conflict=false
  last.onsuccess=()=>{
    if((last.result?.rev||0)!==data.rev){conflict=true;t.abort();return}
    s.put({...data,rev:data.rev+1},'current')
  }
  t.oncomplete=()=>{data.rev++;ok()}
  t.onabort=()=>fail(Error(conflict?'Données modifiées dans un autre onglet. Recharge cette page.':'Stockage indisponible. Exporte ta sauvegarde.'))
 })
}
export function legacyRead(){
 if(beta)return {}
 return Object.fromEntries(['mtb-setup-lab-v1','mtb-setup-lab-work-v1'].map(k=>[k,localStorage.getItem(k)]))
}

export function fleet(d){
 return [d,...(d.others||[])].map(b=>({id:b.bikeId||1,name:b.garage.bike}))
}
export function switchBike(d,target,name=''){
 if(d.pending)throw Error('Termine d’abord l’essai sur le vélo actif.')
 const {others=[],profile,rev,lastBikeId=0,...active}=d
 active.bikeId??=1
 let next
 if(target===0){
   if(!name.trim()||fleet(d).some(x=>x.name.trim().toLowerCase()===name.trim().toLowerCase()))throw Error('Choisis un nom de vélo distinct.')
   next=defaults()
   next.garage={bike:name.trim(),fork:'',shock:'',motor:''}
   next.B=blank()
   next.bikeId=Math.max(lastBikeId,...fleet(d).map(x=>x.id))+1
 }else next=others.find(x=>x.bikeId===target)
 if(!next)throw Error('Vélo introuvable')
 const remaining=others.filter(x=>x!==next)
 remaining.push(active)
 for(const k of Object.keys(d))delete d[k]
 Object.assign(d,copy(next),{profile,rev,lastBikeId:Math.max(lastBikeId,next.bikeId),others:remaining})
}
