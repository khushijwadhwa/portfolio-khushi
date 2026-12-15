from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='msedge')
 p=b.new_page()
 p.goto(Path('dist/local.html').resolve().as_uri())
 p.wait_for_selector('h1')
 assert p.locator('link[rel=icon]').get_attribute('href').startswith('data:image/svg+xml,')
 p.evaluate("""()=>{window.bounces=[];document.addEventListener('animationstart',e=>{if(e.animationName==='dockBounce')window.bounces.push(e.target.parentNode.textContent)})}""")
 for w,h in [(1440,900),(820,990),(360,800)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.evaluate("window.bounces=[]")
  for i,el in enumerate(p.locator('main section').all()):
   values=[]
   for step in [0,.5,1.1]:
    el.evaluate("""(el,step)=>{const edge=document.querySelector('nav').getBoundingClientRect().top;scrollTo({top:el.offsetTop-edge+Math.min(400,edge*.48)*step,behavior:'instant'})}""",step)
    p.wait_for_function("""([i,x])=>Math.abs(Number(document.querySelectorAll('main section')[i].style.getPropertyValue('--reveal'))-Math.min(1,x))<.08""",arg=[i,step],timeout=4000)
    values.append(float(el.evaluate("el=>getComputedStyle(el).getPropertyValue('--reveal')")))
    if step==.5:p.wait_for_function('id=>window.bounces.includes(id)',arg=el.get_attribute('id'),timeout=2500)
   assert values[0]<.01 and .4<values[1]<.6 and values[2]==1,(w,i,values)
  assert p.evaluate('document.documentElement.scrollWidth')==w
  print(w,p.evaluate('window.bounces'))
 b.close()


