"""OAuth simulé, SDK réel. Aucun jeton ni appel externe."""
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse,parse_qs
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 base='http://127.0.0.1:8281/beta/'
 for provider,button in [('google','google'),('github','login')]:
  c=b.new_context(viewport={'width':320,'height':660},service_workers='block')
  p=c.new_page();p.set_default_timeout(12000)
  p.on('pageerror',lambda e: print(e))
  def handle(r):
   url=r.request.url
   if '/auth/v1/settings' in url:return r.fulfill(json={'external':{provider:True}})
   if '/auth/v1/authorize' in url:return r.fulfill(body='Identity provider',content_type='text/html')
   if '/auth/v1/token' in url:
    assert r.request.post_data_json['code_verifier']
    return r.fulfill(json=dict(access_token='mock',token_type='bearer',expires_in=3600,refresh_token='mock',user={'id':'11111111-1111-4111-8111-111111111111'}))
   if 'rpc/gravity_access_beta' in url:return r.fulfill(json=True)
   return r.fulfill(json=[])
  p.route('https://**/*',handle)
  p.goto(base+'?error=access_denied')
  p.wait_for_selector('dialog:has-text("annulée")')
  assert p.url==base
  assert p.evaluate("document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth")
  p.click('[data-a='+button+']')
  p.wait_for_url('**/authorize?**')
  q=parse_qs(urlparse(p.url).query)
  assert q['provider']==[provider] and q['redirect_to']==[base] and q['code_challenge_method'][0].lower()=='s256'
  if provider=='google':assert set(q['scopes'][0].split())=={'openid','email','profile'}
  p.goto(base+'?code=fictif')
  p.wait_for_selector('#onboarding')
  assert p.url==base
  p.reload();p.wait_for_selector('#onboarding')
  print(provider,'OK · refus, PKCE, retour simulé et reprise')
  c.close()
