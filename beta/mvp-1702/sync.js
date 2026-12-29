import {owner,remote,suffix} from './account.js?build=1705'
import {saved,save as saveLook,issue} from './theme.js?build=1705'
import {convert,save,fleet} from './store.js?build=1705'

// Même état métier sur deux appareils, même empreinte malgré la révision IndexedDB locale.
async function fingerprint(snapshot){
 const data=JSON.parse(JSON.stringify(snapshot))
 delete data.book.rev
 delete data.look.version
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(data))))).join('.')
}
export function journal(get,form){
 const key='gravity.sync.beta.1702.demo'+suffix
 let state={revision:0},timer,running=false,changed=false,incoming
 let status=owner?'Sauvegarde locale · synchronisation à activer':'Carnet local sur cet appareil'
 if(owner)try{
  const data=JSON.parse(localStorage.getItem(key))
  if(data?.enabled&&Number.isSafeInteger(data.revision))state=data
 }catch{}
 function persist(next){
  localStorage.setItem(key,JSON.stringify(next))
  state=next
 }
 function show(msg){
  status=msg
  const el=document.querySelector('[data-sync-status]')
  if(el)el.textContent=msg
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
  timer=setTimeout(()=>run(),900)
 }
 // Lecture seule sur nouvel appareil, avant toute saisie ou autorisation d’écriture.
 async function discover(){
  if(!owner||state.enabled||!navigator.onLine)return
  try{
   incoming=await remote()
   show(incoming?'Carnet trouvé · ouvre ta copie avant de saisir ton profil.':'Aucun carnet distant · configure ton profil.')
  }catch(e){show(e.message==='Accès pilote non confirmé'?e.message:'Recherche indisponible · réessaie avant de créer un profil.')}
 }
 async function run(consent=false){
  if(!owner||running||(!state.enabled&&!consent))return
  running=true;changed=false
  try{
   if(consent&&!state.enabled)persist({enabled:true,revision:0})
   if(!navigator.onLine)return show('Hors ligne · en attente')
   show('Vérification du carnet…')
   const current=await remote()
   if(current&&current.mutation===state.mutation){
    persist({enabled:true,revision:current.revision,ack:state.sent})
   }
   if((current?.revision||0)!==state.revision){
    incoming=current
    const button=document.querySelector('[data-a="restore-cloud"]')
    if(button)button.hidden=!current
    return show('Autre version détectée. Aucune copie écrasée.')
   }
   incoming=null
   const restoreButton=document.querySelector('[data-a="restore-cloud"]')
   if(restoreButton)restoreButton.hidden=true
   const data=snapshot()
   const digest=await fingerprint(data)
   if(!current&&!data.book.rev)return show('En attente du premier enregistrement')
   if(digest!==state.ack){
    if(digest!==state.sent)persist({...state,mutation:crypto.randomUUID(),sent:digest})
    const row=await remote(state.revision?'PATCH':'POST',state.revision,state.mutation,data)
    if(!row||row.mutation!==state.mutation)return show('Conflit · actualise avant de continuer')
    persist({enabled:true,revision:row.revision,ack:digest})
   }
   show('Synchronisé · version '+state.revision)
  }catch(e){show(e.message==='Accès pilote non confirmé'?e.message:'Synchronisation en attente · réessayer en ligne')}
  finally{running=false;if(changed)schedule()}
 }
 async function restore(){
  if(!incoming||running)return
  const {book,look,drafts}=incoming.snapshot
  const next=convert(book)
  if(issue(look)||!drafts)throw Error('Copie incompatible')
  if(!confirm('Archiver le carnet actuel, activer la synchronisation privée et ouvrir la version distante '+incoming.revision+' ?'))return
  running=true
  try{
   const previous=snapshot()
   const archive=key+'.archive.'+crypto.randomUUID()
   localStorage.setItem(archive,JSON.stringify(previous))
   next.rev=get().rev
   await save(next)
   for(const bike of fleet(next)){
    const k=form+'-edit-'+bike.id
    if(drafts[bike.id])localStorage.setItem(k,JSON.stringify(drafts[bike.id]))
    else localStorage.removeItem(k)
   }
   localStorage.removeItem(form)
   if(!saveLook(look))throw Error('Stockage local saturé')
   persist({enabled:true,revision:incoming.revision,archive,ack:await fingerprint({...snapshot(),book:next})})
   location.reload()
  }finally{running=false}
 }
 addEventListener('gravity-change',schedule)
 addEventListener('online',()=>run())
 return {discover,run,restore,schedule,get status(){return status},get enabled(){return state.enabled},get conflict(){return !!incoming}}
}
