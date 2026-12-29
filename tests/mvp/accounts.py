"""Simulate the provider and PostgREST on /beta/. No real network or credentials."""
from playwright.sync_api import sync_playwright
import time,os,json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 c=b.new_context(viewport={'width':390,'height':844},service_workers='block')
 p=c.new_page();p.set_default_timeout(6000)
 p.on('pageerror',lambda e: print('ERROR',e))
 base=os.getenv('TEST_URL','http://127.0.0.1:8281/beta/')
 rows={};writes=[]
 def route(r):
  req=r.request
  if 'rpc/gravity_access_beta' in req.url:return r.fulfill(json=True)
  if 'gravity_notebooks_beta' not in req.url:
   if '/auth/v1/settings' in req.url:return r.fulfill(json={'external':{'github':False}})
   return r.fulfill(json=[])
  token=req.headers['authorization'].split()[-1]
  assert token in ['mockA','mockB']
  if req.method in ('POST','PATCH'):
   assert (token in rows)==(req.method=='PATCH')
   rows[token]=req.post_data_json;writes.append(token)
  return r.fulfill(json=[rows[token]] if token in rows else [])
 p.route('https://**/*',route)
 p.route("**/account-config.js*",lambda r:r.fulfill(content_type="text/javascript",body="export const root='https://example.invalid',publishable='fake'"))
 def click(k):p.locator('[data-a="'+k+'"]:visible').first.click()
 def login(letter):
  user=letter.lower()*8+'-aaaa-4111-8111-111111111111'
  p.evaluate("x=>localStorage.setItem('gravity.auth.beta.1',JSON.stringify(x))",dict(user=dict(id=user),access_token='mock'+letter,refresh_token='mock',expires_at=int(time.time())+3600,token_type='bearer'))
  p.reload(wait_until='domcontentloaded');p.wait_for_selector('footer')
 p.goto(base,wait_until='domcontentloaded')
 click('login');p.wait_for_selector('dialog:has-text("activer")')
 login('A')
 p.fill('#onboarding [name=name]','Pilote A')
 p.fill('[name=weight]','75')
 p.select_option('[name=practice]','Trail')
 p.click('#onboarding button.primary')
 p.click('summary:has-text("Filtrer")')
 p.select_option('[name=filter-brand]','Santa Cruz')
 click('model:vala-xx');p.select_option('[name=spring]','FLOAT');p.click('#build .primary')
 p.wait_for_selector('.base')
 assert not writes
 p.on('dialog',lambda d:d.accept())
 click('preferences');click('sync')
 p.wait_for_selector('dialog:has-text("Synchronisé")')
 assert writes==['mockA'] and rows['mockA']['snapshot']['book']['profile']['name']=='Pilote A'
 click('sync');p.wait_for_timeout(500);assert len(writes)==1
 click('close');click('go:ride');assert p.locator('.ridge').get_attribute('src')=='./t3.webp'
 login('B');p.wait_for_selector('#onboarding')
 assert 'Pilote A' not in p.inner_text('body')
 login('A');p.wait_for_selector('footer');click('preferences')
 rows['mockA']['revision']=3
 click('sync');p.wait_for_selector('dialog:has-text("Autre version")')
 assert len(writes)==1
 click('logout');p.wait_for_selector('[data-a="model:vala-xx"]')
 assert p.evaluate("localStorage.getItem('gravity.auth.beta.1')")==None
 print('OK · fournisseur inactif, consentement, anti-doublon, profil, Trail, comptes A/B, conflit, déconnexion')
 # Nouvelle installation, même compte, lecture explicite de la copie distante.
 c=b.new_context(viewport={'width':375,'height':812},service_workers='block')
 p=c.new_page();p.set_default_timeout(7000)
 p.route('https://**/*',route);p.on('dialog',lambda d:d.accept())
 p.route("**/account-config.js*",lambda r:r.fulfill(content_type="text/javascript",body="export const root='https://example.invalid',publishable='fake'"))
 p.goto(base,wait_until='domcontentloaded');login('A')
 click('preferences');click('sync');click('restore-cloud')
 p.wait_for_selector('[data-a="fleet"]')
 click('preferences')
 p.wait_for_selector('dialog:has-text("Synchronisé")')
 assert len(writes)==1,writes
 c.set_offline(True)
 click('appearance');p.click('[data-theme="2"]');p.click('[data-save]')
 p.wait_for_timeout(1150);assert len(writes)==1
 c.set_offline(False)
 p.wait_for_timeout(1500)
 assert len(writes)==2 and rows['mockA']['snapshot']['look']['id']=='polar'
 print('OK · deuxième appareil simulé, reprise sans doublon et thème envoyé au retour du réseau')
