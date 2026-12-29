from playwright.sync_api import sync_playwright
import os,json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,service_workers='block')
 p=c.new_page();p.set_default_timeout(6000);p.route('https://**/*',lambda r:r.abort())
 p.on('pageerror',lambda e:print(e))
 def click(a):p.locator('[data-a="'+a+'"]:visible').first.click()
 p.goto('http://127.0.0.1:8281/beta/',wait_until='domcontentloaded')
 click('local')
 click('model:vala-xx');p.fill('[name=kg]','75');p.select_option('[name=spring]','FLOAT');p.click('#build .primary')
 click('aider');click('save-edit')
 assert p.is_disabled('[data-a=manual]')
 p.locator('.verification input').first.check()
 assert p.locator('#bulk').evaluate('e=>e.indeterminate')
 click('manual');p.wait_for_selector('dialog .bench');click('close')
 click('backup')
 with p.expect_download() as save:click('export')
 data=json.loads(save.value.path().read_bytes())
 assert data['B']['front']['pressure']==89
 assert not data['B']['front'].get('lsr') and not data['B']['rear'].get('pressure')
 p.reload(wait_until='domcontentloaded');click('go:settings');click('benchmark')
 assert '7 clics' in p.inner_text('dialog')
 assert p.evaluate("JSON.parse(localStorage['gravity-beta-form-edit-1']).set.front.lsr===7")
 click('close');click('go:bike');click('fleet');click('new-bike');click('model:genius-910');p.click('#build .primary')
 click('go:bike');click('fleet');click('remove-bike:1');click('close')
 click('fleet');click('remove-bike:1')
 with p.expect_download() as saved:click('confirm-remove:1')
 assert json.loads(saved.value.path().read_bytes())['others'][0]['B']['front']['pressure']==89
 p.wait_for_selector('dialog',state='hidden')
 click('fleet');assert p.locator('dialog [data-a="bike:1"]').count()==0
 print('OK · validation partielle, reprise du brouillon, retrait annulé et confirmé avec export')
