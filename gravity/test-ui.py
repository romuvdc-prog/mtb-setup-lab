"""Run against a local static server on port 8281, on a fresh browser profile."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,json
url=os.getenv('TEST_URL','http://127.0.0.1:8281/gravity/')
out=Path(os.getenv('SHOT_DIR','/tmp/screens'))
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.webkit.launch() if os.getenv('WEBKIT') else pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 p=c.new_page();p.set_default_timeout(6500)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.route('**/rest/v1/**',lambda r:r.abort())
 def click(a):p.locator('[data-a="'+a+'"]:visible').first.click()
 def look():
  if not p.locator('[data-a=appearance]:visible').count():p.locator('header .avatar').click()
  click('appearance')
 def style(sel,prop):
  return p.locator(sel).first.evaluate('(e,k)=>getComputedStyle(e).getPropertyValue(k)',prop)
 def shot(name):
  p.wait_for_timeout(120)
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('dialog[open]')].every(e=>e.scrollWidth<=e.clientWidth+1)"),name
  p.screenshot(path=str(out/(str(i)+'-'+name+'.png')))
 p.goto(url,wait_until='domcontentloaded');p.wait_for_selector('footer')
 click('model:vala-xx');p.select_option("[name=frontTire]","asg");p.select_option("[name=rearTire]","dhr");p.fill('[name=kg]','75');p.select_option('[name=spring]','FLOAT');p.click('#build .primary')
 for i,color in enumerate(['#dca578','#94dbab','#92cafa','#ff997e','#d2d4d7']):
  look();p.click(f'[data-theme="{i}"]')
  assert p.is_enabled('[data-save]')
  rgb='rgb('+', '.join(str(int(color[j:j+2],16)) for j in (1,3,5))+')'
  assert style('[data-save]','background-color')==rgb,style('[data-save]','background-color')
  shot('apparence')
  p.click('[data-save]');p.reload(wait_until='domcontentloaded');p.wait_for_selector('footer')
  assert style('body','--accent')==color
  click('go:ride');shot('accueil')
  click('go:settings');shot('reglages')
  click('benchmark');shot('comparatif')
  print(i,style('.bench th','background-color'),style('body','background-color'),flush=True)
  click('close');click('go:bike');shot('garage')
 look()
 for w in [320,375,390,414,430,768]:
  p.set_viewport_size(dict(width=w,height=750))
  shot('controle'+str(w))
 p.click('.appearance summary')
 p.locator('[data-control=radius]').evaluate("e=>{e.value=20;e.dispatchEvent(new Event('input',{bubbles:true}))}")
 p.click('[data-theme="2"]')
 assert style('.lookPreview','border-radius')=='20px'
 p.fill('[data-hex=accent]','#000000')
 assert not p.is_enabled('[data-save]') and style('[data-preview]','--accent')=='#000000' and style('body','--accent')=='#92cafa'
 p.click('[data-fix]');assert p.is_enabled('[data-save]')
 p.click('[data-reset]');assert style('body','--accent')=='#dca578'
 p.click('[data-cancel]');p.wait_for_timeout(100);assert style('body','--accent')==color
 for val in ['#b2ffdd','#aaccff']:
  look()
  for k,v in [('bg','#080910'),('surface','#171d26'),('accent',val)]:p.fill('[data-hex='+k+']',v)
  assert p.inner_text('[data-name]')=='Personnalisé'
  p.click('[data-save]');p.reload(wait_until='domcontentloaded');p.wait_for_selector('footer')
  assert style('body','--accent')==val
 p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
 c.set_offline(True);p.reload(wait_until='domcontentloaded');p.wait_for_selector('footer');click('go:settings')
 assert style('body','--accent')==val and not errors,errors
 print('OK offline')
