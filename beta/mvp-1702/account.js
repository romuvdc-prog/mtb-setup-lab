// Initialisation explicite, sans attente au niveau du module.
// Le retour OAuth est isolé du carnet : aucune autre fonctionnalité ne démarre avant sa fin.
import {root,publishable} from './account-config.js?build=1706'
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
 if(!clientPromise)clientPromise=import('./vendor/auth.js?build=1706').then(({AuthClient})=>new AuthClient({
  url:root+'/auth/v1',headers:{apikey:publishable,Authorization:'Bearer '+publishable},
  storageKey,persistSession:true,autoRefreshToken:!new URLSearchParams(location.search).has('code'),
  flowType:'pkce',detectSessionInUrl:false
 }))
 return clientPromise
}
async function initialize(){
 if(!beta||!root||!publishable)return true
 const params=new URLSearchParams(location.search)
 if(params.has('error')||new URLSearchParams(location.hash.slice(1)).has('error')){
  history.replaceState(null,'',redirectTo)
  notice='Connexion annulée ou refusée.'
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
// Verrou temporaire : aucune lecture ou écriture de carnet pendant la recette OAuth.
export async function remote(){throw Error('Synchronisation désactivée pendant la recette OAuth.')}
