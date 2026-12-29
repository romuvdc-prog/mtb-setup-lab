import {axes,weighted} from './engine.js?build=1701'
const color=['var(--chart-a)','var(--chart-b)','var(--chart-c)']
const fmt=n=>n.toFixed(2).replace('.',',')
const labels=[[188,16],[296,81],[296,211],[188,276],[80,211],[80,81]]
export function radar(points,current,proposed,actual,rated=true){
 const compare=!!current
 const max=compare?10:Math.max(25,Math.ceil(Math.max(...points)/5)*5)
 const pos=(i,v)=>{
   const a=Math.PI*i/3,r=105*v/max
   return [188+Math.sin(a)*r,142-Math.cos(a)*r].map(x=>x.toFixed(1))
 }
 const polygon=arr=>arr.map((v,i)=>pos(i,v).join(',')).join(' ')
 const series=compare?[current,proposed,actual]:[points]
 const names=compare?[rated?'Actuel':'Actuel simulé','Proposé','Après essai']:['Priorités']
 const title=compare?'Comparaison des sensations sur 10':'Répartition des 100 points'
 return `<div class="radar">
 <svg viewBox="0 0 376 292" role="img" aria-label="${title}">
 ${[5,4,3,2,1].map(n=>`<polygon class="grid" points="${polygon(Array(6).fill(max*n/5))}" fill="${n%2?'var(--surface)':'var(--surface-input)'}" stroke="var(--grid)"/>`).join('')}
 ${axes.map((name,i)=>`<path d="M188 142 L${pos(i,max).join(' ')}" class="axis" stroke="var(--axis)"/><text x="${labels[i][0]}" y="${labels[i][1]}" text-anchor="${i===0||i===3?'middle':i<3?'start':'end'}">${name}</text><text class="amount" x="${labels[i][0]}" y="${labels[i][1]+15}" text-anchor="${i===0||i===3?'middle':i<3?'start':'end'}">${points[i]} pts</text>`).join('')}
 ${series.map((arr,j)=>arr?`<polygon points="${polygon(arr)}" fill="${color[j]}" fill-opacity="${compare?.08:.18}" stroke="${color[j]}" stroke-width="2.6" stroke-dasharray="${compare&&j===0?'5 3':j===1?'2 3':'none'}" stroke-linejoin="round"/>
 ${arr.map((n,i)=>`<circle cx="${pos(i,n)[0]}" cy="${pos(i,n)[1]}" r="${j===0?4.3:3.1}" fill="${color[j]}" stroke="var(--bg)" stroke-width="1"/>`).join('')}`:'').join('')}
 </svg>
 ${compare?`<div class="legend">${series.map((arr,j)=>arr?`<span style="--key:${color[j]}">${names[j]}</span>`:'').join('')}</div>
 <p class="fine">${rated?'Actuel selon tes notes.':'Point de départ neutre de 5/10 à personnaliser.'} ${proposed?'Projection indicative, à vérifier sur le terrain.':''}</p>
 <div class="matrix">
 <div><b>Axe</b>${series.map((arr,j)=>arr?`<b style="color:${color[j]}">${['Actuel','Proposé','Bilan'][j]}</b>`:'').join('')}</div>
 ${axes.map((x,i)=>`<div><span>${x}</span>${series.map((arr,j)=>arr?`<b style="color:${color[j]}">${arr[i]}</b>`:'').join('')}</div>`).join('')}
 <div><b>Pondéré / 10</b>${series.map((arr,j)=>arr?`<b style="color:${color[j]}">${fmt(weighted(points,arr))}</b>`:'').join('')}</div></div>`:`<small>Échelle de 0 à ${max} points par axe</small>`}
 </div>`
}
