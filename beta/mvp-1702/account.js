// Le SDK OAuth ne se charge qu’en bêta lors d’une connexion ou d’une reprise.
import {root,publishable} from './account-config.js?build=1705'
export const beta=location.pathname.includes('/beta/')
const storageKey='gravity.auth.beta.1702.demo'
const redirectTo=new URL('./',location.href).href
let client,session
// Attente bornée pendant le démarrage.
const bootWait=(work,ms=10000)=>new Promise((resolve,reject)=>{
 const timer=setTimeout(()=>reject(Error('AUTH_TIMEOUT')),ms)
 Promise.resolve(work).then(value=>{clearTimeout(timer);resolve(value)},error=>{clearTimeout(timer);reject(error)})
})
export let signedIn=false
export let notice=''
async function auth(){
 if(!client){
  const {AuthClient}=await import('./vendor/auth.js?build=1705')
  client=new AuthClient({url:root+'/auth/v1',headers:{apikey:publishable,Authorization:'Bearer '+publishable},
   storageKey,persistSession:true,autoRefreshToken:true,flowType:'pkce',detectSessionInUrl:false})
 }
 return client
}
if(beta&&root&&publishable){
 const params=new URLSearchParams(location.search)
 try{
  if(params.has('code')){
   globalThis.gravityBoot?.stage('AUTH-CALLBACK')
   try{
    // Conserve les paramètres de retour PKCE jusqu’à l’échange.
    const {data,error}=await bootWait(auth().then(sdk=>sdk.exchangeCodeForSession(params.get('code'))))
    if(error||!data?.session?.user?.id)throw error||Error('Session absente')
    session=data.session
    signedIn=true
   }finally{history.replaceState(null,'',redirectTo)}
  }else if(localStorage.getItem(storageKey)){
   const cached=JSON.parse(localStorage.getItem(storageKey))
   if(cached?.expires_at>Date.now()/1000)session=cached
   else if(navigator.onLine){globalThis.gravityBoot?.stage('AUTH-SESSION');session=(await bootWait(auth().then(sdk=>sdk.getSession()))).data.session}
   if(!session)notice='Session expirée. Reconnecte-toi pour ouvrir ton carnet privé.'
  }
  if(params.has('error')||new URLSearchParams(location.hash.slice(1)).has('error')){history.replaceState(null,'',redirectTo);notice='Connexion annulée ou refusée.'}
 }catch{notice='Session non ouverte. Réessaie la connexion Google. Aucun carnet distant n’a été modifié.'}
}
export const owner=beta&&/^[a-f0-9-]{36}$/i.test(session?.user?.id||'')?session.user.id:''
export const suffix=owner?'.'+owner:''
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
