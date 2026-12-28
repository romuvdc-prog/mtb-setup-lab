// Date/time belong to the selected place, not to the phone's clock.
export function condition(code){
 if(code==null||!Number.isInteger(code))throw Error('Météo indisponible')
 if([0,1].includes(code))return 'Soleil'
 if([2,3].includes(code))return 'Nuageux'
 if([45,48].includes(code))return 'Brouillard'
 if([71,73,75,77,85,86].includes(code))return 'Neige'
 if([95,96,99].includes(code))return 'Orage'
 if([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code))return 'Pluie'
 throw Error('Code inconnu')
}
async function request(host,path,params){
 const url=new URL('https://'+host+'.open-meteo.com/v1/'+path)
 url.search=new URLSearchParams(params)
 const res=await fetch(url,{signal:AbortSignal.timeout(10000),credentials:'omit',referrerPolicy:'no-referrer'})
 if(!res.ok)throw Error('Service indisponible')
 return res.json()
}
export async function locations(query){
 const name=query.trim()
 if(name.length<2||name.length>100)throw Error('Nom de commune non valide')
 const data=await request('geocoding-api','search',{name,language:'fr',count:6,format:'json'})
 return (data.results||[]).filter(p=>Number.isFinite(p.latitude)&&Number.isFinite(p.longitude)).map(p=>({
   label:[p.name,p.admin1,p.country].filter(Boolean).join(' · '),name:p.name,lat:p.latitude,lon:p.longitude,
   elevation:Number.isFinite(p.elevation)?Math.round(p.elevation):'',zone:p.timezone||'auto'
 }))
}
export async function conditions(geo,date,time,now=Date.now()){
 const age=(now-Date.parse(date+'T00:00:00Z'))/86400000
 if(!Number.isFinite(age)||!Number.isFinite(geo.lat)||!Number.isFinite(geo.lon)||!/^\d{2}:\d{2}$/.test(time))throw Error('Date ou lieu invalide')
 const archive=age>=7
 const data=await request(archive?'archive-api':'api',archive?'archive':'forecast',{
   latitude:geo.lat,longitude:geo.lon,start_date:date,end_date:date,hourly:'temperature_2m,weather_code',timezone:geo.zone||'auto'
 })
 const i=data.hourly.time.indexOf(date+'T'+time.slice(0,2)+':00')
 const temp=data.hourly.temperature_2m[i],code=data.hourly.weather_code[i]
 if(i<0||!Number.isFinite(temp))throw Error('Heure indisponible')
 return {weather:condition(code),temp:Math.round(temp),at:data.hourly.time[i],source:archive?'Réanalyse':'Prévision',code}
}
