// Recette reproductible 1711 : fixtures exclusivement, aucune requête réelle.
// node beta/mvp-1702/tests/sync-1711.mjs [répertoire local 1708 optionnel] [répertoire local 1709 optionnel]
import {readFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const suite=async function suite(src,old,prior){
 const results=[];
 const copy=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
 const assert=(x,m='assertion')=>{if(!x)throw Error(m)};
 const eq=(x,y,m='égalité')=>assert(JSON.stringify(x)===JSON.stringify(y),m+': '+JSON.stringify(x)+' != '+JSON.stringify(y));
 const reject=async(fn,pattern)=>{let e;try{await fn()}catch(x){e=x}assert(e,'refus attendu');if(pattern)assert(pattern.test(e.message),'message: '+e.message);return e};
 const test=async(id,fn)=>{try{await fn();results.push({id,pass:true})}catch(e){results.push({id,pass:false,error:String(e.message||e)})}};
 const load=(s,env,ret)=>new Function('env',`with(env){${s.replace(/^import .*$/gm,'').replace(/^export /gm,'')}\nreturn ${ret}}`)(env);
 const storage=(trace=[])=>{const values=new Map();return {values,fail:null,getItem(k){return values.get(String(k))??null},setItem(k,v){k=String(k);v=String(v);if(this.fail?.(k,v))throw Error('QUOTA_TEST');values.set(k,v);trace.push(['local-set',k])},removeItem(k){if(this.fail?.(String(k),null))throw Error('QUOTA_TEST');values.delete(String(k));trace.push(['local-remove',String(k)])}}};
 let uuid=0;
 const crypto={randomUUID:()=>`fixture-${++uuid}`,subtle:{async digest(_alg,bytes){const out=new Uint8Array(32);let h=2166136261;for(const b of bytes){h=Math.imul(h^b,16777619)>>>0;out[h%32]^=h&255}for(let i=0;i<4;i++)out[i]^=(h>>>(i*8))&255;return out.buffer}}};
 class Encoder{encode(s){return Uint8Array.from(Array.from(String(s)).flatMap(c=>{const n=c.codePointAt(0);return n<128?[n]:n<2048?[192|(n>>6),128|(n&63)]:n<65536?[224|(n>>12),128|((n>>6)&63),128|(n&63)]:[240|(n>>18),128|((n>>12)&63),128|((n>>6)&63),128|(n&63)]}))}}
 const book=(tag='local',rev=3)=>({schema:3,rev,tag,bikeId:1,garage:{bike:'Fixture '+tag},profile:{name:'Fictif'},B:{front:{pressure:90}},others:[],rides:[{id:1,label:tag}],versions:[]});
 const server=()=>({rows:new Map(),allowed:new Set(['A','B']),calls:[],getError:null,lose:false,afterGet:null});
 function client(S=server(),opts={},sources=src){
  const owner=opts.owner??'A',suffix=owner?'.'+owner:'',form='gravity-beta-1702-demo-form'+suffix,key='gravity.sync.beta.1702.demo'+suffix;
  const trace=[],ls=opts.ls||storage(trace),nav={onLine:true},listeners={},status=Array.from({length:3},()=>({textContent:''})),restore=[{}],syncButtons=[{}],confirm=[{}],archiveButtons=[{}];
  let active=copy(opts.book||book()),persisted=copy(active),reloads=0,saveCount=0,failSaveAt=opts.failSaveAt||[],timers=[];
  const root={style:{setProperty(){}}},meta={};
  const doc={documentElement:root,querySelector(q){return q==='meta[name=theme-color]'?meta:this.querySelectorAll(q)[0]||null},querySelectorAll(q){if(q==='[data-sync-status]')return status;if(q==='[data-a="restore-cloud"]')return restore;if(q==='[data-a="sync"]')return syncButtons;if(q==='[data-a="sync-archive"]')return archiveButtons;if(q==='[data-a^="restore-consent:"]')return confirm;return []}};
  const loc={pathname:'/beta/mvp-1702/',reload(){reloads++;active=copy(persisted);trace.push(['reload'])}};
  const dispatch=e=>{for(const f of listeners[e.type]||[])f(e)};
  const env={owner,suffix,localStorage:ls,navigator:nav,location:loc,document:doc,crypto,TextEncoder:Encoder,Event:class{constructor(type){this.type=type}},dispatchEvent:dispatch,addEventListener:(k,fn)=>(listeners[k]??=[]).push(fn),setTimeout:fn=>{timers.push(fn);return timers.length},clearTimeout:()=>{},
   fleet:b=>[{id:b.bikeId||1},...(b.others||[]).map(x=>({id:x.bikeId}))],convert:b=>{if(!b||b.schema!==3)throw Error('fixture incompatible');return copy(b)},
   async save(next){saveCount++;trace.push(['save',next.tag]);if(opts.beforeSave)await opts.beforeSave(saveCount);if(failSaveAt.includes(saveCount))throw Error('IDB_TEST');if(next.rev!==persisted.rev)throw Error('CAS_TEST');next.rev++;persisted=copy(next)},
   async remote(method='GET',revision,mutation,snapshot,expectedMutation){S.calls.push({owner,method,revision,mutation});trace.push([method]);if(!owner||!nav.onLine)throw Error('Connexion requise');if(!S.allowed.has(owner))throw Error('Accès pilote non confirmé');if(method==='GET'){if(S.getError)throw Error(S.getError);const r=copy(S.rows.get(owner));if(S.afterGet){const f=S.afterGet;S.afterGet=null;await f()}return r}
    const current=S.rows.get(owner);if((current?.revision||0)!==revision||(method==='POST')!==(revision===0)||(method==='PATCH'&&expectedMutation!==undefined&&current?.mutation!==expectedMutation))throw Error('Conflit de révision');
    const r={revision:revision+1,mutation,snapshot:copy(snapshot)};S.rows.set(owner,r);if(S.lose){S.lose=false;throw Error('Réponse perdue')}return copy(r)
   }};
  const theme=load(sources['theme.js'],env,'{defaults,themes,issue,save,get saved(){return saved},checkpointLook:typeof checkpointLook==="function"?checkpointLook:undefined,rollbackLook:typeof rollbackLook==="function"?rollbackLook:undefined}');
  Object.defineProperty(env,'saved',{get:()=>theme.saved});Object.assign(env,{saveLook:theme.save,issue:theme.issue,checkpointLook:theme.checkpointLook,rollbackLook:theme.rollbackLook});
  const mod=load(sources['sync.js'],env,'{journal,fingerprint}');
  const j=mod.journal(()=>active,form);
  return {S,j,ls,nav,status,restore,syncButtons,confirm,archiveButtons,theme,mod,trace,key,form,owner,get active(){return copy(active)},get disk(){return copy(persisted)},get reloads(){return reloads},get saves(){return saveCount},state:()=>JSON.parse(ls.getItem(key)),raw:()=>ls.getItem(key),edit(tag){active.tag=tag;active.rev++;persisted=copy(active)},externalLocal(tag){persisted.tag=tag;persisted.rev++},reboot(){return client(S,{owner,ls,book:persisted},sources)},event(type){dispatch({type})},remoteRow(rev=3,mutation='m3',tag='cloud'){S.rows.set(owner,{revision:rev,mutation,snapshot:{book:book(tag,8),look:{...theme.defaults,...theme.themes[1]},drafts:{1:{set:{front:{pressure:92}}}}}})},confirmRestore(){return j.restore(j.incomingRevision,j.incomingMutation)},get writes(){return S.calls.filter(x=>x.method!=='GET').length}};
 }
 const sameStatus=c=>assert(c.status.every(x=>x.textContent===c.j.status),'3 statuts divergents');
 const prep=async(opts={})=>{const c=client(server(),opts);c.remoteRow();await c.j.discover();return c};
 const unchanged=(c,raw,disk)=>{eq(c.raw(),raw,'consentement / état');eq(c.disk,disk,'carnet');eq(c.saves,0);eq(c.writes,0);eq(c.reloads,0)};
 if(old){
 await test('BASE-1708-BUG004 reproduction',async()=>{const c=client(server(),{},old);c.remoteRow();await c.j.discover();c.remoteRow(4,'m4','cloud4');const before=c.S.calls.length;await c.j.restore(3);eq(c.S.calls.length,before,'1708 ne relit pas');eq(c.disk.tag,'cloud');eq(c.S.rows.get('A').revision,4)});
 }
 await test('S01 découverte GET seul avant consentement',async()=>{const c=await prep();eq(c.S.calls.map(x=>x.method),['GET']);eq(c.raw(),null);assert(c.j.conflict);sameStatus(c);assert(c.j.status.includes('Carnet trouvé'));eq(c.restore[0].hidden,false)});
 await test('S02 aucun carnet + recherche et statuts',async()=>{const c=client();let observed; c.S.afterGet=()=>{observed=c.j.status;sameStatus(c)};await c.j.discover();assert(observed.includes('Recherche'));assert(c.j.status.includes('Aucun carnet'));sameStatus(c);eq(c.raw(),null)});
 await test('S03 activation et no-op',async()=>{const c=client();await c.j.run(true);eq(c.S.calls.map(x=>x.method),['GET','POST']);eq(c.state().revision,1);assert(c.state().enabled);await c.j.run();eq(c.S.calls.map(x=>x.method),['GET','POST','GET']);sameStatus(c);assert(c.j.status.includes('Synchronisé'))});
 await test('S04 hors ligne puis reprise PATCH',async()=>{const c=client();await c.j.run(true);c.edit('updated');c.nav.onLine=false;const n=c.S.calls.length;await c.j.run();eq(c.S.calls.length,n);assert(c.j.status.includes('Hors ligne'));sameStatus(c);c.nav.onLine=true;await c.j.run();eq(c.S.rows.get('A').revision,2);eq(c.S.rows.get('A').snapshot.book.tag,'updated')});
 await test('S05 invité aucun réseau',async()=>{const c=client(server(),{owner:''});await c.j.discover();await c.j.run(true);await c.j.restore(1,'x');eq(c.S.calls.length,0);eq(c.raw(),null)});
 await test('S06 empreinte ordre clés et rev locale',async()=>{const c=client();const a={book:{rev:1,a:2,b:3},look:{version:2,id:'copper'},drafts:{}};const b={drafts:{},look:{id:'copper',version:9},book:{b:3,a:2,rev:8}};eq(await c.mod.fingerprint(a),await c.mod.fingerprint(b));b.book.a=99;assert(await c.mod.fingerprint(a)!==await c.mod.fingerprint(b))});
 await test('S07 POST réponse perdue idempotent',async()=>{const c=client();c.S.lose=true;await c.j.run(true);eq(c.S.rows.get('A').revision,1);eq(c.state().revision,0);await c.j.run();eq(c.state().revision,1);eq(c.writes,1)});
 await test('S08 PATCH réponse perdue idempotent',async()=>{const c=client();await c.j.run(true);c.edit('v2');c.S.lose=true;await c.j.run();eq(c.S.rows.get('A').revision,2);await c.j.run();eq(c.state().revision,2);eq(c.writes,2)});
 await test('S09 conflit autre appareil sans écriture',async()=>{const c=client();await c.j.run(true);c.remoteRow(2,'other','cloud2');const w=c.writes;await c.j.run();eq(c.writes,w);assert(c.j.conflict&&c.j.incomingRevision===2);sameStatus(c)});
 await test('R01 révision confirmée périmée en mémoire',async()=>{const c=await prep();const r=c.raw(),b=c.disk,n=c.S.calls.length;await reject(()=>c.j.restore(2,'m3'),/changé/);unchanged(c,r,b);eq(c.S.calls.length,n)});
 await test('R02 GET frais avance distante 3 vers 4',async()=>{const c=await prep();const r=c.raw(),b=c.disk;c.remoteRow(4,'m4','cloud4');await reject(()=>c.j.restore(3,'m3'),/changé/);unchanged(c,r,b);eq(c.S.calls.map(x=>x.method),['GET','GET']);eq(c.j.incomingRevision,4);eq(c.j.incomingMutation,'m4');sameStatus(c);await c.j.restore(4,'m4');eq(c.disk.tag,'cloud4');eq(c.writes,0)});
 await test('R03 même révision mutation différente',async()=>{const c=await prep();const r=c.raw(),b=c.disk;c.remoteRow(3,'recreated','cloud-new');await reject(()=>c.j.restore(3,'m3'),/changé/);unchanged(c,r,b);eq(c.j.incomingMutation,'recreated')});
 await test('R04 ancienne révision distante / recréation',async()=>{const c=await prep();const r=c.raw(),b=c.disk;c.remoteRow(1,'new-one','cloud1');await reject(()=>c.j.restore(3,'m3'),/changé/);unchanged(c,r,b);eq(c.j.incomingRevision,1)});
 for(const [id,configure,pattern] of [
  ['R05 supprimé',c=>c.S.rows.delete('A'),/absente/],
  ['R06 révocation',c=>c.S.allowed.delete('A'),/Accès pilote/],
  ['R07 session expirée',c=>c.S.getError='Session expirée',/Session/],
  ['R08 timeout',c=>c.S.getError='AUTH_TIMEOUT',/TIMEOUT/],
  ['R09 hors ligne',c=>c.nav.onLine=false,/Hors ligne/]
 ])await test(id+' sans mutation locale',async()=>{const c=await prep();const r=c.raw(),b=c.disk;configure(c);await reject(()=>c.j.restore(3,'m3'),pattern);unchanged(c,r,b);sameStatus(c)});
 await test('R10 annulation pendant GET',async()=>{const c=await prep(),r=c.raw(),b=c.disk;let open=true;c.S.afterGet=()=>{open=false};await c.j.restore(3,'m3',()=>open);unchanged(c,r,b);assert(c.j.status.includes('annulée'))});
 await test('R11 archive vérifiée avant IDB, restauration et no-op',async()=>{const c=await prep();const before=c.disk;c.ls.setItem(c.form+'-edit-1',JSON.stringify({set:{old:1}}));c.ls.setItem(c.form,'active-draft');await c.confirmRestore();eq(c.disk.tag,'cloud');eq(c.writes,0);eq(c.reloads,1);eq(c.state().revision,3);assert(c.state().enabled);const ar=c.j.archive();eq(ar.book,before);eq(ar.activeDraft,'active-draft');eq(ar.drafts['1'],{set:{old:1}});assert(c.trace.findIndex(x=>x[0]==='local-set'&&x[1].includes('.archive.'))<c.trace.findIndex(x=>x[0]==='save'));eq(JSON.parse(c.ls.getItem(c.form+'-edit-1')),{set:{front:{pressure:92}}});eq(c.ls.getItem(c.form),null);eq(c.theme.saved.id,'forest');const again=c.reboot();await again.j.run();eq(again.writes,0);eq(again.state().revision,3)});
 await test('R12 quota archive avant mutation',async()=>{const c=await prep(),r=c.raw(),b=c.disk;c.ls.fail=k=>k.includes('.archive.');await reject(()=>c.confirmRestore(),/QUOTA/);unchanged(c,r,b)});
 await test('R13 quota état avant mutation',async()=>{const c=await prep(),r=c.raw(),b=c.disk;c.ls.fail=k=>k===c.key;await reject(()=>c.confirmRestore(),/QUOTA/);unchanged(c,r,b)});
 await test('R14 échec IDB initial archive préservée',async()=>{const c=await prep({failSaveAt:[1]});const b=c.disk;await reject(()=>c.confirmRestore(),/annulée/);eq(c.disk,b);eq(c.writes,0);eq(c.j.archive().book,b);eq(c.state().enabled,false);assert(!c.state().restoring)});
 await test('R15 CAS autre onglet carnet plus récent préservé',async()=>{const c=await prep();c.externalLocal('other-tab');await reject(()=>c.confirmRestore(),/annulée/);eq(c.disk.tag,'other-tab');eq(c.writes,0);eq(c.reloads,0)});
 await test('R16 échec écriture brouillon rollback',async()=>{const c=await prep();const b=c.disk;c.ls.setItem(c.form+'-edit-1','{"set":{"old":1}}');let once=true;c.ls.fail=(k)=>k===c.form+'-edit-1'&&once?(once=false,true):false;await reject(()=>c.confirmRestore(),/annulée/);eq(c.disk.tag,b.tag);eq(c.ls.getItem(c.form+'-edit-1'),'{"set":{"old":1}}');eq(c.state().enabled,false);eq(c.writes,0);assert(c.j.hasArchive)});
 await test('R17 échec thème rollback carnet et brouillons',async()=>{const c=await prep();c.ls.setItem(c.form,'draft');c.ls.fail=k=>k.startsWith('gravity.look.');await reject(()=>c.confirmRestore(),/annulée/);eq(c.disk.tag,'local');eq(c.ls.getItem(c.form),'draft');eq(c.ls.getItem(c.form+'-edit-1'),null);eq(c.theme.saved.id,'copper');eq(c.writes,0);assert(!c.state().enabled)});
 await test('R18 échec état final rollback thème exact',async()=>{const c=await prep();const key='gravity.look.1.beta.1702.demo.A';c.theme.save({...c.theme.defaults,...c.theme.themes[2]});const raw=c.ls.getItem(key);let once=true;c.ls.fail=(k,v)=>k===c.key&&v?.includes('"enabled":true')&&once?(once=false,true):false;await reject(()=>c.confirmRestore(),/annulée/);eq(c.disk.tag,'local');eq(c.ls.getItem(key),raw);eq(c.theme.saved.id,'polar');eq(c.writes,0);assert(!c.state().enabled)});
 await test('R19 rollback IDB échoue blocage durable + archive',async()=>{const c=await prep({failSaveAt:[2]});c.ls.fail=k=>k.startsWith('gravity.look.');await reject(()=>c.confirmRestore(),/interrompue/);assert(c.state().restoring);assert(!c.state().enabled);eq(c.j.archive().book.tag,'local');const again=c.reboot();const n=again.S.calls.length;await again.j.discover();await again.j.run(true);eq(again.S.calls.length,n);eq(again.syncButtons[0].disabled,true);assert(again.j.hasArchive)});
 await test('R20 concurrent après GET : aucune écriture, conflit au reload',async()=>{const c=await prep();c.S.afterGet=()=>c.remoteRow(4,'m4','cloud4');await c.confirmRestore();eq(c.disk.tag,'cloud');eq(c.S.rows.get('A').revision,4);eq(c.writes,0);const again=c.reboot();await again.j.run();assert(again.j.conflict);eq(again.j.incomingRevision,4);eq(again.writes,0)});
 await test('R21 autre onglet état sync changé pendant GET',async()=>{const c=await prep(),b=c.disk;c.S.afterGet=()=>c.ls.setItem(c.key,JSON.stringify({enabled:true,revision:9}));await reject(()=>c.confirmRestore(),/autre onglet/);eq(c.disk,b);eq(c.saves,0);eq(c.writes,0);eq(c.state().revision,9)});
 await test('R22 deux onglets : état ancien interdit envoi',async()=>{const c=client(),other=client(c.S,{ls:c.ls});await c.j.run(true);const w=c.writes;await other.j.run(true);eq(c.writes,w);assert(other.j.status.includes('autre onglet'))});
 await test('R23 consentement déjà actif : refus frais conserve état',async()=>{const c=client();await c.j.run(true);c.remoteRow(2,'m2');await c.j.run();const raw=c.raw(),b=c.disk,w=c.writes;c.remoteRow(3,'m3');await reject(()=>c.j.restore(2,'m2'),/changé/);eq(c.raw(),raw);eq(c.disk,b);eq(c.writes,w)});
 await test('R24 annulation avant confirmation : zéro mutation',async()=>{const c=await prep();const raw=c.raw(),b=c.disk;unchanged(c,raw,b)});
 await test('R26 même révision recréée après GET : aucun envoi après rechargement',async()=>{const c=await prep();c.S.afterGet=()=>c.remoteRow(3,'replacement','new-cloud');await c.confirmRestore();eq(c.writes,0);const again=c.reboot();await again.j.run();assert(again.j.conflict);eq(again.j.incomingMutation,'replacement');again.edit('edit');await again.j.run();eq(again.writes,0);eq(again.S.rows.get('A').snapshot.book.tag,'new-cloud')});
 await test('R27 état historique sans mutation : acquittement vérifié, aucune écriture',async()=>{const c=client();await c.j.run(true);const state=c.state();delete state.serverMutation;c.ls.setItem(c.key,JSON.stringify(state));const again=c.reboot();const w=again.writes;await again.j.run();eq(again.writes,w);eq(again.state().serverMutation,again.S.rows.get('A').mutation)});
 await test('R28 état historique et révision recréée : conflit sûr',async()=>{const c=client();await c.j.run(true);const state=c.state();delete state.serverMutation;c.ls.setItem(c.key,JSON.stringify(state));c.remoteRow(1,'replacement','different');const again=c.reboot();const w=again.writes;await again.j.run();assert(again.j.conflict);eq(again.writes,w)});
 await test('R25 copie incompatible refus avant archive',async()=>{const c=await prep(),raw=c.raw(),b=c.disk;c.S.rows.get('A').snapshot.book.schema=999;await reject(()=>c.confirmRestore(),/incompatible/);unchanged(c,raw,b)});
 await test('SEC01 espaces sync et thèmes A/B même appareil',async()=>{const S=server(),a=client(S,{owner:'A',book:book('A')}),b=client(S,{owner:'B',ls:a.ls,book:book('B')});a.theme.save({...a.theme.defaults,...a.theme.themes[1]});await a.j.run(true);await b.j.discover();assert(!b.j.conflict);eq(b.raw(),null);eq(b.theme.saved.id,'copper');await b.j.run(true);eq(S.rows.get('A').snapshot.book.tag,'A');eq(S.rows.get('B').snapshot.book.tag,'B');eq(a.key.endsWith('.A'),true);eq(b.key.endsWith('.B'),true);assert(src['store.js'].includes("open(owner?name+'.'+owner:name)"));assert(src['app.js'].includes("gravity-beta-1702-demo-form':'gravity08-form')+suffix"))});
 // DOM double: only the exact helpBubbles function is evaluated, not a full browser rendering.
 function bubbleCheck(s,kind){const f=s.slice(s.indexOf('function helpBubbles('),s.indexOf('const localDrafts=',s.indexOf('function helpBubbles(')));let removed=false,inserted=0;
  const head={matches:()=>true,textContent:'Titre',insertAdjacentHTML(){inserted++}};
  const el={closest(q){return kind==='status'&&q.includes('[data-sync-status]')||kind==='parent-live'&&q.includes('[aria-live]')?{}:null},querySelector(q){return kind==='nested-live'&&q.includes('[role="status"]')?{}:null},classList:{contains:()=>false},previousElementSibling:head,innerHTML:'Recherche...',remove(){removed=true}};
  new Function('scope','hint',f+'\nhelpBubbles(scope)')({querySelectorAll:()=>[el]},()=>'<span>hint</span>');return {removed,inserted}
 }
 if(old)await test('BASE-1708-BUG002 reproduction',async()=>eq(bubbleCheck(old['app.js'],'status'),{removed:true,inserted:1}));
 await test('UI01 statut onboarding intact',async()=>eq(bubbleCheck(src['app.js'],'status'),{removed:false,inserted:0}));
 await test('UI02 région live parente et descendante',async()=>{for(const k of ['parent-live','nested-live'])eq(bubbleCheck(src['app.js'],k),{removed:false,inserted:0})});
 await test('UI03 aide ordinaire inchangée',async()=>eq(bubbleCheck(src['app.js'],'plain'),{removed:true,inserted:1}));
 await test('UI04 trois emplacements et jeton confirmation',async()=>{const a=src['app.js'];assert((a.match(/data-sync-status/g)||[]).length>=5);assert(a.includes('button.dataset.syncMutation'));assert(a.includes('()=>!flow.cancelled&&dialog.open&&dialog.contains(button)'));assert(a.includes("$('#sync-cancel')?.focus();return"));assert(a.includes("'sync-restore-copy'"));assert(a.includes("'sync-consent-copy'"));assert(src['alpine.css'].includes('button.sync-action:enabled'));assert(src['alpine.css'].includes('var(--on-accent)'))});
 class Params{constructor(q=''){this.m=new Map();for(const x of String(q).replace(/^[?#]/,'').split('&'))if(x){const [k,v='']=x.split('=');this.m.set(decodeURIComponent(k),decodeURIComponent(v))}}has(k){return this.m.has(k)}get(k){return this.m.get(k)??null}set(k,v){this.m.set(k,String(v))}toString(){return [...this.m].map(([k,v])=>encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&')}}
 class MiniURL{constructor(v,b){let s=String(v);const base=String(b||'https://fixture.invalid/');if(!s.startsWith('https://')){const origin=base.match(/^https:\/\/[^/]+/)[0];s=s.startsWith('/')?origin+s:base.replace(/[^/]*$/,'')+s.replace(/^\.\//,'')}const m=s.match(/^(https:\/\/[^/]+)([^?#]*)(\?[^#]*)?(#.*)?$/);this.origin=m[1];this.pathname=m[2]||'/';this.searchParams=new Params(m[3]||'');this.hash=m[4]||''}get search(){const s=this.searchParams.toString();return s?'?'+s:''}set search(s){this.searchParams=new Params(s)}get href(){return this.origin+this.pathname+this.search+this.hash}toString(){return this.href}}
 const U=MiniURL;
 const IDA='00000000-0000-4000-8000-000000000001',IDB='00000000-0000-4000-8000-000000000002',authKey='gravity.auth.beta.1702.demo';
 const session=id=>({user:{id},access_token:'fixture-token-'+id,refresh_token:'fixture-refresh',expires_at:4102444800});
 function accountEnv(ls,id){
  ls.setItem(authKey,JSON.stringify(session(id)));const calls=[],nav={onLine:true},listeners={};let allow=true,swapAt=null,locationChanges=0;
  const location={pathname:'/beta/mvp-1702/',href:'https://fixture.invalid/beta/mvp-1702/',search:'',hash:'',replace(){locationChanges++},reload(){locationChanges++}};
  const env={root:'https://fixture-api.invalid',publishable:'fixture-public',location,localStorage:ls,sessionStorage:storage(),navigator:nav,URL:U,URLSearchParams:Params,TextEncoder:Encoder,AbortSignal:{timeout:()=>({})},setTimeout,clearTimeout,history:{replaceState(){}},addEventListener:(k,fn)=>listeners[k]=fn,async fetch(url,options){
   const u=String(url),rpc=u.includes('/rpc/');calls.push({url:u,method:options.method||'GET',authorization:options.headers.Authorization,body:options.body});
   if(swapAt===(rpc?'rpc':'row'))ls.setItem(authKey,JSON.stringify(session(IDB)));
   return {ok:true,status:200,async json(){return rpc?allow:[{revision:1,mutation:'fixture',snapshot:{book:{tag:id}}}]}}
  }};
  const m=load(src['account.js'],env,'{initializeAccount,remote,connect,disconnect,get owner(){return owner},get suffix(){return suffix}}');
  return {m,calls,nav,ls,deny(){allow=false},swap(where){swapAt=where},get locationChanges(){return locationChanges}}
 }
 await test('SEC02 account réel filtrage owner et session A puis B (HTTP simulé)',async()=>{const ls=storage(),a=accountEnv(ls,IDA);await a.m.initializeAccount();eq(a.m.owner,IDA);eq(a.m.suffix,'.'+IDA);const ar=await a.m.remote();eq(ar.snapshot.book.tag,IDA);assert(a.calls[1].url.includes('owner=eq.'+IDA));eq(a.calls[1].authorization,'Bearer fixture-token-'+IDA);a.nav.onLine=false;await a.m.disconnect();eq(ls.getItem(authKey),null);eq(a.locationChanges,1);const b=accountEnv(ls,IDB);await b.m.initializeAccount();eq(b.m.owner,IDB);const br=await b.m.remote();eq(br.snapshot.book.tag,IDB);assert(b.calls[1].url.includes('owner=eq.'+IDB));assert(!b.calls[1].url.includes(IDA));await reject(()=>a.m.remote(),/Connexion requise/);await reject(()=>b.m.connect('github'),/Seul Google/)});
 await test('SEC03 révocation RPC aucune requête carnet',async()=>{const a=accountEnv(storage(),IDA);await a.m.initializeAccount();a.deny();await reject(()=>a.m.remote(),/Accès pilote/);eq(a.calls.length,1)});
 await test('SEC04 changement compte pendant RPC',async()=>{const a=accountEnv(storage(),IDA);await a.m.initializeAccount();a.swap('rpc');await reject(()=>a.m.remote(),/Session expirée/);eq(a.calls.length,1)});
 await test('SEC05 changement compte pendant lecture carnet',async()=>{const a=accountEnv(storage(),IDA);await a.m.initializeAccount();a.swap('row');await reject(()=>a.m.remote(),/Session expirée/);eq(a.calls.length,2)});
 await test('SEC06 PATCH CAS URL + refus révision invalide',async()=>{const a=accountEnv(storage(),IDA);await a.m.initializeAccount();await a.m.remote('PATCH',3,'m4',{book:{}},'m3');assert(a.calls[1].url.includes('revision=eq.3'));assert(a.calls[1].url.includes('mutation=eq.m3'));eq(JSON.parse(a.calls[1].body).revision,4);const n=a.calls.length;await reject(()=>a.m.remote('POST',3,'x',{}),/Révision invalide/);eq(a.calls.length,n+1)});
 function worker(stale=false){const scope='https://fixture.invalid/beta/mvp-1702/',oldKey='mtb-gravity-shell-'+scope+'-1707',all=new Map([[oldKey,new Map([['old','fixture']])]]),handlers={},fetches=[];let skipped=0,claimed=0;
  const self={registration:{scope},addEventListener:(k,f)=>handlers[k]=f,skipWaiting:async()=>{skipped++},clients:{claim:async()=>{claimed++}}};
  const response=(body)=>({ok:true,clone(){return response(body)},async text(){return body},body});
  const caches={async open(k){if(!all.has(k))all.set(k,new Map());const map=all.get(k);return {async put(u,r){map.set(u,r)},async match(u){return map.get(u)}}}};
  const fetch=async u=>{fetches.push(String(u));return response(stale&&String(u).includes('app.js')?'Build 1707':'Build 1711')};
  new Function('self','caches','fetch','URL',src['sw.js'])(self,caches,fetch,U);
  async function event(k,request){let p;handlers[k]({request,waitUntil:x=>p=x,respondWith:x=>p=x});return p===undefined?undefined:await p}
  return {scope,oldKey,all,fetches,event,get skipped(){return skipped},get claimed(){return claimed}}
 }
 await test('SW01 cache 1707 vers 1711 scope isolé (double SW)',async()=>{const w=worker();await w.event('install');eq(w.skipped,1);assert(w.all.has(w.oldKey));assert(w.all.has('mtb-gravity-shell-'+w.scope+'-1711'));assert(w.fetches.every(x=>x.endsWith('?build=1711')));await w.event('activate');eq(w.claimed,1);const n=w.fetches.length;const r=await w.event('fetch',{method:'GET',url:w.scope+'app.js?build=1711'});eq(await r.text(),'Build 1711');eq(w.fetches.length,n);eq(await w.event('fetch',{method:'POST',url:w.scope+'app.js'}),undefined);eq(await w.event('fetch',{method:'GET',url:'https://other.invalid/app.js'}),undefined)});
 await test('SW02 marqueur app ancien interdit activation',async()=>{const w=worker(true);await reject(()=>w.event('install'),/Ancienne version/);eq(w.skipped,0);assert(w.all.has(w.oldKey))});
 await test('SEC07 scopes Google limités (statique)',async()=>{assert(src['account.js'].includes("openid email profile"));assert(src['account.js'].includes("if(provider!=='google')"));assert(src['confidentialite.html'].includes('aucun accès à Gmail ou Drive'));assert(src['confidentialite.html'].includes('deux comptes approuvés au maximum'));assert(src['confidentialite.html'].includes('GO A4'))});

 // Couplage du vrai dispatch click/cancel à journal() réel ; DOM et réseau simulés.
 function ui(c,source){
  const handlers={},events={},history=[];
  const message={textContent:'Confirmer ?',setAttribute(k,v){this[k]=v}};
  const make=(action,id='')=>({dataset:{a:action,syncMutation:'m3'},id,disabled:false});
  const confirm=make('restore-consent:3'),cancel=make('preferences','sync-cancel'),close=make('close'),other=make('profile');
  let controls=[confirm,cancel,close,other];
  const dialog={open:true,contains:b=>controls.includes(b),querySelector:q=>q==='#sync-restore-copy'?message:null,querySelectorAll:()=>[close,cancel,confirm],addEventListener:(k,fn)=>events[k]=fn,close(){this.open=false;history.push('close')}};
  const pref=()=>{history.push('preferences');controls=[];dialog.open=true};
  const modal=title=>{history.push(title);controls=[];dialog.open=true};
  const doc={addEventListener:(k,fn)=>handlers[k]=fn};
  const start=source.indexOf('let restoreFlow=null');
  const click=source.indexOf("document.addEventListener('click',async e=>");
  const end=source.indexOf(" if(action==='sync-archive')",click);
  assert(click>=0&&end>click,'fragment dispatch absent');
  const fragment=source.slice(start>=0?start:click,end)+"\n if(action==='close')dialog.close()\n})";
  new Function('document','dialog','sync','preferences','modal','toast','owner','d','esc','btn', 'let busy=false,tmp=false,dirty=false,stage=0;\n'+fragment)(doc,dialog,c.j,pref,modal,t=>history.push(t),c.owner,c.active,x=>String(x),()=>'<button>');
  return {dialog,message,history,confirm,cancel,close,other,click:b=>handlers.click({target:{closest:()=>b}}),escape(){let prevented=false;events.cancel?.({preventDefault(){prevented=true}});if(!prevented)dialog.close();return prevented}}
 }
 const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject}};
 const noLocal=(c,raw,disk,keys)=>{unchanged(c,raw,disk);eq([...c.ls.values.entries()],keys,'stockage intégral inchangé');assert(!c.j.hasArchive)};
 if(prior)await test('BASE-1709-BUG005 reproduit clics ignorés pendant GET',async()=>{
  const c=client(server(),{},prior);c.remoteRow();await c.j.discover();const u=ui(c,prior['app.js']),gate=deferred();c.S.afterGet=()=>gate.promise;
  const task=u.click(u.confirm);await u.click(u.cancel);await u.click(u.close);
  eq(u.history,[]);assert(u.dialog.open);gate.resolve();await task;eq(c.disk.tag,'cloud');eq(c.reloads,1);
 });
 for(const action of ['cancel','close','escape'])await test('UI05 '+action+' pendant GET : aucune écriture ni archive',async()=>{
  const c=await prep(),u=ui(c,src['app.js']),gate=deferred(),raw=c.raw(),disk=c.disk,keys=[...c.ls.values.entries()];
  c.S.afterGet=()=>gate.promise;const task=u.click(u.confirm);
  assert(c.j.busy);assert(u.message.textContent.includes('encore annuler'));assert(!u.cancel.disabled&&!u.close.disabled);
  await u.click(u.other);eq(u.history,[],'autres actions toujours verrouillées');
  if(action==='escape')assert(u.escape());else await u.click(u[action]);
  eq(u.history,[action==='cancel'?'preferences':'close']);gate.resolve();await task;
  noLocal(c,raw,disk,keys);assert(c.j.status.includes('annulée'));assert(!c.j.busy);
 });
 await test('UI06 annulation puis erreur tardive : pas de modale ni écriture',async()=>{
  const c=await prep(),u=ui(c,src['app.js']),gate=deferred(),raw=c.raw(),disk=c.disk,keys=[...c.ls.values.entries()];
  c.S.afterGet=()=>gate.promise;const task=u.click(u.confirm);await u.click(u.cancel);gate.reject(Error('AUTH_TIMEOUT'));await task;
  noLocal(c,raw,disk,keys);eq(u.history,['preferences']);assert(c.j.status.includes('annulée'));
 });
 await test('UI07 annulation puis révision différente : conflit actualisé sans mutation',async()=>{
  const c=await prep(),u=ui(c,src['app.js']),gate=deferred(),raw=c.raw(),disk=c.disk,keys=[...c.ls.values.entries()];
  c.remoteRow(4,'m4','cloud4');c.S.afterGet=()=>gate.promise;const task=u.click(u.confirm);await u.click(u.close);gate.resolve();await task;
  noLocal(c,raw,disk,keys);eq(c.j.incomingRevision,4);eq(u.history,['close']);
 });
 for(const fail of [false,true])await test('UI08 staging verrouille Annuler/X/Escape '+(fail?'jusqu’au rollback':'jusqu’au succès'),async()=>{
  const gate=deferred(),entered=deferred();
  const c=await prep({beforeSave:async n=>{if(n===1){entered.resolve();await gate.promise}},failSaveAt:fail?[1]:[]});
  const u=ui(c,src['app.js']),task=u.click(u.confirm);await Promise.race([entered.promise,task.then(()=>{throw Error('staging non atteint')})]);
  assert(c.state().restoring);assert(c.j.hasArchive);assert(u.close.disabled&&u.cancel.disabled&&u.confirm.disabled);
  assert(u.message.textContent.includes('annulation indisponible'));
  await u.click(u.cancel);await u.click(u.close);assert(u.escape());assert(u.dialog.open);eq(u.history,[]);
  gate.resolve();await task;eq(c.writes,0);
  if(fail){eq(c.disk.tag,'local');eq(c.reloads,0);assert(!c.state().enabled);eq(u.history,['Restauration non terminée']);}
  else {eq(c.disk.tag,'cloud');eq(c.reloads,1);assert(c.state().enabled);}
  assert(!c.j.busy);
 });
 await test('UI09 verrou avant première archive, erreur quota sans modification',async()=>{
  const c=await prep(),u=ui(c,src['app.js']),raw=c.raw(),disk=c.disk,keys=[...c.ls.values.entries()];
  c.ls.fail=k=>{if(k.includes('.archive.')){assert(u.close.disabled&&u.cancel.disabled&&u.confirm.disabled);assert(u.message.textContent.includes('annulation indisponible'));return true}return false};
  await u.click(u.confirm);noLocal(c,raw,disk,keys);eq(u.history,['Restauration non terminée']);
 });

 return results;
};
const names=['sync.js','theme.js','app.js','account.js','store.js','sw.js','alpine.css','confidentialite.html'];
const read=(dir,files)=>Object.fromEntries(files.map(n=>[n,readFileSync(resolve(dir,n),'utf8')]));
const src=read(resolve(dirname(fileURLToPath(import.meta.url)),'..'),names);
const old=process.argv[2]?read(process.argv[2],['sync.js','theme.js','app.js']):null;
const prior=process.argv[3]?read(process.argv[3],['sync.js','theme.js','app.js']):null;
const r=await suite(src,old,prior);console.log(JSON.stringify({total:r.length,passed:r.filter(x=>x.pass).length,results:r},null,2));if(r.some(x=>!x.pass))process.exitCode=1;
