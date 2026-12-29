import {owner,remote,suffix} from './account.js?build=1710'
import {saved,save as saveLook,issue,checkpointLook,rollbackLook} from './theme.js?build=1710'
import {convert,save,fleet} from './store.js?build=1710'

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
 let state={revision:0},stateRaw=null,timer,running=false,changed=false,incoming
 let status=owner?'Sauvegarde locale · synchronisation à activer':'Carnet local sur cet appareil'
 if(owner)try{
  stateRaw=localStorage.getItem(key)
  const data=JSON.parse(stateRaw)
  if(data&&Number.isSafeInteger(data.revision)&&data.revision>=0)state=data
 }catch{}
 const otherTab='État de synchronisation modifié dans un autre onglet · recharge cette page.'
 const interrupted='Restauration interrompue · exporte ton archive locale avant de continuer.'
 function assertState(){
  if(localStorage.getItem(key)!==stateRaw)throw Error(otherTab)
 }
 function persist(next){
  assertState()
  const raw=JSON.stringify(next)
  localStorage.setItem(key,raw)
  stateRaw=raw;state=next
 }
 function validRow(row){
  return row&&Number.isSafeInteger(row.revision)&&row.revision>0&&typeof row.mutation==='string'&&row.mutation.length>0&&row.snapshot&&typeof row.snapshot==='object'
 }
 if(state.restoring)status=interrupted
 else if(state.enabled)status=navigator.onLine?'Vérification du carnet…':'Hors ligne · synchronisation en attente'
 function paint(){
  for(const el of document.querySelectorAll('[data-sync-status]'))if(el.textContent!==status)el.textContent=status
  for(const el of document.querySelectorAll('[data-a="restore-cloud"]')){
   el.hidden=!incoming;el.disabled=running||!!state.restoring
  }
  for(const el of document.querySelectorAll('[data-a^="restore-consent:"]'))el.disabled=running
  for(const el of document.querySelectorAll('[data-a="sync-archive"]'))el.hidden=!state.archive
  for(const el of document.querySelectorAll('[data-a="sync"]')){
   el.disabled=running||!!state.restoring
   el.textContent=state.enabled?'Synchroniser maintenant':'Activer la synchronisation'
  }
 }
 function show(msg){status=msg;paint()}
 function snapshot(){
  const book=get(),drafts={}
  for(const bike of fleet(book)){
   const raw=localStorage.getItem(form+'-edit-'+bike.id)
   if(raw)drafts[bike.id]=JSON.parse(raw)
  }
  return JSON.parse(JSON.stringify({book,look:saved,drafts}))
 }
 function schedule(){
  if(!owner||!state.enabled||state.restoring)return
  changed=true
  clearTimeout(timer)
  show(incoming?'Autre version détectée. Aucune copie écrasée.':navigator.onLine?'Modifications en attente':'Hors ligne · modifications en attente')
  if(!incoming&&navigator.onLine)timer=setTimeout(()=>run(),900)
 }
 // Lecture seule sur nouvel appareil, avant toute saisie ou autorisation d’écriture.
 async function discover(){
  if(!owner||running)return
  if(state.restoring)return show(interrupted)
  if(state.enabled)return run()
  if(!navigator.onLine)return show('Carnet local · recherche distante hors ligne')
  running=true
  show('Recherche du carnet distant…')
  try{
   assertState()
   const row=await remote()
   assertState()
   if(row&&!validRow(row))throw Error('Réponse distante invalide')
   incoming=row
   show(incoming?'Carnet trouvé · ouvre ta copie avant de saisir ton profil.':'Aucun carnet distant · configure ton profil.')
  }catch(e){
   if(['Accès pilote non confirmé','Session expirée'].includes(e.message))incoming=null
   show([otherTab,'Accès pilote non confirmé','Session expirée'].includes(e.message)?e.message:!navigator.onLine?'Carnet local · recherche distante hors ligne':'Recherche indisponible · réessaie avant de créer un profil.')
  }
  finally{running=false;paint()}
 }
 async function run(consent=false){
  if(!owner||running||(!state.enabled&&!consent))return
  if(state.restoring)return show(interrupted)
  running=true;changed=false;clearTimeout(timer)
  try{
   assertState()
   if(consent&&!state.enabled)persist({...state,enabled:true,revision:0})
   if(!navigator.onLine)return show('Hors ligne · synchronisation en attente')
   show('Vérification du carnet…')
   const current=await remote()
   assertState()
   if(current&&!validRow(current))throw Error('Réponse distante invalide')
   if(current&&state.mutation&&current.mutation===state.mutation){
    persist({enabled:true,revision:current.revision,serverMutation:current.mutation,ack:state.sent,archive:state.archive})
   }
   // Une suppression/recréation peut réutiliser un numéro de révision.
   // Pour un état 1707/1708 sans mutation acquittée, comparer son empreinte connue.
   const replaced=!!(current&&state.revision===current.revision&&
    (state.serverMutation?state.serverMutation!==current.mutation:
     !state.ack||await fingerprint(current.snapshot)!==state.ack))
   assertState()
   if((current?.revision||0)!==state.revision||replaced){
    incoming=current
    const button=document.querySelector('[data-a="restore-cloud"]')
    if(button)button.hidden=!current
    return show(current?'Autre version détectée. Aucune copie écrasée.':'Copie distante absente · aucune recréation automatique.')
   }
   if(current&&!state.serverMutation)persist({...state,serverMutation:current.mutation})
   incoming=null
   const restoreButton=document.querySelector('[data-a="restore-cloud"]')
   if(restoreButton)restoreButton.hidden=true
   const data=snapshot()
   const digest=await fingerprint(data)
   assertState()
   if(!current&&!data.book.rev)return show('En attente du premier enregistrement')
   if(digest!==state.ack){
    if(digest!==state.sent||!state.mutation)persist({...state,mutation:crypto.randomUUID(),sent:digest})
    show('Synchronisation en cours…')
    assertState()
    const row=await remote(state.revision?'PATCH':'POST',state.revision,state.mutation,data,current?.mutation)
    if(!row||row.mutation!==state.mutation||row.revision!==state.revision+1)return show('Conflit · relance la synchronisation pour consulter la copie distante')
    persist({enabled:true,revision:row.revision,serverMutation:row.mutation,ack:digest,archive:state.archive})
   }
   show('Synchronisé · version '+state.revision)
  }catch(e){
   if(['Accès pilote non confirmé','Session expirée'].includes(e.message))incoming=null
   if(e.message===otherTab)changed=false
   show([otherTab,'Accès pilote non confirmé','Session expirée','Conflit de révision','Carnet trop volumineux · exporte une sauvegarde'].includes(e.message)?e.message:!navigator.onLine?'Hors ligne · synchronisation en attente':'Synchronisation en attente · réessayer en ligne')
  }
  finally{running=false;paint();if(changed&&!incoming)schedule()}
 }
 async function restore(expectedRevision,expectedMutation,stillConfirmed=()=>true,onLocalStage=()=>{}){
  if(!owner||running)return
  if(state.restoring)throw Error(interrupted)
  const stale='La copie distante a changé. Vérifie la nouvelle version avant de confirmer.'
  if(!validRow(incoming)||expectedRevision!==incoming.revision||expectedMutation!==incoming.mutation)throw Error(stale)
  running=true;clearTimeout(timer)
  let staged=false,bookWritten=false,lookAttempted=false,finished=false
  let previous,archive,next,look,drafts,lookBefore
  const written=[]
  try{
   // Le dialogue n’autorise qu’une paire révision/mutation, jamais le cache seul.
   if(!navigator.onLine)throw Error('Hors ligne · restauration impossible, carnet inchangé.')
   assertState()
   show('Vérification de la copie distante…')
   const fresh=await remote()
   assertState()
   if(!fresh){
    incoming=null
    throw Error('Copie distante absente · aucune restauration effectuée.')
   }
   if(!validRow(fresh))throw Error('Réponse distante invalide')
   incoming=fresh
   if(!stillConfirmed())return show('Restauration annulée · carnet inchangé.')
   if(fresh.revision!==expectedRevision||fresh.mutation!==expectedMutation)throw Error(stale)
   if(!navigator.onLine)throw Error('Hors ligne · restauration impossible, carnet inchangé.')
   const {book,look:targetLook,drafts:targetDrafts}=fresh.snapshot
   look=targetLook;drafts=targetDrafts
   next=convert(book)
   if(!look||issue(look)||!drafts||Array.isArray(drafts)||typeof drafts!=='object')throw Error('Copie incompatible')
   if(Object.keys(drafts).some(k=>!fleet(next).some(b=>String(b.id)===k)||!drafts[k]?.set))throw Error('Brouillon incompatible')
   const ack=await fingerprint(fresh.snapshot)
   assertState()
   if(!stillConfirmed())return show('Restauration annulée · carnet inchangé.')
   if(!navigator.onLine)throw Error('Hors ligne · restauration impossible, carnet inchangé.')
   previous=snapshot()
   lookBefore=checkpointLook()
   const targets=new Map(fleet(next).map(b=>[form+'-edit-'+b.id,drafts[b.id]?JSON.stringify(drafts[b.id]):null]))
   targets.set(form,null)
   const before=new Map([...targets.keys()].map(k=>[k,localStorage.getItem(k)]))
   archive=key+'.archive.'+crypto.randomUUID()
   const archiveRaw=JSON.stringify({...previous,activeDraft:before.get(form),localDraftStorage:Object.fromEntries(before)})
   // Dernier contrôle et verrouillage UI synchrones, avant toute écriture locale.
   if(!stillConfirmed())return show('Restauration annulée · carnet inchangé.')
   onLocalStage()
   localStorage.setItem(archive,archiveRaw)
   if(localStorage.getItem(archive)!==archiveRaw)throw Error('Archive locale non vérifiée · restauration annulée.')
   // Le marqueur durable interdit l’envoi d’une restauration partielle, même après rechargement.
   persist({enabled:false,revision:0,archive,restoring:true})
   staged=true
   show('Restauration en cours…')
   next.rev=previous.book.rev
   await save(next) // CAS IndexedDB : un autre onglet ne peut pas être écrasé.
   bookWritten=true
   assertState()
   for(const [k,value] of targets){
    if(localStorage.getItem(k)!==before.get(k))throw Error('Brouillon modifié dans un autre onglet.')
    written.push({k,before:before.get(k),after:value})
    if(value===null)localStorage.removeItem(k)
    else localStorage.setItem(k,value)
   }
   lookAttempted=true
   if(!saveLook(look))throw Error('Stockage local saturé')
   persist({enabled:true,revision:fresh.revision,serverMutation:fresh.mutation,archive,ack})
   finished=true
   show('Synchronisé · version '+fresh.revision)
  }catch(e){
   if(!staged){
    if(['Accès pilote non confirmé','Session expirée'].includes(e.message))incoming=null
    if(!stillConfirmed())return show('Restauration annulée · carnet inchangé.')
    show(e.message===stale?'Autre version détectée. Aucune copie écrasée.':e.message)
    throw e
   }
   // Retour arrière au mieux, sans écraser un changement concurrent. Le carnet antérieur
   // reste dans l’archive vérifiée. Le consentement n’est jamais réactivé en cas d’échec.
   let rollback=true
   try{assertState()}catch{rollback=false}
   if(rollback){
    if(lookAttempted)try{rollbackLook(lookBefore,look)}catch{rollback=false}
    for(const entry of written.reverse())try{
     const current=localStorage.getItem(entry.k)
     if(current===entry.before)continue
     if(current!==entry.after)throw Error('Brouillon concurrent')
     if(entry.before===null)localStorage.removeItem(entry.k)
     else localStorage.setItem(entry.k,entry.before)
    }catch{rollback=false}
    if(bookWritten)try{
     const prior=previous.book
     prior.rev=next.rev
     await save(prior)
    }catch{rollback=false}
   }
   if(rollback)try{persist({enabled:false,revision:0,archive})}catch{rollback=false}
   const message=rollback?'Restauration annulée · données locales conservées, synchronisation désactivée. Recharge cette page.':interrupted
   show(message)
   throw Error(message)
  }finally{running=false;paint()}
  if(finished)location.reload()
 }
 addEventListener('gravity-change',schedule)
 addEventListener('online',()=>state.enabled?run():discover())
 addEventListener('offline',()=>{if(owner&&!running)show(incoming?'Autre version détectée · hors ligne':state.enabled?'Hors ligne · synchronisation en attente':'Carnet local · hors ligne')})
 function archive(){
  const raw=state.archive&&localStorage.getItem(state.archive)
  if(!raw)throw Error('Aucune archive locale disponible')
  return JSON.parse(raw)
 }
 return {discover,run,restore,archive,schedule,paint,get status(){return status},get enabled(){return !!state.enabled},get conflict(){return !!incoming},get busy(){return running},get incomingRevision(){return incoming?.revision},get incomingMutation(){return incoming?.mutation},get hasArchive(){return !!state.archive}}
}
