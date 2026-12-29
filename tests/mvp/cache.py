"""Arrêter le serveur après installation du cache, sans émulation réseau."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import subprocess,sys,time,os
root=Path(__file__).resolve().parents[2]
with subprocess.Popen([sys.executable,'-m','http.server','8286','--bind','127.0.0.1','--directory',str(root)],stderr=subprocess.DEVNULL) as server:
 try:
  time.sleep(.5)
  assert server.poll() is None
  with sync_playwright() as pw:
   browser=pw.webkit.launch() if os.getenv('WEBKIT') else pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
   page=browser.new_page()
   page.set_default_timeout(12000)
   page.route('**/rest/v1/**',lambda r:r.abort())
   page.goto('http://127.0.0.1:8286/gravity/')
   page.wait_for_selector('footer')
   page.wait_for_function('!!navigator.serviceWorker.controller')
   server.terminate()
   server.wait()
   response=page.goto('http://127.0.0.1:8286/gravity/?test=without-server')
   page.wait_for_selector('footer')
   assert response.ok
   assert page.locator('[data-a="model:vala-xx"]').count()
   print(browser.browser_type.name,'OK sans serveur')
 finally:
  if server.poll() is None:server.terminate()
