// Recette documentation et retour OAuth 1711 ; fixtures sans réseau.
import {readFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
async function docs(src,prior){
 const results=[];
 const assert=(x,m='assertion')=>{if(!x)throw Error(m)};
 const eq=(x,y)=>assert(JSON.stringify(x)===JSON.stringify(y),JSON.stringify(x)+' != '+JSON.stringify(y));
 const test=async(id,fn)=>{try{await fn();results.push({id,pass:true})}catch(e){results.push({id,pass:false,error:String(e.message||e)})}};
 function ui(source,connected=true){
  const events={},clicks={},attrs={},footer={innerHTML:''};let focused=0,opens=0,closes=0;
  const dialog={open:false,innerHTML:'',scrollTop:99,setAttribute(k,v){attrs[k]=v},removeAttribute(k){delete attrs[k]},showModal(){this.open=true;opens++},close(){this.open=false;closes++},querySelector(q){return q==='.about-return button'?{focus(){focused++}}:null},addEventListener(k,f){events[k]=f}};
  const document={addEventListener(k,f){clicks[k]=f}};
  const esc=x=>String(x??''),icon=()=>'',btn=(a,t,c='soft',i='',attr='')=>'<button type="button" class="'+c+'" data-a="'+a+'" '+attr+'>'+t+'</button>';
  const owner=connected?'A':'',sync={status:'Synchronisé · version 4',enabled:true,busy:false,conflict:false,hasArchive:false,paint(){}};
  const get=q=>q==='footer'?footer:null;
  const modalSrc=source.slice(source.indexOf('function modal('),source.indexOf('async function commit('));
  const aboutSrc=source.slice(source.indexOf('function providers()'),source.indexOf('function backup()'));
  const start=source.indexOf('let restoreFlow=null'),end=source.indexOf(" if(action==='sync-archive')",start);
  const closeLine=source.split('\n').find(l=>l.trim()==="if(action==='close')dialog.close()");
  assert(closeLine&&start>=0&&end>start);
  const dispatch=source.slice(start,end)+'\n'+closeLine+'\n})';
  const footerSrc=source.split('\n').find(l=>l.includes("$('footer').innerHTML="));assert(footerSrc);
  new Function('document','dialog','sync','owner','esc','btn','$','icon',
   'let busy=false,tmp=false,dirty=false,stage=0,d={pending:null},page="guide",beta=true,notice="";\n'+modalSrc+aboutSrc+dispatch+'\n'+footerSrc)(document,dialog,sync,owner,esc,btn,get,icon);
  const click=action=>clicks.click({target:{closest:()=>({dataset:{a:action}})}});
  return {dialog,attrs,footer,click,get focused(){return focused},get opens(){return opens},get closes(){return closes},escape(){let prevented=false;events.cancel?.({preventDefault(){prevented=true}});if(!prevented)dialog.close();return prevented}};
 }
 await test('DOC01 ancien lien brut 1710 constaté et supprimé du 1711',async()=>{
  if(prior){assert(prior.includes('href="./FONCTIONNALITES.md" target="_blank"'));assert(prior.includes('href="./confidentialite.html" target="_blank"'))}
  assert(!src['app.js'].includes('href="./FONCTIONNALITES.md"'));assert(!src['app.js'].includes('href="./confidentialite.html"'));
 });
 await test('DOC02 pied de page ouvre dialogue puis Retour',async()=>{
  const u=ui(src['app.js']);assert(u.footer.innerHTML.includes('data-a="about"'));await u.click('about');
  assert(u.dialog.open);assert(u.dialog.innerHTML.includes('Build 1711'));assert(u.dialog.innerHTML.includes('Retour à Gravity'));assert(u.dialog.innerHTML.includes('data-a="close"'));eq(u.attrs['aria-labelledby'],'modal-title');eq(u.focused,1);
  await u.click('close');assert(!u.dialog.open);eq(u.opens,1);eq(u.closes,1);
 });
 await test('DOC03 paramètres vers À propos et fermeture X',async()=>{
  const u=ui(src['app.js']);await u.click('preferences');assert(u.dialog.innerHTML.includes('data-a="about"'));assert(u.dialog.innerHTML.includes('Build 1711'));await u.click('about');assert(u.dialog.open);eq(u.opens,1);assert(u.dialog.innerHTML.includes('aria-label="Fermer"'));await u.click('close');assert(!u.dialog.open);
 });
 await test('DOC04 confidentialité connecté et invité',async()=>{
  for(const connected of [true,false]){const u=ui(src['app.js'],connected);await u.click('preferences');assert(u.dialog.innerHTML.includes('data-a="about:privacy"'));await u.click('about:privacy');assert(u.dialog.open);assert(u.dialog.innerHTML.includes('Confidentialité et suppression'));assert(u.dialog.innerHTML.includes('aucun accès à Gmail ou Drive'));assert(u.dialog.innerHTML.includes('Retour à Gravity'));await u.click('close');assert(!u.dialog.open)}
 });
 await test('DOC05 Escape et réouverture répétée hors restauration',async()=>{
  const u=ui(src['app.js']);for(let i=0;i<3;i++){await u.click('about');assert(u.dialog.open);assert(!u.escape());assert(!u.dialog.open)}eq(u.opens,3);eq(u.closes,3);
 });
 await test('DOC06 absence de mutation du carnet par le dialogue',async()=>{
  const u=ui(src['app.js']);await u.click('about');await u.click('close');await u.click('about:privacy');await u.click('close');assert(!u.dialog.open);
  const body=src['app.js'].slice(src['app.js'].indexOf('function about('),src['app.js'].indexOf('function backup()'));
  assert(!/\b(?:fetch|save|commit|localStorage|indexedDB|location|window\.open)\b/.test(body));
 });
 await test('DOC07 documentation actuelle et historique identifié',async()=>{
  const d=src['FONCTIONNALITES.md'];assert(d.startsWith('# Gravity Alpine · 0.17.0-rc.2 · Build 1711'));assert(d.includes('synchronisation privée facultative'));assert(d.includes('Historique technique'));assert(!d.includes('Cette copie du build 1702 fonctionne en mode local exclusivement'));assert(d.includes('recette avec deux comptes reste à effectuer'));
 });
 await test('DOC08 retour hors zone défilante et cible tactile (statique)',async()=>{
  const a=src['app.js'],css=src['alpine.css'];assert(a.includes('</section><div class="about-return">'));assert(css.includes('dialog .about-content{overflow:auto;min-height:0'));assert(css.includes('dialog .about-return{flex:none'));assert(css.includes('dialog .about-return button{width:100%;min-height:44px'));
 });
 class Params{constructor(q=''){this.m=new Map();for(const x of String(q).replace(/^[?#]/,'').split('&'))if(x){const [k,v='']=x.split('=');this.m.set(decodeURIComponent(k),decodeURIComponent(v))}}has(k){return this.m.has(k)}get(k){return this.m.get(k)??null}}
 function callback(search,hash=''){
  const values=new Map([['fixture-carnet','conservé']]),calls=[],history=[];
  const ls={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
  const env={root:'https://fixture-api.invalid',publishable:'fixture',location:{pathname:'/beta/mvp-1702/',href:'https://fixture.invalid/beta/mvp-1702/',search,hash},URL:class{constructor(v,b){this.href=b}},URLSearchParams:Params,localStorage:ls,sessionStorage:ls,navigator:{onLine:true},history:{replaceState(...x){history.push(x)}},addEventListener(){},setTimeout,clearTimeout,fetch(){calls.push('fetch');throw Error('réseau inattendu')}};
  const source=src['account.js'].replace(/^import .*$/gm,'').replace(/^export /gm,'');
  const m=new Function('env','with(env){'+source+'\nreturn {initializeAccount,get notice(){return notice},get owner(){return owner},get suffix(){return suffix}}}')(env);
  return {m,values,calls,history};
 }
 for(const [id,q,h,expected] of [
  ['AUTH08 refus/annulation query','?error=access_denied','','Connexion annulée ou accès refusé'],
  ['AUTH09 refus/annulation fragment','','#error=access_denied','Connexion annulée ou accès refusé'],
  ['AUTH10 indisponibilité','?error=server_error','','momentanément indisponible'],
  ['AUTH11 code inconnu et description non fiable','?error=fixture&error_description=SECRET_FIXTURE','','Connexion non terminée']
 ])await test(id+' sans autorisation ni fuite',async()=>{
  const c=callback(q,h),before=[...c.values.entries()];eq(await c.m.initializeAccount(),true);eq(c.m.owner,'');eq(c.m.suffix,'');assert(c.m.notice.includes(expected));assert(!c.m.notice.includes('SECRET_FIXTURE'));eq(c.calls,[]);eq([...c.values.entries()],before);eq(c.history.length,1);eq(c.history[0][2],'https://fixture.invalid/beta/mvp-1702/');
 });
 return results;
}
const names=['app.js','account.js','alpine.css','FONCTIONNALITES.md'];
const base=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const src=Object.fromEntries(names.map(n=>[n,readFileSync(resolve(base,n),'utf8')]));
const prior=process.argv[2]?readFileSync(resolve(process.argv[2],'app.js'),'utf8'):null;
const r=await docs(src,prior);console.log(JSON.stringify({total:r.length,passed:r.filter(x=>x.pass).length,results:r},null,2));if(r.some(x=>!x.pass))process.exitCode=1;
