// Initialisation explicite, sans attente au niveau du module.
// Le retour OAuth est isolé du carnet : aucune autre fonctionnalité ne démarre avant sa fin.
import {root,publishable} from './account-config.js?build=1711'
export const beta=location.pathname.includes('/beta/')
const storageKey='gravity.auth.beta.1702.demo'
const redirectTo=new URL('./',location.href).href
const successKey=storageKey+'.callback-ok'
let clientPromise,session,initialization
const bootWait=(work,ms=12000)=>new Promise((resolve,reject)=>{
 const timer=setTimeout(()=>reject(Error('AUTH_TIMEOUT')),ms)
 Promise.resolve(work).then(value=>{clearTimeout(timer);resolve(value)},error=>{clearTimeout(timer);reject(error)})
})
export let signedIn=false
export let notice=''
export let owner=''
export let suffix=''
const step=name=>globalThis.gravityBoot?.stage(name)
const validSession=value=>/^[a-f0-9-]{36}$/i.test(value?.user?.id||'')&&typeof value.access_token==='string'&&!!value.access_token&&typeof value.refresh_token==='string'&&!!value.refresh_token&&value.expires_at>Date.now()/1000
function readSession(){
 try{return JSON.parse(localStorage.getItem(storageKey))}catch{return null}
}
function auth(){
 if(!clientPromise)clientPromise=import('./vendor/auth.js?build=1711').then(({AuthClient})=>new AuthClient({
  url:root+'/auth/v1',headers:{apikey:publishable,Authorization:'Bearer '+publishable},
  storageKey,persistSession:true,autoRefreshToken:!new URLSearchParams(location.search).has('code'),
  flowType:'pkce',detectSessionInUrl:false
 }))
 return clientPromise
}
async function initialize(){
 if(!beta||!root||!publishable)return true
 const params=new URLSearchParams(location.search)
 const fragment=new URLSearchParams(location.hash.slice(1))
 if(params.has('error')||fragment.has('error')){
  const error=params.get('error')||fragment.get('error')
  history.replaceState(null,'',redirectTo)
  // Les descriptions du fournisseur ne sont ni affichées ni journalisées.
  // access_denied ne distingue pas annulation et refus d'invitation.
  notice=error==='server_error'||error==='temporarily_unavailable'
   ?'Connexion Google momentanément indisponible. Réessaie plus tard.'
   :error==='access_denied'
    ?'Connexion annulée ou accès refusé. Vérifie que le compte Google choisi est autorisé pour cette bêta sur invitation.'
    :'Connexion non terminée. Réessaie avec un compte Google autorisé pour cette bêta.'
  return true
 }
 if(params.has('code')){
  let phase='AUTH-SDK'
  try{
   step(phase)
   const sdk=await bootWait(auth())
   phase='AUTH-EXCHANGE';step(phase)
   const flowId=params.get('sb_flow_id')
   const {data,error}=await bootWait(sdk.exchangeCodeForSession(params.get('code'),flowId?{flowId}:undefined))
   if(error||!validSession(data?.session))throw Error('AUTH_EXCHANGE_FAILED')
   phase='AUTH-PERSIST';step(phase)
   const stored=readSession()
   if(!validSession(stored)||stored.user.id!==data.session.user.id||stored.access_token!==data.session.access_token)throw Error('AUTH_PERSIST_FAILED')
   // Le marqueur ne contient ni jeton ni secret. Il sert uniquement au message de bienvenue.
   try{sessionStorage.setItem(successKey,stored.user.id)}catch{}
   phase='AUTH-REDIRECT';step(phase)
   // Nouvelle navigation, sans le code OAuth à usage unique et sans graphe de modules suspendu.
   location.replace(redirectTo)
   return false
  }catch{
   // Aucun carnet invité ou authentifié n’est ouvert à la suite d’un échec du callback.
   try{history.replaceState(null,'',redirectTo)}catch{}
   globalThis.gravityBoot?.fail(phase)
   return false
  }
 }
 try{
  const cached=readSession()
  if(validSession(cached))session=cached
  else if(cached&&navigator.onLine){
   step('AUTH-SESSION')
   const sdk=await bootWait(auth())
   const result=await bootWait(sdk.getSession())
   if(!result.error&&validSession(result.data?.session))session=result.data.session
  }
  if(cached&&!session)notice='Session expirée. Reconnecte-toi pour ouvrir ton carnet privé.'
 }catch{notice='Session non ouverte. Réessaie la connexion Google.'}
 if(session){
  owner=session.user.id
  suffix='.'+owner
  try{signedIn=sessionStorage.getItem(successKey)===owner;sessionStorage.removeItem(successKey)}catch{}
 }
 return true
}
export function initializeAccount(){
 if(!initialization)initialization=initialize()
 return initialization
}
export async function connect(provider){
 if(provider!=='google')throw Error('Seul Google est autorisé pendant cette recette.')
 const name=provider==='google'?'Google':'GitHub'
 if(!root||!publishable)throw Error(name+' OAuth reste à activer sur le serveur de recette.')
 if(!beta||!navigator.onLine)throw Error('La connexion nécessite le réseau de recette.')
 const settings=await fetch(root+'/auth/v1/settings',{headers:{apikey:publishable},signal:AbortSignal.timeout(6000)})
 if(!settings.ok||!(await settings.json()).external?.[provider])throw Error(name+' OAuth reste à activer dans Supabase.')
 const {error}=await (await auth()).signInWithOAuth({provider,options:{redirectTo,scopes:provider==='google'?'openid email profile':'user:email'}})
 if(error)throw Error('Connexion impossible.')
}
export async function disconnect(){
 if(!owner)return
 try{if(navigator.onLine)await (await auth()).signOut({scope:'local'})}
 finally{localStorage.removeItem(storageKey);location.replace(redirectTo)}
}
addEventListener('storage',e=>{
 if(!beta||e.key!==storageKey)return
 let user
 try{user=JSON.parse(e.newValue)?.user?.id}catch{}
 if((user||'')!==owner)location.reload()
})
// Recette privée seulement ; identité vérifiée côté serveur par RLS et liste pilote.
export async function remote(method='GET',revision,mutation,snapshot,expectedMutation){
 if(!beta||!owner||!navigator.onLine||!['GET','POST','PATCH'].includes(method))throw Error('Connexion requise')
 let current=readSession()
 if(!validSession(current)||current.expires_at<Date.now()/1000+60){
  const result=await bootWait(auth().then(sdk=>sdk.getSession()))
  if(result.error)throw Error('Session expirée')
  current=result.data.session
 }
 if(!validSession(current)||current.user.id!==owner)throw Error('Session expirée')
 const assertOwner=()=>{
  const active=readSession()
  if(!validSession(active)||active.user.id!==owner)throw Error('Session expirée')
 }
 const headers={apikey:publishable,Authorization:'Bearer '+current.access_token}
 const allowed=await fetch(root+'/rest/v1/rpc/gravity_access_beta',{headers,cache:'no-store',signal:AbortSignal.timeout(6000)})
 if(!allowed.ok||await allowed.json()!==true)throw Error('Accès pilote non confirmé')
 assertOwner()
 if(method!=='GET'&&(!Number.isSafeInteger(revision)||revision<0||(method==='POST')!==(revision===0)||!mutation||!snapshot))throw Error('Révision invalide')
 const url=new URL('/rest/v1/gravity_notebooks_beta',root)
 url.searchParams.set('select','revision,mutation,snapshot')
 if(method!=='POST')url.searchParams.set('owner','eq.'+owner)
 if(method==='PATCH'){
  url.searchParams.set('revision','eq.'+revision)
  if(typeof expectedMutation==='string'&&expectedMutation)url.searchParams.set('mutation','eq.'+expectedMutation)
 }
 const body=method==='GET'?undefined:JSON.stringify({revision:revision+1,mutation,snapshot})
 if(body&&new TextEncoder().encode(body).length>1800000)throw Error('Carnet trop volumineux · exporte une sauvegarde')
 const response=await fetch(url,{method,signal:AbortSignal.timeout(9000),cache:'no-store',
  headers:{...headers,Prefer:'return=representation','Content-Type':'application/json'},body})
 if(!response.ok)throw Error(response.status===409?'Conflit de révision':'Synchronisation indisponible')
 const rows=await response.json()
 assertOwner()
 if(!Array.isArray(rows)||rows.length>1)throw Error('Réponse distante invalide')
 return rows[0]
}
