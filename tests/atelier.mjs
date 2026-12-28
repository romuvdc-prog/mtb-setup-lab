import assert from 'node:assert/strict'
import {initial,convert} from '../beta/store.js'
import {confirmer,copy,changes,preload,baseline,utiliser,begin,finish} from '../beta/engine.js'
import {synchroniser,verifier} from '../beta/editions.js'
const doc={"edition":1,"contenu":{"sag":[25,30],"rows":[[120,130,72,81,9,8],[130,140,76,85,8,7],[140,150,80,89,7,7],[150,160,84,93,7,6],[160,170,89,98,7,6],[170,180,93,102,7,5],[180,190,97,106,6,4],[190,200,102,111,5,4],[200,210,106,115,4,3],[210,220,110,119,3,2],[220,230,114,123,3,1],[230,240,119,128,2,0],[240,250,123,132,1,0]],"format":1,"compression":[10,5]}}
const d=initial()
d.garage.variant='FLOAT'
let raw=''
globalThis.localStorage={getItem:()=>raw,setItem:(_,s)=>{raw=s}}
globalThis.fetch=async (url,options)=>{
 assert.equal(options.credentials,'omit')
 assert.equal(options.body,undefined)
 assert.equal(new URL(url).pathname,'/rest/v1/gravity_editions')
 return Response.json([doc])
}
const live=await synchroniser()
assert.equal(live.mode,'synchronisée')
utiliser(live)
const cible=preload(d)
assert.equal(cible.front.pressure,89)
assert.equal(baseline({...d.garage,variant:'FLOAT E-Bike+'},d.profile).pressure,98)
assert.throws(()=>confirmer(d,cible,[]))
assert.equal(d.versions.length,0)
confirmer(d,cible,[0,1,2])
assert.equal(d.B.rear.pressure,undefined)
assert.equal(changes(initial().B,d.B).length,3)
assert.equal(d.versions[0].edition,'Technique 1 · FOX 2025 · édition 1')
const avant=copy(d.versions[0])
const altered=copy(doc)
altered.edition=2
altered.contenu.rows[4][2]=90
utiliser(verifier(altered))
assert.equal(baseline(d.garage,d.profile).pressure,90)
assert.deepEqual(avant,d.versions[0])
d.B.front.sag=18
const modif=copy(d.B)
modif.front.pressure=91
confirmer(d,modif,[0])
assert.equal(d.B.front.sag,undefined)
const zero=copy(d.B)
zero.front.lsr=0
confirmer(d,zero,[0])
assert.equal(d.B.front.lsr,0)
begin(d,0,0,5)
assert.equal(d.B.front.hsc,5)
assert.equal(d.C.front.hsc,6)
assert.throws(()=>confirmer(d,cible,[0]))
utiliser(live)
finish(d,'Mieux',true,'',[])
assert.equal(d.versions.at(-1).edition,'Technique 1 · FOX 2025 · édition 2')
assert.equal(d.rides[0].edition,d.versions.at(-1).edition)
assert.deepEqual(convert(copy(d)),d)
for(const mauvaise of [[],[{}],[altered], [doc]]){
 if(mauvaise[0]===altered)altered.contenu.rows[2][2]=150
 if(mauvaise[0]===doc)doc.contenu.rows[4][2]=90
 globalThis.fetch=async()=>Response.json(mauvaise)
 assert.equal((await synchroniser()).mode,'en cache')
}
globalThis.fetch=async()=>{throw Error()}
assert.equal((await synchroniser()).contenu.rows[4][2],89)
raw='invalide'
assert.equal(await synchroniser(),null)
console.log('OK · édition, cache, checklist, SAG, versions, essai et import')
