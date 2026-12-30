"""Browser E2E; start a static server from repo root before running.
pip install playwright; playwright install chromium.
Optional TEMPO_CHROMIUM=/path/to/chromium, TEMPO_THREE_PATH=/path/to/exact-0.170.0-three.module.js.
"""
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser=p.chromium.launch(
        executable_path=os.environ.get('TEMPO_CHROMIUM') or None,
        headless=True,
        args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':960,'height':540})
    fixture=os.environ.get('TEMPO_THREE_PATH')
    if fixture:
        page.route('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js',
            lambda route:route.fulfill(path=fixture,content_type='application/javascript',
                headers={'Access-Control-Allow-Origin':'*'}))
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(os.environ.get('TEMPO_URL','http://127.0.0.1:8000/prototype/gravity-lab/'))
    page.wait_for_function("document.body.dataset.era === 'present'",timeout=20000)
    def data(k):return page.locator('body').get_attribute('data-'+k)
    def key(k):page.keyboard.press(k);page.wait_for_timeout(120)
    def wait(expr):page.wait_for_function(expr,timeout=30000)
    def move(k,axis,op,val):
        page.keyboard.down(k)
        try:wait(f"Number(document.body.dataset.position.split(',')[{axis}]) {op} {val}")
        finally:page.keyboard.up(k)
        page.wait_for_timeout(140)
    def rail(target):
        key('g')
        wait(f"document.body.dataset.gravity === '{target}' && document.body.dataset.grounded === 'true'")
    key('1'); assert data('era')=='past'
    key('e'); assert data('repaired')=='true'
    key('3'); assert data('era')=='future'
    move('d',0,'>',4.85);rail('-1.000,0.000,0.000')
    move('d',1,'>',-.35);key('e');assert data('proof')=='1',data('position')
    move('d',1,'>',4.85);rail('0.000,-1.000,0.000')
    move('d',0,'<',2.45);key('e');assert data('proof')=='2',data('position')
    key('e');assert data('contract')=='captured',data('contract')
    move('a',0,'>',4.85);rail('-1.000,0.000,0.000')
    move('a',1,'<',-4.85);rail('0.000,1.000,0.000')
    move('a',0,'<',-2.45);key('e');assert data('contract')=='complete',data('position')
    assert not errors,errors
    if os.environ.get('TEMPO_SCREENSHOT'):page.screenshot(path=os.environ['TEMPO_SCREENSHOT'])
    print('PASS: all eras, floor/wall/ceiling, two proofs, capture, return, extraction; no page errors.')
    browser.close()
