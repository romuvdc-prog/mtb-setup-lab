from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(proxy={'server':os.environ['HTTPS_PROXY'],'bypass':'127.0.0.1'} if os.getenv('HTTPS_PROXY') else None,executable_path=os.getenv('CHROMIUM'),args=['--ignore-certificate-errors'])
 c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 p=c.new_page();p.set_default_timeout(10000)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 def click(a):p.locator('[data-a="'+a+'"]:visible').first.click()
 def plus(k):p.locator('[data-key="'+k+'"]').locator('../..').locator('[data-a="step:1"]').tap()
 p.goto('http://127.0.0.1:8281/beta/')
 p.wait_for_function('!!localStorage.getItem("mtb-beta-technical-1")')
 p.wait_for_function('!!navigator.serviceWorker.controller')
 click('model:vala-xx');p.fill('[name=kg]','75');p.select_option('[name=spring]','FLOAT');p.click('#build .primary')
 click('config:A');assert 'Estimation au poids' in p.inner_text('main')
 click('config:C');click('aider');click('save-edit')
 master=p.locator('#bulk');boxes=p.locator('.verification input')
 assert not master.is_checked() and p.locator('[data-a=manual]').is_disabled()
 boxes.first.check();assert master.evaluate('e=>e.indeterminate')
 master.check();assert p.locator('.verification input:checked').count()==boxes.count()
 master.uncheck();assert p.locator('[data-a=manual]').is_disabled()
 boxes.first.check();click('manual')
 p.wait_for_selector('.bench')
 def row(i):return p.locator('.bench tbody tr').filter(has_text='Pression').nth(i).locator('td').all_inner_texts()
 assert row(0)==['89 psi']*3 and row(1)[1:]==['—','165 psi']
 click('close');click('go:settings')
 assert p.locator('[data-a="config:B"]').get_attribute('aria-pressed')=='true'
 click('config:C');plus('front-pressure');click('go:bike');click('benchmark')
 assert row(0)==['89 psi','89 psi','90 psi']
 click('close')
 for net in [True,False]:
  if not net:
   c.set_offline(True);p.reload();p.wait_for_selector('.partsList')
  for key,psi in [('fork','140 psi'),('shock','350 psi')]:
   click('piece:'+key);p.click('.datasheet summary')
   assert psi in p.inner_text('#tech')
   assert ('synchronisé' if net else 'en cache') in p.inner_text('#tech')
   click('go:bike')
  click('benchmark');assert row(0)==['89 psi','89 psi','90 psi'];click('close')
 assert not errors,errors
 print('OK Supabase REST, fiches, trois états, validation partielle, brouillon, PWA hors connexion')
