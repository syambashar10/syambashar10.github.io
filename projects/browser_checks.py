from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys,os
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/'handover-risk'))
from train import predict
M=json.loads((ROOT/'handover-risk/model.json').read_text())
from fastapi.testclient import TestClient
from api import app
client=TestClient(app)
assert client.get('/health').status_code==200
assert client.post('/predict',json={'features':[25,3,18,1,2,30]}).status_code==200
assert client.post('/predict',json={'features':[-1,3,18,1,2,30]}).status_code==422
assert client.post('/predict',json={'features':[1,2]}).status_code==422
print('API: 4 checks passed')
BASE=os.environ.get('PORTFOLIO_BASE','http://127.0.0.1:8765/projects/')
with sync_playwright() as p:
    browser=p.chromium.launch()
    page=browser.new_page(viewport={'width':1280,'height':1000},accept_downloads=True)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(BASE+'handover-risk/');page.wait_for_selector('#prediction .metric')
    expected=predict(M,[25,3,18,1,2,30])['risk'];assert page.locator('#prediction strong').inner_text()==f'{expected*100:.1f}%'
    page.locator('#f0').fill('80');page.get_by_role('button',name='Calculate risk').click();assert float(page.locator('#prediction strong').inner_text().strip('%'))>expected*100
    page.get_by_role('button',name='Reset example').click();assert page.locator('#prediction strong').inner_text()==f'{expected*100:.1f}%'
    assert page.locator('#queue tbody tr').count()==24
    page.screenshot(path=str(ROOT/'handover-risk/dashboard.png'),full_page=True)
    page.goto(BASE+'revenue-intelligence/');page.wait_for_selector('#metrics strong');all_billed=page.locator('#metrics strong').first.inner_text();page.locator('#region').select_option('North');assert all_billed!=page.locator('#metrics strong').first.inner_text();assert page.locator('#priority tbody tr').count()==10
    with page.expect_download() as d:page.get_by_role('button',name='Download filtered monthly CSV').click()
    assert 'North' in Path(d.value.path()).read_text() and 'South' not in Path(d.value.path()).read_text()
    page.locator('#region').select_option('All regions');assert page.locator('#metrics strong').first.inner_text()==all_billed
    page.screenshot(path=str(ROOT/'revenue-intelligence/dashboard.png'),full_page=True)
    for slug in ['handover-risk','revenue-intelligence']:
        page.set_viewport_size({'width':390,'height':844});page.goto(BASE+slug+'/');page.wait_for_selector('#metrics strong');assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');page.screenshot(path=str(ROOT/slug/'mobile.png'),full_page=True)
    assert not errors,errors
    browser.close()
print('Browser interaction checks passed')
