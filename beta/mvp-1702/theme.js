import {suffix} from './account.js?build=1710'
export const themes=[
 {id:'copper',name:'Gravity Cuivre',bg:'#111313',surface:'#202221',accent:'#dca578'},
 {id:'forest',name:'Forêt alpine',bg:'#0c1715',surface:'#192d27',accent:'#94dbab'},
 {id:'polar',name:'Nuit polaire',bg:'#0c111d',surface:'#1b263b',accent:'#92cafa'},
 {id:'red',name:'Terre rouge',bg:'#1c1111',surface:'#342120',accent:'#ff997e'},
 {id:'carbon',name:'Carbone',bg:'#101112',surface:'#232426',accent:'#d2d4d7'}
]
export const controls=[
 ['shine','Reflet satiné',0,20,8,'%'],['topography','Topographie',0,20,9,'%'],
 ['border','Bordures',0,20,5,'%'],['zoom','Zoom du relief',150,450,300,'%'],['radius','Rayon des cartes',8,26,16,'px']
]
export const defaults={...themes[0],...Object.fromEntries(controls.map(([k,,,,v])=>[k,v]))}
const key='gravity.look.1'+(location.pathname.includes('/beta/')?'.beta.1702.demo':'')+suffix
export const hex=v=>/^#[a-f0-9]{6}$/i.test(v)
function luminance(v){
 return [1,3,5].reduce((n,i,j)=>{
  const x=parseInt(v.slice(i,i+2),16)/255
  return n+[.2126,.7152,.0722][j]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 },0)
}
const contrast=(x,y)=>(Math.max(x,y)+.05)/(Math.min(x,y)+.05)
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
const mix=(c,t,x)=>'#'+rgb(c).map((v,i)=>Math.round(v*(1-x)+rgb(t)[i]*x).toString(16).padStart(2,'0')).join('')
function ink(c){return contrast(luminance(c),0)>=contrast(luminance(c),1)?'#000000':'#ffffff'}
export function issue(t){
 if(!['bg','surface','accent'].every(k=>hex(t[k])))return 'Saisis six chiffres hexadécimaux, par exemple #DCA578.'
 if(!controls.every(([k,,min,max])=>Number.isInteger(t[k])&&t[k]>=min&&t[k]<=max))return 'Paramètre décoratif hors plage.'
 const lit=mix(mix(t.surface,'#ffffff',.025),'#ecdcc8',t.shine/100)
 for(const [label,a,b] of [['Texte sur fond','#ece7df',t.bg],['Texte sur carte','#ece7df',lit],['Accent sur fond',t.accent,t.bg],['Accent sur carte',t.accent,lit]]){
  const ratio=contrast(luminance(a),luminance(b))
  if(ratio<4.5)return label+' · '+ratio.toFixed(2).replace('.',',')+' sur 1, minimum 4,5.'
 }
 return ''
}
export function correction(t){
 let next={...t,id:'custom'}
 for(const k of ['bg','surface','accent'])if(!hex(next[k]))next[k]=defaults[k]
 for(let i=0;i<30&&issue(next);i++){
  const msg=issue(next)
  if(msg.startsWith('Accent'))next.accent=mix(next.accent,'#ffffff',.15)
  else if(msg.includes('fond'))next.bg=mix(next.bg,'#000000',.2)
  else next.surface=mix(next.surface,'#000000',.2)
 }
 return next
}
export function apply(t,root=document.documentElement){
 const style=root.style
 for(const k of ['bg','surface','accent'])style.setProperty('--theme-'+k,t[k])
 for(const [k,,,,,u] of controls)style.setProperty('--theme-'+k,k==='radius'||k==='zoom'?t[k]+u:t[k]/100)
 style.setProperty('--on-accent',ink(t.accent))
 const lit=mix(mix(t.surface,'#ffffff',.025),'#ecdcc8',t.shine/100)
 style.setProperty('--text-secondary',Math.max(luminance(lit),luminance(t.bg))>.055?'#ece7df':'#b4aea5')
 if(root===document.documentElement)document.querySelector('meta[name=theme-color]').content=t.bg
}
function read(){
 try{
  let t=JSON.parse(localStorage.getItem(key))
  if(Array.isArray(t)){
   const [bg,surface,accent,shine,topography]=t
   const match=themes.find(x=>x.bg===bg&&x.surface===surface&&x.accent===accent)
   t={...defaults,bg,surface,accent,shine,topography,id:match?.id||'custom'}
  }
  if(t&&!issue(t)&&(t.version===2||!t.version)){
   const preset=themes.find(p=>p.id===t.id&&['bg','surface','accent'].every(k=>p[k]===t[k]))
   const migrated={...t,id:preset?.id||'custom',version:2}
   if(!t.version)try{localStorage.setItem(key,JSON.stringify(migrated))}catch{}
   return migrated
  }
 }catch{}
 return {...defaults}
}
export let saved=read()
export function save(t){
 if(issue(t))return false
 try{localStorage.setItem(key,JSON.stringify({...t,version:2}))}catch{return false}
 saved={...t};apply(saved);dispatchEvent(new Event('gravity-change'));return true
}
apply(saved)

// Restauration du carnet : conserver le stockage exact et la préférence en mémoire.
export function checkpointLook(){return {raw:localStorage.getItem(key),value:{...saved}}}
export function rollbackLook(checkpoint,attempted){
 const current=localStorage.getItem(key)
 const written=JSON.stringify({...attempted,version:2})
 if(current!==checkpoint.raw&&current!==written)throw Error('Apparence modifiée dans un autre onglet.')
 if(current!==checkpoint.raw){
  if(checkpoint.raw===null)localStorage.removeItem(key)
  else localStorage.setItem(key,checkpoint.raw)
 }
 saved={...checkpoint.value};apply(saved)
}
