// Recette isolée, sans appel externe ni données utilisateur.
import {chromium} from 'playwright'
import {createServer} from 'node:http'
import {readFile,mkdir,writeFile} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
const [baseline,pilot,output='signature-report']=process.argv.slice(2)
if(!baseline||!pilot)throw Error('Usage: node signature-browser.mjs <base> <pilote> <rapport>')
await mkdir(output,{recursive:true})
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.webmanifest':'application/manifest+json','.md':'text/plain'}
async function server(root){
 root=resolve(root)
 const s=createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://localhost'),file=resolve(root,'.'+decodeURIComponent(url.pathname))
   if(!file.startsWith(root+sep))throw Error('Chemin invalide')
   const content=await readFile(file)
   res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-store'})
   res.end(content)
  }catch{res.writeHead(404);res.end('Not found')}
 })
 await new Promise(ok=>s.listen(0,'127.0.0.1',ok))
 return {s,url:'http://127.0.0.1:'+s.address().port}
}
const servers=await Promise.all([server(baseline),server(pilot)])
const browser=await chromium.launch({headless:true})
const report=[]
const widths=[320,375,390,430,768,1280]
async function capture(page,label,w,screen,errors){
 await page.evaluate(()=>document.fonts.ready)
 await page.evaluate(()=>window.scrollTo(0,0))
 const result=await page.evaluate(()=>{
  const visible=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden'
  const controls=[...document.querySelectorAll('main .counter .square,main .setting .mini,header nav .tab')].filter(visible)
  const metrics=[...document.querySelectorAll('main .metrics > div')].filter(visible)
  return {overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,
   undersized:controls.filter(e=>{const r=e.getBoundingClientRect();return r.width<43.9||r.height<43.9}).map(e=>e.getAttribute('aria-label')||e.textContent),
   overflowingMetrics:metrics.filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent),
   activeSegment:document.querySelector('.segments [aria-pressed=true]')?.textContent||null}
 })
 await page.screenshot({path:output+'/'+label+'-'+w+'-'+screen+'.png',fullPage:true,animations:'disabled'})
 report.push({label,width:w,screen,...result,errors:[...errors]})
}
async function seed(page,origin){
 await page.goto(origin+'/gravity/README.md')
 await page.evaluate(async()=>{
  const store=await import('/gravity/store.js?build=1504')
  await store.load()
  const d=store.initial()
  Object.assign(d.garage,{variant:'FLOAT',forkRef:'f38',shockRef:'fx',forkConfirmed:true,shockTravel:60})
  Object.assign(d.B.front,{pressure:89,sag:18,lsr:8,hsr:4,lsc:9,hsc:4,spacers:2})
  Object.assign(d.B.rear,{pressure:165,sag:28,lsr:7,lsc:5,spacers:1})
  Object.assign(d.B.tf,{model:'Pneu avant test',bar:1.55})
  Object.assign(d.B.tr,{model:'Pneu arrière test',bar:1.75})
  await store.save(d)
 })
}
try{
 for(const [index,label] of ['avant','apres'].entries()){
  const origin=servers[index].url
  for(const w of widths){
   const context=await browser.newContext({viewport:{width:w,height:850},deviceScaleFactor:1,serviceWorkers:'block'})
   await context.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort())
   const page=await context.newPage()
   const errors=[]
   page.on('pageerror',e=>errors.push(String(e)))
   try{
    await seed(page,origin)
    await page.goto(origin+'/gravity/index.html')
    await page.locator('[data-a="go:home"]').click()
    await page.locator('.alpineHome').waitFor()
    await capture(page,label,w,'accueil',errors)
    await page.locator('header nav [data-a="go:settings"]').click()
    await page.locator('.segments').waitFor()
    const base=await page.locator('.alpineCard .metrics').allTextContents()
    await capture(page,label,w,'B',errors)
    await page.locator('[data-a="config:A"]').click()
    await capture(page,label,w,'A',errors)
    await page.locator('[data-a="config:C"]').click()
    await capture(page,label,w,'C',errors)
    const input=page.locator('input[data-key="front-lsr"]')
    const value=Number(await input.inputValue())
    await input.locator('xpath=../..').locator('[data-a="step:1"]').click()
    if(Number(await input.inputValue())!==value+1)throw Error('Compteur C non modifié')
    await page.locator('.savebar [data-a="save-edit"]').click()
    await page.locator('dialog[open] .verifyList').waitFor()
    await capture(page,label,w,'verification',errors)
    await page.locator('dialog [data-a="close"]').click()
    await page.locator('[data-a="cancel-draft"]').click()
    await page.locator('dialog [data-a="reset-draft"]').click()
    if(Number(await input.inputValue())!==value)throw Error('Reprendre B ne restaure pas C')
    await page.locator('[data-a="config:B"]').click()
    if(JSON.stringify(await page.locator('.alpineCard .metrics').allTextContents())!==JSON.stringify(base))throw Error('B modifié par abandon C')
    const saved=await page.evaluate(async()=>{
     const store=await import('/gravity/store.js?build=1504')
     return (await store.load()).B.front.lsr
    })
    if(saved!==value)throw Error('B persistant modifié')
    report.push({label,width:w,screen:'abandon-C',pass:true})
   }catch(e){report.push({label,width:w,screen:'parcours',pass:false,error:String(e),errors})}
   finally{await context.close()}
  }
 }
}finally{
 await browser.close()
 for(const {s} of servers)s.close()
 await writeFile(output+'/rapport.json',JSON.stringify(report,null,2))
}
const failures=report.filter(r=>r.label==='apres'&&(r.pass===false||r.overflow||r.undersized?.length||r.overflowingMetrics?.length||r.errors?.length))
console.log(JSON.stringify({screens:report.filter(r=>r.overflow!==undefined).length,pilotFailures:failures},null,2))
if(failures.length)process.exitCode=1
