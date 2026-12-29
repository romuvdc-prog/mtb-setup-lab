// A3 — dry-run de classification, pas un adaptateur A2 validé, pas un ETL.
// node a5_preflight.mjs <lot1.json> <lot2.json>
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function inspect(datasets){
 const routes={
  identity:['manufacturer_ref','travel','stanchion','offset','wheel','emtb_approved','travel_ambiguity'],
  technology:['air_chambers_count','preload_present','air_pressure_command','spring_pressure_command','hbo_active_last_stroke','hbo_external_adjustable','hsc_external_adjustable','lsc_independent','msc_independent','external_adjusters','external_controls'],
  command_evidence:['lsr_announced_clicks','lsc_announced_clicks','msc_announced_clicks','hsc_positions','click_origin','compression_modes'],
  guide:['lsr_factory_open_clicks','lsc_factory_open_clicks','msc_factory_open_clicks','lsc_start','hsc_start'],
  measurement_guide:['sag_target'],
  safety_evidence:['spacer_configuration','pressure_max','preload_max','high_rate_adapter_threshold'],
  procedure:['fill_sequence']
 };
 const route=new Map(Object.entries(routes).flatMap(([k,a])=>a.map(x=>[x,k])));
 const known=new Set(),skus=new Set(),rows=[],issues=[],variantRows=[];
 for(const ds of datasets){
  if(ds.status!=='brouillon'||!Array.isArray(ds.facts)||!Array.isArray(ds.variants)||!ds.sources)throw Error('Enveloppe candidate invalide');
  const variants=new Map();
  for(const v of ds.variants){
   if(!v.id||!v.manufacturer_ref||v.status!=='brouillon'||v.publishable===true||variants.has(v.id)||!Object.hasOwn(ds.sources,v.source))throw Error('Variante candidate invalide');
   const sku=JSON.stringify([v.manufacturer,v.manufacturer_ref]);
   if(skus.has(sku))throw Error('SKU dupliqué : revue requise');skus.add(sku);variants.set(v.id,v);
   variantRows.push({dataset:ds.dataset,id:v.id,classification:'identity_candidate',releaseEligible:false});
  }
  for(const f of ds.facts){
   const key=ds.dataset+':'+f.id;
   if(!f.id||known.has(key)||f.status!=='brouillon'||f.publishable===true)throw Error('Fait candidat invalide');known.add(key);
   const s=Object.hasOwn(ds.sources,f.source)?ds.sources[f.source]:null;
   if(!s||typeof s.url!=='string'||!s.url.startsWith('https://')||!s.title||!s.collected_on||!f.locator||!f.conditions||!Object.hasOwn(f,'value')||!Object.hasOwn(f,'unit'))throw Error('Provenance ou valeur absente : '+key);
   if(!['documented','conditional','conflict'].includes(f.evidence_state))throw Error('Etat de preuve inconnu');
   const category=route.get(f.property)||'unmapped';
   const reasons=['A5_DRAFT','A2_MAPPING_UNAPPROVED','A4_VALIDATION_MISSING'];
   if(!variants.has(f.variant))reasons.push('EXACT_VARIANT_LINK_UNPROVEN');
   if(f.scope==='manual_group_not_exact_sku')reasons.push('GROUP_SCOPE');
   if(f.evidence_state!=='documented')reasons.push(f.evidence_state.toUpperCase());
   if(f.value===null)reasons.push('UNKNOWN_VALUE');
   if(category==='unmapped'){reasons.push('UNMAPPED_PROPERTY');issues.push({dataset:ds.dataset,id:f.id,property:f.property})}
   rows.push({dataset:ds.dataset,id:f.id,property:f.property,category,evidenceState:f.evidence_state,releaseEligible:false,reasons});
  }
 }
 const count=(arr,k)=>arr.reduce((o,x)=>(o[x[k]]=(o[x[k]]||0)+1,o),{});
 return {facts:rows.length,skuCandidates:skus.size,byEvidence:count(rows,'evidenceState'),byCategory:count(rows,'category'),exactVariantLinks:rows.filter(x=>!x.reasons.includes('EXACT_VARIANT_LINK_UNPROVEN')).length,releaseEligible:0,issues,rows,variantRows};
}
function selftest(datasets){
 const tests=[],clone=x=>JSON.parse(JSON.stringify(x)),eq=(x,y)=>{if(JSON.stringify(x)!==JSON.stringify(y))throw Error('assertion')};
 const test=(id,fn)=>{try{fn();tests.push({id,pass:true})}catch(e){tests.push({id,pass:false,error:e.message})}};
 const refuse=(fn)=>{let blocked=false;try{fn()}catch{blocked=true}eq(blocked,true)};
 test('counts baseline',()=>{const r=inspect(datasets);eq([r.facts,r.skuCandidates,r.exactVariantLinks,r.releaseEligible],[114,20,0,0]);eq(r.byEvidence,{documented:98,conditional:11,conflict:5});eq(r.issues.length,0)});
 test('determinism and no mutation',()=>{const before=JSON.stringify(datasets);eq(inspect(datasets),inspect(datasets));eq(JSON.stringify(datasets),before)});
 test('draft never eligible',()=>{const r=inspect(datasets);eq(r.rows.every(x=>!x.releaseEligible&&x.reasons.includes('A5_DRAFT')),true);eq(r.variantRows.every(x=>!x.releaseEligible),true)});
 test('reject duplicate fact',()=>{const d=clone(datasets);d[0].facts.push(d[0].facts[0]);refuse(()=>inspect(d))});
 test('reject missing provenance',()=>{const d=clone(datasets);d[0].facts[0].source='unresolved';refuse(()=>inspect(d))});
 test('reject premature promotion',()=>{const d=clone(datasets);d[1].facts[0].publishable=true;refuse(()=>inspect(d))});
 test('unknown property quarantined',()=>{const d=clone(datasets);d[0].facts[0].property='new_attribute';const r=inspect(d);eq(r.issues.length,1);eq(r.rows[0].releaseEligible,false)});
 test('conflicts not resolved',()=>{const r=inspect(datasets);eq(r.rows.filter(x=>x.evidenceState==='conflict').every(x=>x.reasons.includes('CONFLICT')&&!x.releaseEligible),true)});
 test('no automatic link from grouped manuals',()=>{const r=inspect(datasets);eq(r.rows.filter(x=>x.reasons.includes('GROUP_SCOPE')).length,73);eq(r.exactVariantLinks,0)});
 test('duplicate SKU rejected',()=>{const d=clone(datasets);d[0].variants.push({...d[0].variants[0],id:'another-candidate'});refuse(()=>inspect(d))});
 return tests;
}
const expected=["67375966a59083807db4e4197a69d3730711cf80","93cfeafaebd74a13f386c7f38556e401aba3d9e6"];
const files=process.argv.slice(2);
if(files.length!==2)throw Error('Deux fichiers A5 exacts requis');
const datasets=files.map((p,i)=>{const b=readFileSync(p);const sha=createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');if(sha!==expected[i])throw Error('Blob A5 non épinglé');return JSON.parse(b)});
const results=inspect(datasets),tests=selftest(datasets);
console.log(JSON.stringify({results,tests},null,2));if(tests.some(x=>!x.pass))process.exitCode=1;
