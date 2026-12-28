from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 p=c.new_page()
 p.set_default_timeout(3000)
 p.route("**/rest/v1/gravity_editions*",lambda route:route.abort())
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e)))
 def click(a):p.locator('[data-a="'+a+'"]:visible').first.click()
 def save():p.locator('form#garage button[type=submit]').click();p.wait_for_selector('.partsList')
 p.goto('http://127.0.0.1:8281/beta/#garage')
 click('model:vala-xx');p.fill('[name=kg]','75');p.click('#build .primary');p.wait_for_selector('.base');click('go:bike')
 p.wait_for_selector('.partsList')
 assert p.locator('.cockpit').count()==0
 for width,h in [(320,640),(375,667),(390,844),(414,896),(1200,820)]:
  p.set_viewport_size(dict(width=width,height=h))
  p.screenshot(path='/tmp/g'+str(width)+'.png')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
 p.set_viewport_size(dict(width=390,height=844))
 for key in ['frame','fork','shock','frontTire','rearTire','motor']:
  click('piece:'+key)
  if key=='fork':
   p.screenshot(path='/tmp/fork.png')
   p.select_option('[name="g.variant"]','FLOAT')
  if key=='frontTire':p.select_option('[name="g.frontTireRef"]','asg')
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  save()
 assert 'Assegai' in p.inner_text('.partsList')
 click('fleet');click('new-bike');click('model:custom');p.fill('[name=bike]','Trail');p.click('#build .primary');p.wait_for_selector('.base');click('go:bike')
 p.wait_for_selector('.bikeCard:has-text("Trail")')
 click('piece:frame')
 p.select_option('[name="g.catalogId"]','vala-xx')
 p.check('#takeBuild')
 p.fill('[name="g.bike"]','Mon autre Vala')
 save()
 assert 'GRIP X2' in p.inner_text('.partsList')
 click('fleet');click('bike:1')
 p.wait_for_selector('.partsList:has-text("Assegai")')
 click('piece:fork')
 assert p.input_value('[name="g.variant"]')=='FLOAT'
 p.select_option('[name="g.forkRef"]','')
 p.fill('[name="g.fork"]','Essai')
 click('go:bike');click('leave:bike')
 assert 'GRIP X2' in p.inner_text('.partsList')
 p.reload()
 p.wait_for_selector('.partsList:has-text("Assegai")')
 assert 'mtb-gravity-08' not in p.evaluate('async()=> (await indexedDB.databases()).map(x=>x.name)')
 assert not errors,errors
 print('OK · cinq formats, six fiches, variantes, pneus, ajout, montage, retour, persistance, isolation')
 click('go:settings');click('config:C')
 click('aider')
 click('save-edit')
 p.locator('.verification input').first.check()
 click('manual');p.wait_for_selector('dialog .bench');click('close')
 p.locator('dialog').wait_for(state='hidden')
 click('go:bike')
 click('benchmark');assert '89 psi' in p.inner_text('.bench');click('close');click('go:settings');click('config:C')
 assert p.input_value('[data-key="front-pressure"]')=='89'
 assert not errors,errors
 print('OK · comparatif garage')
