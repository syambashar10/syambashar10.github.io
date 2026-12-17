from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--no-sandbox'])
 for width in [1210,375]:
  page=b.new_page(viewport=dict(width=width,height=980));page.on('pageerror',lambda x:print(x))
  page.goto('http://127.0.0.1:8080');page.wait_for_selector('td',timeout=3000)
  assert page.evaluate("document.documentElement.scrollWidth") <= width
  page.select_option('#staff','14');page.select_option('#scenario','3');page.click('#seed');page.click('#play');page.wait_for_timeout(600);page.click('#play');assert int(page.input_value('#time'))>44
  with page.expect_download() as dl:page.click('#export')
  assert len(dl.value.path().read_text().splitlines())==361
  print('passed',width)
