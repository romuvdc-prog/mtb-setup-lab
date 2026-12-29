// Starter catalog, also used without the server on GitHub Pages.
// Builds are starting examples, not official or exhaustive OEM specifications.
export const slots={fork:'fork',shock:'shock',frontTire:'tire',rearTire:'tire',motor:'motor'}
export const seed={
 brands:[['sc','Santa Cruz'],['scott','Scott'],['fox','FOX'],['maxxis','Maxxis'],['bosch','Bosch'],['schwalbe','Schwalbe']],
 models:[['vala','sc','Vala'],['genius','scott','Genius']],
 versions:[['vala-xx','vala',2025,'XX AXS RSV'],['vala-cc','vala',2026,'CC XX AXS RSV'],['genius-910','genius',null,'910 TR']],
 parts:[
 ['f38','fork','fox','38',2025,'Factory GRIP X2',null,null,null,null,'FOX 38 Factory GRIP X2','https://tech.ridefox.com/bike/owners-manuals/2979/fork--2025-36mm-or-38mm'],
 ['fx','shock','fox','Float X',2025,'Factory',null,null,null,null,'FOX Float X Factory','https://tech.ridefox.com/bike/owners-manuals/2983/shock--2025-float-sl-and-float-x'],
 ['f36','fork','fox','36',2025,'Factory GRIP X2',null,null,null,null,'FOX 36 Factory GRIP X2','https://tech.ridefox.com/bike/owners-manuals/2979/fork--2025-36mm-or-38mm'],
 ['fsl','shock','fox','Float SL',2025,'Factory',null,null,null,null,'FOX Float SL Factory','https://tech.ridefox.com/bike/owners-manuals/2983/shock--2025-float-sl-and-float-x'],
 ['asg','tire','maxxis','Assegai',null,null,'3C MaxxGrip','DoubleDown',null,null,'Maxxis Assegai',null],
 ['dhr','tire','maxxis','Minion DHR II',null,null,'3C MaxxTerra','DoubleDown',null,null,'Maxxis Minion DHR II',null],
 ['trail29','tire','schwalbe','Magic Mary',null,null,'Ultra Soft','Trail Radial',null,null,'Schwalbe Magic Mary 29 × 2,5',null],
 ['grav27','tire','schwalbe','Magic Mary',null,null,'Soft','Gravity Radial',null,null,'Schwalbe Magic Mary 27,5 × 2,5',null],
 ['bdu38','motor','bosch','Performance CX BDU38',null,null,null,null,null,null,'Bosch Performance CX BDU38',null],
 ['mary','tire','schwalbe','Magic Mary',null,null,'ADDIX Soft','Super Gravity',null,null,'Schwalbe Magic Mary',null],
 ['cx5','motor','bosch','Performance Line CX',null,null,null,null,'5',null,'Bosch CX Gen 5',null],
 ['cx4','motor','bosch','Performance Line CX',null,null,null,null,'4',null,'Bosch CX Gen 4',null]
 ],
 builds:[['vala-xx','fork','f38'],['vala-xx','shock','fx'],['vala-xx','motor','bdu38'],['vala-xx','frontTire','trail29'],['vala-xx','rearTire','grav27']]
}
export function lookup(c){
 const brands=Object.fromEntries(c.brands)
 const parts=c.parts.map(([id,kind,brand,model,year,edition,compound,casing,generation,software,label,manual])=>({id,kind,brand:brands[brand],model,year,edition,compound,casing,generation,software,label,manual}))
 const bikes=c.versions.map(([id,m,year,edition])=>{
   const [,brand,model]=c.models.find(([key])=>key===m)
   return {id,brand:brands[brand],model,year,edition,build:Object.fromEntries(c.builds.filter(([key])=>key===id).map(([,s,k])=>[s,k]))}
 })
 return {parts,bikes}
}
