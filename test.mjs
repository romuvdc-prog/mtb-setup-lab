import assert from 'node:assert/strict'
import {baseline,cases,changes,copy,trial,begin,finish,version,symptoms,blank,valid} from './gravity/engine.js'
import {convert,initial} from './gravity/store.js'
const g={...initial().garage,forkConfirmed:true,variant:'FLOAT'}
assert.equal(baseline(g,{weight:75}).pressure,89)
assert.equal(baseline({...g,variant:'FLOAT E-Bike+'},{weight:75}).pressure,98)
assert.equal(baseline({...g,forkConfirmed:false},{weight:75}),null)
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

import {presets,budget,allocate,manual,weighted,neutral,forecast} from './gravity/engine.js'
import {radar} from './gravity/radar.js'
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

