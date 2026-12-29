import {chromium} from 'playwright'
import {createServer} from 'node:http'
import {readFile,mkdir,writeFile} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
import assert from 'node:assert/strict'
const root=resolve('.'),report=[],out='audit-1601'
await mkdir(out,{recursive:true})
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.webmanifest':'application/manifest+json','.md':'text/plain'}
const server=createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost'),f=resolve(root,'.'+decodeURIComponent(u.pathname));if(!f.startsWith(root+sep))throw Error();res.writeHead(200,{'Content-Type':types[extname(f)]||'application/octet-stream'});res.end(await readFile(f))}catch{res.writeHead(404);res.end()}})
await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
const origin='http://127.0.0.1:'+server.address().port
const browser=await chromium.launch()
const widths=[320,375,390,430,768,1280]
const colors=['#dca578','#94dbab','#92cafa','#ff997e']
const result=(test,ok,details)=>report.push({test,ok,details})
async function run(name,fn){try{await fn();result(name,true)}catch(e){result(name,false,String(e))}}
async function seed(page){
 await page.goto(origin+'/gravity/README.md')
 await page.evaluate(async()=>{
  const s=await import('/gravity/store.js?build=1601');await s.load();const d=s.initial()
  Object.assign(d.garage,{variant:'FLOAT',forkRef:'f38',shockRef:'fx',forkConfirmed:true,shockTravel:60,frontTire:'Maxxis Assegai',rearTire:'Maxxis Assegai'})
  Object.assign(d.B.front,{pressure:89,sag:18,lsr:8,hsr:4,lsc:9,hsc:4,spacers:2})
  Object.assign(d.B.rear,{pressure:165,sag:28,lsr:7,lsc:5,spacers:1})
  Object.assign(d.B.tf,{model:'Maxxis Assegai',bar:1.55,casing:'EXO+'})
  Object.assign(d.B.tr,{model:'Maxxis Assegai',bar:1.75,casing:'DoubleDown'})
  await s.switchBike(d,0,'Vélo témoin');await s.switchBike(d,1);await s.save(d)
 })
 await page.goto(origin+'/gravity/index.html');await page.locator('header .brand').waitFor()
}
const snapshot=p=>p.evaluate(async()=>{const s=await import('/gravity/store.js?build=1601');return JSON.stringify(await s.load())})
const accent=p=>p.evaluate(()=>document.body.style.getPropertyValue('--primary'))
const prefs=p=>p.evaluate(()=>localStorage.getItem('gravity.look.1'))
async function appearance(p){await p.locator('header .avatar').click();await p.locator('[data-a="appearance"]').click();await p.locator('dialog[open] .appearance').waitFor()}
async function select(p,i){await p.locator('dialog [data-theme="'+i+'"]').click();assert.equal(await accent(p),colors[i]);assert.equal(await p.locator('dialog [data-save]').isEnabled(),true)}
async function layout(p,w,screen){
 const d=await p.evaluate(()=>{const visible=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';const controls=[...document.querySelectorAll('header nav .tab,main .counter button,main .setting .mini')].filter(visible);return {overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,small:controls.filter(e=>{const r=e.getBoundingClientRect();return r.width<43.9||r.height<43.9}).map(e=>({label:e.getAttribute('aria-label')||e.textContent,w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})),metrics:[...document.querySelectorAll('.metrics>div')].filter(visible).filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)}})
 result('layout '+w+' '+screen,!d.overflow&&!d.small.length&&!d.metrics.length,d)
}
try{
 for(const w of widths){
  const ctx=await browser.newContext({viewport:{width:w,height:850},serviceWorkers:'block'})
  await ctx.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
  const p=await ctx.newPage(),errors=[];p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(String(e)))
  try{
   await seed(p);const before=await snapshot(p)
   await run(w+' themes 4 palettes, aperçu, annuler, persister',async()=>{
    await appearance(p)
    for(let i=0;i<4;i++){await select(p,i);if(w===390)await p.screenshot({path:out+'/theme-'+i+'.png'})}
    await p.locator('[data-cancel]').click();await p.waitForFunction(()=>document.body.style.getPropertyValue('--primary')==='#dca578');assert.equal(await prefs(p),null)
    await p.locator('[data-a="appearance"]').click();await select(p,2);await p.locator('[data-save]').click()
    assert.equal(JSON.parse(await prefs(p))[2],colors[2]);await p.reload();await p.locator('header .brand').waitFor();assert.equal(await accent(p),colors[2])
    assert.equal(await snapshot(p),before)
   })
   await run(w+' palette invalide, reset, sauvegarde',async()=>{
    await appearance(p)
    await p.locator('[data-pref="0"]').evaluate(el=>{el.value='#ffffff';el.dispatchEvent(new Event('input',{bubbles:true}))})
    assert.equal(await p.locator('[data-save]').isDisabled(),true);assert.equal(await accent(p),colors[2])
    await p.locator('[data-reset]').click();assert.equal(await accent(p),colors[0]);await p.locator('[data-save]').click();assert.equal(JSON.parse(await prefs(p))[2],colors[0])
    assert.equal(await snapshot(p),before)
   })
   await p.locator('header .brand').click();await p.locator('.alpineHome').waitFor();await layout(p,w,'accueil')
   await p.locator('header nav [data-a="go:settings"]').click();await p.locator('.segments').waitFor()
   await layout(p,w,'B')
   await p.locator('[data-a="config:A"]').click();await layout(p,w,'A');await run(w+' référence FLOAT X 165 psi / 7 clics',async()=>{const rear=p.locator('.alpineCard').nth(1);assert.match(await rear.locator('.origin').textContent(),/Rebond · repère FOX à 165 psi/);assert.match(await rear.locator('.metrics > div').nth(2).textContent(),/7clics|7\s*clics/)})
   await p.locator('.segments [data-a="config:C"]').click();await layout(p,w,'C');if(w===390)await p.screenshot({path:out+'/C-390.png',fullPage:true})
   await run(w+' C abandon sans modifier B',async()=>{
    const input=p.locator('input[data-key="front-lsr"]');const v=Number(await input.inputValue())
    await input.locator('xpath=../..').locator('[data-a="step:1"]').click();assert.equal(Number(await input.inputValue()),v+1)
    await p.locator('.savebar [data-a="save-edit"]').click();await p.locator('dialog[open] .verifyList').waitFor()
    assert.equal(await p.locator('dialog [data-a="manual"]').isDisabled(),true)
    await p.locator('dialog .verification input').first().check();assert.equal(await p.locator('dialog [data-a="manual"]').isEnabled(),true)
    await p.locator('dialog [data-a="close"]').click();await p.locator('[data-a="cancel-draft"]').click();await p.locator('dialog [data-a="reset-draft"]').click()
    assert.equal(Number(await input.inputValue()),v);assert.equal(await snapshot(p),before)
   })
   result(w+' erreurs JS',errors.length===0,errors)
  }catch(e){result(w+' scénario',false,String(e));result(w+' erreurs JS',errors.length===0,errors)}
  finally{await ctx.close()}
 }
}finally{await browser.close();server.close();await writeFile(out+'/rapport.json',JSON.stringify(report,null,2))}
console.log(JSON.stringify({total:report.length,passed:report.filter(r=>r.ok).length,failures:report.filter(r=>!r.ok)},null,2))
if(report.some(r=>!r.ok))process.exitCode=1
