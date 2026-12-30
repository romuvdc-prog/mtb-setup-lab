"""Private temporary browser profiles. Only local repository files served."""
import os, json
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
def serve(route):
    url = urlsplit(route.request.url)
    path = (root / url.path.lstrip('/')).resolve()
    if url.netloc != 'gravity.test' or not path.is_relative_to(root):
        return route.abort()
    if path.name == 'fixture.html':
        return route.fulfill(content_type='text/html',body='<title>Fixture</title>')
    if not path.is_file():
        return route.abort()
    route.fulfill(path=path)

def check(browser, channel, case, expected):
    ctx = browser.new_context(viewport={'width':390,'height':844},has_touch=True,service_workers='block')
    ctx.route('**/*',serve)
    p = ctx.new_page()
    p.set_default_timeout(5000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    url = 'https://gravity.test/'+channel+'/'
    p.goto(url+'fixture.html')
    initial = p.evaluate("""async mode=>{
      const s=await import('./store.js'), d=await s.load()
      Object.assign(d.garage,{variant:'FLOAT',frontTire:'F',rearTire:'R'})
      d.B.tf.model='F';d.B.tr.model='R'
      if(mode!=='empty')Object.assign(d.garage,{tfBar:2,trBar:2.1})
      if(mode==='valid'||mode==='bounds')Object.assign(d.garage,{tfSource:'fixture',trSource:'fixture'})
      if(mode==='bounds')d.garage.tfMin=2.2
      await s.save(d)
      return d.B
    }""",case)
    p.goto(url+'index.html')
    def click(key):
        p.locator('[data-a="'+key+'"]:visible').first.click()
    click('go:settings')
    click('config:A')
    click('config:C')
    click('aider')
    p.wait_for_function("Object.keys(localStorage).some(k=>k.endsWith('-edit-1'))")
    draft=p.evaluate("JSON.parse(localStorage[Object.keys(localStorage).find(k=>k.endsWith('-edit-1'))]).set")
    actual=[draft[k].get('bar') for k in ('tf','tr')]
    assert actual==expected,(case,actual)
    assert draft['rear']['lsr']==7
    after=p.evaluate("async()=> (await (await import('./store.js')).load()).B")
    assert after==initial
    assert not errors,errors
    ctx.close()
    return dict(channel=channel,case=case,passed=True)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    results=[check(browser,channel,case,expected)
             for channel in ['gravity','beta/mvp-1702']
             for case,expected in [('empty',[None,None]),('unsourced',[None,None]),('valid',[2,2.1]),('bounds',[None,2.1])]]
    print(json.dumps(dict(browser=browser.version,results=results),indent=2))
    browser.close()
