import {owner,remote,suffix} from './account.js?build=1707'
import {saved,save as saveLook,issue} from './theme.js?build=1707'
import {convert,save,fleet} from './store.js?build=1707'

// jsonb réordonne les clés ; l’empreinte métier reste identique après lecture.
function canonical(x){
 if(Array.isArray(x))return x.map(canonical)
 if(x&&typeof x==='object')return Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]))
 return x
}
export async function fingerprint(snapshot){
 const data=JSON.parse(JSON.stringify(snapshot))
 delete data.book.rev
 delete data.look.version
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(canonical(data)))))).join('.')
}
export function journal(get,form){
 const key='gravity.sync.beta.1702.demo'+suffix
 let state={revision:0},timer,running=false,changed=false,incoming
 let status=owner?'Sauvegarde locale · synchronisation à activer':'Carnet local sur cet appareil'
 if(owner)try{
  const data=JSON.parse(localStorage.getItem(key))
  if(data&&Number.isSafeInteger(data.revision)&&data.revision>=0)state=data
 }catch{}
 function persist(next){
  localStorage.setItem(key,JSON.stringify(next))
  state=next
 }
 function show(msg){
  status=msg
  for(const el of document.querySelectorAll('[data-sync-status]'))el.textContent=msg
  for(const el of document.querySelectorAll('[data-a="restore-cloud"]'))el.hidden=!incoming
 }
 function snapshot(){
  const book=get(),drafts={}
  for(const bike of fleet(book)){
   const raw=localStorage.getItem(form+'-edit-'+bike.id)
   if(raw)drafts[bike.id]=JSON.parse(raw)
  }
  return JSON.parse(JSON.stringify({book,look:saved,drafts}))
 }
 function schedule(){
  if(!owner||!state.enabled)return
  changed=true
  clearTimeout(timer)
  show('Modifications en attente')
  if(!incoming)timer=setTimeout(()=>run(),900)
 }
 // Lecture seule sur nouvel appareil, avant toute saisie ou autorisation d’écriture.
 async function discover(){
  if(!owner||running||!navigator.onLine)return
  if(state.enabled)return run()
  running=true
  try{
   incoming=await remote()
   show(incoming?'Carnet trouvé · ouvre ta copie avant de saisir ton profil.':'Aucun carnet distant · configure ton profil.')
  }catch(e){show(e.message==='Accès pilote non confirmé'?e.message:'Recherche indisponible · réessaie avant de créer un profil.')}
  finally{running=false}
 }
 async function run(consent=false){
  if(!owner||running||(!state.enabled&&!consent))return
  running=true;changed=false;clearTimeout(timer)
  try{
   if(consent&&!state.enabled)persist({...state,enabled:true,revision:0})
   if(!navigator.onLine)return show('Hors ligne · en attente')
   show('Vérification du carnet…')
   const current=await remote()
   if(current&&state.mutation&&current.mutation===state.mutation){
    persist({enabled:true,revision:current.revision,ack:state.sent,archive:state.archive})
   }
   if((current?.revision||0)!==state.revision){
    incoming=current
    const button=document.querySelector('[data-a="restore-cloud"]')
    if(button)button.hidden=!current
    return show(current?'Autre version détectée. Aucune copie écrasée.':'Copie distante absente · aucune recréation automatique.')
   }
   incoming=null
   const restoreButton=document.querySelector('[data-a="restore-cloud"]')
   if(restoreButton)restoreButton.hidden=true
   const data=snapshot()
   const digest=await fingerprint(data)
   if(!current&&!data.book.rev)return show('En attente du premier enregistrement')
   if(digest!==state.ack){
    if(digest!==state.sent||!state.mutation)persist({...state,mutation:crypto.randomUUID(),sent:digest})
    const row=await remote(state.revision?'PATCH':'POST',state.revision,state.mutation,data)
    if(!row||row.mutation!==state.mutation||row.revision!==state.revision+1)return show('Conflit · actualise avant de continuer')
    persist({enabled:true,revision:row.revision,ack:digest,archive:state.archive})
   }
   show('Synchronisé · version '+state.revision)
  }catch(e){show(e.message==='Accès pilote non confirmé'?e.message:'Synchronisation en attente · réessayer en ligne')}
  finally{running=false;if(changed&&!incoming)schedule()}
 }
 async function restore(){
  if(!incoming||running)return
  const {book,look,drafts}=incoming.snapshot
  const next=convert(book)
  if(!look||issue(look)||!drafts||Array.isArray(drafts)||typeof drafts!=='object')throw Error('Copie incompatible')
  if(Object.keys(drafts).some(k=>!fleet(next).some(b=>String(b.id)===k)||!drafts[k]?.set))throw Error('Brouillon incompatible')
  if(!confirm('Archiver le carnet actuel, activer la synchronisation privée et ouvrir la version distante '+incoming.revision+' ?'))return
  running=true
  try{
   const previous=snapshot()
   const archive=key+'.archive.'+crypto.randomUUID()
   localStorage.setItem(archive,JSON.stringify({...previous,activeDraft:localStorage.getItem(form)}))
   // Une restauration interrompue ne doit jamais être envoyée au serveur.
   persist({enabled:false,revision:0,archive})
   const ack=await fingerprint(incoming.snapshot)
   next.rev=get().rev
   await save(next)
   for(const bike of fleet(next)){
    const k=form+'-edit-'+bike.id
    if(drafts[bike.id])localStorage.setItem(k,JSON.stringify(drafts[bike.id]))
    else localStorage.removeItem(k)
   }
   localStorage.removeItem(form)
   if(!saveLook(look))throw Error('Stockage local saturé')
   persist({enabled:true,revision:incoming.revision,archive,ack})
   location.reload()
  }catch(e){show('Restauration interrompue · récupère ton archive locale avant de continuer.');throw e}
  finally{running=false}
 }
 addEventListener('gravity-change',schedule)
 addEventListener('online',()=>state.enabled?run():discover())
 function archive(){
  const raw=state.archive&&localStorage.getItem(state.archive)
  if(!raw)throw Error('Aucune archive locale disponible')
  return JSON.parse(raw)
 }
 return {discover,run,restore,archive,schedule,get status(){return status},get enabled(){return state.enabled},get conflict(){return !!incoming}}
}
