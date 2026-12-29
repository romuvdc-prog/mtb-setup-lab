from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 c=b.new_context(viewport={'width':375,'height':812},has_touch=True,is_mobile=True,service_workers='block')
 p=c.new_page();p.set_default_timeout(5000);p.route('https://**/*',lambda r:r.abort())
 p.on('pageerror',lambda e:print(e))
 def click(a):p.locator('[data-a="'+a+'"]:visible').first.click()
 p.goto('http://127.0.0.1:8281/beta/',wait_until='domcontentloaded')
 click('local')
 click('model:vala-xx')
 p.select_option('[name=fork]','zeb-ult-a3-29-160')
 p.fill('[name=kg]','75');p.click('#build .primary')
 click('go:settings');click('config:A')
 assert '72–80' in p.inner_text('main'),p.inner_text('main')
 click('benchmark')
 assert '72–80 psi' in p.inner_text('dialog')
 click('close');click('config:C')
 assert p.locator('[data-key=front-hsr]').count()==0
 print('OK · Vala avec ZEB, plage A et comparatif')
