from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
"""Prueba opcional de Números cuánticos: requiere Playwright, Chromium y pdfinfo."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import os, subprocess, threading, tempfile

scratch = tempfile.TemporaryDirectory(prefix='portal-cuanticos-')
root = Path(scratch.name)
pdf = root/'numeros-cuanticos-test.pdf'
(root/'portal-fisica').symlink_to(Path(__file__).resolve().parent.parent,target_is_directory=True)
s = ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=s.serve_forever,daemon=True).start()
base = f'http://127.0.0.1:{s.server_port}/portal-fisica/'
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox'])
 for w,h,m in [(1280,850,False),(390,844,True),(844,390,True)]:
  page=browser.new_page(viewport={'width':w,'height':h},is_mobile=m,has_touch=m)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('https://fonts.googleapis.com/**',lambda route:route.abort())
  page.goto(base+'#quimica')
  expect(page.locator('#module-list h3')).to_have_text(['Estructura atómica', 'Masa atómica promedio', 'Tabla periódica', 'Configuración electrónica', 'Números cuánticos', 'Nomenclatura inorgánica', 'Reacciones químicas'])
  page.locator('#module-list [data-route="numeros-cuanticos"]').click()
  expect(page.get_by_role('heading',level=1)).to_have_text('Números cuánticos')
  page.get_by_role('tab',name='Práctica').click()
  expect(page.locator('.quiz-meta')).to_contain_text('de 5')
  page.locator('[data-choice="0"]').click()
  page.locator('#check').click()
  expect(page.locator('.answer')).to_contain_text('¡Correcto!')
  page.get_by_role('tab',name='Materiales').click()
  for material in ['practica-numeros-cuanticos.pdf','solucionario-numeros-cuanticos.pdf']:
   pdf_link = page.locator(f'a[href="materiales/{material}"]').first.get_attribute('href')
   assert page.request.get(base + pdf_link).body().startswith(b'%PDF')
  expect(page.locator('a[href*="practica-numeros-cuanticos.tex"]')).to_have_count(0)
  page.get_by_role('tab',name='Laboratorio').click()
  fr=page.frame_locator('.module-lab-frame')
  expect(fr.locator('#res')).to_contain_text('Estado válido: 3p')
  expect(fr.locator('#tb tr')).to_have_count(7)
  expect(fr.locator('#tb tr').last).to_contain_text('7i')
  fr.locator('#checker button').click()
  expect(fr.locator('#cr')).to_contain_text('No válido')
  fr.locator('#cl').fill('1')
  fr.locator('#checker button').click()
  expect(fr.locator('#cr')).to_contain_text('Válido: subnivel 2p')
  fr.locator('#cm').fill('')
  fr.locator('#checker button').click()
  expect(fr.locator('#cr')).to_contain_text('mₗ debe ser un entero')
  fr.locator('#n').focus()
  fr.locator('#n').press('Home')
  expect(fr.locator('#res')).to_contain_text('Estado válido: 1s')
  expect(fr.locator('#boxes [role=listitem]')).to_have_count(1)
  fr.locator('#s').press('End')
  expect(fr.locator('#res')).to_contain_text('−½')
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  page.get_by_role('link',name='Abrir explorador en página completa').click()
  expect(page.locator('#res')).to_contain_text('Estado válido: 3p')
  page.get_by_role('link',name='Volver a Química').click()
  page.get_by_role('link',name='Ver presentación').click()
  expect(page.locator('#counter')).to_have_text('1 / 20')
  page.locator('#next').click()
  expect(page.locator('#counter')).to_have_text('2 / 20')
  page.locator('#all').click()
  expect(page.locator('#index-list button')).to_have_count(20)
  page.locator('#index-list button').nth(5).click()
  expect(page.locator('section:not([hidden]) h2')).to_have_text('La proyección del espín')
  for id_, label, count in [('hierro', 'Números cuánticos del hierro', 5), ('antimonio', 'Números cuánticos del antimonio', 3), ('potasio', 'Números cuánticos del potasio', 1)]:
   page.goto(base+'presentaciones/numeros-cuanticos.html#'+id_+'-numeros')
   at=page.locator('section:not([hidden])')
   expect(at.locator('h2')).to_have_text(label)
   expect(at.locator('.qn-orbital')).to_have_count(count)
   expect(at.locator('.qn-orbital.is-last')).to_have_count(1)
   assert at.locator('.qn-guidance').evaluate('e=>e.getBoundingClientRect().bottom <= e.closest("section").querySelector(".foot").getBoundingClientRect().top'), id_
  if not m:
   for k in range(1,21):
    page.goto(base+'presentaciones/numeros-cuanticos.html#'+str(k))
    expect(page.locator('#counter')).to_have_text(f'{k} / 20')
    at=page.locator('section:not([hidden])')
    assert at.evaluate('s=>s.scrollWidth<=1920&&s.scrollHeight<=1080'), (k, at.evaluate('s=>[s.scrollWidth,s.scrollHeight]'))
    if k==2:
     assert at.locator('.hnote').evaluate('e=>e.getBoundingClientRect().bottom <= e.closest("section").querySelector(".foot").getBoundingClientRect().top'),k
   page.pdf(path=str(pdf),prefer_css_page_size=True,print_background=True)
  page.get_by_role('link',name='Volver a Química').click()
  expect(page).to_have_url(base+'#numeros-cuanticos')
  assert errors==[],errors
  page.close()
 browser.close()
s.shutdown()
s.server_close()
pinfo=subprocess.check_output(['pdfinfo',str(pdf)],text=True)
assert 'Pages:           20' in pinfo and '1440 x 810 pts' in pinfo,pinfo
scratch.cleanup()
print('OK: orden, módulo, práctica, comprobador, explorador, navegación, impresión y móvil.')
