import {apply,controls,correction,defaults,hex,issue,save,saved,themes} from './theme.js?build=1706'

const fields={bg:'Fond',surface:'Cartes',accent:'Accent'}
export function appearance(dialog,modal,toast,pressure){
 let draft={...saved}
 modal('Apparence',`<section class="appearance"><div class="lookFields">
 <div data-preview><article class="alpineCard lookPreview">
 <small>${Number.isFinite(pressure)?"Fourche · pression confirmée":"Rayon des cartes"}</small>
 <div class="row spread"><strong data-preview-value>${Number.isFinite(pressure)?pressure+" psi":draft.radius+" px"}</strong>
 <button type="button" class="primary" inert>✓ Sélectionné</button></div></article></div>
 <h3>Thèmes <output data-name></output></h3>
 <div class="themes">${themes.map((t,i)=>`<button type="button" data-theme="${i}" style="--sample:${t.surface};--swatch:${t.accent}">${t.name}</button>`).join('')}</div>
 <h3>Couleurs personnalisées</h3>
 <div class="palette">${Object.entries(fields).map(([k,label])=>`<div><label>${label}<input type="color" data-color="${k}"></label>
 <input data-hex="${k}" aria-label="${label} hexadécimal" maxlength="7" spellcheck="false" autocomplete="off"></div>`).join('')}</div>
 <details><summary>Paramètres avancés</summary>
 ${controls.map(([k,label,min,max])=>`<label>${label}<output data-value="${k}"></output><input type="range" min="${min}" max="${max}" data-control="${k}"></label>`).join('')}</details>
 <button type="button" class="link" data-reset>Réinitialiser</button>
 </div><div class="lookActions"><div role="status"></div><button type="button" class="soft" data-fix hidden></button>
 <button type="button" class="soft" data-cancel>Annuler</button><button type="button" class="primary" data-save>Enregistrer</button></div></section>`)
 const box=dialog.querySelector('.appearance'),q=s=>box.querySelector(s)
 function update(source){
  const msg=issue(draft)
  if(!Number.isFinite(pressure))q("[data-preview-value]").textContent=draft.radius+" px"
  const preset=themes.find(t=>t.id===draft.id)
  q('[data-name]').textContent=preset?.name||'Personnalisé'
  box.querySelectorAll('[data-theme]').forEach((el,i)=>el.setAttribute('aria-pressed',themes[i]===preset))
  for(const k in fields){
   const input=q('[data-hex='+k+']')
   if(source!==input)input.value=draft[k]
   input.setAttribute('aria-invalid',!hex(draft[k]))
   if(hex(draft[k]))q('[data-color='+k+']').value=draft[k]
  }
  for(const [k,,,,,u] of controls){
   q('[data-control='+k+']').value=draft[k]
   q('[data-value='+k+']').textContent=draft[k]+u
  }
  if(Object.keys(fields).every(k=>hex(draft[k])))apply(draft,q('[data-preview]'))
  if(!msg)apply(draft)
  q('[role=status]').textContent=msg?msg+' La dernière palette valide reste active.':''
  q('[data-save]').disabled=!!msg
  const fix=q('[data-fix]')
  fix.hidden=!msg
  if(msg){
   const next=correction(draft)
   fix.textContent='Corriger · '+Object.keys(fields).filter(k=>next[k]!==draft[k]).map(k=>fields[k]+' '+next[k]).join(' · ')
  }
 }
 box.oninput=({target:el})=>{
  const {color,hex:key,control}=el.dataset
  if(control)draft[control]=Number(el.value)
  else if(color||key){
   draft.id='custom'
   draft[color||key]=el.value.replace(/^([a-f0-9]{6})$/i,'#$1').toLowerCase()
  }else return
  update(el)
 }
 box.onclick=e=>{
  const el=e.target.closest('button')
  if(!el)return
  const a=el.dataset
  if('cancel' in a)return dialog.close()
  if('save' in a){
   if(!save(draft)){q('[role=status]').textContent='Enregistrement local impossible.';return}
   dialog.close();toast('Apparence enregistrée');return
  }
  if('theme' in a)draft={...draft,...themes[a.theme]}
  if('reset' in a)draft={...defaults}
  if('fix' in a)draft=correction(draft)
  update()
 }
 dialog.addEventListener('close',()=>apply(saved),{once:true})
 update()
}
