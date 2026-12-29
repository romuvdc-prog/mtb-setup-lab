"""Transfert explicite du JSON local dans un compte vide simulé."""
from playwright.sync_api import sync_playwright
import os,json,time
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 p=b.new_page(service_workers='block')
 p.set_default_timeout(12000)
 writes=[]
 def route(r):
  if 'rpc/gravity_access_beta' in r.request.url:return r.fulfill(json=True)
  if 'gravity_notebooks_beta' in r.request.url and r.request.method=='POST':
   writes.append(r.request.post_data_json)
   return r.fulfill(json=writes)
  return r.fulfill(json=[])
 p.route('https://**/*',route)
 def click(k):p.locator('[data-a="'+k+'"]:visible').first.click()
 p.goto('http://127.0.0.1:8281/beta/')
 click('local');click('model:vala-xx');p.fill('[name=kg]','75');p.select_option('[name=spring]','FLOAT');p.click('#build .primary')
 click('aider');click('save-edit');click('bulk');click('manual');p.wait_for_selector('dialog .bench');click('close')
 click('backup')
 with p.expect_download() as save:click('export')
 data=save.value.path().read_bytes()
 p.evaluate("x=>localStorage.setItem('gravity.auth.beta.1',JSON.stringify(x))",dict(user=dict(id='aaaaaaaa-aaaa-4111-8111-111111111111'),access_token='mockA',refresh_token='mock',expires_at=int(time.time())+3600,token_type='bearer'))
 p.reload();p.wait_for_selector('#onboarding')
 click('preferences');p.click('dialog [data-a=backup]')
 p.set_input_files('#import',dict(name='test.json',mimeType='application/json',buffer=data))
 click('import-ok')
 p.locator('dialog').wait_for(state='hidden')
 assert not writes
 p.on('dialog',lambda d:d.accept())
 click('preferences');click('sync');p.wait_for_selector('dialog:has-text("Synchronisé")')
 assert len(writes)==1
 for k in ['garage','B','versions','rides','profile']:assert writes[0]['snapshot']['book'][k]==json.loads(data)[k],k
 print('OK transfert JSON confirmé, 1 écriture')
