from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='msedge')
 p=b.new_page(reduced_motion='reduce')
 p.set_default_timeout(3000)
 p.goto(Path('dist/local.html').resolve().as_uri())
 for w in [1440,820,360]:
  p.set_viewport_size(dict(width=w,height=900))
  p.evaluate("window.scrollTo(0,0)")
  assert not p.locator('header').count()
  switch=p.locator('.hero .bar .theme')
  switch.click()
  assert switch.get_attribute('aria-checked')=='true'
  switch.click()
  assert switch.get_attribute('aria-checked')=='false' 
  boxes=[s.bounding_box() for s in p.locator('section').all()]
  assert p.locator("nav a").count()==7 and not p.locator("#Leadership").count()
  assert "Abhyudaya" in p.locator("#Experience").inner_text()
  assert len(boxes)==7 and all(x['y']+x['height']<=y['y'] for x,y in zip(boxes,boxes[1:]))
  assert p.evaluate('document.documentElement.scrollWidth')==w
  for a in p.locator('nav a').all():
   a.click()
   p.wait_for_function("()=>document.querySelector('nav [aria-current]')?.hash===location.hash")
   assert p.locator(a.get_attribute('href')).bounding_box()['y']<700
  p.locator('nav a').nth(2).click()
  p.locator('summary').first.click()
  assert p.locator('details').first.evaluate('el=>el.open')
  p.locator('summary').first.click()
  print(w,'passed')
 b.close()
