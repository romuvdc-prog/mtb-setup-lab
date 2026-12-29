from playwright.sync_api import sync_playwright
import os,json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
 p=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
 p.set_default_timeout(4500)
 p.route("**/rest/**",lambda r:r.abort())
 def click(a):p.locator('[data-a="'+a+'"]:visible').first.click()
 p.goto('http://127.0.0.1:8281/gravity/')
 click('model:vala-xx');p.fill('[name=kg]','75');p.select_option('[name=spring]','FLOAT');p.click('#build .primary')
 click('aider');click('save-edit');click('bulk');click('manual');p.wait_for_selector('dialog .bench');click('close')
 click('backup')
 with p.expect_download() as save:click('export')
 data=save.value.path().read_bytes()
 p.set_input_files('#import',dict(name='test.json',mimeType='application/json',buffer=data))
 click('import-ok')
 p.locator('dialog').wait_for(state='hidden')
 click('backup')
 with p.expect_download() as second:click('export')
 old=json.loads(data);new=json.loads(second.value.path().read_bytes())
 for k in ['garage','B','versions','rides','profile']:assert new[k]==old[k],k
 print('OK export et réimport JSON')
