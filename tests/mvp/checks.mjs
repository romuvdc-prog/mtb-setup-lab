import assert from 'node:assert/strict'
import {baseline,cases,changes,copy,trial,begin,finish,version,symptoms,blank,valid} from '../../gravity/engine.js'
import {convert,initial} from '../../gravity/store.js'
const g={...initial().garage,forkConfirmed:true,variant:'FLOAT'}
assert.equal(baseline(g,{weight:75}).pressure,89)
assert.equal(baseline({...g,variant:'FLOAT E-Bike+'},{weight:75}).pressure,98)
assert.equal(baseline({...g,forkConfirmed:false},{weight:75}).pressure,89)
assert.equal(baseline(g,{weight:120}),null)
assert.equal(baseline(g,{weight:40}),null)
assert.equal(baseline({...g,forkYear:'2024'},{weight:75}),null)
assert.equal(valid('front','pressure',141),false)
assert.equal(valid('rear','pressure',351),false)
let count=0
for(const [t,list] of symptoms.entries())for(const id of list){
 const [name,s,k,step]=cases[id]
 if(step===0){assert.equal(trial(blank(),id,6),null);continue}
 for(const keep of [false,true]){
  const d=initial()
  begin(d,t,id,5)
  assert.equal(d.versions.length,1)
  assert.equal(d.B[s][k],5)
  assert.equal(changes(d.B,d.C).length,1)
  assert.equal(d.C[s][k],5+step)
  assert.throws(()=>begin(d,t,id,3))
  const restored=convert(copy(d))
  assert.deepEqual(restored,d)
  finish(restored,keep?'Mieux':'Moins bien',keep,'test',['Grip'])
  assert.equal(restored.versions.length,keep?2:1)
  assert.equal(restored.B[s][k],5+(keep?step:0))
  assert.equal(restored.rides.length,1)
  assert.equal(restored.rides[0].before[s][k],5)
  version(restored,restored.rides[0].before,'Restauration')
  assert.equal(restored.B[s][k],5)
  assert.deepEqual(convert(copy(restored)),restored)
  count++
 }
}
const legacy={schema:1,profile:{weight:74},garage:g,B:{front:{pressure:'89',lsc:'0'},rear:{pressure:'186'}},C:{front:{lsc:1}}}
const d=convert(legacy)
assert.equal(d.B.front.lsc,0)
assert.equal(d.B.rear.pressure,186)
assert.equal(d.original05.C.front.lsc,1)
assert.equal(d.versions.length,1)
assert.throws(()=>convert({schema:2}))
console.log(count,'cycles de versions validés, paramètres FOX et import 0.5 vérifiés')

import {presets,budget,allocate,manual,weighted,neutral,forecast} from '../../gravity/engine.js'
import {radar} from '../../gravity/radar.js'
let combinations=0
for(const preset of Object.values(presets)){
 assert.equal(budget(preset),true)
 for(let i=0;i<6;i++)for(let n=0;n<=100;n++){
   const points=allocate(preset,i,n)
   assert.ok(budget(points))
   assert.equal(points[i],n)
   assert.ok(budget(allocate(points,i,30)))
   const peer=(i+1)%6
   const transferred=allocate(preset,i,n,peer)
   assert.ok(budget(transferred))
   assert.equal(transferred[i],Math.min(n,preset[i]+preset[peer]))
   assert.ok(transferred.every((p,j)=>j===i||j===peer||p===preset[j]))
   combinations++
 }
}
assert.equal(weighted(presets.DH,neutral()),5)
assert.equal(forecast(neutral(),3)[2],6)
assert.throws(()=>allocate([0,2,2,3,4,5],1,2))
const context={place:'Secteur test',date:'2026-03-16',altitude:'160',type:'Bike Park',weather:'Soleil',ground:'Sec',temp:'12'}
for (const keep of [false,true]){
 const data=initial()
 const set=copy(data.B)
 set.tf={model:'Avant',bar:1.65,width:2.5,mounting:'Tubeless'}
 set.tr={model:'Arrière',bar:1.9,casing:'Renforcée'}
 set.rear.pressure=191
 set.front.lsc=6
 assert.equal(manual(set,'front','lsc',4),null)
 assert.equal(manual(set,'tr','bar',0),null)
 const session={set,context:copy(context),s:'tf',k:'bar',points:presets['Bike Park'],current:[6,5,7,5,7,6],rated:true}
 begin(data,1,11,1.7,session)
 session.context.place='Autre lieu'
 set.rear.pressure=195
 assert.equal(data.pending.context.place,context.place)
 assert.equal(data.pending.before.rear.pressure,191)
 assert.equal(changes(data.B,data.C).length,1)
 const restored=convert(copy(data))
 assert.equal(restored.pending.after.tf.bar,1.7)
 finish(restored,keep?'Mieux':'Moins bien',keep,'',['Précision'],[5,6,7,5,7,7])
 assert.equal(restored.B.tf.bar,keep?1.7:1.65)
 const ride=restored.rides[0]
 assert.ok(!radar(ride.points,ride.current,ride.proposed,ride.actual).includes('NaN'))
 restored.garage.bike='Nouveau vélo'
 assert.equal(ride.garage.bike,'Santa Cruz Vala XX AXS RSV')
 assert.deepEqual(convert(copy(restored)),restored)
 const bad=copy(restored);bad.rides[0].points[0]+=1
 assert.throws(()=>convert(bad))
}
const ref=initial()
begin(ref,0,12,null,{context})
assert.deepEqual(ref.pending.current,ref.pending.proposed)
assert.deepEqual(ref.B,ref.C)
const resumed=convert(copy(ref))
finish(resumed,'Référence',true,'Relevé de test',[],neutral())
assert.equal(resumed.versions.length,1)
assert.equal(resumed.rides[0].keep,false)
assert.deepEqual(convert(copy(resumed)),resumed)
const archive=initial()
archive.garage.frontTire='Avant 0.6'
archive.B.tf.model='Avant 0.6'
begin(archive,2,3,6)
finish(archive,'Mieux',true,'',['Grip'])
begin(archive,2,3,5)
archive.schema=2
for(const entry of [...archive.rides,archive.pending]){
 for(const k of ['context','current','rated','proposed','points','garage'])delete entry[k]
}
for(const set of [archive.B,archive.C,...archive.versions.map(v=>v.set),...[...archive.rides,archive.pending].flatMap(r=>[r.before,r.after])]){
 delete set.tf;delete set.tr;delete set.front.model;delete set.rear.model
}
const migrated=convert(archive)
assert.equal(migrated.B.tf.model,'Avant 0.6')
assert.equal(migrated.rides[0].before.front.lsc,6)
assert.equal(migrated.pending.after.front.lsc,4)
assert.equal(migrated.rides[0].points,undefined)
assert.deepEqual(convert(copy(migrated)),migrated)
finish(migrated,'Pareil',false,'',[])
assert.deepEqual(convert(copy(migrated)),migrated)
console.log(combinations,'répartitions vérifiées, référence, pneus, fiches, radar et import 0.6 validés')


import {fleet,switchBike} from '../../gravity/store.js'
import {references,priorities,saveSetup,compatibleSetup,impact,lastMatchingRide,projection} from '../../gravity/engine.js'
const multi=initial()
multi.garage={...g,frontTire:'Essai',tfSource:'Guide du modèle',tfBar:1.6}
multi.B.tf.model='Essai'
multi.B.tf.bar=1.7
multi.B.front.lsc=5
multi.profile.height=173
const refA=references(multi.garage,multi.profile,multi.B)
assert.equal(refA.front.pressure,89)
assert.equal(refA.rear.pressure,165)
assert.deepEqual(refA.rear.sag,[25,30])
assert.equal(refA.tf.bar,1.6)
assert.equal(references({...multi.garage,tfSource:''},multi.profile,multi.B).tf.bar,undefined)
assert.equal(references({...multi.garage,shockYear:'2024'},multi.profile,multi.B).rear.pressure,undefined)
assert.equal(references({...multi.garage,variant:""},multi.profile,multi.B).front.pressure,undefined)
for(const type of Object.keys(presets)){
 assert.deepEqual(priorities(type,multi.profile),presets[type])
 const up=priorities(type,{preferences:{Confort:5}})
 assert.ok(budget(up)&&up[0]>presets[type][0])
 saveSetup(multi,type,multi.B,up)
 assert.equal(compatibleSetup(multi,type,multi.B).set.front.lsc,5)
 assert.equal(compatibleSetup(multi,type,blank()),null)
}
const a=manual(multi.B,'front','lsc',4)
assert.deepEqual(projection(neutral(),11,a,3),forecast(neutral(),3))
const after=projection(neutral(),11,a,3)
const contributions=impact(presets.Enduro,neutral(),after)
assert.ok(Math.abs(contributions.reduce((sum,e)=>sum+e.value,0)-(weighted(presets.Enduro,after)-5))<1e-8)
begin(multi,2,3,5,{context})
assert.throws(()=>switchBike(multi,0,'Nouveau'))
finish(multi,'Moins bien',false,'test',[])
assert.equal(lastMatchingRide(multi,2,context,a).outcome,'Moins bien')
assert.equal(lastMatchingRide(multi,2,{...context,place:'ailleurs'},a),undefined)
assert.deepEqual(multi.rides[0].A,refA)
switchBike(multi,0,'Trail')
assert.deepEqual(multi.B,blank())
assert.equal(multi.profile.height,173)
assert.equal(multi.rides.length,0)
assert.equal(multi.setups,undefined)
assert.throws(()=>switchBike(multi,0,'Trail'))
multi.profile.height=175
multi.B.tr.bar=1.92
switchBike(multi,0,'DH')
const loaded=convert(copy(multi))
assert.equal(fleet(loaded).length,3)
switchBike(loaded,1)
assert.equal(loaded.rides.length,1)
assert.equal(loaded.rides[0].rider.height,173)
assert.equal(loaded.profile.height,175)
assert.equal(loaded.B.front.lsc,5)
assert.equal(loaded.setups.Jump.set.tf.bar,1.7)
switchBike(loaded,2)
assert.equal(loaded.B.tr.bar,1.92)
assert.deepEqual(convert(copy(loaded)),loaded)
console.log('Garage à trois vélos, sauvegarde, profil, références A, relevés B, variante C, pondération et historique validés')


import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const listeners={}
const scope='https://example.test/mtb-setup-lab/'
const self={registration:{scope},addEventListener:(type,fn)=>listeners[type]=fn}
const caches={open:async()=>({match:async url=>url})}
runInNewContext(readFileSync(new URL('../../sw.js',import.meta.url),'utf8'),{self,URL,caches})
for(const path of ['gravity/','gravity/index.html','gravity/t0.webp','vala/','v05/','gravity/?v=8']){
 listeners.fetch({request:{method:'GET',mode:'navigate',url:scope+path},respondWith:()=>assert.fail('Mauvais cache pour '+path)})
}
let response
listeners.fetch({request:{method:'GET',url:scope+'index.html'},respondWith:r=>response=r})
assert.equal(await response,scope+'index.html')
console.log('Le cache historique laisse passer toutes les autres versions')


import {diagnose,sagRange} from '../../gravity/engine.js'
{
 const bike=initial()
 const {garage,B}=bike
 assert.deepEqual(sagRange(garage,B,'front'),[15,20])
 assert.deepEqual(sagRange(garage,B,'rear'),[25,30])
 assert.equal(diagnose(garage,B,'rear').state,'missing')
 for(const [side,pressure,sag,state,next] of [
  ['front',86,14,'low'],['front',87,15,'ok'],['front',86,20,'ok'],
  ['front',87,23,'high',89],['front',139,23,'high',140],['front',140,24,'limit'],
  ['rear',170,23,'low'],['rear',170,30,'ok'],['rear',350,36,'limit'],['rear',175,34,'high',180]
 ]){
  Object.assign(B[side],{pressure,sag})
  const result=diagnose(garage,B,side)
  assert.equal(result.state,state)
  assert.equal(result.next,next)
 }
 assert.equal(diagnose({...garage,shockYear:'2024'},B,'rear').state,'unknown')
 begin(bike,1,11,180,{s:'rear',k:'pressure',origin:9})
 assert.equal(bike.pending.after.rear.sag,undefined)
 assert.throws(()=>finish(bike,'Mieux',true,'',[]))
 bike.pending.after.rear.sag=29
 finish(bike,'Mieux',true,'',['Talonnage'])
 const saved=convert(copy(bike))
 assert.equal(saved.B.rear.sag,29)
 assert.equal(saved.rides[0].before.rear.sag,34)
 assert.equal(saved.rides[0].impactSide,'rear')
 assert.equal(saved.rides[0].origin,9)
 saved.rides[0].after.rear.lsc=1
 assert.throws(()=>convert(saved))
 console.log('SAG, plafonds, talonnage, nouvelle mesure et historique validés')
}

import {preload,clickMax,equipmentBounds,invalidEquipment} from '../../gravity/engine.js'
{
 const x=initial()
 assert.equal(preload(x).front.pressure,undefined)
 x.garage.variant='FLOAT'
 const before=copy(x.B),base=preload(x)
 assert.deepEqual(x.B,before)
 assert.deepEqual([base.front.pressure,base.rear.pressure,base.tf.bar,base.tr.bar],[89,165,1.5,1.7])
 assert.deepEqual([base.front.lsr,base.front.hsr,base.front.lsc,base.front.hsc,base.rear.lsr,base.rear.lsc],[8,4,9,4,8,6])
 assert.equal(base.rear.sag,undefined)
 assert.equal(references(x.garage,x.profile,base).rear.lsr,undefined)
 assert.equal(references(x.garage,x.profile,base).tf.bar,undefined)
 x.garage.rearMaxlsr='11'
 assert.equal(preload(x).rear.lsr,6)
 x.B.front.lsr=0
 assert.equal(preload(x).front.lsr,0)
 x.garage.tfMin='1.8'
 assert.equal(preload(x).tf.bar,undefined)
 assert.ok(invalidEquipment(x.garage,base))
 assert.deepEqual(equipmentBounds(x.garage,base,'rear','lsr'),[0,11])
 delete x.garage.tfMin
 x.garage.frontMaxlsc=9
 assert.throws(()=>begin(x,1,4,9,{set:base}))
 const feelings={front:'ok',rear:'ok',tires:'ok'}
 begin(x,2,12,null,{set:base,feelings})
 finish(x,'Référence',false,'',[])
 assert.deepEqual(convert(copy(x)).rides[0].feelings,feelings)
 assert.deepEqual(x.B,base)
 assert.equal(x.versions.length,1)
 begin(x,2,3,9,{set:base,feelings:{front:'3',rear:'2',tires:'gripF'}})
 assert.equal(x.pending.after.front.lsc,8)
 assert.equal(changes(x.pending.before,x.pending.after).length,1)
 finish(x,'Mieux',true,'',[])
 assert.equal(convert(copy(x)).rides[0].feelings.tires,'gripF')
 assert.equal(x.rides[1].feelings.front,'ok')
 x.garage.forkYear='2024'
 assert.equal(clickMax(x.garage,x.B,'front','hsc'),null)
 console.log('DOC-01/02 · REG-01/02/03/04 · RES-04/05 · CON-01 · BIL-01/03 validés')
}
