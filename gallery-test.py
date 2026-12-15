from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='msedge')
 p=b.new_page(reduced_motion='reduce')
 p.on("pageerror",lambda e: print(e))
 p.set_default_timeout(5000)
 p.goto(Path('dist/local.html').resolve().as_uri())
 p.locator('nav a[href="#Projects"]').click()
 for i,count in enumerate([5,7]):
  d=p.locator('details').nth(i)
  d.locator('summary').click()
  d.get_by_text('Expand',exact=True).click()
  g=p.locator('dialog[open]')
  for j in range(count):
   assert f'{j+1} / {count}' in g.inner_text()
   if i and not j:
    g.locator('video').evaluate('v=>{v.muted=true;return v.play()}')
    p.wait_for_function("document.querySelector('dialog[open] video').currentTime>0")
   else:g.locator('img').evaluate('img=>img.decode()')
   g.get_by_label('Next media').click()
  p.keyboard.press('Escape')
  for w in [360,820,1440]:
   p.set_viewport_size(dict(width=w,height=840))
   assert p.evaluate("document.documentElement.scrollWidth")==w
  print(count,'passed')
  d.locator('summary').click()
 b.close()
