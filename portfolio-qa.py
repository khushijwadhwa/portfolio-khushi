"""Run after npm run build. Only serves dist on loopback. External links are intercepted."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from urllib.parse import urlsplit,parse_qs
from playwright.sync_api import sync_playwright
import tempfile,sys
root=Path(__file__).resolve().parent/'dist'
shots=Path(tempfile.gettempdir())/'portfolio-qa'
shots.mkdir(exist_ok=True)
print(shots)
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(root),**kw)
 def log_message(self,*args):pass
 def do_GET(self):
  if not self.path.startswith('/portfolio/'):return self.send_error(404)
  self.path=self.path[len('/portfolio'):]
  try:super().do_GET()
  except (ConnectionResetError,BrokenPipeError,ConnectionAbortedError):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/portfolio/'
ids=['About','Experience','Projects','Research','Certifications','Education','Contact']
def check(browser,w,h,full):
 mobile=w<1000
 c=browser.new_context(viewport={'width':w,'height':h},is_mobile=mobile,has_touch=mobile,reduced_motion='reduce')
 c.route('https://**/*',lambda r:r.fulfill(status=200,body='External link intercepted'))
 p=c.new_page()
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
 p.set_default_timeout(4500)
 def click(l):
  if mobile:l.tap()
  else:l.click()
 def shot(name):
  p.screenshot(path=shots/f'{w}-{name}.jpg',quality=82)
 p.goto(url)
 p.wait_for_selector('.enter')
 p.evaluate('document.fonts.ready')
 assert p.locator('section').evaluate_all('els=>els.map(x=>x.id)')==ids
 shot('cover')
 print(w,'overflow',p.evaluate('document.documentElement.scrollWidth-innerWidth'),'initial video',p.evaluate("performance.getEntriesByType('resource').filter(e=>e.name.includes('.mp4')).map(e=>e.transferSize)"))
 print('overlaps',p.evaluate("""()=>{let rect=s=>document.querySelector(s).getBoundingClientRect(),r=rect('nav');return ['.enter','.theme','.one','.two','.photo'].filter(s=>{let z=rect(s);return z.bottom>r.top && z.left<r.right && z.right>r.left || !document.elementFromPoint(z.x+z.width/2,z.y+z.height/2)?.closest(s)})}"""))
 if not full:
  c.close();return
 assert p.evaluate('document.documentElement.scrollWidth')==w
 for link in ['.enter','.photo','.two']:
  click(p.locator(link))
  assert p.url.endswith('#Projects' if link=='.two' else '#About')
  p.evaluate('scrollTo(0,0)')
 click(p.locator('.theme'))
 assert p.locator('.book.dark').count()==1
 shot('dark')
 click(p.locator('.theme'))
 for name in ids:
  click(p.locator('nav a[href="#'+name+'"]'))
  p.wait_for_function("document.querySelector('nav [aria-current]')?.hash===location.hash")
  assert p.url.endswith('#'+name)
  shot(name)
  assert p.locator('#'+name).bounding_box()['y']<h*.75
  if name=='Projects':
   for i,n in enumerate([5,7,3,2]):
    d=p.locator('#Projects details').nth(i)
    click(d.locator('summary'))
    click(d.get_by_text('Expand',exact=True))
    g=p.locator('dialog[open]')
    for j in range(n):
     assert f'{j+1} / {n}' in g.inner_text()
     if g.locator('video').count():
      g.locator('video').evaluate('v=>{v.muted=true;return v.play()}')
      p.wait_for_function("document.querySelector('dialog[open] video').currentTime>0")
     else:g.locator('img').evaluate('img=>img.decode()')
     assert g.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
     click(g.get_by_label('Next media'))
    click(g.get_by_label('Previous media'))
    click(g.get_by_text('Close',exact=True))
    click(d.locator('summary'))
  if name=='Certifications':
   for card in p.locator('.credential').all():
    click(card.locator('button[aria-haspopup]'))
    g=p.locator('dialog[open]')
    g.locator('img').evaluate('i=>i.decode()')
    assert g.locator('a').get_attribute('href')==card.locator('img').get_attribute('src').replace('.png','.pdf')
    click(g.get_by_text('Close',exact=True))
 click(p.locator('#Contact>a'))
 p.wait_for_function('scrollY===0')
 for a in p.locator('a[download]').all():
  with p.expect_download() as dl:click(a)
  assert dl.value.path().read_bytes()==(root/'resume.pdf').read_bytes()
 for a in p.locator('a[href^="https:"]').all():
  href=a.get_attribute('href')
  if 'mail.google.com' in href:assert parse_qs(urlsplit(href).query)['to']==['khushijwadhwa@gmail.com']
  assert a.get_attribute('target')=='_blank'
  if a.is_visible():
   with p.expect_popup() as popup:click(a)
   assert popup.value.url==href
   popup.value.close()
 pdfs=set(p.locator('a[href$=".pdf"]').evaluate_all('els=>els.map(e=>e.href)'))
 assert len(pdfs)==9
 for pdf in pdfs:
  res=c.request.get(pdf)
  assert res.ok and res.body().startswith(b'%PDF-'),pdf
 assert not errors,errors
 print(w,'all interactions passed')
 c.close()
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='msedge')
 for w,h in [(320,568),(375,667),(390,844),(640,800),(844,390),(768,1024),(1024,768),(1366,768),(1440,900)]:
  try:check(b,w,h,w in (390,1440))
  except Exception as e:
   import traceback
   traceback.print_exc(limit=3)
   sys.exit(1)
 b.close()
server.shutdown()
