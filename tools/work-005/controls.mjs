// Exécuter uniquement sur le dépôt de confiance épinglé, sans navigateur ni stockage.
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const pins=JSON.parse(readFileSync(new URL('pins.json',import.meta.url)))
const results=[]
for(const dir of ['gravity','beta/mvp-1702']){
 const root=new URL('../../'+dir+'/',import.meta.url)
 for(const name of ['app','engine','store']){
  const file=dir+'/'+name+'.js'
  assert.equal(createHash('sha256').update(readFileSync(new URL(name+'.js',root))).digest('hex'),pins[file],file)
 }
 const app=readFileSync(new URL('app.js',root),'utf8')
 const engine=await import(new URL('engine.js',root))
 const {initial}=await import(new URL('store.js',root))
 function extract(start,end){
  const i=app.indexOf(start),j=app.indexOf(end,i+1)
  assert.ok(i>=0 && j>i && i===app.lastIndexOf(start))
  return app.slice(i,j)
 }
 const setup=extract('function setupReference(', 'function benchmark(')
 const fill=extract("if(action==='aider'","if(action==='save-edit'")
 function trial(id,modify,verify){
  const d=initial()
  Object.assign(d.garage,{variant:'FLOAT',frontTire:'fixture-F',rearTire:'fixture-R'})
  d.B=engine.models(d.B,d.garage)
  const editor=structuredClone(d.B)
  modify(d,editor)
  const before=structuredClone(d)
  const context={...engine,d,editor,config:'C',action:'aider',block:()=>false,checkInputs:()=>true,
    render(){},rememberDraft(){},toast(){},$:()=>({scrollIntoView(){}})}
  const out=runInNewContext(setup+'\nconst ref=setupReference(d.B); (function(){'+fill+'})(); ({ref,editor})',context,{timeout:1000})
  assert.deepEqual(d,before,'mutation du carnet '+id)
  verify(out.ref,out.editor,d)
  results.push(dir+' '+id)
 }
 const empty=()=>{}
 const bars=s=>[s.tf.bar,s.tr.bar]
 trial('sans-source',empty,(a,c,d)=>{
  assert.deepEqual(bars(engine.preload(d)),[1.5,1.7])
  assert.deepEqual(bars(a),[undefined,undefined])
  assert.deepEqual(bars(c),[undefined,undefined])
 })
 trial('pression-sans-preuve',d=>Object.assign(d.garage,{tfBar:2,trBar:2.1,tfSource:' '}),(a,c)=>{
  for(const s of [a,c]) assert.deepEqual(bars(s),[undefined,undefined])
 })
 const sourced=d=>Object.assign(d.garage,{tfBar:2,trBar:2.1,tfSource:'fixture-F',trSource:'fixture-R'})
 trial('deux-sources',sourced,(a,c)=>{
  for(const s of [a,c]) assert.deepEqual(bars(s),[2,2.1])
 })
 trial('conserver-saisie',(d,c)=>{sourced(d);c.tr.bar=1.9},(a,c)=>assert.deepEqual(bars(c),[2,1.9]))
 trial('modele-incompatible',(d,c)=>{sourced(d);c.tf.model='autre'},(a,c)=>assert.deepEqual(bars(c),[undefined,2.1]))
 trial('limite',(d)=>{sourced(d);d.garage.tfMin=2.2},(a,c)=>assert.equal(c.tf.bar,undefined))
 trial('float-x-165',empty,(a,c,d)=>{
  assert.equal(engine.references(d.garage,d.profile,d.B).rear.lsr,undefined)
  assert.equal(a.rear.pressure,165)
  assert.equal(a.rear.lsr,7)
  assert.equal(c.rear.lsr,7)
  assert.ok(!a.rear.mid.includes('lsr'))
 })
 trial('pression-frontiere',(d,c)=>{c.rear.pressure=160},(a,c,d)=>{
  assert.equal(engine.floatXRebound(d.garage,c,160),null)
  assert.equal(c.rear.lsr,Math.ceil(engine.clickMax(d.garage,c,'rear','lsr')/2))
 })
 trial('reference-incompatible',d=>{d.garage.shockRef='autre'},(a,c,d)=>{
  assert.equal(engine.floatXRebound(d.garage,c,165),null)
  assert.ok(a.rear.mid.includes('lsr') || a.rear.lsr==null)
 })
}
console.log(JSON.stringify({passed:results.length,results},null,2))
