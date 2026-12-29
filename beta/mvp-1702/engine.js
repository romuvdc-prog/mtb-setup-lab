import {fact,revision,pressureGuide} from './technical.js?build=1710'
export const source='https://tech.ridefox.com/bike/owners-manuals/2979/fork--2025-36mm-or-38mm';
const embedded=[[120,130,72,81,9,8],[130,140,76,85,8,7],[140,150,80,89,7,7],[150,160,84,93,7,6],[160,170,89,98,7,6],[170,180,93,102,7,5],[180,190,97,106,6,4],[190,200,102,111,5,4],[200,210,106,115,4,3],[210,220,110,119,3,2],[220,230,114,123,3,1],[230,240,119,128,2,0],[240,250,123,132,1,0]];
let edition=null
export const catalogue=()=>('Technique '+revision()+' · ')+(edition?'FOX 2025 · édition '+edition.edition:'FOX 2025 · base embarquée')
export function utiliser(doc){edition=doc}
export function baseline(g,p){const w=Number(p.weight)*2.2046226218;const r=(edition?.contenu.rows??embedded).find((r,i)=>w>=r[0]&&(w<r[1]||(i===12&&w<=r[1])));if(g.fork!=='FOX 38 Factory GRIP X2'||g.forkYear!=='2025'||!['FLOAT','FLOAT E-Bike+'].includes(g.variant)||!r)return null;return {pressure:r[g.variant==='FLOAT'?2:3],lsr:r[4],hsr:r[5],lsc:edition?.contenu.compression[0]??10,hsc:edition?.contenu.compression[1]??5,sag:'15–20 %',source,weight:p.weight,variant:g.variant};}

export const terrains=['Cailloux','Racines','Freinage','Compressions','Sauts','Gaps']
export const parts={front:'Fourche',rear:'Amortisseur',tf:'Pneu avant',tr:'Pneu arrière'}
export const fields={
 model:['Modèle','','Référence précise du composant.'],
 bar:['Pression','bar','Relève la pression à froid. Vérifie les limites du pneu, de la jante et du montage.'],
 width:['Section','″','Largeur nominale du pneu en pouces.'],
 casing:['Carcasse','','Carcasse et gomme indiquées sur le flanc.'],
 mounting:['Montage','','Tubeless, chambre ou insert.'],
 lever:['Levier','','Position du levier de l’amortisseur.'],
 
 pressure:['Pression','psi','L’air porte ton poids. Après tout changement, mesure de nouveau le SAG avec ton équipement.'],
 sag:['SAG mesuré','%','Part de la course utilisée à l’arrêt, en position sur le vélo. À l’arrière, mesure sur la tige et divise par sa course réelle.'],
 lsr:['Rebond basse vitesse','clics','Règle la vitesse à laquelle la suspension revient après un choc. Ouvrir accélère le retour.'],
 lsc:['Compression basse vitesse','clics','Freine les mouvements lents de la suspension, par exemple quand tu freines ou que tu prends un appui.'],
 hsr:['Rebond haute vitesse','clics','Freine le retour rapide après un gros enfoncement. Trop rapide, il peut te projeter.'],
 hsc:['Compression haute vitesse','clics','Freine les enfoncements rapides sur les impacts secs. La vitesse désigne le mouvement de la fourche.'],
 spacers:['Cales de volume','cales','À relever si tu les connais. Les interventions internes demandent la notice précise du matériel.']
}
export const textKey=k=>['model','casing','mounting','lever'].includes(k)
export const keys=s=>s==='front'?['model','pressure','sag','lsr','hsr','lsc','hsc','spacers']:s==='rear'?['model','pressure','sag','lsr','lsc','lever','spacers']:['model','bar','width','casing','mounting']
export const fieldName=(side,k)=>side==='rear'&&k==='lsr'?'Rebond':fields[k][0]
export const known=v=>['number','string'].includes(typeof v)&&v!=null&&v!==''&&Number.isFinite(+v)
export const unit=(k,v)=>textKey(k)?String(v||'—'):known(v)?String(+v).replace('.',',')+' '+fields[k][1].replace(/s$/,Math.abs(+v)<=1?'':'s'):'—'
export const bounds=(s,k)=>k==='bar'?[0.01,8]:k==='width'?[0.1,6]:k==='pressure'?[1,s==='front'?140:350]:k==='sag'?[0,100]:k==='spacers'?[0,6]:[0,32]
export function valid(s,k,v){
 if(textKey(k))return typeof v==='string'&&v.length<=200
 const [a,b]=bounds(s,k)
 return known(v)&&+v>=a&&+v<=b&&(['pressure','sag','bar','width'].includes(k)||Number.isInteger(+v))
}
export function changes(a,b){
 return Object.keys(parts).flatMap(s=>keys(s).filter(k=>unit(k,a[s]?.[k])!==unit(k,b[s]?.[k])).map(k=>({s,k,from:a[s]?.[k],to:b[s]?.[k]})))
}
export const copy=x=>JSON.parse(JSON.stringify(x))
export const blank=()=>({front:{},rear:{},tf:{},tr:{}})
export const cases=[
 ['Ça tape dans les mains','front','hsc',1,'Un impact sec peut être trop freiné. Ouvrir un peu la compression rapide laisse la fourche mieux absorber la pierre.','Vérifie si les coups dans les mains diminuent, sans utiliser trop de course.'],
 ['La fourche reste enfoncée','front','lsr',1,'Si les chocs se suivent, la fourche peut manquer de temps pour remonter. Ouvrir accélère son retour.','Passe sur la même série. La fourche doit retrouver de la course sans rebondir.'],
 ['L’arrière saute de bosse en bosse','rear','lsr',-1,'Si la selle remonte brusquement après chaque bosse, un retour plus lent peut calmer le vélo.','Regarde si la roue reste mieux en contact sans que le vélo se tasse.'],
 ['La fourche plonge trop','front','lsc',-1,'Freiner charge l’avant. Fermer légèrement la compression lente aide la fourche à rester plus haute.','Au même repère de freinage, vérifie le maintien du guidon et le grip.'],
 ['L’avant glisse sur les petites bosses','front','lsc',1,'Une fourche trop freinée peut mal suivre les petites irrégularités. Vérifie aussi la pression du pneu.','Observe le contact de la roue et surveille une plongée excessive.'],
 ['L’arrière s’écrase en appui','rear','lsc',-1,'Un peu plus de frein en compression lente peut aider le vélo à garder son assiette dans le creux.','Observe le soutien dans le creux sans perdre de motricité à la sortie.'],
 ['La selle me pousse vers l’avant','rear','lsr',-1,'Un retour arrière trop rapide peut te pousser vers le guidon. Fermer ralentit la détente.','Teste sur une petite bosse roulable. La selle doit remonter plus calmement.'],
 ['Le guidon remonte trop fort','front','hsr',-1,'Si la fourche te renvoie après un gros enfoncement, ralentir la détente rapide peut calmer le guidon.','Vérifie la remontée sur une compression douce et connue.'],
 ['L’arrière se tasse au fil des chocs','rear','lsr',1,'Un retour trop lent laisse de moins en moins de course disponible. Ouvrir accélère la remontée.','Vérifie si l’arrière reprend sa hauteur entre deux racines sans te renvoyer.'],
 ['Je talonne franchement','front','sag',0,'Un choc dur en fin de course nécessite un contrôle du SAG, des pressions et du matériel. Un clic au hasard pourrait masquer le problème.','Évite de refaire le saut. En cas de chocs répétés, de bruit ou de fuite, fais contrôler les suspensions.'],
 ['Je manque de grip à l’arrière','rear','lsc',1,'Si la roue peine à suivre le sol, une compression plus ouverte peut l’aider à épouser le relief. Vérifie aussi les pneus.','À assistance et cadence identiques, surveille le patinage et le maintien en appui.']
]
export const symptoms=[[0,1,2,8,9],[4,8,10,1,2,9],[3,4,2,9],[5,3,7,9],[6,7,9],[9,6,7]]
export function trial(set,id,v){
 const [,s,k,delta]=cases[id]
 if(!delta||!valid(s,k,v)||!valid(s,k,+v+delta))return null
 const before=copy(set);before[s][k]=+v
 const after=copy(before);after[s][k]+=delta
 return {before,after,s,k,delta}
}

export const axes=['Confort','Dynamisme','Maintien','Traction','Stabilité','Précision']
export const hints=['Filtrer les petites secousses','Relancer et prendre de l’impulsion','Rester haut dans les appuis','Transmettre le couple au sol','Garder la ligne à vitesse élevée','Placer la roue avant en virage']
export const presets={
 'Enduro':[18,14,18,18,17,15],
 'DH':[14,10,19,14,26,17],
 'Bike Park':[14,20,22,10,19,15],
 'Trail':[23,18,12,22,11,14],
 'Jump':[10,25,25,8,17,15]
}
export const neutral=()=>Array(6).fill(5)
export const six=(a,max)=>Array.isArray(a)&&a.length===6&&a.every(x=>Number.isInteger(x)&&x>=0&&x<=max)
export const budget=a=>six(a,100)&&a.reduce((x,y)=>x+y,0)===100
// Change the selected share. Distribute whole points by largest remainder.
export function allocate(points,index,value,partner=-1){
 if(!budget(points)||!Number.isInteger(index)||index<0||index>5||!Number.isFinite(value))throw Error('Répartition invalide')
 const a=points.slice()
 const others=a.map((_,i)=>i).filter(i=>i!==index&&(partner<0||partner===index||partner===i))
 const available=others.reduce((sum,i)=>sum+a[i],0)
 a[index]=Math.max(0,Math.min(points[index]+available,Math.round(value)))
 const rest=points[index]+available-a[index]
 const shares=others.map(i=>({i,n:available?points[i]*rest/available:rest/others.length}))
 for(const {i,n} of shares)a[i]=Math.floor(n)
 const missing=100-a.reduce((x,y)=>x+y,0)
 shares.sort((x,y)=>(y.n%1)-(x.n%1)||x.i-y.i).slice(0,missing).forEach(({i})=>a[i]++)
 return a
}
// Qualitative hypotheses only. Order matches axes. Never convert psi directly into performance.
const effects=[
 [1,0,-1,0,0,1],[1,1,0,0,-1,0],[0,-1,0,1,1,0],[-1,0,1,0,1,1],
 [1,0,-1,0,0,1],[-1,0,1,-1,1,0],[0,-1,0,0,1,0],[0,-1,0,0,1,1],
 [1,1,0,1,-1,0],[0,0,0,0,0,0],[1,0,-1,1,0,0]
]
export function forecast(current,id,change){
 if(id===12)return current.slice()
 let effect=effects[id]
 if(id===11){
  const {s,k,delta}=change
  const sign=Math.sign(delta)
  effect=(k==='bar'?(s==='tf'?[-1,1,0,0,0,1]:[-1,1,0,-1,0,0]):k==='pressure'?[-1,0,1,0,1,0]:k==='lsr'||k==='hsr'?[0,1,0,0,-1,0]:[1,0,-1,0,0,0]).map(x=>x*sign)
 }
 return current.map((x,i)=>Math.min(10,Math.max(0,x+effect[i])))
}
export const weighted=(points,scores)=>scores.reduce((sum,v,i)=>sum+v*points[i],0)/100
export const relevance=(weights,id)=>weighted(weights,effects[id])
cases.push(['Essai libre','front','pressure',1,'Tu choisis la seule valeur à tester.','Refais le même passage sans changer les autres paramètres.'])
cases.push(['Relevé de référence','front','sag',0,'Conserve un état de départ sans intervention sur le vélo.','Évalue ton vélo sur une section connue.'])
export function models(set,g){
 const out=copy(set)
 for(const [s,k] of Object.entries({front:'fork',rear:'shock',tf:'frontTire',tr:'rearTire'})){
  out[s]??={}
  if(!out[s].model&&g?.[k])out[s].model=String(g[k])
 }
 return out
}
export function syncModels(d){
 const g=d.garage
 for(const [s,k] of [['tf','frontTire'],['tr','rearTire']])if((g[k]||'')!==(d.B[s].model||'')){
   delete g[s+'Source'];delete g[s+'Bar']
 }
 g.fork=d.B.front.model||'';g.shock=d.B.rear.model||''
 g.frontTire=d.B.tf.model||'';g.rearTire=d.B.tr.model||''
}
export function version(d,set,reason){
 const n=d.versions.length+1
 d.B=copy(set)
 syncModels(d)
 d.versions.push({n,edition:d.pending?.edition??catalogue(),rider:copy(d.pending?.rider??d.profile),
   A:copy(d.pending?.A??references(d.garage,d.profile,set)),date:Date.now(),set:copy(set),reason,bike:d.garage.bike,weight:d.profile.weight,garage:copy(d.garage)})
 return n
}
export function manual(set,s,k,value){
 if(!parts[s]||!keys(s).includes(k)||!['pressure','bar','lsr','lsc','hsr','hsc'].includes(k))return null
 const before=copy(set),after=copy(set)
 if(!valid(s,k,before[s][k])||!valid(s,k,value)||+before[s][k]===+value)return null
 after[s][k]=+value
 if(k==='pressure')delete after[s].sag
 const delta=+(value-before[s][k]).toFixed(3)
 if(fields[k][1]==='clics'&&Math.abs(delta)!==1)return null
 return {before,after,s,k,delta}
}
export function begin(d,t,id,value,session={}){
 if(d.pending||!terrains[t]||(!symptoms[t].includes(id)&&![11,12].includes(id)))throw Error('Essai impossible')
 const set=session.set||d.B
 const a=id===12?{before:copy(set),after:copy(set),s:'front',k:'sag',delta:0}:id===11?manual(set,session.s,session.k,value):trial(set,id,value)
 if(!a||invalidEquipment(d.garage,a.before)||invalidEquipment(d.garage,a.after))throw Error('Valeur hors plage · vérifie ton relevé')
 const {context=null,points=presets.Enduro,current=neutral(),rated=false}=session
 if(!budget(points)||!six(current,10))throw Error('Profil invalide')
 if(!d.versions.length||changes(d.B,a.before).length)version(d,a.before,'Relevé avant essai')
 const origin=session.origin
 const collect=id===12&&session.collection===true
 const proposed=collect?copy(current):projection(current,id,a,origin)
 d.pending=copy({...a,edition:catalogue(),t,id,feelings:session.feelings,impactSide:origin===9?session.s:null,origin:id===11||origin===9?origin:null,A:references(d.garage,d.profile,a.before),rider:d.profile,bikeId:d.bikeId||1,date:Date.now(),from:d.versions.length,bike:d.garage.bike,weight:d.profile.weight,garage:d.garage,context,points,current,rated,proposed})
 d.C=collect?null:copy(a.after)
}
export function finish(d,outcome,keep,note,tags,actual=null){
 if(actual!==null&&!six(actual,10))throw Error('Notes invalides')
 if(!d.pending||!['Mieux','Pareil','Moins bien','Interrompu','Référence'].includes(outcome))throw Error('Essai introuvable')
 const p=d.pending
 if(p.id===12)keep=false
 if(p.k==='pressure'&&keep&&!known(p.after[p.s].sag))throw Error('Mesure le nouveau SAG')
 const to=keep?version(d,p.after,terrains[p.t]+' · '+cases[p.id][0]):p.from
 d.rides.unshift(copy({...p,to,outcome,keep,note,tags,actual,end:Date.now()}))
 d.pending=null
 d.C=null
}


// A is a snapshot of starting references, independent of B and C.
export function references(g,p,set){
 const a=blank()
 const guide=pressureGuide(g,p,set)
 if(guide)a.front.guide=guide
 const fork=baseline(g,p) || (!g.variant && baseline({...g,variant:"FLOAT"},p))
 if(sagRange(g,set,'front'))a.front.sag=sagRange(g,set,'front')
 if(fork && g.fork===set.front.model){
   const {pressure,lsr,hsr,lsc,hsc}=fork
   a.front={lsr,hsr,lsc,hsc,sag:[15,20]}
   if(g.variant)a.front.pressure=pressure
 }
 if(g.shock==='FOX Float X Factory'&&g.shock===set.rear.model&&String(g.shockYear)==='2025'){
   a.rear.sag=copy(edition?.contenu.sag??[25,30])
   const psi=Math.round(+p.weight*2.2046226218)
   if(psi>0&&psi<=fact('fx','max'))a.rear.pressure=psi
 }
 for(const s of ['tf','tr']){
   const tire=g[s==='tf'?'frontTire':'rearTire']
   if(tire&&tire===set[s].model&&typeof g[s+'Source']==='string'&&g[s+'Source'].trim()&&valid(s,'bar',g[s+'Bar'])){
    a[s].bar=+g[s+'Bar'];a[s].source=g[s+'Source']
   }
 }
 return a
}
export function priorities(type,p){
 const weights=presets[type]||presets.Enduro
 const prefs=p.preferences||{}
 const raw=weights.map((x,i)=>x*Math.min(5,Math.max(1,Number(prefs[axes[i]]??(i===3?prefs.Grip:3))||3)))
 const sum=raw.reduce((a,b)=>a+b,0)
 const real=raw.map(x=>100*x/sum),out=real.map(Math.floor)
 const order=real.map((x,i)=>i).sort((a,b)=>(real[b]%1)-(real[a]%1))
 for(const i of order.slice(0,100-out.reduce((a,b)=>a+b,0)))out[i]++
 return out
}
export function impact(points,current,proposed){
 return axes.map((name,i)=>({name,points:points[i],diff:proposed[i]-current[i],value:points[i]*(proposed[i]-current[i])/100})).filter(x=>x.diff).sort((a,b)=>b.points-a.points)
}
export function saveSetup(d,type,set,points){
 if(!Object.hasOwn(presets,type)||!budget(points))throw Error('Profil de sortie invalide')
 d.setups??={}
 d.setups[type]=copy({set,points,edition:catalogue(),rider:d.profile,garage:d.garage})
}
export function compatibleSetup(d,type,set){
 const preset=d.setups?.[type]
 return preset&&Object.keys(parts).every(s=>(preset.set[s].model||'')===(set[s].model||''))?preset:null
}


export function lastMatchingRide(d,t,context,change){
 return d.rides.find(r=>r.t===t&&r.context?.place===context.place&&r.context?.ground===context.ground&&
   r.context?.type===context.type&&r.outcome!=='Interrompu'&&r.s===change.s&&r.k===change.k&&
   !changes(r.before,change.before).length&&!changes(r.after,change.after).length)
}
export function projection(current,id,a,origin){
 const guided=id===11&&cases[origin]?.[1]===a.s&&cases[origin][2]===a.k&&cases[origin][3]===a.delta
 return forecast(current,guided?origin:id,a)
}


export function sagRange(g,set,s){
 if(s==='front'&&g.fork===set.front.model&&g.fork==='FOX 38 Factory GRIP X2'&&String(g.forkYear)==='2025')return [15,20]
 if(s==='rear'&&g.shock===set.rear.model&&g.shock==='FOX Float X Factory'&&String(g.shockYear)==='2025')return copy(edition?.contenu.sag??[25,30])
 return null
}
export function diagnose(g,set,s){
 const range=sagRange(g,set,s)
 if(!range)return {state:'unknown'}
 const {sag,pressure}=set[s]
 if(!valid(s,'sag',sag)||!valid(s,'pressure',pressure))return {state:'missing'}
 if(+sag===0||+sag===100)return {state:'check'}
 if(+sag<range[0])return {state:'low'}
 if(+sag<=range[1])return {state:'ok'}
 const limit=equipmentBounds(g,set,s,'pressure')[1]
 const next=Math.min(limit,+(+pressure+(s==='front'?2:5)).toFixed(1))
 return next>pressure?{state:'high',next}:{state:'limit'}
}


// Nominal click counts for these two assemblies. A verified physical stop takes precedence.
export const nominal={front:{lsr:true,hsr:true,lsc:true,hsc:true},rear:{lsr:true,lsc:true}}
export function clickMax(g,set,s,k){
 if(!nominal[s]?.[k])return null
 const part=s==='front'?'fork':'shock'
 if(g[part]!==set[s].model)return null
 const v=Number(g[s+'Max'+k])
 const limit=fact(g[part+'Ref']||(sagRange(g,set,s)?(s==='front'?'f38':'fx'):null),k)??null
 return Number.isInteger(v)&&v>0&&v<=32?v:limit
}
export function equipmentBounds(g,set,s,k){
 const max=clickMax(g,set,s,k)
 if(max)return [0,max]
 const limits=bounds(s,k)
 const fork=s==='front',ref=g[fork?'forkRef':'shockRef']||(sagRange(g,set,s)?(fork?'f38':'fx'):null)
 if((fork||s==='rear')&&set[s].model===g[fork?'fork':'shock']){
  if(k==='pressure'&&fact(ref,'max'))limits[1]=Math.min(limits[1],fact(ref,'max'))
  if(k==='spacers'&&fact(ref,'travel')===+g.forkTravel&&fact(ref,k))limits[1]=fact(ref,k)
  if(fact(ref,k)&&['lsr','lsc','hsr','hsc'].includes(k))limits[1]=fact(ref,k)
 }
 if((k==='pressure'&&set[s].model===g[fork?'fork':'shock'])||k==='bar'&&(set[s].model||'')===(g[s==='tf'?'frontTire':'rearTire']||'')){
  if(+g[s+'Min']>0)limits[0]=+g[s+'Min']
  if(+g[s+'Max']>0)limits[1]=Math.min(limits[1],+g[s+'Max'])
 }
 return limits
}
export function inRange(g,set,s,k,v){
 const [lo,hi]=equipmentBounds(g,set,s,k)
 return valid(s,k,v)&&+v>=lo&&+v<=hi
}
// Use a draft. Never turn a target SAG into a measurement or replace a stored value.
export function preload(d){
 const set=copy(d.B),a=references(d.garage,d.profile,set)
 for(const s of Object.keys(parts)){
  for(const k of keys(s)){
   if(known(set[s][k]))continue
   const max=clickMax(d.garage,set,s,k)
   const v=max?Math.round(max/2):k==='bar'?a[s].bar??(s==='tf'?1.5:1.7):k==='pressure'&&!known(set[s].sag)?a[s].pressure:null
   if(known(v)&&inRange(d.garage,set,s,k,v))set[s][k]=+v
  }
 }
 return set
}
export function invalidEquipment(g,set){
 for(const s of Object.keys(parts))for(const k of keys(s)){
  if(!textKey(k)&&known(set[s][k])&&!inRange(g,set,s,k,set[s][k]))return parts[s]+' · '+fieldName(s,k)
 }
 return ''
}


// Une validation partielle ne touche jamais les lignes restantes.
export function confirmer(d,cible,indices,nom){
 if(d.pending)throw Error('Termine ton essai en cours.')
 const next=copy(d.B),diff=changes(d.B,cible)
 if(!indices.length||indices.some(i=>!Number.isInteger(i)||!diff[i]))throw Error('Sélectionne les réglages vérifiés.')
 for(const i of indices){
   const {s,k,to}=diff[i]
   if(known(to)||textKey(k)&&to)next[s][k]=to
   else delete next[s][k]
 }
 for(const s of Object.keys(parts)){
   const retenu=k=>indices.some(i=>diff[i].s===s&&diff[i].k===k)
   if(diff.some(x=>x.s===s&&x.k==='model')&&indices.some(i=>diff[i].s===s))
     throw Error('Modifie le modèle dans Mon garage avant le relevé.')
   if(retenu('pressure')&&!retenu('sag'))delete next[s].sag
   if(retenu('sag')&&!retenu('pressure')&&diff.some(x=>x.s===s&&x.k==='pressure'))
     throw Error('Vérifie aussi la nouvelle pression avant le SAG.')
 }
 if(invalidEquipment(d.garage,next))throw Error('Vérifie les limites du matériel.')
 version(d,next,nom||'Relevé confirmé')
}

// FOX 2025 FLOAT X · https://tech.ridefox.com/img/help/page1147-Z52T/inline/FLOAT-X-rebound.jpg
// Aux bornes communes à deux lignes, laisser le choix au pilote.
export function floatXRebound(g,set,psi){
 if(g.shock!=='FOX Float X Factory'||set.rear.model!==g.shock||String(g.shockYear)!=='2025'||(g.shockRef&&g.shockRef!=='fx'))return null
 const p=Number(psi)
 if(!(p>0&&p<=300)||p>=120&&p<300&&p%20===0)return null
 const clicks=p<120?10:Math.max(1,9-Math.floor((p-120)/20))
 return clicks<=clickMax(g,set,'rear','lsr')?clicks:null
}
