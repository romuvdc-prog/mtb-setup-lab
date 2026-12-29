from playwright.sync_api import sync_playwright
import os,json
with sync_playwright() as pw:
 b=pw.webkit.launch() if os.getenv('WEBKIT') else pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 c=b.new_context(service_workers='block')
 p=c.new_page()
 p.route('**/rest/v1/**',lambda r:r.abort())
 p.set_default_timeout(5000)
 url=os.getenv('TEST_URL','http://127.0.0.1:8281/gravity/')
 p.goto(url,wait_until='domcontentloaded')
 p.evaluate("""localStorage.setItem('gravity.look.1',JSON.stringify(['#081222','#132438','#aceeff',7,12]))""")
 p.reload(wait_until='domcontentloaded');p.wait_for_selector('footer')
 assert p.evaluate("JSON.parse(localStorage['gravity.look.1']).version===2")
 assert p.evaluate("getComputedStyle(document.body).backgroundColor==='rgb(8, 18, 34)'")
 p.evaluate("localStorage.setItem('gravity.look.1','!')")
 p.reload(wait_until='domcontentloaded');p.wait_for_selector('footer')
 assert p.evaluate("getComputedStyle(document.body).backgroundColor==='rgb(17, 19, 19)'")
 p.click('[data-a="model:vala-xx"]')
 for width in [320,375,390,414,430,768]:
  p.set_viewport_size(dict(width=width,height=740))
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  assert p.evaluate("""async()=>{
   const {themes,apply,defaults,issue}=await import('./theme.js?build=1610')
   const {radar}=await import('./radar.js?build=1610')
   const a=Array(6).fill(5),box=document.createElement('div')
   box.innerHTML=radar(a,a,a,a)+'<input type="checkbox"><input type="range"><a>test</a>'
   document.querySelector('main').append(box)
   const select=document.querySelector('select')
   for(const t of themes){
    if(issue({...defaults,...t}))return false
    apply({...defaults,...t})
    const rgb=getComputedStyle(box.querySelector('a')).color
    if(!getComputedStyle(select).backgroundImage.includes(rgb)||getComputedStyle(box.querySelector('input')).accentColor!==rgb||getComputedStyle(box.querySelector('[type=range]')).accentColor!==rgb||getComputedStyle(box.querySelectorAll('polygon')[6]).stroke!==rgb||select!==document.querySelector('select'))return false
   }
   box.remove();return true
  }"""),width
  print(width,'OK')
