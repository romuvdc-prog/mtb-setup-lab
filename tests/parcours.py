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
 p.goto('http://127.0.0.1:8281/beta/')
 def snap(name):
  p.screenshot(path='/tmp/'+name+'.png')
  print(name,p.evaluate('document.documentElement.scrollWidth'),p.locator('main').inner_text()[:70])
 click('model:vala-xx')
 def choose(key,v):p.select_option('[name="'+key+'"]',v)
 assert p.input_value('[name=frontTire]')=='trail29'
 choose('rearTire','dhr')
 snap('build')
 p.fill('[name=kg]','75')
 p.click('#build .primary')
 p.wait_for_selector('.base')
 snap('refs')
 click('variant');click('choose-variant:0')
 p.wait_for_selector('dialog',state='hidden')
 click('aider')
 assert p.input_value('[data-key=front-pressure]')=='89'
 assert p.input_value('[data-key=rear-pressure]')=='165'
 assert p.input_value('[data-key=tf-bar]')==''
 def plus(k):p.locator('[data-key="'+k+'"]').locator('../..').locator('[data-a="step:1"]').click()
 plus('front-sag')
 assert p.input_value('[data-key=front-sag]')==''
 assert not p.locator('dialog').is_visible()
 plus('front-pressure')
 snap('reading')
 click('save-edit')
 for box in p.locator('.verification input').all():box.check()
 click('manual');p.wait_for_selector('dialog .bench');click('close')
 click('stage:1');click('terrain:4')
 p.fill('#place','Essai')
 click('pick:weather:0');click('pick:ground:0')
 snap('ride')
 click('stage:2');click('all-good');choose('feel-rear','9');click('review')
 p.fill('#memo','Test sortie');click('tag:0');click('collect:edit')
 p.wait_for_selector('.base')
 plus('front-pressure')
 click('save-edit');p.locator('.verification input').first.check();click('manual');p.wait_for_selector('dialog .bench');click('close')
 p.wait_for_selector('.report')
 snap('done')
 assert 'Test sortie' in p.inner_text('main')
 p.reload();click('go:log');click('inspect:0')
 assert 'Après la sortie' in p.inner_text('main')
 assert not errors
 click('go:bike');click('fleet');click('new-bike');click('model:custom')
 p.fill('[name=bike]','Essai libre');p.click('#build .primary');p.wait_for_selector('.base')
 for key in ['front-pressure','front-sag','tf-bar']:
  if key=='tf-bar':p.locator('[data-component=tf] summary').click()
  plus(key)
  assert p.input_value('[data-key="'+key+'"]')==''
  assert not p.locator('dialog').is_visible()
 assert not errors
 print('OK · relevés sans valeur inventée')
