import assert from 'node:assert/strict'
import {embedded,check,accept,extend} from '../beta/technical.js?build=1501'
import {equipmentBounds} from '../beta/engine.js'
const doc=structuredClone(embedded), fork=doc.contenu.parts.find(p=>p.id==='f38')
fork.facts.max.status='brouillon'
assert.throws(()=>check(doc))
fork.facts.max.status='valide'
doc.edition++
const extra=structuredClone(fork)
extra.id='test-family'
extra.facts.max.value=130
doc.contenu.parts.push(extra)
accept(doc)
assert(extend({parts:[]}).parts.some(x=>x.id===extra.id))
assert.deepEqual(equipmentBounds({forkRef:extra.id,fork:'Test'},{front:{model:'Test'}},'front','pressure'),[1,130])
assert.throws(()=>accept(embedded))
console.log('OK validation, ajout dynamique, plage et rejet du retour arrière')
