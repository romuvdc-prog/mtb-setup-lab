import {owner,suffix,connect,disconnect,notice,signedIn} from './account.js?build=1711'
import {journal} from './sync.js?build=1711'
const scenes={Enduro:'assets/ridge.svg',DH:'t2.webp',Trail:'t3.webp','Bike Park':'t4.webp'}
import {appearance} from './appearance.js?build=1711'
import {floatXRebound} from './engine.js?build=1711'
import {tech,fact,revision,status as techStatus,extend,accept} from './technical.js?build=1711'
import {synchroniser,cachedEdition,masterData} from './editions.js?build=1711'
import {catalogue,utiliser,confirmer} from './engine.js?build=1711'
const beta=location.pathname.includes('/beta/')
let publication=cachedEdition()
utiliser(publication)
const provenance=()=>catalogue()+' · '+(publication?.mode??'hors synchronisation')+' · Catalogue '+revision()+' '+techStatus
import {lookup,seed,slots} from './catalog.js?build=1711'
import {locations,conditions} from './weather.js?build=1711'
const installed=navigator.standalone===true||window.matchMedia('(display-mode: standalone)').matches
let catalogData=extend(lookup(seed)),foundPlaces=[],requestId=0
import {switchBike,fleet} from './store.js?build=1711'
import {preload,nominal,clickMax,equipmentBounds,invalidEquipment,diagnose,sagRange,lastMatchingRide,projection,references,priorities,impact,saveSetup,compatibleSetup} from './engine.js?build=1711'
let dirty=false
import {parts,fields,keys,unit,valid,bounds,known,fieldName,terrains,symptoms,cases,changes,copy,blank,trial,begin,finish,version,source,baseline} from './engine.js?build=1711'
import {load,save,convert,legacyRead,initial} from './store.js?build=1711'
const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog')
const paths={
 trail:'M2 19 9 5l4 8 3-5 6 11ZM6 12l3 2 2-3',
 tune:'M3 7h6m4 0h8M3 17h10m4 0h4M9 4v6h4V4zM13 14v6h4v-6z',
 history:'M3 11a9 9 0 1 1 2 7M3 4v7h6m3-4v5l4 2',
 bike:'M9 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0M23 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0M5 16l4-8h7l-4 8H5m7 0L8 5H6m13 11L15 4h3',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',check:'m4 12 5 5L20 6',
 back:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',x:'M6 6l12 12M6 18 18 6',
 book:'M5 4h14v16H5zM3 8h4m-4 4h4m-4 4h4M10 8h6m-6 4h6',
 save:'M5 3h12l4 4v14H3V3zM7 3v6h9V3M7 21v-8h10v8',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.01',
 fork:'M12 2v4M5 6h14M6 6v7m12-7v7M5 22v-9h2v9m10 0v-9h2v9M6 14q6-7 12 0',
 shock:'M12 1v3m0 14v5M7 5h10M7 9l10-2M7 13l10-2M7 17l10-2M7 19h10M9 4v15m6-15v15',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',
 edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
 gauge:'M3 18a10 10 0 1 1 18 0H3m9-4 5-6M6 12l1 1m5-7v2',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-6 8-6t8 6',
 downfile:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',
 undo:'M3 9h12a6 6 0 0 1 0 12h-2M9 3 3 9l6 6',
 ok:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l4 4 6-7',
 equal:'M5 9h14M5 15h14',pin:'M19 10q0 5-7 12-7-7-7-12a7 7 0 1 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 compare:'M5 5v14m14 0V5M2 8l3-3 3 3m8 8 3 3 3-3M12 3v18'
}
paths.wheel='M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0'
paths.radar='M12 2l9 5v10l-9 5-9-5V7zM12 6l5 4-2 6-7-1-2-5z'
paths.calendar='M4 5h16v16H4zM8 3v4m8-4v4M4 10h16'
paths.cloud='M6 19a5 5 0 0 1 0-10 7 7 0 0 1 13 3 3.5 3.5 0 0 1 0 7z'
paths.sun='M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2'
paths.rain=paths.cloud+'M8 21l-1 2m6-2-1 2m6-2-1 2'
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const btn=(a,t,c='soft',i='',attr='')=>`<button type="button" class="${c}" data-a="${a}" ${attr}>${i?icon(i):''}${t}</button>`
const dt=x=>new Date(x).toLocaleString('fr-FR',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})
const num=n=>'V'+String(+n).padStart(2,'0')
const badge=n=>`<span class="badge">${n?num(n):'À relever'}</span>`
const part=s=>icon(s==='front'?'fork':s==='rear'?'shock':'wheel')
const refName=(s,k)=>parts[s]+' · '+fieldName(s,k)+(['lsr','hsr','hsc','lsc'].includes(k)&&!(s==='rear'&&k==='lsr')?' ('+k.toUpperCase()+')':'')
const foxShock='https://tech.ridefox.com/bike/owners-manuals/2983/shock--2025-float-sl-and-float-x'
const foxLink=(s='front')=>`<a href="${s==='front'?source:foxShock}" target="_blank" rel="noopener">Notice FOX 2025</a>`
let d=initial(),page='ride',t=null,id=null,reading=null,editor,side='front',filter='all',terrainFilter='all',pair=[],busy=false,tmp=false,timer,selected=[],outcome='',memo='',restore
function toast(text){
 const e=$('.toast');e.textContent=text;e.hidden=false
 clearTimeout(timer);timer=setTimeout(()=>e.hidden=true,1900)
}
for(const event of ['pointerdown','keydown','input'])document.addEventListener(event,()=>{$('.toast').hidden=true},true)
function modal(title,content){
 dialog.innerHTML=`<div class="row spread"><h2 id="modal-title">${title}</h2>${btn('close','','plain','x','aria-label="Fermer"')}</div>${content}`
 dialog.setAttribute('aria-labelledby','modal-title')
 dialog.removeAttribute('aria-describedby')
 dialog.scrollTop=0
 if(!dialog.open)dialog.showModal()
}
async function commit(fn,message,after){
 if(busy)return
 busy=true
 try{
  const fresh=copy(d);fn(fresh)
  if(!tmp)await save(fresh)
  d=fresh;sync.schedule();dialog.close();after?.();render();window.scrollTo(0,0)
  if(tmp||message)toast(tmp?'Mode temporaire. Exporte avant de fermer.':message)
 }catch(e){modal('Action non enregistrée',`<p>${esc(e.message)}</p>${btn('export','Exporter la dernière sauvegarde')}`)}
 finally{busy=false}
}
const hint=(label,content)=>`<span class="hint"><button type="button" class="infoDot" data-a="bubble" aria-label="Aide · ${esc(label)}" aria-expanded="false"></button><span hidden class="bubble" role="note">${content}</span></span>`
const titleHelp=(label,content)=>`<div class="helpHead"><h2>${label}</h2>${hint(label,content)}</div>`
function helpBubbles(scope){
 for(const el of scope.querySelectorAll('form p,.empty p,.journey>p,.installTip p,.axes .axis small,aside details>p')){
  if(el.closest('[data-sync-status],[aria-live],[role="status"],[role="alert"],[role="log"]')||el.querySelector('[data-sync-status],[aria-live],[role="status"],[role="alert"],[role="log"],button,input,select')||el.closest('.hint,.report')||el.classList.contains('note'))continue
  const head=el.previousElementSibling
  const label=head?.matches('h1,h2,h3,h4,b')?head.textContent.slice(0,40):'En savoir plus'
  const html=hint(label,el.innerHTML)
  if(head?.matches('h1,h2,h3,h4,b')){head.insertAdjacentHTML('beforeend',html);el.remove()}
  else {
    const target=el.closest('details')?.querySelector('summary')||el.closest('form')?.querySelector('h1')||scope.querySelector('.head h1')
    if(target&&!target.querySelector('.hint')&&!el.querySelector('a')){target.insertAdjacentHTML('beforeend',html);el.remove()}
    else el.outerHTML=html
  }
 }
}
const localDrafts=new Map()
const draftKey=()=>storeKey+'-edit-'+(d.bikeId||1)
const draftBase=()=>JSON.stringify([d.garage,d.B])
function staleDraft(){
 try{
  const v=JSON.parse(localStorage.getItem(draftKey()+'-stale'))
  if(v?.base!==draftBase()&&Object.keys(parts).every(s=>v?.set?.[s]&&keys(s).every(k=>v.set[s][k]==null||valid(s,k,v.set[s][k]))))return v.set
 }catch{}
 return null
}
function savedDraft(){
 const key=draftKey()
 try{
  const v=localDrafts.get(key)??JSON.parse(localStorage.getItem(key))
  if(v?.set&&v.base!==draftBase()){
    localStorage.setItem(key+'-stale',JSON.stringify(v))
    toast('Montage ou relevé modifié · vérifie ton ancien essai dans C')
  }
  if(v?.base===draftBase()&&Object.keys(parts).every(s=>v.set[s]&&v.set[s].model===d.B[s].model&&keys(s).every(k=>v.set[s][k]==null||valid(s,k,v.set[s][k]))))return copy(v.set)
 }catch{}
 return copy(d.B)
}
function rememberDraft(){
 const key=draftKey(),value=changes(d.B,editor).length?{base:draftBase(),set:copy(editor)}:null
 localDrafts.set(key,value)
 try{if(value)localStorage.setItem(key,JSON.stringify(value));else localStorage.removeItem(key)}catch{}
 sync.schedule()
 const label=document.querySelector('[data-draft-label]')
 if(label)label.textContent=draftLabel(editor)
}
function draftLabel(set){
 const count=changes(d.B,set).length
 return count?count+' modification'+(count>1?'s':'')+' en cours':'Aucune modification en cours'
}
function currentDraft(){return page==='settings'&&editor?editor:savedDraft()}
function compareAccess(){
 const label=draftLabel(currentDraft())
 return btn('benchmark',`<span class="markABC">A B C</span><span>Comparatif<small data-draft-label>${label}</small></span>${icon('next')}`,'benchLink')
}
function tyreFields(value){
 const [casing,...compound]=String(value||'').split(/ *· */)
 return {casing,compound:compound.join(' · ')}
}
function setupReference(set,trial=false){
 const a=references(d.garage,d.profile,set)
 a.rear.lsr=floatXRebound(d.garage,set,trial&&known(set.rear.pressure)?set.rear.pressure:a.rear.pressure)
 for(const side of ['front','rear']){
  a[side].mid=[]
  for(const key of ['lsr','hsr','lsc','hsc']){
   const max=clickMax(d.garage,set,side,key)
   if(!known(a[side][key])&&Number.isInteger(max)&&max>0){
    a[side][key]=Math.ceil(max/2)
    a[side].mid.push(key)
   }
  }
 }
 return a
}
function benchmark(){
 const b=d.B,a=setupReference(b),c=currentDraft()
 const display=(k,x)=>Array.isArray(x)?x.join('–')+' %':unit(k,x)
 const rows=Object.keys(parts).map(s=>{
 const body=keys(s).filter(k=>k!=='model').flatMap(k=>k==='casing'?[k,'compound']:[k]).map(k=>{
   const av=a[s][k]
   const list=[a,b,c].map(set=>['casing','compound'].includes(k)?tyreFields(set?.[s].casing)[k]||'—':display(k,set?.[s][k]))
   if(k==="pressure"&&a[s].guide)list[0]=a[s].guide.label
   if(list.every(x=>x==='—')&&k!=='bar'&&!(s==='rear'&&['lsr','lsc'].includes(k)&&clickMax(d.garage,b,s,k)))return ''
   const name=({compound:'Gomme',lsr:s==='rear'?'Rebond':'Rebond BV',hsr:'Rebond HV',lsc:'Comp. BV',hsc:'Comp. HV',sag:'SAG'})[k]||fieldName(s,k)
   return `<tr><th scope="row">${name}</th>${list.map((x,i)=>{
     const out=i&&Array.isArray(av)&&known([a,b,c][i][s][k])&&([a,b,c][i][s][k]<av[0]||[a,b,c][i][s][k]>av[1])
     return `<td class="${x==='—'?'unknown':i===2&&x!==list[1]?'changed':''}">${esc(x)}${!i&&a[s].mid?.includes(k)?'<small>Mi-course</small>':''}${!i&&k==='bar'&&a[s].source?'<small>'+esc(a[s].source)+'</small>':''}${out?'<small>Hors cible</small>':''}${!i&&s==='rear'&&k==='pressure'&&x!=='—'?'<small>Estimation</small>':''}</td>`
   }).join('')}</tr>`
 }).join('')
 return body?`<tbody><tr><th colspan="4">${parts[s]} <small>${esc(b[s].model)}</small></th></tr>${body}</tbody>`:''
 }).join('')
 modal('Comparatif A · B · C',`<div class="legendABC">A · Référence &nbsp; B · Vélo &nbsp; C · En cours ${hint('Comparatif','A reprend les repères disponibles pour le montage et le poids. Le SAG de A est une cible. B contient les relevés confirmés. C reprend B avec les modifications en cours. Seules les lignes validées passent dans B. Le brouillon reste sur cet appareil jusqu’au changement du montage ou du réglage de référence. Un tiret indique une valeur inconnue. BV et HV signifient basse et haute vitesse.')}</div>
 <small>${draftLabel(c)}</small>
 ${rows?`<table class="bench"><thead><tr><th>Réglage</th><th>A</th><th>B</th><th>C</th></tr></thead>${rows}</table>`:'<p>Aucune valeur disponible.</p>'}
 ${page==='settings'&&changes(b,c).length?btn('save-edit','Vérifier sur le vélo','primary','check'):''}`)
}
function render(){
 const nav=[['ride','Sortie','trail'],['settings','Réglages','tune'],['log','Historique','history'],['bike','Garage','bike']]
 $('header .shell').innerHTML=`<button class="brand" data-a="go:home" aria-label="Accueil Gravity"><svg viewBox="0 0 43 32" aria-hidden="true"><path fill="currentColor" stroke="none" d="M0 29 13 4l8 13L30 1l13 28H32L28 18l-7 11-8-12-5 12z"/></svg>MTB LAB<small>Gravity</small></button>
 <nav>${nav.map(([a,b,c])=>btn('go:'+a,b,'tab',c,a===page?'aria-current="page"':'')).join('')}</nav>
 ${btn('preferences',`<span><b>${esc(d.garage.bike)}</b><small>${page==='rider'?'Fermer le profil':esc([d.profile.name||'Rider',d.profile.weight&&d.profile.weight+' kg'].filter(Boolean).join(' · '))}</small></span>`,'avatar','user','aria-label="Paramètres et profil"')}`
 main.innerHTML=({guide,ride:home,settings:settings,log:history,bike:garage,rider:garage,sheet:sheet}[page])()
 document.body.classList.add('signature')
 helpBubbles(main)
 document.body.classList.toggle('choosing',page==='guide')
 if($('#build'))updateBuild($('#build'))
 $('footer').innerHTML=`<small>${beta?'Recette Google · ':''}Gravity 0.17.0-rc.2 · ${tmp?'Mode temporaire':owner?'<span data-sync-status>'+esc(sync.status)+'</span>':'Carnet local sur cet appareil'}<br>${btn('about','Fonctionnalités et tests','link about-link')}</small>${btn('backup','Sauvegarde','link','downfile')}`
 sync.paint()
}
const steps=['Vélo','Sortie','Ressenti','Bilan']
function progress(n){
 return `<ol class="progress">${steps.map((x,j)=>`<li class="${j===n?'here':j<n?'done':''}" ${j===n?'aria-current="step"':''}>${j<n?btn('jump:'+j,'<span>'+icon('check')+'</span>'+x,'crumb'):'<span>'+(j+1)+'</span>'+x}</li>`).join('')}</ol>`
}
function hero(){
 const g=d.garage
 return `<div class="hero ${g.bike.toLowerCase().includes('vala')?'':'otherBike'}"><div><div class="eyebrow">${icon('bike')} MON VÉLO</div>
 <h1>${esc(g.bike)}</h1>
 <div class="spec">${g.motor?`<span>${icon('bolt')}${esc(g.motor)}${g.torque?' · '+esc(g.torque)+' Nm':''}</span>`:''}${known(g.forkTravel)?`<span>${icon('fork')}${esc(g.forkTravel)} mm AV</span>`:''}${known(g.rearTravel)?`<span>${icon('shock')}${esc(g.rearTravel)} mm AR</span>`:''}</div></div></div>`
}
function select(k,label,v,opts){
 return `<label>${label}<select name="${k}">${opts.map(([key,x])=>`<option value="${esc(key)}" ${String(key)===String(v)?'selected':''}>${esc(x)}</option>`).join('')}</select></label>`
}
let piece=null
function sheetData(id){
 const p=tech(id)
 if(!p)return '<small>Fiche technique non documentée</small>'
 const labels={travel:id==='fx'?'Course':'Débattement',length:'Entraxe',max:'Pression maximale',min:'Pression minimale',lever:'Levier',spacers:'Cales max.',lsr:'Rebond BV',hsr:'Rebond HV',lsc:'Compression BV',hsc:'Compression HV',width:'Section'}
 const sources=new Map([[p.source,'Montage constructeur']])
 const line=(name,v)=>row(esc(name),'<b>'+esc(v)+'</b>')
 const lines=Object.entries(p.facts).map(([k,f])=>{
   sources.set(f.source,f.doc)
   return line(labels[k],k==='lever'?f.scope:f.value+' '+f.unit+(f.unit==='clic'||f.unit==='cale'?'s':''))+(k==='spacers'?'<small>'+esc(f.scope)+'</small>':'')
 }).join('')
 return `<details class="datasheet"><summary>Fiche constructeur · ${esc(p.brand)}</summary>
 <small>${p.guide?"Complément SRAM · "+p.year+" · revue en attente":"Catalogue "+revision()+" · "+techStatus+" · Série"}</small>
 ${p.guide?line("Pression minimale","Non documentée")+line("Clics","À confirmer sur la pièce")+line("Plafond de saisie","140 psi · application"):""}
 ${line('Modèle',p.model)}${line('Version',p.variant)}
 ${id==='f38'?line('Cartouche','GRIP X2'):''}
 ${['f38','fx'].includes(id)?line('Ressort','Air')+line('Pression minimale','Non documentée'):''}
 ${lines}${id==='fx'?line('Cales compatibles','À confirmer'):''}
 ${p.facts.lsr?'<small>Clics en ouvrant depuis fermé · vérifier les butées OEM</small>':''}
 ${[...sources].map(([url,title])=>'<a target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(title)+'</a>').join(' · ')}</details>`
}
function garage(){
 const g=d.garage,p=d.profile
 const choicesFor=key=>{
  const keys=['frontTire','rearTire'].includes(key)?['frontTire','rearTire']:[key]
  const bikes=[initial(),d,...(d.others||[])]
  return [...new Set(bikes.flatMap(b=>keys.map(k=>b.garage[k])).filter(Boolean))]
 }
 const text=(obj,key,name,type='text',extra='')=>{
 const choices=['fork','shock','motor','frontTire','rearTire'].includes(key)?choicesFor(key):[]
 return `<label>${name}<input list="list-${key}"  name="${obj===g?'g':'p'}.${key}" type="${type}" value="${esc(obj[key])}" ${type==='number'?(extra||'min="0.1" max="2000" step="0.1"'):'maxlength="120"'}>${choices.length?`<datalist id="list-${key}">${choices.map(x=>`<option value="${esc(x)}"></option>`).join('')}</datalist>`:''}</label>`}
 const choices=(o,key,label,opts)=>select((o===g?'g':'p')+'.'+key,label,o[key],[...new Set(['',...opts,o[key]||''])].map(x=>[x,x||'À confirmer']))
 if(page==='rider')return `<div class="head"><h1>Profil du rider</h1>${btn('go:bike','Mon garage','soft','bike')}</div>

 <form id="rider"  class="panel riderForm">
 ${!d.rev?`<div class="tip installTip"><h3>${icon('downfile')} Carnet sans compte</h3><p>Tes essais restent sur cet appareil. Si tu as déjà un carnet, importe ta sauvegarde JSON.</p>${installed?'':btn('install-guide','Installer sur iPhone','soft')}${btn('backup','Importer mon carnet','link')}</div>`:''}<p>Ce profil est commun à tous les vélos du garage.</p>
 ${text(p,'name','Prénom ou pseudo')}
 <div class="setting"><b>Poids équipé</b>${counter('weight',p.weight,1,250,'kg','Poids équipé')}</div>
 ${text(p,'height','Taille (cm)','number','min="50" max="260" step="0.1"')}
 <div class="filters">${choices(p,'level','Niveau',['Débutant','Intermédiaire','Confirmé','Expert'])}${choices(p,'practice','Pratique',types)}</div>
 <details><summary>Terrain et préférences</summary>
 <div class="chips">${['Rocheux','Racines','Terre meuble','Flow','Sauts','Fortes pentes'].map(x=>`<label class="tick"><input name="terrain.${x}" type="checkbox" ${p.terrains?.[x]?'checked':''}>${x}</label>`).join('')}</div>
 <p>Importance de 1 à 5. Tes choix pondèrent les priorités initiales de chaque pratique sur 100.</p>
 ${axes.map((x,i)=>{const v=p.preferences?.[x]??(i===3?p.preferences?.Grip:null)??3;return `<label>${x} · <output>${esc(v)}</output><input name="pref.${x}" type="range" min="1" max="5" value="${esc(v)}"></label>`}).join('')}
 ${text(p,'expectations','Notes personnelles')}</details>
 <button class="primary" type="submit">${icon('check')}Enregistrer mon profil</button>${btn('go:ride','Retour à la sortie','link','back')}</form>`
 const pressureLimits=s=>`<div class="filters">${['Min','Max'].map(k=>text(g,s+k,k+' ('+(s.startsWith('t')?'bar':'psi')+')','number',s.startsWith('t')?'min="0.01" max="8" step="0.01"':'min="1" max="'+(s==='front'?140:350)+'" step="0.1"')).join('')}</div>`
 const selectedPart=k=>g[k+'Ref']||catalogData.parts.find(x=>x.kind===slots[k]&&x.label===g[k]&&x.year&&String(x.year)===String(g[k+'Year']))?.id
 const pickPart=k=>{
   const items=catalogData.parts.filter(x=>x.kind===slots[k])
   const ref=selectedPart(k)
   return select('g.'+k+'Ref','Modèle',ref,[['','Saisie personnalisée'],...items.map(x=>[x.id,[x.label,x.year,x.compound,x.casing].filter(Boolean).join(' · ')])])
 }
 const specs=k=>`<div class="filters">${text(g,k+'Brand','Marque')+text(g,k+'Model','Modèle')+(slots[k]==='tire'?text(g,k+'Compound','Gomme')+text(g,k+'Casing','Carcasse'):k==='motor'?text(g,'motorGeneration','Génération'):text(g,k+'Edition','Version'))}</div>`
 const labels={frame:'Mon vélo',fork:'Fourche',shock:'Amortisseur',frontTire:'Pneu avant',rearTire:'Pneu arrière',motor:'Assistance'}
 const subtitle=(...items)=>items.filter(Boolean).join(' · ')
 const spec=(n,u)=>known(n)?n+' '+u:''
 const line=(k,i,info,side)=>{
   const key=side?.startsWith('t')?'bar':'pressure'
   const value=side&&d.B[side][key]
   const shortcut=known(value)?`<span class="partMeasure">${esc(unit(key,value))}</span>`:''
   return `<div class="componentLine">${btn('piece:'+k,`<span class="partSymbol">${icon(i)}</span><span class="partLabel"><b>${labels[k]}</b><small>${esc(info||'À renseigner')}</small></span>${k==='motor'&&known(g.torque)?'<strong>'+esc(g.torque)+' Nm</strong>':''}${shortcut?'':icon('next')}`,'partRow')}${shortcut}</div>`
 }
 if(!piece){
   const measured=Object.keys(parts).some(s=>keys(s).some(k=>!textKey(k)&&known(d.B[s][k])))
   return `<div class="garageHome">
    <div class="garageTitle"><h1>Mon garage</h1>${btn('fleet','Mes vélos','fleetBtn','down')}</div>
    ${btn('piece:frame',`<span class="bikeStamp">Vélo actif</span><strong>${esc(g.bike)}</strong><span class="cardSpec">${esc(subtitle(spec(g.forkTravel,'mm AV'),spec(g.rearTravel,'mm AR'))||'Compléter la fiche vélo')}</span><span class="editBike">${icon('edit')}</span>`,'bikeCard'+(/vala/i.test(g.bike)?' valaPhoto':''))}
    ${compareAccess()}<div class="garageTitle"><h2>Équipements</h2>${btn('go:rider',esc(subtitle(p.weight&&p.weight+' kg',p.practice)||'Profil'),'profileLink','user')}</div>
    <div class="partsList">
     ${line('fork','fork',g.fork,'front')}
     ${line('shock','shock',g.shock,'rear')}
     ${line('frontTire','wheel',g.frontTire,'tf')}
     ${line('rearTire','wheel',g.rearTire,'tr')}
     ${line('motor','bolt',g.motor)}
    </div>
    ${btn('go:settings',measured?'Voir mes réglages':'Relever mes réglages','primary garageGo','tune')}
    </div>`
 }
 const more=(title,body)=>`<details><summary>${title}</summary>${body}</details>`
 const limits=s=>more('Limites personnalisées',pressureLimits(s)+
  '<div class="filters">'+Object.keys(nominal[s]).map(k=>text(g,s+'Max'+k,k.toUpperCase()+' max.','number','min="1" max="32" step="1"')).join('')+'</div>')
 const identity=k=>more('Identification détaillée',specs(k)+(k==='shock'||k==='fork'?text(g,k+'Id','FOX ID'):''))
 const partFields=k=>{
   const selectHTML=pickPart(k)
   return selectHTML+(!['fork','shock'].includes(k)?'<div id="tech">'+sheetData(selectedPart(k))+'</div>':'')+'<div class="customPart" '+(selectedPart(k)?'hidden':'')+'>'+text(g,k,'Nom affiché')+'</div>'
 }
 const tire=(s,k)=>partFields(k)+identity(k)+more('Pression de référence et limites',
   text(g,s+'Bar','Pression conseillée (bar)','number','min="0.01" max="8" step="0.01"')+text(g,s+'Source','Source du conseil')+pressureLimits(s))
 function technicalSection(k){
   const f=k==='fork',s=f?'front':'rear',ref=selectedPart(k)
   const flags=['Min','Max',...Object.keys(nominal[s]).map(x=>'Max'+x)].filter(x=>known(g[s+x])).map(x=>row(esc(x.replace('Max','Max. ').toUpperCase()),esc(g[s+x])+' '+(x.length===3?'psi':'clics'))).join('')
   return `<div id="tech">${sheetData(ref)}</div>
   ${flags?'<div id="overrides"><small>Valeurs personnalisées</small>'+flags+'</div>':''}
   <details id="personal" ${tech(ref)?'':'open'}><summary>Préparation ou montage personnalisé</summary>
   ${text(g,k+'Year','Millésime personnalisé')+text(g,k+'Travel',f?'Débattement (mm)':'Course (mm)','number')+(f?'':text(g,'rearTravel','Débattement à la roue (mm)','number'))+identity(k)+limits(s)}</details>`
 }
 const screens={
  frame:()=>select('g.catalogId','Modèle du catalogue',g.catalogId,[['','Montage personnalisé'],...catalogData.bikes.map(b=>[b.id,[b.brand,b.model,b.edition,b.year].filter(Boolean).join(' · ')])])+
    text(g,'bike','Nom du vélo')+'<div id="buildChoice"></div>'+more('Marque, modèle et version',`<div class="filters">${text(g,'brand','Marque')+text(g,'bikeModel','Modèle')+text(g,'bikeVersion','Version')+text(g,'bikeYear','Année')}</div>`),
  fork:()=>partFields('fork')+choices(g,'variant','Ressort',['FLOAT','FLOAT E-Bike+','Autre'])+technicalSection('fork'),
  shock:()=>partFields('shock')+technicalSection('shock'),
  motor:()=>partFields('motor')+text(g,'torque','Couple déclaré (Nm)','number')+text(g,'firmware','Version du logiciel')+identity('motor'),
  frontTire:()=>tire('tf','frontTire'),rearTire:()=>tire('tr','rearTire')
 }
 return `<div class="garageHome piecePage">${btn('go:bike','Mon garage','link','back')}
 <form id="garage" class="panel"><h1>${labels[piece]}</h1>${screens[piece]()}
 <button class="primary" type="submit">${icon('check')}Enregistrer</button></form></div>`
}

function openBike(target,name=''){
 if(block())return
 if(dirty)return toast('Enregistre tes modifications avant de changer de vélo.')
 return commit(f=>{f.parked=copy({w,stage,t,id,auto:!changes(w.set,d.B).length});switchBike(f,target,name)},'Vélo actif modifié',()=>{
    init();view=0;filter=terrainFilter=kind='all';spot=surface='';page='bike';editor=null
    if(d.parked){
      const parked=d.parked
      ;({w,stage,t,id}=parked)
      if(!w.feelings){w.feelings={};stage=0;id=null}
      if(!changes(d.B,w.set).length||parked.auto)w.set=copy(d.B)
      delete d.parked;stash()
    }
 })
}
function abc(set,after=null,a=references(d.garage,d.profile,set),g=d.garage){
 if(!Object.keys(parts).some(s=>keys(s).some(k=>!textKey(k)&&known(set[s][k]))))
   return '<p>Relève les valeurs du vélo avant de comparer.</p>'
 const abbr={lsr:'Rebond BV',hsr:'Rebond HV',lsc:'Compression BV',hsc:'Compression HV'}
 const table=Object.keys(parts).map(s=>{
 const lines=keys(s).filter(k=>!textKey(k)&&k!=='width'&& (a[s]?.[k]!=null||known(set[s][k])||known(after?.[s]?.[k])||k==='pressure'||k==='bar')).map(k=>{
 const val=a[s]?.[k],before=set[s][k],proposed=after?.[s]?.[k]
 const ref=Array.isArray(val)?val.join('–')+' %':unit(k,val)
 const delta=known(val)&&known(before)?+(before-val).toFixed(2):null
 return `<tr class="${after&&unit(k,before)!==unit(k,proposed)?'changed':''}"><th>${abbr[k]||fieldName(s,k)}</th><td>${esc(ref)}</td><td>${esc(unit(k,before))}${delta!==null?`<small>${delta===0?'= A':(delta>0?'+':'')+String(delta).replace('.',',')+' vs A'}</small>`:''}</td>${after?`<td>${esc(unit(k,proposed))}</td>`:''}</tr>`
 }).join('')
 const stroke=s==='front'?g.forkTravel:g.shockTravel
 const range=a[s]?.sag
 const sag=range&&+stroke>0?' · SAG '+range.map(v=>Number((v*stroke/100).toFixed(1)).toLocaleString('fr-FR')).join('–')+' mm':''
 return `<tr><th class="sub" colspan="${after?4:3}">${parts[s]} · ${esc(set[s].model||'à renseigner')}${esc(sag)}${a[s]?.source?' · '+esc(a[s].source):''}</th></tr>${lines}`
 }).join('')
 return `<div class="abc"><h3>Comparatif des réglages</h3>
 <div class="abcKey"><b>A</b><span>Référence · pression du Float X estimée</span>
 <b>B</b><span>Réglage actuel au départ de l’essai</span>
 <b>C</b><span>Essai personnalisé</span></div>
 <table><thead><tr><th>Réglage</th><th>A</th><th>B</th>${after?'<th>C</th>':''}</tr></thead><tbody>${table}</tbody></table>
 <p class="fine">A est un repère à vérifier sur ton vélo. Un tiret indique une valeur inconnue. ${after?'En cuivre, le réglage modifié et, en cas de changement de pression, le SAG à remesurer.':''}</p>
 ${!a.front.pressure?'<p class="fine">Pour la 38, renseigne le modèle, la variante et l’année 2025 dans Mon garage, puis le poids équipé.</p>':''}
 ${!a.rear.sag&&set.rear.model==='FOX Float X Factory'?'<p class="fine">Confirme le millésime de ton Float X dans Mon garage. La référence disponible concerne le modèle 2025.</p>':''}
 ${a.rear.pressure?'<p class="fine">Float X · poids équipé converti en livres comme approximation initiale en psi. Affine au SAG, levier ouvert.</p>':''}
 <p class="fine">Pneus · recommandations saisies dans Mon garage. Vérifie la source et les limites du montage.</p>
 ${foxLink()} · ${foxLink('rear')}</div>`
}
function explanation(a){
 const projected=projection(w.current,id,a,w.origin)
 const effects=impact(w.points,w.current,projected)
 const history=lastMatchingRide(d,t,w.context,a)
 const sum=+effects.reduce((n,x)=>n+x.value,0).toFixed(2)
 return `${history?`<section class="tip"><b>Dernier essai identique · ${esc(history.outcome)}</b><p>${esc(history.context.place)} · ${esc(frDate(history.context.date))} · même réglage, même sol et même discipline. ${history.outcome==='Moins bien'?'Tu avais jugé ce changement moins bon. Privilégie un relevé de B pour éviter de répéter cet essai.':''}</p>${history.outcome==='Moins bien'?btn('case:12','Garder B sans modification','soft'):''}</section>`:''}<div class="impact"><h4>Effet estimé sur tes priorités</h4>
 ${effects.map(x=>`<div><span>${x.name} · ${x.points} pts</span><strong>${x.diff>0?'+':''}${x.diff}/10</strong></div>`).join('')}
 <p>${sum>0?'+':''}${sum.toLocaleString('fr-FR')}/10 au total pondéré. ${sum<0?'Ce compromis va à l’encontre de tes priorités. Tu peux conserver B.':'À vérifier sur le même passage.'}</p>
 <small>Chaque variation de note est multipliée par tes points sur cet axe, puis divisée par 100. Les points orientent les choix et ne déterminent pas le nombre de clics.</small></div>`
}

function providers(){
 return `<p>Bêta restreinte sur invitation. Utilise uniquement des données fictives. La synchronisation est facultative.</p>
 <div class="auth-actions">
  ${btn('google','<img class="google-brand" src="https://developers.google.com/static/identity/images/g-logo.png?hl=fr" width="18" height="18" alt="" referrerpolicy="no-referrer"><span>Continuer avec Google</span>','google-auth')}
  ${btn('local','Découvrir sans compte','soft auth-local')}
 </div>
 ${btn('about:privacy','Confidentialité et suppression','link about-link')}`
}
function preferences(){
 const account=owner?btn('logout','Déconnexion')+btn('about:privacy','Confidentialité et suppression','link about-link'):beta?providers():''
 modal('Paramètres',`<section class="preferences">
 ${btn('appearance','Apparence et thèmes','soft','next')}
 ${page==='guide'?'':btn('profile','Profil du pilote','soft','user')}
 <h3>Compte utilisateur</h3>
 <p>${owner?'Compte Google connecté · recette en cours':esc(notice||'Ton carnet reste sur cet appareil. Avant de te connecter, exporte-le dans Sauvegarde pour le transférer ensuite.')}</p>
 ${account}
 
 <h3>Synchronisation privée</h3>
 <p data-sync-status role="status">${esc(sync.status)}</p>
 ${owner?btn('sync',sync.enabled?'Synchroniser maintenant':'Activer la synchronisation','primary sync-action','',sync.busy?'disabled':'')+btn('restore-cloud','Ouvrir mon carnet distant','soft','downfile',sync.conflict?'':'hidden')+btn('sync-archive','Exporter l’archive locale','link','',sync.hasArchive?'':'hidden'):''}
 ${btn('backup','Sauvegarde et restauration','soft','downfile')}
 ${btn('about','À propos · Gravity 0.17.0-rc.2 · Build 1711','link about-link','book')}</section>`)
 sync.paint()
}

// Documentation locale intégrée : aucune navigation externe ni mutation du carnet.
function about(privacy=false){
 const guide=`<ol><li>Renseigne ton profil et vérifie le montage de chaque vélo dans Garage.</li><li>Dans Réglages, A présente les repères et estimations, B les réglages enregistrés et C les essais à préparer. Confirme seulement les réglages réellement appliqués ; remesure le SAG après changement de pression.</li><li>Prépare une sortie à partir de B, relève ton ressenti, puis consulte le bilan et l’historique.</li><li>Dans Apparence et thèmes, personnalise la palette et les détails visuels.</li></ol>`
 const data=`<p>Le carnet est local par défaut. La synchronisation privée est facultative, après connexion Google et activation explicite, pour les comptes approuvés uniquement. Utilise des données fictives.</p><p>Le carnet, le thème et les brouillons C par vélo peuvent être synchronisés ; une sortie non enregistrée reste locale. L’export JSON standard ne contient pas toutes les préférences et brouillons locaux. Conserve tes sauvegardes et archives ; ne vide pas les données du site.</p>`
 const policy=`<p>Google transmet à Supabase Auth l’identifiant du compte, l’adresse e-mail et les informations de base du profil (openid, email, profile) ; aucun accès à Gmail ou Drive.</p><p>La session est conservée sur cet appareil. Après activation, ton carnet privé est associé à ton compte. Les comptes et carnets de test peuvent être supprimés sur demande auprès du propriétaire du projet.</p><p>Le référentiel peut contacter Supabase ; la météo et la recherche de lieux peuvent contacter Open-Meteo avec le lieu ou les coordonnées nécessaires. Ne saisis pas d’adresse personnelle. L’effacement des données du site peut aussi effacer les autres versions hébergées sur la même origine.</p>`
 modal(privacy?'Confidentialité et suppression':'À propos',`<section class="about-content" aria-label="Documentation Gravity">
 <div class="about-version"><small>GRAVITY ALPINE · 0.17.0-rc.2</small><strong>Build 1711</strong><span>Bêta restreinte · sur invitation</span></div>
 ${privacy?data+policy:`<details open><summary>Guide d’utilisation</summary>${guide}</details>
 <details><summary>Fonctionnalités disponibles et sauvegarde</summary>${data}<p>Garage, profil, références et réglages A/B/C, sorties, historique et thèmes. Les références restent indicatives et dépendent du montage.</p></details>
 <details><summary>Historique des versions</summary><p>1707 : synchronisation facultative. 1708–1709 : statut et contrôle de révision. 1710 : annulation de la restauration et recette propriétaire. 1711 : documentation intégrée et messages de connexion clarifiés.</p><p>61 contrôles automatisés sur fixtures et 13 contrôles déclarés OK par le propriétaire sur 1710 ; la recette multiutilisateur reste à effectuer après autorisation.</p></details>
 <details><summary>Confidentialité et données</summary>${policy}</details>`}
 </section><div class="about-return">${btn('close','Retour à Gravity','primary','back')}</div>`)
 dialog.querySelector('.about-return button')?.focus()
}
function backup(){
 modal('Sauvegarde',`<p>Exporte une copie indépendante avant de changer d’appareil ou de supprimer l’app, même si la synchronisation est activée. L’import remplace le carnet après confirmation.</p>
 ${btn('export','Exporter en JSON','primary','downfile')}
 <label>Importer une sauvegarde Gravity 0.5 à 0.15<input id="import" type="file" accept=".json,application/json"></label>
 ${installed?'':btn('install-guide','Installer sur iPhone','link')}
 <details ${beta?'hidden':''}><summary>Anciennes données</summary><p>Une copie brute 0.4 peut être conservée si elle se trouve dans ce navigateur. La variante C de la 0.5 reste dans l’archive originale.</p>${btn('legacy','Archiver les données 0.4')}</details>`)
}
function download(){
 const url=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='gravity-'+new Date().toISOString().slice(0,10)+'-'+d.rev+'.json'
 a.click();setTimeout(()=>URL.revokeObjectURL(url),20000)
}

import {axes,hints,presets,neutral,allocate,forecast,relevance,manual,textKey,models,six,budget} from './engine.js?build=1711'
import {radar} from './radar.js?build=1711'
const types=Object.keys(presets),weather=['Soleil','Nuageux','Pluie','Brouillard','Neige','Orage'],ground=['Sec','Humide','Boueux','Gelé','Meuble']
const dateNow=()=>{const x=new Date();return new Date(+x-x.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const frDate=x=>x?.split('-').reverse().join('/')
const row=(x,y)=>`<div class="row spread">${x}${y}</div>`
const opt=(values,selected,key,icons=[])=>`<div class="chips">${values.map((x,i)=>btn('pick:'+key+':'+i,esc(x),selected===x?'picked':'chip',icons[i],'aria-pressed="'+(x===selected)+'"')).join('')}</div>`
let w,stage=0,partner=-1,view=0,mode='guide',actual=null,spot='',surface='',kind='all',targetInput
const storeKey=(beta?'gravity-beta-1702-demo-form':'gravity08-form')+suffix
const sync=journal(()=>d,storeKey)
const drafts=()=>localStorage
function init(){
 const last=d.rides.find(r=>r.context)
 const type=({['DH / Gravity']:'DH'}[d.profile.practice]||d.profile.practice)||last?.context.type
 const discipline=types.includes(type)?type:'Enduro'
 const previous=d.rides.find(r=>r.to===d.versions.length&&(r.keep||r.id===12)&&r.actual&&!changes(r.after,d.B).length)
 w={context:{place:'',altitude:'',date:dateNow(),time:'',type:discipline,weather:'',ground:'',temp:''},
    points:copy(d.setups?.[discipline]?.points||priorities(discipline,d.profile)),current:copy(previous?.actual||neutral()),rated:!!previous,
    set:copy(d.B),feelings:{},s:'front',k:'lsr',next:null}
 stage=0;t=null;id=null;mode='guide';partner=-1;side='front';clearBilan()
 try{drafts().removeItem(storeKey)}catch{}
}
function clearBilan(){actual=null;outcome='';selected=[];memo=''}
function stash(){
 try{drafts().setItem(storeKey,JSON.stringify({flow:14,bikeId:d.bikeId||1,w,stage,t,id,mode,rev:d.rev,actual,outcome,selected,memo}))}catch{}
}
function recover(){
 let x
 try{x=JSON.parse(drafts().getItem(storeKey))}catch{}
 init()
 if(x?.rev===d.rev&&x.bikeId===(d.bikeId||1)&&x.w?.set?.tf&&budget(x.w.points)&&six(x.w.current,10)){
   ;({w,stage,t,id,mode,actual,outcome,selected,memo}=x)
   if(x.flow!==14&&!d.pending){
     w.set=copy(d.B)

     if(stage>=2){stage=t===null?1:2;id=null}
   }
   w.feelings??={}
   stash()
 }
}
function refresh(top=false){stash();render();if(top)window.scrollTo(0,0)}
let followUp=null
function move(dest){
 if(page==='guide'&&dest!=='guide'&&!d.rev&&!d.versions.length&&!d.rides.length&&!tmp)return
 followUp=null
 dialog.close()
 if(dest==='home'){stage=0;t=null;id=null;dest='ride'}
 dirty=false;piece=null;page=dest;if(dest==='settings'){editor=savedDraft();side='front';config=hasReading(d.B)?'B':'C'}refresh(true)}
function navigate(dest){
 if(stage>=2&&!d.pending&&['settings','bike','rider','home'].includes(dest))return modal('Sortie en cours',`<p>Termine ta sortie ou reviens au départ avant de modifier le vélo.</p>${btn('go:ride','Reprendre','primary')}`)
 if(dirty)return modal('Enregistrer les modifications ?',`<p>Tu as modifié le formulaire.</p><button class="primary" type="submit" form="${page==='rider'?'rider':'garage'}">Enregistrer</button>${btn('leave:'+dest,'Quitter sans enregistrer','soft')}`)
 if(page==='settings'&&!d.pending){if(!checkInputs())return;rememberDraft()}
 move(dest)
}
function home(){
 if(d.pending)return live()
 return [hardware,start,feedback,recap][stage]()
}
const next=(name,n)=>`<div class="actions">${n>1?btn('stage:'+(n-2),'Retour','plain back','back'):''}${btn('stage:'+n,name,'primary','check')}</div>`
function info(c){
 return `<div class="summary"><b>${esc(c.type)} · ${esc(frDate(c.date))}</b>
 <span>${icon('pin')}${esc(c.place||'Lieu non renseigné')}${known(c.altitude)?' · '+esc(c.altitude)+' m':''}</span>
 ${c.time?`<span>${esc(c.time)} · heure locale${c.geo?' · '+esc(c.geo.label.split(' · ').slice(1).join(' · ')):''}</span>`:''}
 ${c.forecast?`<small>${esc(c.forecast.source)} Open-Meteo</small>`:''}
 <span>${icon('cloud')}${esc(c.weather||'Météo inconnue')} · ${esc(c.ground||'Sol non précisé')}${known(c.temp)?' · '+esc(c.temp)+' °C':''}</span></div>`
}
function terrainCards(){
 return `<h2>Sur quel terrain roules-tu ?</h2>

 <div class="tiles">${terrains.map((x,i)=>btn('terrain:'+i,`<img src="./t${i}.webp" alt=""><b>${x}</b>`,'tile')).join('')}</div>`
}
function terrainHome(){
 return `<section class="panel journey lean">${progress(1)}${terrainCards()}${btn('stage:0','Retour au vélo','plain back','back')}</section>`
}
function sky(c){
 if(c.forecast)return `<div class="skyResult"><div><b>${esc(c.weather)} · ${esc(c.temp)} °C</b><small>Open-Meteo · ${esc(c.forecast.at.slice(-5))} ${known(c.altitude)?' · '+esc(c.altitude)+' m':''}</small></div>${btn('manual-weather','Modifier','link')}</div>`
 return `${c.geo?btn('conditions','Charger la météo','soft','cloud'):''}
 ${opt(weather,c.weather,'weather',['sun','cloud','rain','cloud','cloud','bolt'])}
 <div class="when"><label>Température (°C)<input type="number" min="-70" max="65" step="0.5" data-ctx="temp" value="${esc(c.temp)}"></label>
 <label>Altitude (m)<input type="number" step="1" min="-500" max="9000" data-ctx="altitude" inputmode="numeric" value="${esc(c.altitude)}"></label></div>`
}
document.addEventListener('keydown',e=>{
 if(e.target.id==='place'&&e.key==='Enter'){e.preventDefault();requestWeather('places')}
 if(e.key==='Escape'&&e.target.matches('.infoDot[aria-expanded=true]')){e.preventDefault();e.target.click()}
})
function geoStatus(c){
 return c.geo?esc(c.geo.label.split(' · ').slice(1).join(' · ')):''
}
function resetForecast(c){
 requestId++
 if(c.forecast){c.temp='';c.weather='';delete c.forecast}
}
async function requestWeather(action){
 const c=w.context,token=++requestId,status=$('#geo-status')
 const active=()=>token===requestId&&c===w.context&&page==='ride'&&stage===1&&t!==null&&!!$('#geo-status')
 if(action==='places'&&c.place.trim().length<2)return toast('Saisis une commune ou un code postal dans Lieu.')
 if(action==='conditions'&&(!c.geo||!c.time||!c.date))return toast('Choisis la commune, le jour et l’heure locale.')
 status.textContent='Recherche en cours…'
 try{
   if(action==='places'){
     const list=await locations(c.place)
     if(!active())return
     foundPlaces=list
     $('#geo-status').innerHTML=list.length?list.map((p,i)=>btn('place:'+i,esc(p.label),'soft')).join(''):'Aucun résultat. Essaie une commune proche ou saisis le lieu librement.'
   }else{
     const forecast=await conditions(c.geo,c.date,c.time)
     if(!active())return
     c.forecast=forecast;c.temp=forecast.temp;c.weather=forecast.weather;refresh()
   }
 }catch{if(active())$('#geo-status').textContent='Service indisponible pour cette recherche. Tu peux toujours saisir les conditions manuellement.'}
}
function start(){
 if(t===null)return terrainHome()
 const c=w.context

 return `<section class="panel journey lean">${progress(1)}
 ${row(btn('terrain-home','Changer de terrain','link','back'),btn('restart','Effacer le brouillon','link','undo'))}
 <h2 class="pickedTerrain"><img src="./t${t}.webp" alt="">${terrains[t]} · Ta sortie</h2>
 <div class="practiceGrid">${opt(types,c.type,'type')}</div>
 <div class="meteo forestWeather">
 ${titleHelp('Lieu et météo','La recherche envoie la ville à Open-Meteo. En sélectionnant une commune, tu charges sa météo horaire et son altitude. Aucune localisation GPS. Tu peux modifier les données ou tout saisir hors ligne. <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> · <a href="https://www.geonames.org/" target="_blank" rel="noopener">GeoNames</a>')}
 <div class="town"><input id="place" type="search" aria-label="Ville ou code postal" data-ctx="place" maxlength="100" placeholder="Ville ou code postal" enterkeyhint="search" value="${esc(c.place)}" required>
 ${btn('places','Rechercher','soft','pin')}</div>
 <div id="geo-status" role="status">${geoStatus(c)}</div>
 <div class="when"><label>Date<input type="date" data-ctx="date" value="${esc(c.date)}" max="${dateNow()}" required></label>
 <label>Heure locale<input type="time" data-ctx="time" value="${esc(c.time||'')}"></label></div>
 <div id="sky">${sky(c)}</div></div>
 <h4>État du sol</h4>${opt(ground,c.ground,'ground')}
 ${next('Noter mon ressenti',2)}</section>`
}
// The three views use the same keys, units and links to the existing editor.
function cockpit(set){
 const draft=changes(d.B,set).length>0
 const defaults=draft&&!changes(preload(d),set).length
 const cell=(s,k)=>{
   if(!keys(s).includes(k))return '<span aria-label="Non applicable">·</span>'
   const v=set[s][k]
   const value=known(v)?(fields[k][1]==='clics'?String(+v):unit(k,v)):'—'
   const label=parts[s]+' · '+fieldName(s,k)+' · '+(known(v)?unit(k,v):'À relever')
   return btn('locate:'+s+':'+k,value,'quickValue'+(known(v)?'':' empty'),'','aria-label="'+esc(label)+'"')
 }
 const lines=[['Suspension','pressure'],['SAG','sag'],['Rebond BV','lsr'],['Rebond HV','hsr'],['Compression BV','lsc'],['Compression HV','hsc'],['Pneus','bar']]
 return `<section class="cockpit">
 ${row('<h3>'+icon('tune')+' '+(defaults?'Base à vérifier':draft?'Brouillon':'B · Réglage actuel')+'</h3>',badge(d.versions.length))}
 ${page==='ride'?'':`<b class="bikeName">${esc(d.garage.bike)}</b>`}
 <div class="quickGrid"><small>Pressions et clics</small><b>Avant</b><b>Arrière</b>
 ${lines.map(([label,k])=>`<span>${label}</span>${cell(k==='bar'?'tf':'front',k)}${cell(k==='bar'?'tr':'rear',k)}`).join('')}</div>
 ${row(btn('docs','Repères et limites','link','help'),draft&&page==='ride'?btn('reset-base','Reprendre B','link','undo'):'')}
 </section>`
}
function active(set){
 return `<section class="panel">${row('<h3>'+icon('tune')+' Mon montage</h3>',changes(d.B,set).length?'<span class="badge">Brouillon</span>':badge(d.versions.length))}
 ${Object.keys(parts).map(s=>`<div class="equipt"><span class="glyph">${part(s)}</span><div class="grow"><small>${parts[s]}</small><b>${esc(set[s].model||'À préciser')}</b>${s.startsWith('t')?'':'<small>SAG · '+unit('sag',set[s].sag)+'</small>'}</div><b class="measure">${unit(s.startsWith('t')?'bar':'pressure',set[s][s.startsWith('t')?'bar':'pressure'])}</b></div>`).join('')}</section>`
}
function counter(key,v,lo,hi,u,title){
 const b=dir=>btn('step:'+dir,'','square',dir<0?'minus':'plus','aria-label="'+(dir<0?'Diminuer ':'Augmenter ')+esc(title)+'"')
 const step=u==='bar'||u==='″'?0.01:u==='clics'||u==='cales'?1:0.1
 return `<div class="counter">${b(-1)}<label><input type="number" inputmode="${step===1?'numeric':'decimal'}" aria-label="${esc(title)}" data-key="${key}" min="${lo}" max="${hi}" step="${step}" placeholder="—" value="${known(v)?+v:''}"><small>${u}</small></label>${b(1)}</div>`
}
const labels={front:'FOX 38 Factory GRIP X2',rear:'FOX Float X Factory',tf:'Modèle du pneu avant',tr:'Modèle du pneu arrière'}
function equipment(set,s){
 const compact=page==='settings'&&!s.startsWith('t')
 const v=set[s]
 const ref=tech(d.garage[s==='front'?'forkRef':'shockRef'])
 const field=k=>{
  if(!s.startsWith('t')&&ref&&!(ref.guide&&["lsr","lsc","hsc"].includes(k))&&['hsr','hsc','lsr','lsc','lever'].includes(k)&&!ref.facts[k]&&!known(v[k])&&!v[k])return ''

  if(k==='lever'||k==='mounting')return select('set-'+s+'-'+k,fields[k][0],v[k]||'',[['','Non précisé'],...(k==='lever'?['Ouvert','Ferme']:['Tubeless','Tubeless + insert','Chambre à air']).map(x=>[x,x])])
  if(k==='model'&&compact)return ''
  if(k==='model'&&page==='settings')return row('<b>'+esc(v.model||'Modèle inconnu · saisie libre')+'</b>',btn('go:bike','Mon garage','link'))
  if(k==='casing'&&page==='settings')return ['casing','compound'].map(key=>`<label>${key==='casing'?'Carcasse':'Gomme'}<input maxlength="58" data-tyre="${s}" data-piece="${key}" value="${esc(tyreFields(v.casing)[key])}"></label>`).join('')
  if(textKey(k))return `<label>${fields[k][0]} · ${parts[s].toLowerCase()}<input maxlength="120" data-field="${s}-${k}" placeholder="${k==='model'?labels[s]:'Carcasse et gomme'}" value="${esc(v[k])}"></label>`
  const [lo,hi]=equipmentBounds(d.garage,set,s,k)
  return `<div class="setting"><div><b>${fieldName(s,k)}</b> ${btn('help:'+k+':'+s,'','mini','help','aria-label="Aide '+fieldName(s,k)+'"')}<small>${fields[k][1]==='clics'?k.toUpperCase()+' · '+(clickMax(d.garage,set,s,k)?'0–'+hi+' clics':'butée à vérifier'):k==='bar'?'À froid':k==='sag'?'Équipé':k==='pressure'?'À la pompe':''}</small></div>
  ${counter(s+'-'+k,v[k],lo,hi,fields[k][1],parts[s]+' '+fieldName(s,k))}</div>`
 }
 return `<details class="component" name="equipment" data-component="${s}" ${page==='settings'&&s===side?'open':''}>${page==='settings'?`<summary aria-label="Détails · ${parts[s]}"><span>${s.startsWith('t')?parts[s]:'Réglages détaillés'}</span>${icon('down')}</summary>`:`<summary><span>${part(s)}${parts[s]}</span><b data-summary="${s}">${unit(s.startsWith('t')?'bar':'pressure',v[s.startsWith('t')?'bar':'pressure'])}</b>${icon('down')}</summary>`}
 ${keys(s).map(field).join('')}${compact?btn('go:bike','Mon garage','link'):''}</details>`
}
function sagHint(set,s){
 const range=sagRange(d.garage,set,s)
 if(!range)return 'Consulte la notice du modèle pour la cible.'
 const mm=+(s==='front'?d.garage.forkTravel:d.garage.shockTravel)
 const v=set[s].sag
 const mark=!known(v)?'À mesurer':v<range[0]?'Trop faible':v>range[1]?'Trop élevé':'Dans la plage'
 return `<b>${mark}</b> · FOX ${range.join('–')} %${mm>0?' · '+range.map(x=>+(mm*x/100).toFixed(1)).join('–').replaceAll('.',',')+' mm':''}`
}
function readings(set,s){
 return `<div class="readings"><h3>${part(s)}${parts[s]}</h3>
 ${['pressure','sag'].map(k=>`<div class="setting"><b>${fields[k][0]}</b>${counter(s+'-'+k,set[s][k],...equipmentBounds(d.garage,set,s,k),fields[k][1],parts[s]+' '+fields[k][0])}</div>`).join('')}
 <small id="hint-${s}">${sagHint(set,s)}</small></div>`
}
function essentials(set){
 return `<p>Mesure le SAG équipé, en position de roulage, suspensions ouvertes. Laisse vide toute valeur inconnue.</p>
 <div class="essentials">${readings(set,'front')}${readings(set,'rear')}</div>
 <details><summary>Comment mesurer le SAG ?</summary><p>Le SAG est l’enfoncement sous ton poids. Place le joint contre le corps, prends ta position avec une aide et descends sans rebondir. Divise la distance parcourue par le débattement de la fourche ou la course de la tige arrière, puis multiplie par 100. À l’arrière, n’utilise jamais le débattement à la roue.</p></details>`
}
function documentation(set){
 const g=d.garage,a=references(g,d.profile,set),base=preload({...d,B:models(blank(),g)})
 return `<p>${esc(d.profile.weight||'—')} kg équipé · Valide le SAG par mesure sur le vélo.</p>
 ${['front','rear'].map(s=>{
 const ref=a[s],range=sagRange(g,set,s)
 if(ref.guide)return `<h3>${parts[s]}</h3><p>${esc(set[s].model)} · ${esc(ref.guide.label)} · ${esc(ref.guide.note)}</p>${sheetData(g.forkRef)}`
 if(!range)return `<h3>${parts[s]}</h3><p>Modèle ou année sans fiche compatible. Consulte la notice de ton montage.</p>`
 const [lo,hi]=equipmentBounds(g,set,s,'pressure')
 return `<h3>${part(s)} ${parts[s]}</h3><p>${esc(set[s].model)} · 2025</p>
 <b>${known(ref.pressure)?unit('pressure',ref.pressure)+(s==='rear'?' · estimation au poids':''):'Pression à déterminer'} · SAG ${range.join('–')} %</b>
 <p>Minimum ${+g[s+'Min']?unit('pressure',lo):'non publié'} · Maximum ${unit('pressure',hi)}</p>
 ${s==='front'&&!ref.pressure?'<p>Vérifie la variante FLOAT ou FLOAT E-Bike+ dans le garage et le poids équipé.</p>':''}
 <div class="limits"><b>Molette</b><b>Clics</b><b>Milieu</b><b>FOX</b>
 ${Object.keys(nominal[s]).map(k=>{
 const max=clickMax(g,set,s,k)
 return `<span>${s==='rear'?(k==='lsr'?'Rebond':'Comp. BV'):k.toUpperCase()}</span><span>${max?"0–"+max:"—"}</span><strong>${max?Math.round(max/2):"—"}</strong><span>${ref[k]??'—'}</span>`
 }).join('')}</div>
 ${foxLink(s)} · <a target="_blank" rel="noopener" href="${s==='front'?'https://ridefox.com/pages/fox-38':'https://ridefox.com/pages/fox-float-x'}">Plages indicatives</a>`
 }).join('')}
 <p>0 = fermé sans forcer. LSR / HSR = rebond basse / haute vitesse. LSC / HSC = compression basse / haute vitesse. Le milieu est arrondi au clic supérieur. La colonne FOX donne le repère du fabricant. Les butées réelles peuvent varier, ajuste les plages dans Mon garage.</p>
 <h3>${part('tf')} Pneus à froid</h3>
 ${['tf','tr'].map(s=>`<p>${parts[s]} · <b>${unit('bar',a[s].bar)}</b> · ${esc(a[s].source||'aucune référence')}<br>Min. ${unit('bar',g[s+'Min'])} · Max. ${unit('bar',g[s+'Max'])}</p>`).join('')}
 <small>Les milieux de plage ne sont pas des préconisations. Vérifie le poids, les pneus, les jantes et le montage. Un tiret indique une valeur inconnue.</small>`
}
const positions={front:'fork',rear:'shock',tf:'frontTire',tr:'rearTire'}
const oemURL='https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25'
const identity=b=>[b.brand,b.model,b.edition,b.year].filter(Boolean).join(' · ')
const description=x=>[x.label,x.year,x.casing,x.compound].filter(Boolean).join(' · ')
let adding=false, chosen=null
let onboarding=null
const filters=['brand','model','year','edition']
const selection={}
function bikeFilters(){
 let rows=catalogData.bikes
 let html=''
 for(const [i,key] of filters.entries()){
  const values=[...new Set(rows.map(b=>String(b[key]||'Non documenté')))]
  if(!values.includes(selection[key]))delete selection[key]
  html+=select('filter-'+key,['Marque','Modèle','Année','Déclinaison'][i],selection[key]||'',[['','Tous'],...values.map(v=>[v,esc(v)])])
  if(!selection[key])break
  rows=rows.filter(b=>String(b[key]||'Non documenté')===selection[key])
 }
 return {rows,html}
}
document.addEventListener('change',e=>{
 const k=e.target.name?.replace(/^filter-/,'')
 if(e.target.name!=='filter-'+k||!filters.includes(k))return
 selection[k]=e.target.value
 for(const next of filters.slice(filters.indexOf(k)+1))delete selection[next]
 render()
})
document.addEventListener('submit',e=>{
 if(e.target.id!=='onboarding')return
 e.preventDefault()
 onboarding=Object.fromEntries(new FormData(e.target))
 render()
})
function guide(){
 const settingsButton=beta&&!adding?btn('preferences','Paramètres et compte','link','user'):''
 if(owner&&!adding&&!onboarding)return `<form id="onboarding" class="lean panel guide">${settingsButton}
 <h1>Ton profil pilote</h1>
 <p data-sync-status role="status">${esc(sync.status)}</p>
 ${btn('restore-cloud','Ouvrir mon carnet distant','soft','downfile',sync.conflict?'':'hidden')}
 <label>Prénom ou pseudo<input name="name" maxlength="60" autocomplete="given-name"></label>
 <label>Poids équipé (kg)<input name="weight" type="number" step="0.1" min="1" max="250" required></label>
 ${select('level','Niveau','',['Débutant','Intermédiaire','Confirmé','Expert'].map(x=>[x,x]))}
 ${select('practice','Pratique','Enduro',types.map(x=>[x,x]))}
 <button class="primary">Choisir mon vélo</button></form>`
 const {rows,html}=bikeFilters()
 const b=chosen
 if(!b)return `<section class="lean panel guide">${settingsButton}<h1>Quel est ton vélo ?</h1><details ${selection.brand?"open":""}><summary>Filtrer les modèles</summary>${html}</details>
 ${rows.map(x=>btn('model:'+x.id,`<span><b>${esc(x.brand+' '+x.model)}</b><small>${esc([x.edition,x.year].filter(Boolean).join(' · '))}</small><small class="originHint">${x.id==='vala-xx'?'Montage d’origine disponible':'Montage à compléter'}</small></span>${icon('next')}`,'soft modelChoice')).join('')}
 ${btn('model:custom','Autre vélo','link','plus')}${adding?btn('go:bike','Annuler','link'):btn('backup','Importer mon carnet','link')}</section>`
 const stock=b.id==='vala-xx'
 return `<form id="build" class="lean panel guide">${btn('models','Changer de modèle','link','back')}
 <small>2 / 3 · Montage et profil</small><h1>${stock?'Montage d’origine':'Mon montage'}</h1>
 <label>Nom du vélo<input required maxlength="80" name="bike" value="${esc(identity(b))}"></label>
 ${stock?`<p>Vérifie les pièces et change uniquement celles que tu as remplacées. <a href="${oemURL}" target="_blank" rel="noopener">Fiche Santa Cruz</a></p>`:'<p>Montage d’origine non documenté. Choisis les pièces que tu connais.</p>'}
 ${Object.entries({...positions,motor:'motor'}).map(([s,k])=>{
 const list=catalogData.parts.filter(x=>x.kind===slots[k])
 return `<div class="buildPart">${select(k,parts[s]||'Moteur',b.build[k]||'',[['','À identifier'],...list.map(x=>[x.id,[x.model,x.casing||x.edition].filter(Boolean).join(' · ')]),['custom','Autre pièce…']])}
 <small data-spec="${k}"></small><input hidden name="${k}Custom" maxlength="100" placeholder="Marque et modèle" aria-label="Autre pièce · ${parts[s]||'Moteur'}">
 ${s==='front'?select('spring','Ressort de la 38', '',[['','Je ne sais pas encore'],['FLOAT','FLOAT'],['FLOAT E-Bike+','FLOAT E-Bike+']]):''}</div>`
 }).join('')}
 <div ${onboarding&&!adding?"hidden":""}><label>Poids équipé (kg)<input name="kg" type="number" inputmode="decimal" step="0.1" min="1" max="250" required value="${adding?esc(d.profile.weight):esc(onboarding?.weight||'')}" placeholder="Avec protections et sac"></label>
 ${select('practice','Pratique',d.profile.practice,types.map(x=>[x,x]))}</div>
 ${adding?'<small>Le profil est partagé entre tes vélos.</small>':''}
 <button class="primary">Confirmer et voir les réglages</button></form>`
}
function updateBuild(form){
 for(const k of Object.keys(slots)){
  const value=form.elements[k].value,x=catalogData.parts.find(p=>p.id===value)
  const custom=form.elements[k+'Custom']
  custom.hidden=value!=='custom';custom.required=!custom.hidden
  form.querySelector('[data-spec="'+k+'"]').textContent=x?[(chosen.build[k]===value?'Origine':'Sélection'),description(x),chosen.build[k]===value?(fact(value,'travel')?[fact(value,'length'),fact(value,'travel')].filter(Boolean).join(' × ')+' mm':''):''].filter(Boolean).join(' · '):''
 }
 form.elements.spring.parentElement.hidden=form.elements.fork.value!=='f38'
}
document.addEventListener('change',e=>{if(e.target.form?.id==='build')updateBuild(e.target.form)})
document.addEventListener('submit',async e=>{
 if(e.target.id!=='build')return
 e.preventDefault()
 const data=new FormData(e.target),b=chosen
 await commit(f=>{
  const bike=data.get('bike').trim()
  if(!bike)throw Error('Indique le nom du vélo.')
  if(adding){
   f.parked=copy({w,stage,t,id,auto:!changes(w.set,d.B).length})
   switchBike(f,0,bike)
  }else if(f.rev||f.versions.length||f.rides.length)throw Error('Utilise Mes vélos pour ajouter un vélo.')
  const g=f.garage={bike,catalogId:b.id,brand:b.brand,bikeModel:b.model,bikeYear:b.year,bikeVersion:b.edition,originalBuild:copy(b.build),source:b.id==='vala-xx'?oemURL:''}
  if(onboarding&&!adding)Object.assign(f.profile,onboarding)
  else{f.profile.weight=data.get('kg');f.profile.practice=data.get('practice')}
  f.B=blank()
  for(const [s,k] of Object.entries({...positions,motor:'motor'})){
   const ref=data.get(k),x=catalogData.parts.find(p=>p.id===ref&&p.kind===slots[k])
   g[k]=x?.label||(ref==='custom'?data.get(k+'Custom').trim():'')
   if(ref==='custom'&&!g[k])throw Error('Précise le nom de la pièce.')
   if(x){
    g[k+'Ref']=ref
    for(const a of ['year','model','brand','edition','compound','casing'])if(x[a])g[k+a[0].toUpperCase()+a.slice(1)]=String(x[a])
    if(ref==='f38')g.variant=data.get('spring')
    if((b.build[k]===ref||tech(ref)?.guide)&&s==="front")g.forkTravel=fact(ref,'travel')
    if(b.build[k]===ref&&s==='rear')g.shockTravel=fact(ref,'travel')
    if(x.casing)f.B[s].casing=[x.casing,x.compound].filter(Boolean).join(' · ')
   }
   if(s!=='motor'&&g[k])f.B[s].model=g[k]
  }
 },'',()=>{init();move('settings')})
})
const hasReading=set=>Object.keys(parts).some(s=>keys(s).some(k=>!textKey(k)&&k!=='width'&&known(set[s][k])))
function values(set){
 return Object.keys(parts).map(s=>{
 const lines=keys(s).filter(k=>k!=='model'&&(known(set[s][k])||Array.isArray(set[s][k])||textKey(k)&&set[s][k]))
 if(!lines.length)return ''
 return `<h4 class="partTitle">${parts[s]}${set[s].model?'<small>'+esc(set[s].model)+'</small>':''}</h4>`+lines.map(k=>row(esc(k==='sag'&&Array.isArray(set[s][k])?'SAG cible':fieldName(s,k)),'<b>'+esc(Array.isArray(set[s][k])?set[s][k].join('–')+' %':unit(k,set[s][k]))+'</b>')).join('')
 }).join('')
}
let config='C'
function cards(set,mode){
 const g=d.garage,ref=mode==='A'
 function metric(s,k,label){
  const v=set[s][k]
  const target=Array.isArray(v)
  const value=k==="pressure"&&set[s].guide?set[s].guide.label:target?v.join('–')+' %':unit(k,v)
  const changed=mode==='C'&&value!==unit(k,d.B[s][k])
  return `<div class="${changed?'delta':''}"><small>${label}</small><strong>${esc(value.replace(/ (psi|%|bar)$/, ''))}</strong>${/ (psi|%|bar)$/.test(value)?'<small class="measureUnit">'+value.split(' ').pop()+'</small>':''}${changed?'<small>B · '+esc(unit(k,d.B[s][k]))+'</small>':''}</div>`
 }
 return ['front','rear'].map(s=>{
 const fork=s==='front',v=set[s]
 const clicks=(label,k)=>{
   const pair=fork&&!(tech(g.forkRef)?.guide&&k==="lsr")?[k,k.replace('l','h')]:[k]
   const diff=mode==='C'&&pair.some(key=>unit(key,v[key])!==unit(key,d.B[s][key]))
   return `<div class="${diff?'delta':''}"><small>${label} ${pair.length===2?'BV / HV':k==='lsc'?'BV':'&nbsp;'}</small><strong>${pair.map(key=>known(v[key])?esc(v[key]):'—').join(' / ')}</strong><small class="measureUnit">clics</small></div>`
 }
 const pic=fork?'fork':'shock'
 return `<section class="alpineCard"><div class="identity">${g[pic+'Ref']===(fork?'f38':'fx')?'<img alt="" src="./assets/'+pic+'.svg">':part(s)}<div><h3>${parts[s]}</h3><small>${esc(d.B[s].model||'Montage libre')}</small></div></div>
 <div class="metrics quad">${metric(s,'pressure','Pression')}${metric(s,'sag',ref?'SAG cible':'SAG mesuré')}${clicks('Rebond','lsr')}${clicks('Compression','lsc')}</div>
 ${ref?`<small class="origin">${[
   v.guide?"SRAM · "+esc(v.guide.note):"",
   known(v.pressure)?(fork?'Pression · préconisation FOX':'Pression · estimation au poids'):'Pression · indisponible',
   Array.isArray(v.sag)?'SAG · cible constructeur':'',
   known(v.lsr)&&!v.mid.includes('lsr')?(fork?'Clics · préconisation FOX':'Rebond · repère FOX à '+unit('pressure',v.pressure)):'',
   ...v.mid.map(k=>fieldName(s,k)+' · mi-course calculée')
 ].filter(Boolean).join(' &nbsp; / &nbsp; ')}</small>`:''}
 ${!ref&&(known(v.spacers)||v.lever)?'<div class="metrics knobs">'+metric(s,'spacers','Progressivité')+(v.lever?metric(s,'lever','Levier'):'')+'</div>':''}
 ${mode==='C'?equipment(set,s):''}</section>`
 }).join('')+`<section class="alpineCard"><h3>${part('tf')}Pneus</h3><div class="metrics">${metric('tf','bar','Avant')}${metric('tr','bar','Arrière')}</div>
 ${['tf','tr'].map(s=>{
 const t=set[s],f=tyreFields(t.casing)
 return mode==='C'?equipment(set,s):`<div class="tyreSpec"><b>${parts[s]}</b><small>${esc(d.B[s].model)}</small>${ref?'<small>'+esc(t.source||'Pression de référence non renseignée')+'</small>':[['Carcasse',f.casing],['Gomme',f.compound],['Section',known(t.width)?unit('width',t.width):''],['Montage',t.mounting]].filter(([,v])=>v).map(([k,v])=>row(k,'<b>'+esc(v)+'</b>')).join('')}</div>`
 }).join('')}</section>`
}
function settings(){
 if(d.pending)return `<section class="panel">${btn('go:ride','Reprendre l’essai','primary')}</section>`
 const g=d.garage,a=setupReference(d.B),edit=config==='C',suggest=edit?setupReference(editor,true):a
 const selectVariant=!g.variant&&baseline({...g,variant:'FLOAT'},d.profile)
 return `<div class="lean"><div class="head"><div><h1>${config==='B'?'Réglages réels':config==='A'?'Références':'Mon essai'}</h1><small>${esc(d.garage.bike.replaceAll(' · ',' '))}<br>${esc(d.profile.weight)} kg · ${esc(d.profile.practice)}</small></div></div>
 <div class="segments">${['A · Référence','B · Mon vélo','C · Essai'].map(t=>btn('config:'+t[0],t,'choice','',`aria-pressed="${config===t[0]}"`)).join('')}</div>
 <div class="toolbar"><div class="base">${hint('Sources',esc(provenance())+'. Les pressions initiales du FLOAT X sont estimées en convertissant le poids équipé en livres. Un écart à la cible ne constitue pas un diagnostic. Sans repère initial, la mi-course est arrondie au clic supérieur. Compter en ouvrant depuis fermé. '+foxLink()+' '+foxLink('rear'))}</div>
 ${compareAccess()}</div>
 ${selectVariant?btn('variant','Identifier le ressort FOX 38','soft','fork'):''}
 ${edit&&['front','rear','tf','tr'].some(s=>['pressure','lsr','hsr','lsc','hsc','bar'].some(k=>known(suggest[s][k])&&!known(editor[s][k])))?btn('aider','Préremplir les champs libres','soft','down'):''}
 ${edit&&staleDraft()?'<details class="panel"><summary>Ancien essai à vérifier</summary>'+values(staleDraft())+'</details>':''}
 ${edit?'<div class="manualPanel">':''}
 ${cards(config==='A'?a:edit?editor:d.B,config)}
 ${edit?`<div class="savebar">${btn('save-edit','Vérifier sur le vélo','primary','check')}${btn('cancel-draft','Reprendre B','link')}</div></div>`:btn('config:C',hasReading(d.B)?'Préparer un essai':'Saisir mes relevés','primary','tune')}
 ${hasReading(d.B)?btn('go:ride','Retour à la sortie','soft','trail'):''}</div>`
}
function hardware(){
 const g=d.garage
 const ready=hasReading(d.B)
 return `<div class="lean"><section class="journey alpineHome">
 <img class="ridge" src="./${scenes[d.profile.practice]||scenes.Enduro}" alt="VTT en montagne">
 <section class="alpineCard myBike"><small>MON VÉLO</small><h1>${esc(g.bike=== [g.brand,g.bikeModel,g.bikeVersion,g.bikeYear].join(' · ')?[g.brand,g.bikeModel].join(' '):g.bike)}</h1>
 <div>${esc([g.bikeVersion,g.bikeYear].filter(Boolean).join(' · '))}</div>
 <div class="riderLine">${icon('user')}${esc([d.profile.weight&&d.profile.weight+' kg',d.profile.practice].filter(Boolean).join(' · '))}</div></section>
 <div class="duo">${['front','rear'].map(s=>`<section class="alpineCard">${part(s)}<div><small>${parts[s]}</small><b>${known(d.B[s].pressure)?esc(d.B[s].pressure):'—'}</b> psi<small>${esc(d.B[s].model?.replace(' Factory','')||'À identifier')}</small></div></section>`).join('')}</div>
 ${ready?btn('stage:1','Préparer ma sortie '+icon('next'),'primary','trail'):btn('go:settings','Saisir mes relevés','primary','tune')}
 <details class="departure"><summary>Mon vélo au départ</summary>${progress(0)}${hero()}${values(d.B)}${btn('go:settings','Modifier mes relevés','soft','tune')}</details></section></div>`
}
function recap(){
 return `<section class="lean panel journey">${progress(3)}<h2>Bilan de sortie</h2>${info(w.context)}${feelingRecap(w.feelings)}
 <h3>Points à retenir</h3><div class="chips">${[...axes,'Talonnage'].map((x,i)=>btn('tag:'+i,x,selected.includes(x)?'picked':'chip','','aria-pressed="'+selected.includes(x)+'"')).join('')}</div>
 ${actual?controls('actual',actual,10)+btn('notes','Retirer les notes','link'):btn('notes','Noter les six axes sur 10','soft','radar')}
 <label>Commentaire facultatif<textarea id="memo" maxlength="500">${esc(memo)}</textarea></label>
 ${btn('collect','Enregistrer la sortie','primary','save')}${btn('collect:edit','Enregistrer puis modifier mes réglages','soft','tune')}${btn('stage:2','Retour','link','back')}</section>`
}
function rideCard(r){
 return `<section class="lean panel report">${row(btn('go:log','Historique','link','back'),btn('print','Imprimer','link','book'))}
 <h1>${esc(r.context.place)}</h1><small>${terrains[r.t]}</small>${info(r.context)}
 <h2>Ressenti</h2>${feelingRecap(r.feelings)}
 <p>${esc(r.tags.join(' · '))}</p><p>${esc(r.note)}</p>
 ${r.actual?axes.map((x,i)=>row(x,r.actual[i]+'/10')).join(''):''}
 ${r.followUp?'<h3>Après la sortie</h3>'+summaryTable(r.before,r.followUp.set,true):''}
 <h2>Vélo</h2><p>${esc(r.bike)} · ${esc(r.weight)} kg</p><details open><summary>B · Réglages au départ</summary>${values(r.before)}</details>
 <details><summary>A · Repères à la date de sortie</summary><p>${esc(r.edition)} · ${esc(r.weight)} kg</p>${values(r.A)||'Aucun repère'}</details>
 ${btn('reuse:'+view,'Réutiliser le réglage de départ','soft','undo')}</section>`
}

function controls(group,values,max){
 return `<div class="axes">${axes.map((name,i)=>`<div class="axis"><div><b>${name}</b><small>${hints[i]}</small></div>
 <div class="points">${btn('adjust:'+group+':'+i+':-1','','square','minus','aria-label="Diminuer '+name+'"')}<output data-value="${group}${i}">${values[i]}</output>${btn('adjust:'+group+':'+i+':1','','square','plus','aria-label="Augmenter '+name+'"')}</div>
 <input type="range" min="0" max="${max}" data-axis="${group}" data-n="${i}" aria-label="${name} · ${max===100?'points':'note'}" value="${values[i]}"></div>`).join('')}</div>`
}
function goalLink(){
 if(t===null)return ''
 const examples=symptoms[t].filter(i=>i!==9).sort((a,b)=>relevance(w.points,b)-relevance(w.points,a))
 const i=examples.find(i=>{const [,s,k]=cases[i];return w.set[s].model===labels[s]&&!(s==='rear'&&k==='lsc'&&w.set.rear.lever==='Ferme')})
 if(i===undefined)return 'Choisis un essai libre pour voir les effets possibles sur le radar.'
 const [name,s,k,step]=cases[i]
 const gains=impact(w.points,w.current,forecast(w.current,i))
 const gain=gains.find(x=>x.diff>0&&x.points>0)
 const loss=gains.find(x=>x.diff<0&&x.points>0)
 return `<b>${terrains[t]} · Exemple de compromis</b><p>Si tu ressens « ${name} », le guide examinera le réglage suivant.</p><b>${refName(s,k)} · ${step>0?'+1':'−1'} clic</b><p>${gain?'Gain possible en '+gain.name.toLowerCase()+' ('+gain.points+' pts). ':''}${loss?'À surveiller · '+loss.name+' ('+loss.points+' pts).':''}</p><small>Ce classement évolue avec tes points. Confirme d’abord la sensation sur le terrain.</small>`
}
const focus={
 Enduro:['front','lsr','Sur des impacts rapprochés, observe si la fourche retrouve sa hauteur entre deux chocs.'],
 DH:['front','lsc','Au freinage, vérifie si l’avant reste assez haut pour garder ta trajectoire.'],
 'Bike Park':['front','hsc','Dans une compression progressive, observe le soutien et la course restante.'],
 Trail:['tf','bar','Sur un virage facile, évalue le grip avant et le maintien du pneu à froid.'],
 Jump:['rear','lsr','Sur une bosse roulée sans décoller, vérifie si l’arrière te pousse vers l’avant.']
}
const groups={front:'Fourche',rear:'Amortisseur',tires:'Pneus'}
const tireFeel={gripF:'L’avant glisse',gripR:'L’arrière patine',rollF:'Le pneu avant se dérobe en appui',rollR:'Le pneu arrière se dérobe en appui',hit:'La jante touche'}
function feelText(key){
 return ({ok:'Top',na:'Non évalué',...tireFeel})[key]||cases[key]?.[0]||'Non évalué'
}
function feelingRecap(f){
 return f?`<div class="recap">${Object.entries(groups).map(([s,name])=>`<div><b>${name}</b><span>${esc(feelText(f[s]))}</span></div>`).join('')}</div>`:''
}
function concerns(){
 return Object.keys(groups).filter(s=>!['ok','na',undefined].includes(w.feelings?.[s])).sort((s,b)=>Number(w.feelings[b]==='9'||w.feelings[b]==='hit')-Number(w.feelings[s]==='9'||w.feelings[s]==='hit'))
}
function feedback(){
 w.feelings??={}
 return `<section class="lean panel journey">${progress(2)}
 <h2>Comment s’est passé ton essai ?</h2>
 <p>${terrains[t]} · ${esc(w.context.type)} · ${esc(w.context.place)}</p>
 ${btn('all-good','Tout est top','soft','check')}
 ${Object.entries(groups).map(([s,name])=>{
 const opts=s==='tires'?Object.entries(tireFeel):symptoms[t].filter(i=>i===9||cases[i][1]===s).sort((a,b)=>relevance(w.points,b)-relevance(w.points,a)).map(i=>[i,cases[i][0]])
 return select('feel-'+s,name,w.feelings[s]||'',[['','Choisir un ressenti'],['ok','Top'],...opts,['na','Non évalué']])
 }).join('')}
 <div class="actions">${btn('stage:1','Retour','plain back','back')}${btn('review','Voir le bilan','primary','check')}</div>
 </section>`
}
function chooseConcern(s){
 delete w.origin
 w.focus=s
 const key=w.feelings?.[s]
 id=!key||s==='tires'?null:+key
 if(s==='front'||s==='rear')w.s=s
 w.next=null
}
function tireAdvice(key){
 const side=key.endsWith('F')?'tf':'tr',bar=w.set[side].bar
 const ref=references(d.garage,d.profile,w.set)[side].bar
 if(key==='hit')return '<p>Arrête l’essai. Vérifie la jante, le pneu et les pertes de pression avant de rouler à nouveau.</p>'
 const grip=key.startsWith('grip')
 const change=known(bar)&&known(ref)&&Math.abs(bar-ref)>=0.009&&(grip?bar>ref:bar<ref)
 const target=change?+(grip?Math.max(ref,bar-0.05):Math.min(ref,+bar+0.05)).toFixed(2):null
 return `<h3>${parts[side]} · ${unit('bar',bar)}</h3><p>${grip?'Vérifie le grip à froid, le profil et l’usure des crampons.':'Vérifie la tenue de la carcasse en appui, le montage et la pression à froid.'}</p>
 <p>${change?'Essaie un pas vers la référence que tu as renseignée, après vérification des limites du pneu et de la jante.':'Compare avec la recommandation de ton montage dans Mon garage avant de modifier la pression.'}</p>
 ${btn('tire-test:'+side+':'+(target??''),change?'Examiner '+unit('bar',target):'Essai libre du pneu','soft','wheel')}`
}
function prioritiesPanel(){
 return `<details><summary>Affiner mon radar · facultatif</summary><div id="goals-radar">${radar(w.points)}</div>
 ${row('<h2>Tes priorités</h2>','<b class="badge green">100 / 100 pts</b>')}
 <p>Déplace les curseurs ou touche + et −. Les autres axes compensent pour garder 100 points.</p>
 ${controls('points',w.points,100)}
 <div class="tip" id="goal-example">${goalLink()}</div>
 ${select('partner','Compenser sur',partner,[[-1,'Tous les autres axes'],...axes.map((x,i)=>[i,x])])}
 ${btn('preset','Reprendre le profil '+esc(w.context.type),'link','undo')}
 <details><summary>Noter mon ressenti actuel sur 10</summary><p>0 correspond à un ressenti très faible, 10 à un ressenti excellent. Sans évaluation, la base neutre est 5 partout.</p>${controls('current',w.current,10)}${btn('rated','Valider ces six notes','soft','check')}</details>
 ${btn('save-setup','Mémoriser B et mes priorités · '+esc(w.context.type),'soft','save')}
 </details>`
}
function delta(p,reverse=false){
 if(p.id===12)return '<p>Relevé sans changement</p>'
 const {s,k}=p
 const a=p.before[s][k],b=p.after[s][k]
 return `<div class="delta"><small>${refName(s,k)}</small><b>${unit(k,reverse?b:a)} <em>à</em> ${unit(k,reverse?a:b)}</b></div>`
}
const summaryTable=(a,b=null,only=false,full=false)=>`<div class="table"><div><b>Réglage</b><b>${b?'Départ':'Valeur'}</b>${b?'<b>Après</b>':''}</div>
 ${Object.keys(parts).map(s=>{
 const rows=keys(s).map(k=>{
 const v=a[s]?.[k],v2=b?.[s]?.[k],diff=b&&unit(k,v)!==unit(k,v2)
 if(only&&!diff||!full&&unit(k,v)==='—'&&unit(k,v2)==='—')return ''
 return `<div class="${diff?'diff':''}"><span>${fieldName(s,k)}</span><b>${esc(unit(k,v))}</b>${b?`<b>${esc(unit(k,v2))}</b>`:''}</div>`
 }).join('')
 return rows?`<div class="parttitle">${part(s)}${parts[s]}</div>${rows}`:''
 }).join('')}</div>`
function suggestion(){
 if(id===null)return null
 if(id===11){
   const test=manual(w.set,w.s,w.k,w.next)
   return test&&!invalidEquipment(d.garage,test.after)?test:null
 }
 if(id===12)return {id:12,before:w.set,after:w.set}
 const [,s,k]=cases[id]
 const test=trial(w.set,id,w.set[s][k]);return test&&!invalidEquipment(d.garage,test.after)?test:null
}
function preview(){
 const a=suggestion()
 const projected=a&&id!==12?projection(w.current,id,a,w.origin):null
 return `<h3>${icon('radar')} ${id===12?'Profil actuel':'B · Actuel et C · Proposé'}</h3>${radar(w.points,w.current,projected,null,w.rated)}
 <details><summary>Comprendre le radar</summary><p>Les sommets indiquent tes priorités sur 100. Les surfaces représentent les sensations sur 10. Les effets proposés sont des hypothèses de ±1 ou 0 selon le cas. Le score pondéré est la somme des notes multipliées par leurs points, divisée par 100. Ce modèle ne simule ni la mécanique ni la sécurité.</p></details>`
}
function advice(){
 const s=w.s, v=w.set[s], {state,next}=diagnose(d.garage,w.set,s)
 const messages={
 unknown:'Ce montage ne dispose pas de cible vérifiée. Vérifie le modèle et le millésime dans Mon garage.',
 missing:'Relève la pression à la pompe et le SAG équipé pour obtenir un conseil.',
 check:'Valeur extrême. Vérifie ta mesure et fais contrôler le matériel avant de rouler.',
 low:'Le SAG est déjà faible. Pour augmenter le SAG, il faudrait réduire la pression. Avec ce choc en fin de course, ne dégonfle pas sur ce seul constat. Fais vérifier la mesure et le fonctionnement.',
 ok:'SAG dans la cible. Garde la pression actuelle. Si tu talonnes souvent, fais vérifier la progressivité et la compatibilité des cales de volume en atelier.',
 limit:'Limite de pression atteinte. N’ajoute pas d’air. Fais contrôler la suspension.',
 high:'Le SAG est trop élevé. Ajoute un peu d’air à l’arrêt pour réduire l’enfoncement, sans toucher aux molettes.'
 }
 return `<section class="tip" aria-live="polite"><h3>${known(v.pressure)?unit('pressure',v.pressure)+' · ':''}${known(v.sag)?'SAG '+unit('sag',v.sag):'SAG à relever'}</h3>
 <p>${messages[state]}</p>
 ${next?`<div class="delta"><small>C · Premier palier indicatif</small><b>${unit('pressure',v.pressure)} → ${unit('pressure',next)}</b></div>
 <p>Ce pas est proposé par l’application. Respecte la limite la plus basse entre le marquage et la notice (${equipmentBounds(d.garage,w.set,s,'pressure')[1]} psi maximum). Équilibre les chambres selon la notice puis remesure le SAG.</p>
 <label>Pression d’essai (psi)<input id="psi-test" type="number" step="0.1" inputmode="decimal" min="${+(+v.pressure+0.1).toFixed(1)}" max="${next}" value="${next}" required></label>
 <small>Tu peux choisir un pas plus petit.</small>
 ${btn('sag-start','Contrôler le nouveau SAG','primary','gauge')}`:''}
 ${state==='unknown'?btn('go:bike','Mon garage','soft'):foxLink(s)}</section>`
}
function proposal(){
 if(id===9)return `<p>Arrête l’essai. Ne refais pas le saut. En cas de fuite, bruit anormal ou choc violent, fais contrôler le vélo avant tout nouvel essai.</p>

 ${readings(w.set,w.s)}<div id="sag-advice">${advice()}</div>
 ${btn('sag-log','Consigner sans modifier','soft','book')}`
 const a=suggestion()
 const [,s,k,dir,why,watch]=cases[id]
 if(id===12)return `<p>${why}</p>`
 if(id===11){
 const manualKeys=keys(w.s).filter(k=>['pressure','bar','lsr','hsr','lsc','hsc'].includes(k))
 const v=w.set[w.s][w.k]
 const b=equipmentBounds(d.garage,w.set,w.s,w.k)
 return `<p>Fais varier un seul paramètre. Vérifie les limites physiques du matériel et de ton montage.</p>
 <div class="filters">${select('ms','Composant',w.s,Object.entries(parts))}${select('mk','Paramètre',w.k,manualKeys.map(k=>[k,fieldName(w.s,k)]))}</div>
 <div class="setting"><b>B · Actuel</b>${counter(w.s+'-'+w.k,v,...b,fields[w.k][1],'Valeur actuelle')}</div>
 <div class="setting"><b>C · À tester</b>${counter('next',w.next,...b,fields[w.k][1],'Valeur à tester')}</div>
 <p class="fine">Pour une molette, limite l’écart à un clic. Les pressions sont tes propres valeurs d’essai. Respecte les limites des pneus, des jantes et des suspensions.</p>`
 }
 const val=w.set[s][k]
 const last=d.rides.find(r=>r.id===id&&r.t===t&&r.before[s].model===w.set[s].model&&r.outcome!=='Interrompu'&&r.context?.place===w.context.place&&r.context?.ground===w.context.ground)
 if(!dir)return `<p>${why}</p><p>${watch}</p>${btn('case:12','Enregistrer un relevé sans modification','soft')}`
 if(!eligible())return `<p>Ce conseil concerne le montage FOX d’origine avec le levier arrière ouvert. Vérifie le composant ou fais un essai libre.</p>`
 return `<p>${why}</p><div class="keyline"><h3>${part(s)} ${refName(s,k)}</h3>
 <div class="setting"><b>B · Clics actuels</b>${counter(s+'-'+k,val,...equipmentBounds(d.garage,w.set,s,k),'clics','Clics actuels')}</div>
 ${known(val)?'':`<div class="pads">${Array.from({length:1+(clickMax(d.garage,w.set,s,k)??10)},(_,j)=>btn('read:'+j,j,'pad')).join('')}</div>`}
 <details><summary>Comment compter les clics ?</summary><p>À l’arrêt, compte les clics en fermant doucement dans le sens horaire. Arrête-toi à la butée sans forcer. Rouvre d’autant pour retrouver ton réglage. Fermé correspond à 0.</p>${foxLink(s)}</details></div>
 ${last?`<p class="past">Même lieu, sol et symptôme · ${esc(last.outcome)} avec ${unit(k,last.after[s][k])}</p>`:''}`
}
function eligible(){
 if(id===null||id===9)return false
 if(id===11||id===12)return true
 const [,s,k]=cases[id]
 return !!sagRange(d.garage,w.set,s)&&!(s==='rear'&&k==='lsc'&&w.set.rear.lever==='Ferme')
}
function actionPlan(){
 if(!eligible())return ''
 const a=suggestion()
 const [,s,k,dir,,watch]=cases[id]
 if(!a)return `${id===11&&Number.isInteger(w.origin)?btn('guide','Revenir au conseil','soft','undo'):''}<p class="fine">${id===11?'Renseigne deux valeurs valides et différentes.':'Vérifie le nombre de clics disponible. Ne force pas la butée.'}</p>`
 return `${id!==12?`<section class="tip"><small>C · Réglage à tester</small>${id===11?'':`<h3>${dir>0?'Ouvre':'Ferme'} d’un clic</h3><p>Tourne la molette dans le sens ${dir>0?'inverse des aiguilles d’une montre':'des aiguilles d’une montre'}.</p>`}${delta(a)}<p>${watch}</p></section>`:''}
 ${id===12?'':`${id===11?(Number.isInteger(w.origin)?btn('guide','Revenir au conseil','soft','undo'):''):btn('edit-c','Modifier C','soft','tune')}<details><summary>Pourquoi ce réglage ?</summary>${explanation(a)}</details>`}
 <details><summary>${id===12?'Comparer A et B':'Comparer A, B et C'}</summary>${abc(a.before,id===12?null:a.after)}</details>
 <details><summary>Voir le radar</summary>${preview()}</details>
 <details><summary>Vérifier toute la fiche de départ</summary>${info(w.context)}${summaryTable(a.before,a.after,false,true)}</details>
 <p class="fine">À l’arrêt, vérifie les pressions, le SAG et les butées. Reste sur un passage facile et connu, sans saut engagé.</p>
 ${btn('begin',id===12?'Relever mes sensations':'J’ai fait le réglage','primary','check')}`
}
function experiment(){
 const list=concerns(), key=w.feelings?.[w.focus]
 const good=list.length===0
 const warning=list.some(s=>['9','hit'].includes(w.feelings[s]))
 let body=''
 if(id!==null)body=`<h2>${cases[id][0]}</h2>${proposal()}<div id="action-plan">${actionPlan()}</div>`
 else if(w.focus==='tires'&&key)body=`<h2>${esc(feelText(key))}</h2>${tireAdvice(key)}`
 else body=`<h2>${Object.values(w.feelings||{}).every(v=>v==='ok')?'Tout est top !':'Conserve ton réglage'}</h2>
 ${feelingRecap(w.feelings)}<p>Aucun changement proposé. Garde cette sortie comme référence.</p>`
 const choices=list.filter(s=>!warning||['9','hit'].includes(w.feelings[s]))
 return `<section class="panel journey lean">${progress(3)}
 ${list.length>1?`<p>${warning?'Contrôle le matériel en priorité.':'Choisis un seul point à travailler. Tous les ressentis seront conservés.'}</p><div class="chips">${choices.map(s=>btn('concern:'+s,groups[s],s===w.focus?'picked':'chip')).join('')}</div>`:''}
 ${body}
 ${id===9?'':btn('record',good?'Garder B et passer au bilan':'Continuer sans modifier B',good?'primary':'soft','check')}
 ${!good&&!warning&&id!==11?btn('free','Essai libre','link','tune'):''}
 ${id!==9?prioritiesPanel():''}
 ${btn('prev','Retour au ressenti','plain back','back')}</section>`
}
function live(){
 const p=d.pending,ref=p.id===12
 const pressure=p.k==='pressure'&&p.id!==12
 const newSag=p.after[p.s].sag
 const range=sagRange(p.garage||{},p.after,p.s)
 const outside=pressure&&range&&(newSag<range[0]||newSag>range[1])
 if(pressure&&(!known(newSag)||outside))return `<section class="panel journey">${progress(4)}
 <h2>Contrôle à l’arrêt</h2>${delta(p)}
 <p>Vérifie la pression réellement appliquée, équilibre les chambres selon la notice et mesure le SAG équipé, suspensions ouvertes. Ne refais pas le saut.</p>
 ${range?`<p>Cible · ${range.join('–')} %</p>`:''}
 ${outside?`<section class="tip">SAG de ${unit('sag',newSag)} hors cible. ${newSag>range[1]?'L’enfoncement reste trop important.':'L’enfoncement est trop faible.'} Vérifie ta mesure. Suspends le test terrain et fais vérifier le réglage si nécessaire.</section>`:''}
 <label>Nouveau SAG · ${parts[p.s]} (%)<input type="number" inputmode="decimal" id="measured" step="0.1" min="0.1" max="99.9" required value="${known(newSag)?newSag:''}"></label>
 ${btn('measure','Valider la mesure','primary','check')+btn('stop','Interrompre et revenir à B','soft','undo')+btn('jump:3','Retour au ressenti','plain back','back')}</section>`
 return `<div class="layout"><section class="panel journey">${progress(4)}
 ${row('<span class="badge">Fiche en cours</span>','<b>'+terrains[p.t]+'</b>')}
 ${p.A?`<details><summary>Comparatif A / B / C</summary>${abc(p.before,ref?null:p.after,p.A,p.garage)}</details>`:''}
 <h2>${ref?'Ton relevé de référence':'C’est mieux sur le terrain ?'}</h2><p>${p.origin===9?'Talonnage · '+(ref?'Aucune modification.':'SAG mesuré '+unit('sag',newSag)+'. Évalue sur une section facile, sans saut.'):cases[p.id][0]+' · '+cases[p.id][5]}</p>${delta(p)}
 ${feelingRecap(p.feelings)}${p.context?info(p.context):''}
 ${ref?'':`<div class="vote">${['Mieux','Pareil','Moins bien'].map((x,i)=>btn('rate:'+i,x,outcome===x?'picked':'soft',['ok','equal','undo'][i])).join('')}</div>`}
 ${outcome||ref?`<h3>${ref?'Points à surveiller':'Qu’est-ce qui a changé ?'}</h3><p class="fine">Facultatif · plusieurs choix possibles</p>
 <div class="chips">${[...axes,'Talonnage'].map((x,i)=>btn('tag:'+i,x,selected.includes(x)?'picked':'chip','','aria-pressed="'+selected.includes(x)+'"')).join('')}</div>
 ${actual?`<h4>Mes notes après essai</h4>${controls('actual',actual,10)}${btn('notes','Retirer les notes','link')}`:btn('notes','Noter les six axes sur 10','soft','radar')}
 <label>Note facultative<input id="memo" maxlength="500" placeholder="Ma sensation sur ce passage…" value="${esc(memo)}"></label>
 <div id="mobile-after" class="mobileRadar">${finalRadar(p,actual)}</div>
 <details><summary>Matériel et réglages</summary>${summaryTable(p.before,p.after,false,true)}</details>
 ${ref?btn('end:0:2','Enregistrer la fiche','primary','save'):btn('decision:'+(outcome==='Mieux'?1:0),outcome==='Mieux'?'Garder ce réglage':'Revenir à '+num(p.from),'primary','check')+
 btn('decision:'+(outcome==='Mieux'?0:1),outcome==='Mieux'?'Revenir à '+num(p.from):'Garder malgré le bilan','soft')}`:
 `<p>Teste à allure maîtrisée sur une section facile, sans saut. Tu peux quitter l’écran et revenir pour donner ton avis.</p>${btn('stop','Interrompre l’essai','link','undo')}`}
 ${btn('jump:3','Retour à l’essai','plain back','back')}
 </section><aside><section class="panel" id="after">${finalRadar(p,actual)}</section>
 ${ref?'':`<section class="panel"><h3>${icon('undo')} Pour revenir au départ</h3>${delta(p,true)}<p>Le réglage de départ ${num(p.from)} est conservé.</p></section>`}</aside></div>`
}
function finalRadar(p,post){
 return p.legacy06||!p.points?'<p>Ancien essai sans radar</p>':`<h3>${icon('radar')} Profil de conduite</h3>${radar(p.points,p.current,p.id===12?null:p.proposed,post,p.rated)}`
}
function sheet(){
 if(d.rides[view].collection)return rideCard(d.rides[view])
 const r=d.rides[view],g=r.garage||{}
 return `<div class="head"><h1>Fiche d’essai</h1><div class="row">${btn('go:log','Historique','soft','history')}${btn('print','Imprimer','soft','book')}</div></div>
 <div class="layout report"><section class="panel">
 ${row('<h2>'+esc(r.context?.place||terrains[r.t])+'</h2>','<span class="badge">'+esc(r.outcome)+'</span>')}
 ${feelingRecap(r.feelings)}${r.context?info(r.context):`<p>${dt(r.date)} · Fiche antérieure à la 0.7</p>`}
 <h3>${esc(r.bike)} · ${esc(r.weight||'—')} kg équipé</h3>
 <p class="fine">Avant ${esc(g.forkTravel||'—')} mm · Arrière ${esc(g.rearTravel||'—')} mm à la roue · Tige ${esc(g.shockTravel||'—')} mm<br>${esc(g.motor)} · ${esc(g.torque||'—')} Nm · Millésimes AV / AR ${esc(g.forkYear||'—')} / ${esc(g.shockYear||'—')} · FOX ID avant ${esc(g.forkId||'—')} / arrière ${esc(g.shockId||'—')}</p>
 <h3>${terrains[r.t]} · ${cases[r.id][0]}</h3>
 ${delta(r)}
 <p>Départ ${num(r.from)} · ${r.keep?'Conservé en '+num(r.to):r.id===12?'Référence':'Retour à '+num(r.from)}</p>
 <p>${esc(r.tags.join(' · '))}</p><p class="note">${esc(r.note)}</p>
 <p class="fine">${esc(r.edition||'Édition non enregistrée')}</p>${r.A?abc(r.before,r.id===12?null:r.after,r.A,g):''}
 ${Number.isInteger(r.origin)?'<p>Ressenti initial · '+esc(cases[r.origin]?.[0])+(r.origin===9?" · "+esc(parts[r.impactSide||r.s]):"")+'</p>':''}
 ${summaryTable(r.before,r.after,false,true)}
 <small>— Valeur non relevée · Enregistré le ${dt(r.end)}</small>
 </section><aside><section class="panel">${finalRadar(r,r.actual)}</section>
 <div class="panel noPrint">${btn('reuse:'+view,'Réutiliser le réglage testé','primary','undo')+btn('repeat:'+view,'Refaire cette sortie','soft','trail')}</div></aside></div>`
}

function history(){
 const versions=[...d.versions].reverse()
 const places=[...new Set(d.rides.map(r=>r.context?.place).filter(Boolean))]
 const rows=d.rides.map((r,i)=>({r,i})).filter(({r})=>(!spot||r.context?.place===spot)&&(!surface||r.context?.ground===surface)&&(kind==='all'||r.context?.type===kind)&&(terrainFilter==='all'||r.t===+terrainFilter)&&(filter==='all'||r.outcome===filter))
 return `<div class="head"><h1>Historique</h1>${btn('backup','Sauvegarde','soft','downfile')}</div>
 <div class="layout"><section class="panel"><h2>Mes sorties</h2>
 ${d.rides.length?`<details><summary>Filtrer les sorties</summary><div class="filters logfilter">${select('spot','Lieu',spot,[['','Tous les lieux'],...places.map(x=>[x,esc(x)])])}${select('surface','Sol',surface,[['','Tous les sols'],...ground.map(x=>[x,x])])}${select('kind','Pratique',kind,[['all','Toutes'],...types.map(x=>[x,x])])}${select('terrainFilter','Terrain',terrainFilter,[['all','Tous les terrains'],...terrains.map((x,i)=>[i,x])])}${select('filter','Résultat',filter,[['all','Tous les résultats'],...['Mieux','Pareil','Moins bien','Interrompu','Référence'].map(x=>[x,x])])}</div></details>
 ${rows.map(({r,i})=>`<article>
 <div class="row"><img alt="" src="./t${r.t}.webp"><div class="grow"><h3>${esc(r.context?.place||terrains[r.t])}</h3><small>${r.context?esc(frDate(r.context.date)+' · '+r.context.type+' · '+terrains[r.t]):dt(r.end)}</small></div><b class="badge ${r.outcome==='Mieux'?'green':''}">${r.collection?'Sortie':esc(r.outcome)}</b></div>
 ${r.collection?feelingRecap(r.feelings)+(r.followUp?summaryTable(r.before,r.followUp.set,true):''):`<h4>${cases[r.id][0]}</h4>${delta(r)}`}
 ${r.note?`<p class="note">${esc(r.note)}</p>`:''}
 <div class="row flex">${btn('inspect:'+i,'Voir la fiche','link','compare')}${btn('reuse:'+i,'Réutiliser','soft','undo')}</div></article>`).join('')||'<p>Aucun essai pour cette sélection.</p>'}`:
 `<div class="empty">${icon('history')}<h3>Ton premier essai</h3><p>Indique les conditions puis note le résultat de ton passage. Les essais écartés restent aussi accessibles ici.</p>${btn('go:ride','Commencer','primary')}</div>`}</section>
 <aside><section class="panel"><details><summary>Journal des réglages</summary>
 ${versions.length?`<p>Ouvre une version pour la consulter ou la réutiliser.</p>
 ${versions.length>1?btn('compare','Comparer deux versions','soft','compare'):''}
 ${versions.map(v=>btn('version:'+v.n,`${badge(v.n)}<span class="grow">${esc(v.reason)}<small>${dt(v.date)}${v.n===d.versions.length?' · Actif':''}</small></span>${icon('next')}`,'version')).join('')}`:`<p>Relève les valeurs de ton vélo ou lance un essai pour créer la première version.</p>${btn('go:settings','Relever mes réglages','soft')}`}
 </details></section></aside></div>`
}
function compare(){
 const [a,b]=pair.map(n=>d.versions[n-1])
 modal('Comparer les versions',`<div class="filters">${pair.map((v,j)=>select('v'+j,j?'Après':'Départ',v,d.versions.map(a=>[a.n,num(a.n)]))).join('')}</div>
 <p>${esc(a.bike)} · ${esc(a.weight)} kg / ${esc(b.bike)} · ${esc(b.weight)} kg</p>
 ${changes(a.set,b.set).length?summaryTable(a.set,b.set,true):'<p>Les valeurs relevées sont identiques.</p>'}
 <p>Seules les différences sont affichées. Un tiret indique une valeur inconnue.</p>`)
}
function block(){
 if(!d.pending)return false
 modal('Essai en cours',`<p>Donne ton avis ou interromps cet essai avant de changer de réglage.</p>${btn('go:ride','Reprendre','primary')}`)
 return true
}
function propose(set,reason){
 if(block())return
 if(Object.keys(parts).some(s=>set[s].model!==d.B[s].model||set[s].casing!==d.B[s].casing))return toast("Le montage a changé. Consulte la fiche historique.")
 if(invalidEquipment(d.garage,set))return toast('Cette version dépasse les limites du matériel actuel.')
 if(!changes(d.B,set).length){modal('Réglage déjà actif','<p>Ces valeurs sont déjà celles de ton vélo.</p>');return}
 restore={set,reason}
 modal('Réutiliser ce réglage',`<p>Vérifie les différences sur le vélo et reproduis les valeurs connues. Un tiret signifie « non relevé ». Une nouvelle version sera créée.</p>${summaryTable(d.B,set,true)}${btn('restore','J’ai vérifié ces valeurs','primary','check')}`)
}

function updateAxes(group,i,val){
 if(group==='points')w.points=allocate(w.points,i,val,partner)
 else if(group==='actual')actual[i]=Math.max(0,Math.min(10,val))
 else{w.current[i]=Math.max(0,Math.min(10,val));w.rated=true}
 const values=group==='actual'?actual:w[group]
 values.forEach((v,j)=>{
   $('[data-value="'+group+j+'"]').textContent=v
   $('[data-axis="'+group+'"][data-n="'+j+'"]').value=v
 })
 if(group!=='actual')$('#goal-example').innerHTML=goalLink()
 if(group==='points')$('#goals-radar').innerHTML=radar(w.points)
 if(group!=='actual')refreshValues('front')
 if(group==='actual')for(const el of document.querySelectorAll('#after,#mobile-after'))el.innerHTML=finalRadar(d.pending,actual)
 stash()
}
function editValue(input){
 const key=input.dataset.key
 if(key==='quick')return
 if(key==='weight'){dirty=true;return}
 const [s,k]=key.split('-')
 const set=page==='settings'?editor:w.set
 const value=input.value
 input.closest('.setting')?.classList.remove('firstMeasure')
 if(k==='pressure'&&known(set[s].pressure)&&(+value!==+set[s].pressure||value==='')&&known(set[s].sag)){
   delete set[s].sag
   const inputSag=$('[data-key="'+s+'-sag"]')
   if(inputSag)inputSag.value=''
   toast('Pression modifiée · relève de nouveau le SAG')
 }
 if(key==='next')w.next=known(value)?+value:null
 else if(value!==''&&input.validity.valid){
    if(page==='ride'&&id===11&&w.next==null&&$('[data-key="next"]')){
      w.next=+value
      $('[data-key="next"]').value=w.next
    }
    set[s][k]=+value
 }
 else delete set[s][k]
 refreshValues(s)
}
function refreshValues(s){
 if(page==='settings'){
   rememberDraft()
   const card=$('[data-component="'+s+'"]')?.closest('.alpineCard')
   if(card){
    const box=document.createElement('div');box.innerHTML=cards(editor,'C')
    const src=box.querySelector('[data-component="'+s+'"]').closest('.alpineCard')
    card.querySelectorAll(':scope > .metrics').forEach(x=>x.remove())
    src.querySelectorAll(':scope > .metrics').forEach(x=>card.insertBefore(x,card.querySelector('details')))
   }
 }
 const set=page==='settings'?editor:w.set
 const summary=$('[data-summary="'+s+'"]')
 const key=s.startsWith('t')?'bar':'pressure'
 if(summary)summary.textContent=unit(key,set[s][key])
 if($('#hint-'+s))$('#hint-'+s).innerHTML=sagHint(set,s)
 if($('#sag-advice'))$('#sag-advice').innerHTML=advice()
 if($('#cockpit'))$('#cockpit').innerHTML=cockpit(set)
 if($('#ab'))$('#ab').innerHTML=abc(d.B)
 if($('#bike-now'))$('#bike-now').innerHTML=active(set)
 if($('#action-plan'))$('#action-plan').innerHTML=actionPlan()
 if($('#preview')&&eligible())$('#preview').innerHTML=preview()
 stash()
}
function step(input,dir){
 const val=input.value
 if(!val){
   const [s,k]=input.dataset.key.split('-')
   const a=page==='settings'?references(d.garage,d.profile,editor)[s]?.[k]:null
   if(known(a)&&a>=+input.min&&a<=+input.max){
     input.value=a;editValue(input);toast(s==='rear'&&k==='pressure'?'Estimation au poids reprise':'Repère repris · ajuste la valeur avec − ou +');return
   }
   if(['pressure','bar','sag','width'].includes(k)){
     input.closest('.setting').classList.add('firstMeasure')
     return toast('Touche la case centrale pour saisir ta première mesure.')
   }
   else if(dir<0)return toast('Indique une première valeur ou touche +.')
   else {input.value=Math.max(+input.min,k==='bar'?0.05:1);editValue(input);return}
 }
 const inc=input.step==='0.01'?0.05:1
 input.value=Math.max(+input.min,Math.min(+input.max,Math.round((+input.value+inc*dir)*100)/100))
 editValue(input)
}
function checkInputs(){
 for(const x of main.querySelectorAll('input')){
   if(x.validity.valid)continue
   const detail=x.closest('details')
   if(detail)detail.open=true
   x.reportValidity();return false
 }
 return true
}
function resetEditor(){
 w.set=copy(d.B);w.next=null;w.feelings={};stage=0;id=null;t=null;stash()
}
// BUG-SYNC-005 : seul ce dialogue peut annuler une vérification en cours.
let restoreFlow=null
function cancelRestore(action){
 const flow=restoreFlow
 if(!flow||flow.phase!=='checking'||flow.cancelled)return
 flow.cancelled=true
 if(action==='preferences')preferences()
 else dialog.close()
}
dialog.addEventListener('cancel',e=>{
 if(!restoreFlow)return
 e.preventDefault()
 cancelRestore('close')
})
document.addEventListener('click',async e=>{
 const button=e.target.closest('button[data-a]')
 if(!button)return
 const [action,arg,dir,amount]=button.dataset.a.split(':')
 if(busy){
  if(restoreFlow&&dialog.open&&dialog.contains(button)&&
     (action==='close'||(action==='preferences'&&button.id==='sync-cancel')))cancelRestore(action)
  return
 }
 const n=+arg
 if(action==='bubble'){
   e.preventDefault()
   const note=button.nextElementSibling,open=note.hidden
   note.hidden=!open;button.setAttribute('aria-expanded',String(open))
   if(open)note.scrollIntoView({block:'nearest'})
   return
 }
 if(action==='benchmark'){if(page==='settings'&&!checkInputs())return;return benchmark()}
 if(action==='cancel-draft'){
   modal('Annuler les modifications ?',`${btn('reset-draft','Reprendre B','primary')}${btn('close','Continuer la saisie','soft')}`);return
 }
 if(action==='reset-draft'){editor=copy(d.B);rememberDraft();dialog.close();render();return}
 if(action==='config'&&checkInputs()){
   config=arg;render();return
 }
 if(action==='manual-weather'){requestId++;delete w.context.forecast;refresh();return}
 if(action==='preferences')return preferences()
 if(action==='about')return about(arg==='privacy')
 if(action==='profile'){dialog.close();return navigate('rider')}
 if(action==='sync'||action==='sync-consent'){
  if(!owner||tmp||busy||dirty)return toast('Enregistre tes modifications avant de synchroniser.')
  if(sync.busy)return
  if(action==='sync'&&!sync.enabled){
   modal('Activer la synchronisation',`<section class="preferences"><p id="sync-consent-copy">Sauvegarder ton profil, tes vélos, réglages, sorties et ton thème dans ton carnet privé Supabase ? La copie locale est conservée. Utilise uniquement des données fictives.</p>${btn('sync-consent','Activer','primary sync-action')}${btn('preferences','Annuler','soft','','id="sync-cancel"')}</section>`)
   dialog.setAttribute('aria-describedby','sync-consent-copy')
   $('#sync-cancel')?.focus();return
  }
  if(action==='sync-consent')preferences()
  await sync.run(action==='sync-consent');return
 }
 if(action==='restore-cloud'||action==='restore-consent'){
  if(!owner||tmp||busy||dirty||d.pending||stage>=2)return toast('Termine ou enregistre ton essai avant de restaurer.')
  if(sync.busy)return
  if(action==='restore-cloud'){
   if(!sync.conflict)return
   modal('Ouvrir mon carnet distant',`<section class="preferences"><p id="sync-restore-copy">Archiver le carnet actuel, activer la synchronisation privée et ouvrir la version distante ${sync.incomingRevision} ? Aucune modification locale n’est envoyée par cette action.</p>${btn('restore-consent:'+sync.incomingRevision,'Archiver et ouvrir','primary sync-action','','data-sync-mutation="'+esc(sync.incomingMutation)+'"')}${btn('preferences','Annuler','soft','','id="sync-cancel"')}</section>`)
   dialog.setAttribute('aria-describedby','sync-restore-copy')
   $('#sync-cancel')?.focus();return
  }
  busy=true
  const flow={phase:'checking',cancelled:false}
  restoreFlow=flow
  const message=dialog.querySelector('#sync-restore-copy')
  if(message){
   message.setAttribute('role','status')
   message.textContent='Vérification de la copie distante… Tu peux encore annuler.'
  }
  try{
   await sync.restore(n,button.dataset.syncMutation,
    ()=>!flow.cancelled&&dialog.open&&dialog.contains(button),
    ()=>{
     flow.phase='local'
     // Le verrou reste actif pendant l’archive, l’écriture et un éventuel rollback.
     for(const control of dialog.querySelectorAll('button[data-a="close"],#sync-cancel,button[data-a^="restore-consent:"]'))control.disabled=true
     if(message)message.textContent='Restauration locale en cours · annulation indisponible jusqu’à la fin.'
    })
  }catch(e){
   if(!flow.cancelled){
    if(dialog.open)modal('Restauration non terminée',`<p role="status">${esc(e.message)}</p>${sync.conflict?btn('restore-cloud','Vérifier la copie distante','soft'):''}${sync.hasArchive?btn('sync-archive','Exporter l’archive locale','soft'):''}${btn('preferences','Retour aux paramètres','soft')}`)
    else toast(e.message)
   }
  }finally{restoreFlow=null;busy=false;sync.paint()}
  return
 }
 if(action==='sync-archive'){
  try{
   const archive=sync.archive(),url=URL.createObjectURL(new Blob([JSON.stringify(archive,null,2)],{type:'application/json'}))
   const a=document.createElement('a');a.href=url;a.download='mtb-lab-archive-locale.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
  }catch(e){toast(e.message)}
  return
 }
 if(action==='local'){dialog.close();return}
 if(action==='google'||action==='login'||action==='logout'){
  if(dirty)return toast('Enregistre les modifications du formulaire avant de continuer.')
  if(page==='settings'&&!d.pending){if(!checkInputs())return;rememberDraft()}
  stash()
  try{if(action==='logout')await disconnect();else await connect(action==='google'?'google':'github')}
  catch(e){modal('Compte',`<section class="preferences"><p role="alert">${esc(e.message)}</p>${providers()}</section>`)}
  return
 }
 if(action==='appearance')return appearance(dialog,modal,toast,d.B?.front?.pressure)
 if(action==='close')dialog.close()
 if(action==='ready'||action==='use-saved'){
    if(action==='use-saved')w.set=copy(d.B)
    if(invalidEquipment(d.garage,w.set))return toast('Vérifie les limites dans Réglages.')
    dialog.close();stage=1;id=null;refresh(true)
 }
 if(action==='all-good'){w.feelings={front:'ok',rear:'ok',tires:'ok'};refresh()}
 if(action==='models'||action==='model'||action==='new-bike'&&!block()){
   if(action==='new-bike')adding=true
   chosen=action==='model'?catalogData.bikes.find(x=>x.id===arg)||{id:'',build:{}}:null
   move('guide');return
 }
 if(action==='review'){
   if(Object.keys(groups).some(s=>!w.feelings[s]))return toast('Choisis un ressenti par équipement.')
   stage=3;refresh(true)
 }
 if(action==='collect'){
   await commit(f=>{
     if(!w.context.place||!w.context.date||!w.context.weather||!w.context.ground||stage!==3||!hasReading(f.B))throw Error('Complète les données de départ.')
     if(changes(w.set,f.B).length)throw Error('Vérifie le réglage de départ.')
     begin(f,t,12,null,{...w,origin:null,collection:true})
     Object.assign(f.pending,w.startSnapshot||{},{collection:true})
     finish(f,'Référence',false,memo,selected,actual)
   },'Sortie enregistrée',()=>{
     init();filter=terrainFilter=kind='all';spot=surface='';view=0
     move(arg==='edit'?'settings':'sheet')
     if(arg==='edit'){followUp=d.rides[0].end;config='C';render()}
   })
 }
 if(action==='concern'){chooseConcern(arg);refresh(true)}
 if(action==='record'){
    if(!checkInputs())return
    await commit(f=>begin(f,t,12,null,{...w,origin:null}),'Fiche en cours',()=>{clearBilan();stash()})
 }
 if(action==='free'||action==='tire-test'){
    delete w.origin;w.s=arg||'front';w.k=arg?'bar':'pressure';w.next=dir?+dir:w.set[w.s][w.k]??null;id=11;refresh(true)
 }
 if(action==='docs')modal('Repères et limites',documentation(page==='settings'?editor:page==='ride'?w.set:d.B))
 if(action==='variant'){
    modal('Ressort de la FOX 38',`<p>Vérifie la variante sur ta fourche ou avec le FOX ID. Le moteur du vélo ne suffit pas à la déterminer.</p>${['FLOAT','FLOAT E-Bike+'].map((v,j)=>btn('choose-variant:'+j,v+' · '+unit('pressure',baseline({...d.garage,variant:v},d.profile)?.pressure),'soft')).join('')}${foxLink()}`)
 }
 if(action==='choose-variant'){
    await commit(f=>{f.garage.variant=['FLOAT','FLOAT E-Bike+'][n]},'',()=>{
      editor=savedDraft();stash()
    })
 }
 if(action==='quick'){
   const input=$('#quick-value')
   if(!input.reportValidity())return
   const v=w.set[arg],val=input.value
   if(dir==='pressure'&&String(v.pressure)!==val)delete v.sag
   if(val==='')delete v[dir];else v[dir]=+val
   dialog.close();refresh()
 }
 if(action==='bike')await openBike(n)
 if(action==='remove-bike'){
  const bike=d.others?.find(x=>x.bikeId===n)
  if(!bike||block())return
  modal('Retirer ce vélo ?',`<p>${esc(bike.garage.bike)} et ses ${bike.rides.length} sorties seront retirés du carnet. Une sauvegarde JSON sera téléchargée.</p>${btn('confirm-remove:'+n,'Sauvegarder et retirer','primary')}${btn('close','Annuler')}`)
  return
 }
 if(action==='confirm-remove'&&d.others?.some(x=>x.bikeId===n)&&!block()){
  download()
  return commit(f=>{
   f.lastBikeId=Math.max(f.lastBikeId||0,...fleet(f).map(b=>b.id))
   f.others=f.others.filter(b=>b.bikeId!==n)
  },'Vélo retiré')
 }
 if(action==='fleet'){
   modal('Mes vélos',fleet(d).map((b,j)=>btn(j?'bike:'+b.id:'close',esc(b.name)+(j?'':' · Actif'),j?'soft':'picked',j?'bike':'check')+(j?btn('remove-bike:'+b.id,'Retirer '+esc(b.name),'link'):'')).join('')+btn('new-bike','Ajouter un vélo','primary','plus'))
 }
 if(action==='piece'&&!block()){$('.toast').hidden=true;piece=arg;render();window.scrollTo(0,0)}
 if(action==='reset-base')modal('Reprendre le réglage actuel ?',`<p>Seules les valeurs de départ de la sortie seront remplacées. Le lieu, la météo et la pratique restent inchangés.</p>${btn('reset-confirm','Reprendre B','primary','undo')}`)
 if(action==='reset-confirm'){dialog.close();w.set=copy(d.B);w.next=null;w.rated=false;w.current=neutral();refresh(true)}
 if(action==='locate'){
    if(block())return
    if(page==='ride'){
      const [lo,hi]=equipmentBounds(d.garage,w.set,arg,dir)
      const clicks=clickMax(d.garage,w.set,arg,dir)
      const extra=dir==='sag'?sagHint(w.set,arg):clicks?'0–'+clicks+' clics depuis fermé · milieu '+Math.round(clicks/2):''
      return modal(refName(arg,dir),`<p>${fields[dir][2]}</p><p>${extra}</p><div class="quickEdit">${counter('quick',w.set[arg][dir],lo,hi,fields[dir][1],refName(arg,dir)).replace('data-key="quick"','id="quick-value" data-key="quick"')}</div>${btn('quick:'+arg+':'+dir,'Valider','primary','check')}`)
    }
    if(page==='bike'){
      navigate('settings')
      if(page!=='settings')return
    }
    const input=$('[data-key="'+arg+'-'+dir+'"]')
    if(!input)return
    for(let node=input.parentElement;node;node=node.parentElement)if(node.tagName==='DETAILS')node.open=true
    const target=input.closest('.setting')||input.parentElement
    target.classList.add('located')
    requestAnimationFrame(()=>{target.scrollIntoView({block:'center'});input.focus({preventScroll:true});input.select()})
    setTimeout(()=>target.classList.remove('located'),2200)
 }
 if(action==='leave'){dirty=false;move(arg)}
 if(action==='edit-c'){
   const a=suggestion()
   w.origin=id;w.s=a.s;w.k=a.k;w.next=a.after[a.s][a.k];id=11;refresh(true)
 }
 if(action==='guide'){id=w.origin;delete w.origin;refresh(true)}
 if(action==='jump'){delete w.origin;
   if(!d.pending){stage=n;id=null;refresh(true)}
   else{
     const p=d.pending
     modal('Revenir au relevé B',`${delta(p,true)}<p>La fiche reste en brouillon. Avant de modifier l’essai, remets le vélo en B. Les notes du bilan seront à refaire si le réglage change.</p>${btn('rewind:'+n,'Confirmer le retour à B','primary','undo')}`)
   }
 }
 if(action==='rewind'){
   const p=d.pending
   await commit(f=>{f.pending=null;f.C=null},'Brouillon repris',()=>{
    w.set=copy(p.before);w.focus=p.impactSide||p.s;w.feelings=copy(p.feelings||{});t=p.t;stage=p.context?n:0;id=stage===3?(p.origin===9?9:p.id):null
    if(p.context)w.context=copy(p.context)
    w.points=copy(p.points);w.current=copy(p.current);w.rated=!!p.rated
    w.resume={set:p.after,t:p.t,id:p.id,outcome,actual,selected,memo}
    if(p.id===12&&p.feelings&&stage===3)chooseConcern(concerns()[0])
    if(id===9){w.s=p.impactSide||w.focus||p.s;delete w.origin}
    if(id===11){w.s=p.s;w.k=p.k;w.next=p.after[p.s][p.k];w.origin=p.origin}
    stash()
   })
 }
 if(action==='save-setup'&&checkInputs()){
   const type=w.context.type
   modal('Préréglage · '+type,`<p>Mémoriser ce relevé B et tes 100 points pour les prochaines sorties de ce vélo ? ${d.setups?.[type]?'Le préréglage existant sera remplacé.':''}</p>${summaryTable(w.set)}${btn('confirm-setup','Mémoriser','primary','save')}`)
 }
 if(action==='confirm-setup')await commit(f=>saveSetup(f,w.context.type,w.set,w.points),'Préréglage mémorisé',stash)
 if(action==='load-setup'){
   const setup=compatibleSetup(d,w.context.type,w.set)
   if(!setup)return toast('Le matériel du préréglage a changé.')
   modal('Reprendre le préréglage',`<p>Vérifie ces valeurs sur ton vélo. Le brouillon et les priorités seront remplacés.</p>${summaryTable(w.set,setup.set)}${btn('apply-setup','Ces valeurs sont bien sur mon vélo','primary','check')}`)
 }
 if(action==='apply-setup'){
    const a=compatibleSetup(d,w.context.type,w.set)
    if(a&&invalidEquipment(d.garage,a.set))return modal('Hors plage','<p>Vérifie les réglages de cette base dans ton garage.</p>')
    if(a){w.set=copy(a.set);w.points=copy(a.points);w.current=neutral();w.rated=false;dialog.close();refresh(true)}
 }


 if(action==='go')navigate(arg)
 if(action==='discard')move(arg)
 if(action==='restart')modal('Effacer le brouillon ?',`<p>Les versions et les fiches enregistrées restent dans le carnet.</p>${btn('clear','Nouvelle sortie','primary')}`)
 if(action==='clear'){dialog.close();init();refresh(true)}
 if(action==='pick'){
  const value=({type:types,weather,ground})[arg][+dir]
  if(arg==='type'&&w.context.type!==value)w.points=copy(d.setups?.[value]?.points||priorities(value,d.profile))
  if(arg==='weather'){requestId++;delete w.context.forecast}
  w.context[arg]=value;refresh()
 }
 if(action==='geo-info')modal('Lieu et météo',`<p>La recherche envoie le nom de la commune à Open-Meteo. Le bouton météo transmet ses coordonnées, le jour et l’heure locale. Aucun suivi GPS.</p><p>L’altitude correspond à la commune. La météo est une estimation à l’heure entière, modifiable. Renseigne toi-même l’état du sol.</p>`)
 if(action==='places'||action==='conditions')await requestWeather(action)
 if(action==='place'){
    const c=w.context,p=foundPlaces[n]
    if(!p)return
    resetForecast(c);c.geo=p;c.place=p.name;c.altitude=p.elevation
    if(!c.time){
      try{c.time=new Intl.DateTimeFormat('fr-FR',{timeZone:p.zone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date())}catch{}
    }
    refresh();await requestWeather('conditions')
 }
 if(action==='lastplace'){
  const c=d.rides.find(r=>r.context?.place).context
  resetForecast(w.context);w.context.geo=c.geo;w.context.place=c.place;w.context.altitude=c.altitude;refresh()
 }
 if(action==='stage'){delete w.origin;requestId++;
  if(stage===0&&n===1){
   const error=invalidEquipment(d.garage,w.set)
   if(error)return toast(error+' · vérifie la plage de réglage')
   if(changes(d.B,w.set).length)return modal('Ton vélo est prêt ?',`<p>Confirme les valeurs réellement en place. Les clics à mi-course et les pneus à 1,5 / 1,7 bar sont des bases personnelles à vérifier. Le SAG se mesure équipé.</p>${btn('ready','Ces valeurs sont sur mon vélo','primary','check')+btn('use-saved','Utiliser uniquement mes relevés','soft')}`)
  }
  if(n>stage){
   if(!checkInputs())return
   if(stage===1){
    if(!w.context.place.trim())return $('#place').focus()
    w.context.place=w.context.place.trim()
    if(invalidEquipment(d.garage,w.set))return toast('Corrige les valeurs hors plage à l’étape Vélo.')
    if(!w.context.weather||!w.context.ground)return toast('Choisis la météo et l’état du sol.')
    if(!hasReading(d.B)||changes(w.set,d.B).length)return toast('Confirme tes relevés dans Réglages.')
    w.startSnapshot=copy({garage:d.garage,rider:d.profile,weight:d.profile.weight,edition:catalogue(),A:references(d.garage,d.profile,w.set),date:Date.now()})
   }
  }
  stage=n;id=null;refresh(true)
 }
 if(action==='adjust'){
  const values=arg==='actual'?actual:w[arg]
  updateAxes(arg,+dir,values[+dir]+Number(amount))
 }
 if(action==='rated'){w.rated=true;stash();toast('Ressenti de départ confirmé')}
 if(action==='preset'){w.points=priorities(w.context.type,d.profile);refresh()}
 if(action==='prev'){delete w.origin;id=null;stage=2;refresh(true)}
 if(action==='other-terrain'){t=null;id=null;refresh(true)}
 if(action==='terrain-home'){w.lastTerrain=t;t=null;id=null;stage=1;refresh(true)}
 if(action==='terrain'){delete w.origin;if(w.lastTerrain!==n)w.feelings={};w.lastTerrain=n;t=n;id=null;stage=1;refresh(true)}
 if(action==='sag-side'){w.s=arg;refresh()}
 if(action==='sag-start'||action==='sag-log'){
   if(action==='sag-log'&&$('#psi-test'))$('#psi-test').value=$('#psi-test').max
   if(!checkInputs())return
   const next=diagnose(d.garage,w.set,w.s).next
   const test=action==='sag-start'
   if(test&&!next)return
   await commit(f=>begin(f,t,test?11:12,test?+$('#psi-test').value:null,{...w,k:'pressure',origin:9}),'Talonnage relevé',()=>{
    clearBilan();selected=['Talonnage'];memo=parts[w.s]+' · Talonnage';stash()
   })
 }
 if(action==='measure'){
   const p=d.pending, input=$('#measured')
   if(!input.reportValidity())return
   const sag=+input.value
   await commit(f=>{f.pending.after[p.s].sag=sag;f.C[p.s].sag=sag},'SAG enregistré',stash)
 }
 if(action==='case'){delete w.origin;if(n===9)w.s='front';id=n;w.next=w.set[w.s][w.k]??null;refresh(true)}
 if(action==='read'){const [,s,k]=cases[id];w.set[s][k]=n;refresh()}
 if(action==='digit'){
    const el=$('#psi');let value=el.dataset.val||''
    if(arg==='effacer')value=value.slice(0,-1)
    else if(/^[0-9]{0,3}([.][0-9]{0,2})?$/.test(value+arg))value+=arg
    el.dataset.val=value
    const good=known(value)&&+value>=+targetInput.min&&+value<=+targetInput.max&&(targetInput.step==='0.01'||Number.isInteger(+value*10))
    el.querySelector('b').textContent=(value.replace('.',',')||'—')+(value&&!good?' · à vérifier':'')
    $('[data-a="psi"]').disabled=!good
 }
 if(action==='psi'){targetInput.value=String(Number($('#psi').dataset.val));dialog.close();editValue(targetInput)}
 if(action==='step')step(button.parentElement.querySelector('input'),n)
 if(action==='help')modal(fieldName(dir,arg),`<p>${fields[arg][2]}</p><p>${arg==='sag'?(dir==='front'?'Repère FOX de 15 à 20 %. Sur 160 mm, cela correspond à 24 à 32 mm.':'Repère FOX de 25 à 30 % de la course de la tige.'):'Les limites de saisie sont indicatives. Respecte les limites de ton équipement.'}</p>${dir.startsWith('t')?'':foxLink(dir)}`)
 if(action==='begin'&&eligible()&&checkInputs()){
   const a=suggestion();if(!a)return
   const value=id===12?null:id===11?w.next:a.before[a.s][a.k]
   await commit(f=>begin(f,t,id,value,w),'Fiche en cours',()=>{
     const r=w.resume
     if(r&&r.id===id&&r.t===t&&!changes(r.set,d.pending.after).length)({outcome,actual,selected,memo}=r)
     else clearBilan()
     delete w.resume;stash()
   })
 }
 if(action==='rate'){outcome=['Mieux','Pareil','Moins bien'][n];refresh()}
 if(action==='tag'){const tag=[...axes,'Talonnage'][n];selected=selected.includes(tag)?selected.filter(x=>x!==tag):[...selected,tag];refresh()}
 if(action==='notes'){actual=actual?null:copy(d.pending.current||neutral());refresh()}
 if(action==='decision'||action==='stop'){
   const keep=!!n
   modal(keep?'Conserver cette version ?':'Retour au réglage initial',`${delta(d.pending,!keep)}
   <p>${keep?'Confirme que ce réglage est en place sur ton vélo.':'Remets la valeur initiale avant de confirmer.'} La fiche sera conservée dans ton historique.</p>
   ${btn('end:'+(keep?1:0)+':'+(action==='stop'?1:0),'Confirmer et enregistrer','primary','check')}`)
 }
 if(action==='end')await commit(f=>finish(f,['', 'Interrompu','Référence'][+dir]||outcome,!!n,memo,selected,actual),'Fiche enregistrée',()=>{init();filter=terrainFilter=kind='all';spot=surface='';view=0;page='sheet'})

 if(action==='aider'&&!block()){
   if(!checkInputs())return
   const a=setupReference(editor,true),prep=copy(editor)
   for(const s of ['tf','tr'])if(!known(editor[s].bar)&&known(a[s].bar)&&valid(s,'bar',a[s].bar)){const [lo,hi]=equipmentBounds(d.garage,editor,s,'bar');if(a[s].bar>=lo&&a[s].bar<=hi)prep[s].bar=a[s].bar}
   for(const s of ['front','rear'])for(const k of ['pressure','lsr','hsr','lsc','hsc']){
     const [lo,hi]=equipmentBounds(d.garage,editor,s,k)
     if(!known(editor[s][k])&&known(a[s][k])&&a[s][k]>=lo&&a[s][k]<=hi)prep[s][k]=a[s][k]
   }
   if(!changes(editor,prep).length)return toast('Aucun autre repère applicable.')
   config='C';editor=prep;rememberDraft();render();$('.manualPanel').scrollIntoView({block:'start'})
   
 }
 if(action==='save-edit'&&!block()){
   if(!checkInputs())return
   const liste=changes(d.B,editor)
   if(!liste.length)return toast('Aucun changement à enregistrer.')
   modal('Vérifier sur le vélo',`<p class="sheetHint">Coche uniquement les réglages appliqués sur ton vélo. Les valeurs à mi-course sont des repères calculés.</p><div class="mass"><label><input id="bulk" data-a="bulk" type="checkbox">Tout sélectionner</label><b id="total" role="status">0/${liste.length}</b>${hint('Validation','Confirme seulement les changements effectués. Mesure à nouveau le SAG après un changement de pression.')}</div>
   <div class="verifyList">${liste.map(({s,k,from,to},i)=>`<label class="verification"><input type="checkbox" value="${i}"><span>${parts[s]} · ${fieldName(s,k)}</span><b>${unit(k,from)==='—'?'':esc(unit(k,from))+' → '}${esc(unit(k,to))}</b></label>`).join('')}
   <label>Nom facultatif<input id="reason" placeholder="Relevé manuel" maxlength="64"></label></div>
   <div class="confirmBar">${btn('manual','Confirmer la sélection','primary','save','disabled')}</div>`)
   const bulk=$('#bulk')
   bulk.onchange=()=>{
     const boxes=dialog.querySelectorAll('.verification input')
     boxes.forEach(b=>b.checked=bulk.checked);boxes[0].onchange()
   }
   for(const box of dialog.querySelectorAll('.verification input'))box.onchange=()=>{
     const nb=dialog.querySelectorAll('.verification input:checked').length
     $('#total').textContent=nb+'/'+liste.length
     bulk.checked=nb===liste.length
     bulk.indeterminate=nb>0&&nb<liste.length
     dialog.querySelector('[data-a="manual"]').disabled=!nb
   }
 }
 if(action==='manual'){
   const choix=[...dialog.querySelectorAll('.verification input:checked')].map(b=>+b.value)
   await commit(f=>{
     confirmer(f,editor,choix,$('#reason').value.trim())
     if(followUp&&f.rides[0]?.end===followUp)f.rides[0].followUp={set:copy(f.B),date:Date.now(),version:f.versions.length}
   },'',()=>{
     rememberDraft();resetEditor();page=followUp?'sheet':'ride';followUp=null;benchmark()
   })
 }
 if(action==='compare'){pair=[d.versions.length-1,d.versions.length];compare()}
 if(action==='version'){
   const v=d.versions[n-1]
   modal(num(n)+' · '+esc(v.reason),`<p>${dt(v.date)} · ${esc(v.bike)} · ${esc(v.weight||'—')} kg · ${esc(v.edition||'Édition non enregistrée')}</p>
   ${n>1?'<h3>Écarts avec la version précédente</h3>'+summaryTable(d.versions[n-2].set,v.set,true):'<p>Premier relevé</p>'}
   <h3>Réglage complet</h3>${summaryTable(v.set)}
   ${n===d.versions.length?'':btn('load:'+n,'Réutiliser cette version','primary','undo')}`)
 }
 if(action==='load')propose(d.versions[n-1].set,'Reprise de '+num(n))
 if(action==='inspect'){view=n;move('sheet')}
 if(action==='print')window.print()
 if(action==='repeat'&&!block()){
   const r=d.rides[view]
   init()
   if(r.context){w.context={...r.context,date:dateNow()};resetForecast(w.context);w.context.weather='';w.context.temp='';w.context.ground=''}
   t=r.t
   if(r.points)w.points=copy(r.points)
   move('ride')
 }
 if(action==='reuse')propose(d.rides[n].after,'Reprise d’essai · '+terrains[d.rides[n].t])
 if(action==='restore')await commit(f=>version(f,restore.set,restore.reason),'Version réutilisée',()=>{page='ride';resetEditor()})
 if(action==='backup')backup()
 if(action==='install-guide')modal('Installer Gravity sur iPhone',`
   <ol class="installSteps"><li>Ouvre cette page dans <b>Safari</b>, puis touche <b>Partager</b>.</li>
   <li>Choisis <b>Sur l’écran d’accueil</b> et active <b>Ouvrir comme app web</b>.</li>
   <li>Touche <b>Ajouter</b>, puis ouvre l’icône <b>MTB Gravity</b> avec une connexion pour le premier lancement.</li></ol>
   <p>Safari et l’app peuvent avoir des carnets séparés. Si tu as déjà des essais, exporte-les ici. Importe le fichier dans l’app depuis <b>Sauvegarde</b>.</p>
   ${btn('backup','Ouvrir les sauvegardes','primary','downfile')}`)
 if(action==='export')download()
 if(action==='legacy'){
   if(d.legacy)return modal('Copie déjà présente','<p>La copie initiale est conservée.</p>')
   try{const raw=legacyRead();if(!Object.values(raw).some(Boolean))return modal('Aucune donnée 0.4','<p>Aucune ancienne sauvegarde dans ce navigateur.</p>')
   await commit(f=>f.legacy=raw,'Copie conservée')}catch{modal('Lecture impossible','<p>Vérifie les permissions de stockage du navigateur.</p>')}
 }
 if(action==='import-ok'){
   download()
   await commit(f=>{const rev=f.rev;for(const k of Object.keys(f))delete f[k];Object.assign(f,restore,{rev})},'Import terminé',()=>{page='ride';init()})
 }
})
document.addEventListener('input',e=>{
 const i=e.target
 if(i.closest('form#garage,form#rider'))dirty=true
 if(i.name?.startsWith('pref.'))i.parentElement.querySelector('output').value=i.value
 if(i.id==='memo'){memo=i.value;stash()}
 if(i.dataset.ctx){
  const c=w.context,k=i.dataset.ctx
  if(k==='place'){delete c.geo;c.altitude='';foundPlaces=[]}
  if(['place','date','time'].includes(k)){
    resetForecast(c)
    $('#sky').innerHTML=sky(c)
  }
  if(k==='temp'||k==='altitude'){requestId++;delete c.forecast}
  c[k]=i.value
  if($('#geo-status'))$('#geo-status').innerHTML=geoStatus(c)
  stash()
 }
 if(i.dataset.axis)updateAxes(i.dataset.axis,+i.dataset.n,+i.value)
 if(i.dataset.key)editValue(i)
 if(i.name==='g.frontTire'||i.name==='g.rearTire'){
   const prefix=i.name==='g.frontTire'?'tf':'tr'
   for(const suffix of ['Bar','Source'])i.form.elements.namedItem('g.'+prefix+suffix).value=''
 }
 if(i.dataset.tyre){
  const s=i.dataset.tyre
  const read=k=>document.querySelector('[data-tyre="'+s+'"][data-piece="'+k+'"]').value.trim()
  const gum=read('compound')
  editor[s].casing=read('casing')+(gum?' · '+gum:'')
  refreshValues(s)
 }
 if(i.dataset.field){
  const [s,k]=i.dataset.field.split('-')
  const set=page==='settings'?editor:w.set
  set[s][k]=i.value.trim()
  refreshValues(s)
 }

})
function applyCatalog(form,field,value){
 const put=(key,v)=>{const el=form.elements.namedItem('g.'+key);if(el)el.value=v??''}
 function equip(k,ref){
  const x=catalogData.parts.find(p=>p.id===ref&&p.kind===slots[k])
  put(k+'Ref',x?.id)
  if(!x){
    for(const suf of ['Year','Brand','Model','Edition','Id','Travel','Casing','Compound','Generation'])put(k+suf,'')
    if(k==='fork')put('variant','')
    put(k,'');return
  }
  const old=form.elements.namedItem('g.'+k)?.value??d.garage[k]
  put(k,x.label)
  for(const name of ['brand','model','year','edition','compound','casing','generation'])put(k+name[0].toUpperCase()+name.slice(1),x[name])
  if(old!==x.label){
    if(k==='fork'||k==='shock')put(k+'Travel','')
    if(k==='motor'){put('firmware',x.software);put('torque','')}
    if(k==='fork'||k==='shock'){put(k+'Id','');if(k==='fork')put('variant','')}
    if(slots[k]==='tire')for(const v of ['Bar','Source','Min','Max'])put((k==='frontTire'?'tf':'tr')+v,'')
  }
 }
 if(field==='catalogId'){
  $('#buildChoice').replaceChildren()
  const b=catalogData.bikes.find(x=>x.id===value)
  if(!b)return
  put('brand',b.brand);put('bikeModel',b.model);put('bikeVersion',b.edition);put('bikeYear',b.year)
  put('bike',[b.brand,b.model,b.edition].join(' '))
  const examples=Object.entries(b.build)
  if(examples.length){
   const box=$('#buildChoice')
   box.innerHTML='<label class="tick"><input type="checkbox" id="takeBuild"> Reprendre les équipements proposés</label><small>'+esc(examples.map(([,id])=>catalogData.parts.find(x=>x.id===id)?.label).join(' · '))+'</small><p class="fine">Exemples à vérifier. Les pièces remplacées perdent leurs relevés actifs. Les versions passées restent disponibles.</p>'
   box.querySelector('input').onchange=e=>{
    box.querySelectorAll('input[type=hidden]').forEach(x=>x.remove())
    if(!e.target.checked)return
    for(const [k,id] of examples){
     for(const suffix of ['','Ref','Brand','Model',...(k==='motor'?['Generation']:slots[k]==='tire'?['Compound','Casing']:['Year','Edition','Id'])]){
       const input=document.createElement('input')
       input.type='hidden';input.name='g.'+k+suffix;input.value=d.garage[k+suffix]??'';box.append(input)
     }
     for(const key of k==='motor'?['firmware','torque']:k==='fork'?['variant']:[]){
       const input=document.createElement('input')
       input.type='hidden';input.name='g.'+key;input.value=d.garage[key]??'';box.append(input)
     }
     equip(k,id)
     if(k==='fork'||k==='shock'){
       const el=document.createElement('input')
       el.type='hidden';el.name='g.'+k+'Travel';el.value=fact(id,'travel')??'';box.append(el)
     }
    }
   }
  }
  toast('Modèle repris · vérifie chaque équipement')
 }else if(field.endsWith('Ref')){
    form.querySelector('.customPart').hidden=!!value
    const key=field.slice(0,-3)
    equip(key,value)
    if($('#tech'))$('#tech').innerHTML=sheetData(value)
    $('#overrides')?.remove()
    if($('#personal')){
      $('#personal').open=!tech(value)
      if(fact(value,'travel'))put(key+'Travel',fact(value,'travel'))
      const side=key==='fork'?'front':'rear'
      for(const suffix of ['Max','Min',...Object.keys(nominal[side]).map(k=>'Max'+k)])put(side+suffix,'')
    }
 }
}
document.addEventListener('change',async e=>{
 const i=e.target
 if(i.name?.startsWith('g.')){dirty=true;applyCatalog(i.form,i.name.slice(2),i.value)}
 if(i.name?.startsWith('feel-')){w.feelings[i.name.slice(5)]=i.value;stash()}
 if(i.name?.startsWith('set-')){
   const [,s,k]=i.name.split('-')
   const set=page==='settings'?editor:w.set
   set[s][k]=i.value;refreshValues(s)
 }
 if(i.name==='partner')partner=+i.value
 if(i.name==='ms'||i.name==='mk'){
   if(i.name==='ms'){w.s=i.value;w.k=w.s.startsWith('t')?'bar':'pressure'}
   else w.k=i.value
   w.next=w.set[w.s][w.k]??null;refresh()
 }
 if(i.name==='filter'){filter=i.value;render()}
 if(i.name==='terrainFilter'){terrainFilter=i.value;render()}
 if(i.name==='spot'){spot=i.value;render()}
 if(i.name==='surface'){surface=i.value;render()}
 if(i.name==='kind'){kind=i.value;render()}
 if(['v0','v1'].includes(i.name)){pair[+i.name[1]]=+i.value;compare()}
 if(i.id==='import'&&i.files[0]){
   if(block())return
   try{
    if(i.files[0].size>20000000)throw Error()
    restore=convert(JSON.parse(await i.files[0].text()))
    modal('Remplacer le carnet local ?',`<p>${restore.versions.length} version(s) et ${restore.rides.length} essai(s) à importer. Une copie de ton carnet actuel sera proposée avant remplacement. Pour garantir sa conservation, exporte-le d’abord.</p>${btn('export','Exporter le carnet actuel')+btn('import-ok','Confirmer le remplacement','primary')}`)
   }catch{modal('Import impossible','<p>Fichier invalide ou trop volumineux. Ton carnet reste intact.</p>')}
 }
})

document.addEventListener('toggle',e=>{
 const el=e.target
 if(el.tagName!=='DETAILS'||!el.open||!main.contains(el))return
 for(const x of main.querySelectorAll('details[open]'))if(x!==el&&!x.contains(el)&&!el.contains(x))x.open=false
 if(el.dataset.component)side=el.dataset.component
 if(el.getBoundingClientRect().top<60)el.scrollIntoView({block:'start'})
},true)
document.addEventListener('invalid',e=>{const el=e.target.closest('details');if(el)el.open=true},true)
document.addEventListener('submit',async e=>{
 e.preventDefault()
 const rider=e.target.id==='rider'
 if(!rider&&e.target.id!=='garage'||block())return
 const form=new FormData(e.target)
 const prior=copy(d.B)
 await commit(f=>{
   if(rider){
     if(!known($('[data-key="weight"]').value))throw Error('Indique ton poids équipé.')
     f.profile.weight=$('[data-key="weight"]').value
     f.profile.terrains={};f.profile.preferences={}
   }
   for(const [key,value] of form){
     const [kind,k]=key.split('.')
     if(kind==='g')f.garage[k]=value.trim()
     if(kind==='p')f.profile[k]=value.trim()
     if(kind==='terrain')f.profile.terrains[k]=true
     if(kind==='pref')f.profile.preferences[k]=+value
   }
   if(rider)return
   for(const s of Object.keys(parts)){
    if(+f.garage[s+'Min']>+(f.garage[s+'Max']||bounds(s,s.startsWith('t')?'bar':'pressure')[1]))throw Error(parts[s]+' · minimum supérieur au maximum')
   }
   if(!f.garage.bike||fleet(f).slice(1).some(x=>x.name.toLowerCase()===f.garage.bike.toLowerCase()))throw Error('Indique un nom de vélo distinct.')
   const next=copy(f.B)
   for(const [s,k] of Object.entries({front:'fork',rear:'shock',tf:'frontTire',tr:'rearTire'})){
     if((next[s].model||'')!==(f.garage[k]||'')||['Ref','Year','Casing','Compound'].some(x=>(d.garage[k+x]||'')!==(f.garage[k+x]||''))){
       next[s]={model:f.garage[k]||''}
       for(const suffix of ['Max','Min',...Object.keys(nominal[s]||{}).map(x=>'Max'+x)]){
          if(String(f.garage[s+suffix])===String(d.garage[s+suffix]))delete f.garage[s+suffix]
       }
       if(s.startsWith('t')&&d.garage[k]&&f.garage[s+'Source']===d.garage[s+'Source']&&f.garage[s+'Bar']===d.garage[s+'Bar']){
          f.garage[s+'Source']='';f.garage[s+'Bar']=''
       }
     }
   }
   for(const [s,k] of [['tf','frontTire'],['tr','rearTire']]){
     const tire=[f.garage[k+'Casing'],f.garage[k+'Compound']].filter(Boolean).join(' · ')
     if(tire&&tire!==[d.garage[k+'Casing'],d.garage[k+'Compound']].filter(Boolean).join(' · '))next[s].casing=tire
   }
   if(changes(f.B,next).length){
     if(hasReading(f.B))version(f,next,'Mise à jour du matériel')
     else f.B=next
   }
 },rider?'Profil enregistré':'Vélo enregistré',()=>{
   dirty=false;piece=null;page='bike'
   if(page==='settings')editor=copy(d.B)
   const updated=copy(d.B)
   for(const s of Object.keys(parts)){
     if(w.set[s].model!==d.B[s].model||w.set[s].casing!==d.B[s].casing)w.set[s]=copy(updated[s])
     else for(const k of keys(s))if(!textKey(k)&&!known(d.B[s][k])&&w.set[s][k]===prior[s][k]){
       if(updated[s][k]===undefined)delete w.set[s][k];else w.set[s][k]=updated[s][k]
     }
   }
   if(rider){
     if(!stage&&t===null)w.context.type=types.includes(d.profile.practice)?d.profile.practice:w.context.type
     w.points=priorities(w.context.type,d.profile)
   }else{
     for(const s of Object.keys(parts))if(w.set[s].model!==d.B[s].model)w.set[s]=copy(d.B[s])
     id=null
   }
   if(!rider)w.set=copy(d.B)
   stash()
 })
})

async function startCarnet(){
 globalThis.gravityBoot?.stage('STORAGE')
 try{
  d=await load(owner)
 }catch{
  if(owner){globalThis.gravityBoot?.fail('STORAGE');return}
  tmp=true;$('#alert').textContent='Stockage indisponible. Mode temporaire, pense à exporter tes données.'
 }
 try{
  globalThis.gravityBoot?.stage('RENDER')
  recover()
  if(!d.rev&&!d.versions.length&&!d.rides.length&&!stage&&!d.pending)page='guide'
  else if(!d.pending&&!stage&&t===null)page='bike'
  render()
  if(beta&&!owner&&page==='guide'&&!d.rev&&!stage){
   modal('Bienvenue dans MTB Lab',`<section class="preferences"><p role="status">${esc(notice)}</p>${providers()}</section>`)
  }else if(owner&&signedIn){
   modal('Connexion Google réussie',`<section class="preferences"><p role="status">Ton compte est connecté. ${sync.enabled?'La synchronisation privée est activée.': 'Tu peux activer la synchronisation privée dans Paramètres.'} Utilise uniquement des données fictives.</p>${btn('close','Continuer','primary')}${btn('logout','Déconnexion')}</section>`)
  }else if(notice)toast(notice)
  globalThis.gravityBoot?.ready()
 }catch{
  globalThis.gravityBoot?.fail('RENDER');return
 }
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js?build=1711',{updateViaCache:'none'}).catch(()=>$('#alert').textContent='Mode hors ligne indisponible dans ce navigateur.')
 // Lecture seule avant consentement ; aucun blocage de l’affichage.
 if(owner)void sync.discover()
 synchroniser().then(next=>{if(next){publication=next;utiliser(next)}}).catch(()=>{})
 masterData().then(next=>{accept(next);extend(catalogData)}).catch(()=>{})
}
void startCarnet().catch(()=>globalThis.gravityBoot?.fail('RENDER'))
