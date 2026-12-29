export const embedded={"edition":1,"contenu":{"bike":"vala-xx","parts":[{"id":"bdu38","slot":"moteur","year":2025,"brand":"Bosch","facts":{},"model":"Performance CX BDU38","source":"https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25","variant":"BDU38"},{"id":"f38","slot":"fourche","year":2025,"brand":"FOX","facts":{"hsc":{"doc":"FOX 38 · GRIP X2","date":"2026-12-28","page":null,"rule":"en ouvrant depuis fermé","unit":"clic","scope":"GRIP X2 de série","value":8,"source":"https://ridefox.com/pages/fox-38","status":"valide"},"hsr":{"doc":"FOX 38 · GRIP X2","date":"2026-12-28","page":null,"rule":"en ouvrant depuis fermé","unit":"clic","scope":"GRIP X2 de série","value":8,"source":"https://ridefox.com/pages/fox-38","status":"valide"},"lsc":{"doc":"FOX 38 · GRIP X2","date":"2026-12-28","page":null,"rule":"en ouvrant depuis fermé","unit":"clic","scope":"GRIP X2 de série","value":18,"source":"https://ridefox.com/pages/fox-38","status":"valide"},"lsr":{"doc":"FOX 38 · GRIP X2","date":"2026-12-28","page":null,"rule":"en ouvrant depuis fermé","unit":"clic","scope":"GRIP X2 de série","value":16,"source":"https://ridefox.com/pages/fox-38","status":"valide"},"max":{"doc":"FOX 36 et 38","date":"2026-12-28","page":null,"rule":"valeur nominale","unit":"psi","scope":"FLOAT et FLOAT E-Bike+ uniquement","value":140,"source":"https://tech.ridefox.com/bike/owners-manuals/2979/fork--2025-36mm-or-38mm","status":"valide"},"travel":{"doc":"Vala 1 MY25 · XX AXS RSV","date":"2026-12-28","page":null,"rule":"valeur nominale","unit":"mm","scope":"Montage de série","value":160,"source":"https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25","status":"valide"},"spacers":{"doc":"FOX 36 et 38","date":"2026-12-28","page":null,"rule":"valeur nominale","unit":"cale","scope":"160 mm FLOAT et FLOAT E-Bike+","value":6,"source":"https://tech.ridefox.com/bike/owners-manuals/2979/fork--2025-36mm-or-38mm","status":"valide"}},"model":"38 Factory GRIP X2","source":"https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25","variant":"Factory GRIP X2 · 160 mm"},{"id":"fx","slot":"amortisseur","year":2025,"brand":"FOX","facts":{"lsc":{"doc":"FOX Float X · Factory","date":"2026-12-28","page":null,"rule":"en ouvrant depuis fermé","unit":"clic","scope":"Factory de série","value":11,"source":"https://ridefox.com/pages/fox-float-x","status":"valide"},"lsr":{"doc":"FOX Float X · Factory","date":"2026-12-28","page":null,"rule":"en ouvrant depuis fermé","unit":"clic","scope":"Factory de série","value":16,"source":"https://ridefox.com/pages/fox-float-x","status":"valide"},"max":{"doc":"FOX FLOAT SL et FLOAT X","date":"2026-12-28","page":null,"rule":"valeur nominale","unit":"psi","scope":"FLOAT X","value":350,"source":"https://tech.ridefox.com/bike/owners-manuals/2983/shock--2025-float-sl-and-float-x","status":"valide"},"lever":{"doc":"FOX FLOAT SL et FLOAT X","date":"2026-12-28","page":null,"rule":"valeur nominale","unit":"position","scope":"Ouvert / ferme","value":2,"source":"https://tech.ridefox.com/bike/owners-manuals/2983/shock--2025-float-sl-and-float-x","status":"valide"},"length":{"doc":"Vala 1 MY25 · XX AXS RSV","date":"2026-12-28","page":null,"rule":"valeur nominale","unit":"mm","scope":"Montage de série","value":205,"source":"https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25","status":"valide"},"travel":{"doc":"Vala 1 MY25 · XX AXS RSV","date":"2026-12-28","page":null,"rule":"valeur nominale","unit":"mm","scope":"Montage de série","value":60,"source":"https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25","status":"valide"}},"model":"Float X Factory","source":"https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25","variant":"Factory · 205 × 60"},{"id":"grav27","slot":"pneu_ar","year":2025,"brand":"Schwalbe","facts":{"width":{"doc":"Vala 1 MY25 · XX AXS RSV","date":"2026-12-28","page":null,"rule":"valeur nominale","unit":"pouce","scope":"Montage de série","value":2.5,"source":"https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25","status":"valide"}},"model":"Magic Mary","source":"https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25","variant":"Gravity Radial Soft 27.5"},{"id":"trail29","slot":"pneu_av","year":2025,"brand":"Schwalbe","facts":{"width":{"doc":"Vala 1 MY25 · XX AXS RSV","date":"2026-12-28","page":null,"rule":"valeur nominale","unit":"pouce","scope":"Montage de série","value":2.5,"source":"https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25","status":"valide"}},"model":"Magic Mary","source":"https://www.santacruzbicycles.com/en-eu/pages/product-support/vala-1-my25","variant":"Trail Radial Ultra Soft 29"}],"sizes":"S M L XL XXL","status":"valide","document":"Vala MY25 · XX AXS RSV","collected":"2026-12-28","generation":"Vala 1"}}
const cache='mtb-stable-technical-1'
const kinds={fourche:'fork',amortisseur:'shock',moteur:'motor',pneu_av:'tire',pneu_ar:'tire'}
const units={max:'psi',min:'psi',travel:'mm',length:'mm',spacers:'cale',lever:'position',width:'pouce',lsr:'clic',hsr:'clic',lsc:'clic',hsc:'clic'}
export function check(doc){
 const c=doc?.contenu
 if(!Number.isSafeInteger(doc?.edition)||doc.edition<1||c?.status!=='valide'||!Array.isArray(c.parts))throw Error('Édition invalide')
 const ids=new Set()
 for(const p of c.parts){
  if(typeof p.id!=='string'||!/^[a-z0-9-]+$/.test(p.id)||ids.has(p.id)||!Object.hasOwn(kinds,p.slot)||!Number.isInteger(p.year)||
    ![p.brand,p.model,p.variant].every(x=>typeof x==='string'&&x.length>0&&x.length<120)||!/^https:\/\//.test(p.source))throw Error('Produit invalide')
  ids.add(p.id)
  for(const [key,f] of Object.entries(p.facts)){
   if(f.status!=='valide'||!f.scope||!f.rule||!f.date||!f.doc||!/^https:\/\//.test(f.source)||!units[key]||f.unit!==units[key]||!Number.isFinite(f.value)||f.value<=0||
      (f.unit==='clic'&&(!Number.isInteger(f.value)||f.value>32)))throw Error('Donnée non validée')
  }
 }
 for(const v of embedded.contenu.parts){
  const item=c.parts.find(p=>p.id===v.id&&p.slot===v.slot&&p.year===v.year&&p.model===v.model)
  if(!item||Object.keys(v.facts).some(k=>!item.facts[k]))throw Error('Édition incomplète')
 }
 return doc
}
let doc=embedded
export let status='embarqué'
try{doc=check(JSON.parse(localStorage.getItem(cache)));status='en cache'}catch{}
export function accept(next){
 check(next)
 if(next.edition<doc.edition)throw Error('Ancienne édition')
 if(next.edition===doc.edition&&JSON.stringify(next)!==JSON.stringify(doc)){
  const ordered=o=>o&&typeof o==='object'?Object.fromEntries(Object.keys(o).sort().map(k=>[k,ordered(o[k])])):o
  if(JSON.stringify(ordered(next))!==JSON.stringify(ordered(doc)))throw Error('Édition modifiée')
 }
 doc=next;status='synchronisé'
 try{localStorage.setItem(cache,JSON.stringify(next))}catch{status='sans cache'}
}
export const tech=id=>doc.contenu.parts.find(p=>p.id===id)??additions.find(p=>p.id===id)
export const fact=(id,k)=>tech(id)?.facts[k]?.value
export const revision=()=>doc.edition
export function extend(catalog){
 for(const p of [...doc.contenu.parts,...additions]){
  if(!catalog.parts.some(x=>x.id===p.id))catalog.parts.push({id:p.id,brand:p.brand,model:p.model,kind:kinds[p.slot],label:[p.brand,p.model,p.variant].join(' '),year:p.year,edition:p.variant,manual:p.source})
 }
 return catalog
}

// Complément documentaire en recette. L'édition distante et son validateur restent intacts.
const pdf='https://www.sram.com/globalassets/document-hierarchy/service-manuals/rockshox/front-suspension/2025-specifications-fourches.pdf'
const scope='FS-ZEB-ULT-A3 · 29 Boost · DebonAir+ ButterCups · 160 mm'
const entry=(value,unit,rule,page)=>({value,unit,scope,rule,doc:'SRAM · Spécifications fourches 2025',date:'2026-12-29',status:'documenté · revue en attente',source:pdf+page})
const additions=[{
 id:'zeb-ult-a3-29-160',brand:'RockShox',model:'ZEB Ultimate 29 · 160 mm',year:2025,slot:'fourche',
 variant:scope+' · Charger 3.1 RC2',source:'https://www.sram.com/fr/rockshox/models/fs-zeb-ult-a3',
 facts:{travel:entry(160,'mm','Débattement de cette déclinaison',''),max:entry(148,'psi','Plafond du ressort pneumatique','#page=12'),spacers:entry(5,'cale','Nombre maximal pour cette course','')},
 guide:{source:pdf+'#page=12',ranges:[[55,63,45,54],[63,72,54,62],[72,81,62,70],[81,90,70,78],[90,99,78,87]],electric:10}
}]
export function pressureGuide(g,profile,set){
 const p=tech(g.forkRef),w=Number(profile.weight)
 if(!p?.guide||g.fork!==set.front.model||Number(g.forkYear)!==p.year||Number(g.forkTravel)!==p.facts.travel.value||!(w>0))return
 const {ranges,electric}=p.guide
 const band=ranges.find(([min,max],i)=>w>=min&&(w<max||(i===ranges.length-1&&w===max)))
 const range=offset=>band?(band[2]+offset)+'–'+(band[3]+offset):w<ranges[0][0]?'< '+(ranges[0][2]+offset):'≥ '+(ranges.at(-1)[3]+offset)
 return {label:range(g.motor?electric:0)+' psi',note:g.motor?'VTTAE · majoration SRAM incluse':'VTT · pour un VTTAE, ajouter '+electric+' psi',source:p.guide.source}
}
