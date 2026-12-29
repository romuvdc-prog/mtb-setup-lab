const themes=[
 ['Gravity Cuivre','#111313','#202221','#dca578',8,9],
 ['Forêt alpine','#0c1715','#192d27','#94dbab',7,12],
 ['Nuit polaire','#0c111d','#1b263b','#92cafa',10,7],
 ['Terre rouge','#1c1111','#342120','#ff997e',6,11]
]
const key='gravity.look.1'+(location.pathname.includes('/beta/')?'.beta':'')
const colors=['Fond','Cartes','Accent']
const values=t=>t.slice(1)
const valid=a=>Array.isArray(a)&&a.length===5&&a.slice(0,3).every(x=>/^#[0-9a-f]{6}$/i.test(x))&&a.slice(3).every(x=>Number.isInteger(x)&&x>=0&&x<=20)
let saved=values(themes[0])
try{const a=JSON.parse(localStorage.getItem(key));if(valid(a))saved=a}catch{}
function paint([bg,surface,accent,shine,lines]){
 const style=document.body.style
 const vars={bg,surface,primary:accent,'gravity-copper':accent,'gravity-copper-light':accent,'gravity-contour':accent,
 'surface-input':'color-mix(in srgb,var(--surface),var(--bg) 60%)',
 'surface-raised':'color-mix(in srgb,var(--surface),white 4%)',
 'gravity-mineral':'color-mix(in srgb,var(--surface),white 9%)',
 'gravity-surface':'radial-gradient(ellipse at 10% 0%,rgb(236 220 200 / '+shine+'%),transparent 52%),linear-gradient(145deg,color-mix(in srgb,var(--surface),white 2%),var(--surface) 45%,color-mix(in srgb,var(--surface),black 14%))',
 'gravity-copper-gradient':'linear-gradient(115deg,color-mix(in srgb,var(--primary),white 14%),var(--primary) 55%,color-mix(in srgb,var(--primary),black 12%))',
 topoAlpha:lines/100}
 for(const [k,v] of Object.entries(vars))style.setProperty('--'+k,v)
 document.querySelector('meta[name=theme-color]').content=bg
}
paint(saved)
export function appearance(dialog,modal,toast){
 let draft=[...saved]
 modal('Apparence',`<section class="appearance">
 <div class="lookPreview alpineCard"><small>APERÇU</small><h3>Mon vélo</h3><span>Réglages et sorties</span><i aria-hidden="true">✓</i></div>
 <div class="themes">${themes.map(([name,bg,surface,accent],i)=>`<button type="button" data-theme="${i}" style="--swatch:${accent};--sample:${surface}">${name}</button>`).join('')}</div>
 <div class="palette">${colors.map((n,i)=>`<label>${n}<input type="color" data-pref="${i}"></label>`).join('')}</div>
 ${['Brillance des cartes','Topographie'].map((n,i)=>`<label class="slider">${n}<output></output><input type="range" min="0" max="20" data-pref="${i+3}"></label>`).join('')}
 <small role="status"></small>
 <button type="button" class="link" data-reset>Réinitialiser</button>
 <div class="lookActions"><button type="button" class="soft" data-cancel>Annuler</button><button type="button" class="primary" data-save>Enregistrer</button></div></section>`)
 const root=dialog.querySelector('.appearance')
 const all=s=>[...root.querySelectorAll(s)]
 const channel=(v,i)=>parseInt(v.slice(i,i+2),16)
 // La luminosité perçue dépend des trois canaux, pas du plus élevé.
 function luminance(hex){
  return [1,3,5].reduce((total,i,j)=>{
   const v=channel(hex,i)/255
   return total+[.2126,.7152,.0722][j]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
  },0)
 }
 function update(){
  const surface=Math.max(luminance(draft[0]),luminance(draft[1]))
  const safe=surface<=luminance('#363636')&&(luminance(draft[2])+.05)/(surface+.05)>=4.5&&luminance(draft[2])>=.35
  root.querySelector('[data-save]').disabled=!safe
  root.querySelector('[role=status]').textContent=safe?'Sur cet appareil, pour tous tes vélos.':'Choisis un fond et des cartes sombres avec un accent plus clair.'
  all('input').forEach((el,i)=>el.value=draft[i])
  all('output').forEach((el,i)=>el.value=draft[i+3]+' %')
  all('[data-theme]').forEach((el,i)=>el.setAttribute('aria-pressed',values(themes[i]).every((x,j)=>draft[j]===x)))
  if(safe)paint(draft)
 }
 root.oninput=e=>{const i=+e.target.dataset.pref;draft[i]=i<3?e.target.value:+e.target.value;update()}
 root.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-cancel'))return dialog.close()
  if(b.hasAttribute('data-save')){
   try{localStorage.setItem(key,JSON.stringify(draft));saved=[...draft];dialog.close();toast('Apparence enregistrée')}
   catch{root.querySelector('[role=status]').textContent='Stockage indisponible sur cet appareil.'}
   return
  }
  draft=values(themes[+b.dataset.theme||0]);update()
 }
 dialog.addEventListener('close',()=>paint(saved),{once:true})
 update()
}
