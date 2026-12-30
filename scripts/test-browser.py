"""Optional Playwright smoke test. python scripts/test-browser.py /path/to/chromium"""
import sys
from pathlib import Path
studio=(Path(__file__).resolve().parents[1]/'templates'/'Cinematic-Deck.html').as_uri()
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox'])
 p=b.new_page(viewport=dict(width=1280,height=720),offline=True,reduced_motion='reduce')
 p.on('pageerror',lambda e:print('ERROR',e))
 p.set_default_timeout(4000)
 failures=[]
 for t,name in enumerate('kin folio offset prism ink swiss solar zhuque beam'.split()):
  try:
   p.goto(studio)
   p.select_option('#sample','1')
   p.select_option('#themeChoice',str(t))
   p.keyboard.press('ArrowRight')
   p.locator('#stage [data-place="1"]').focus()
   p.keyboard.press('Enter')
   assert p.evaluate('BEATS[cur].sec')==2
   p.locator('#stage .sequence [data-step="2"]').focus()
   p.keyboard.press('Enter')
   assert p.evaluate('BEATS[cur].j')==2
   p.evaluate('show(first(6),true)')
   p.locator('#stage [data-guide]').click()
   assert p.locator('.guiding').count()==1
   mode=p.locator('#stage .obMode')
   mode.focus()
   p.keyboard.press('Enter')
   assert mode.get_attribute('aria-pressed')=='true'
   if name=='solar':
    assert p.locator('#stage [data-measure]:visible').count()==2
    p.locator('#stage [data-ob="1"]').click()
    assert p.locator('#stage .obRead output').inner_text().startswith('C')
   mode.click()
   assert mode.get_attribute('aria-pressed')=='false'
   p.locator('#stage [data-gap]').click()
   assert p.locator('#stage .obRead output').inner_text().startswith('B')
   p.locator('#stage [data-gap]').click()
   assert p.locator('#stage .obRead output').inner_text().startswith('A')
   p.evaluate('show(first(11),true)')
   p.locator('#stage .obAll').click()
   assert p.locator('.allNotes').count()==1
   p.keyboard.press('n')
   assert p.evaluate('!!interval')
   p.keyboard.press('n')
   print(name,'OK',flush=True)
  except Exception as e:failures.append(name);print(name,'FAIL',str(e)[:135],flush=True)

 if failures: raise SystemExit(str(failures))
