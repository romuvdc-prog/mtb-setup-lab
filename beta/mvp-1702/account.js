// Le SDK OAuth ne se charge qu’en bêta lors d’une connexion ou d’une reprise.
import {root,publishable} from './account-config.js?build=1702'
export const beta=location.pathname.includes('/beta/')
const storageKey='gravity.auth.beta.1702.demo'
const redirectTo=new URL('./',location.href).href
let client,session
export let signedIn=false
export let notice=''
async function auth(){
 if(!client){
  const {AuthClient}=await import('./vendor/auth.js?build=1702')
  client=new AuthClient({url:root+'/auth/v1',headers:{apikey:publishable,Authorization:'Bearer '+publishable},
   storageKey,persistSession:true,autoRefreshToken:true,flowType:'pkce',detectSessionInUrl:false})
 }
 return client
}
if(beta&&root&&publishable){
 const params=new URLSearchParams(location.search)
 try{
  if(params.has('code')){
   history.replaceState(null,'',redirectTo)
   const {data,error}=await (await auth()).exchangeCodeForSession(params.get('code'))
   if(error)throw error
   session=data.session
   signedIn=true
  }else if(localStorage.getItem(storageKey)){
   const cached=JSON.parse(localStorage.getItem(storageKey))
   if(cached?.expires_at>Date.now()/1000)session=cached
   else if(navigator.onLine)session=(await (await auth()).getSession()).data.session
   if(!session)notice='Session expirée. Reconnecte-toi pour ouvrir ton carnet privé.'
  }
  if(params.has('error')||new URLSearchParams(location.hash.slice(1)).has('error')){history.replaceState(null,'',redirectTo);notice='Connexion annulée ou refusée.'}
 }catch{notice='Connexion indisponible. Ton carnet local reste disponible.'}
}
export const owner=beta&&/^[a-f0-9-]{36}$/i.test(session?.user?.id||'')?session.user.id:''
export const suffix=owner?'.'+owner:''
export async function connect(provider){
 if(!['google','github'].includes(provider))throw Error('Fournisseur inconnu.')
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
export async function remote(method='GET',revision,mutation,snapshot){
 if(!owner)throw Error('Connexion requise')
 const current=(await (await auth()).getSession()).data.session
 if(current?.user?.id!==owner)throw Error('Session expirée')
 const headers={apikey:publishable,Authorization:'Bearer '+current.access_token}
 const allowed=await fetch(root+'/rest/v1/rpc/gravity_access_beta',{headers,cache:'no-store',signal:AbortSignal.timeout(6000)})
 if(!allowed.ok||await allowed.json()!==true)throw Error('Accès pilote non confirmé')
 const url=new URL('/rest/v1/gravity_notebooks_beta',root)
 url.searchParams.set('select','revision,mutation,snapshot')
 if(method!=='POST')url.searchParams.set('owner','eq.'+owner)
 if(method==='PATCH')url.searchParams.set('revision','eq.'+revision)
 const response=await fetch(url,{method,signal:AbortSignal.timeout(9000),cache:'no-store',
  headers:{...headers,Prefer:'return=representation','Content-Type':'application/json'},
  body:method==='GET'?undefined:JSON.stringify({revision:revision+1,mutation,snapshot})})
 if(!response.ok)throw Error('Synchronisation indisponible')
 return (await response.json())[0]
}
