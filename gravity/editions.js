// Uniquement une clé publiable. Aucun droit d’écriture ou accès au schéma interne.
const endpoint='https://lbwpjgsqmlhfpnembxvz.supabase.co/rest/v1/gravity_editions?select=edition,contenu&order=edition.desc&limit=1'
const publishable='sb_publishable_7fdYzprn6z2I6yyhqCmGAA_A6sRkF2g'
const slot=globalThis.location?.pathname?.includes('/beta/')?'mtb-beta-fox-v1':'mtb-fox-v1'
export function verifier(doc){
 const c=doc?.contenu
 if(!Number.isSafeInteger(doc?.edition)||doc.edition<1||c?.format!==1||
    JSON.stringify(c.sag)!=='[25,30]'||JSON.stringify(c.compression)!=='[10,5]'||
    !Array.isArray(c.rows)||c.rows.length!==13)throw Error('Édition incomplète')
 for(const [i,r] of c.rows.entries()){
   if(!Array.isArray(r)||r.length!==6||!r.every(Number.isInteger)||
     r[0]!==120+10*i||r[1]!==r[0]+10||
     r[2]<1||r[2]>140||r[3]<1||r[3]>140||r[4]<0||r[4]>16||r[5]<0||r[5]>8||
     (i>0&&[2,3].some(j=>r[j]<c.rows[i-1][j])))throw Error('Plage FOX invalide')
 }
 return {edition:doc.edition,contenu:{format:1,rows:c.rows,sag:c.sag,compression:c.compression}}
}
export async function synchroniser(){
 let cache
 try{cache=verifier(JSON.parse(localStorage.getItem(slot)))}catch{}
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),cache?1500:8000)
 try{
   const r=await fetch(endpoint,{headers:{apikey:publishable},credentials:'omit',referrerPolicy:'no-referrer',signal:ctrl.signal,cache:'no-store'})
   if(!r.ok)throw Error()
   const doc=verifier((await r.json())[0])
   if(cache&&doc.edition<cache.edition)throw Error()
   if(cache&&doc.edition===cache.edition&&JSON.stringify(doc)!==JSON.stringify(cache))throw Error()
   try{localStorage.setItem(slot,JSON.stringify(doc))}catch{return {...doc,mode:'en ligne sans cache'}}
   return {...doc,mode:'synchronisée'}
 }catch{return cache?{...cache,mode:'en cache'}:null}
 finally{clearTimeout(timer)}
}

export function cachedEdition(){
 try{return {...verifier(JSON.parse(localStorage.getItem(slot))),mode:'en cache'}}catch{return null}
}
export async function masterData(){
 // La production reste sur l’édition contrôlée, même si la bêta avance.
 const url=new URL(endpoint.replace('gravity_editions','gravity_catalog_beta'))
 if(!location.pathname.includes('/beta/'))url.searchParams.set('edition','eq.1')
 const r=await fetch(url,{
  headers:{apikey:publishable},credentials:'omit',referrerPolicy:'no-referrer',
  cache:'no-store',signal:AbortSignal.timeout(6000)})
 if(!r.ok)throw Error('Catalogue indisponible')
 return (await r.json())[0]
}
