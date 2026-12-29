import {references,models,blank,equipmentBounds} from '../../gravity/engine.js'
import {extend} from '../../gravity/technical.js'
import assert from 'node:assert/strict'
const z=extend({parts:[]}).parts.find(x=>x.brand==='RockShox')
const g={fork:z.label,forkRef:z.id,forkYear:2025,forkTravel:160}
const set=models(blank(),g)
function a(weight){return references(g,{weight},set).front}
assert.equal(a(75).guide.label,'62–70 psi')
g.motor='Bosch'
assert.equal(a(75).guide.label,'72–80 psi')
assert.equal(a(75).pressure,undefined)
assert.equal(a(0).guide,undefined)
assert.deepEqual(equipmentBounds(g,set,'front','spacers'),[0,5])
g.forkTravel=170
assert.equal(a(75).guide,undefined)
g.forkTravel=160;g.forkYear=2026
assert.equal(a(75).guide,undefined)
console.log('OK · SRAM FS-ZEB-ULT-A3 · VTT et VTTAE, montage et année, absence de pression ponctuelle')
