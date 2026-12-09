"""Prueba opcional del portal: requiere Playwright para Python y Chromium."""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parent.parent
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM') or None, args=['--no-sandbox'])
    errors = []
    page = browser.new_page(viewport={'width': 1280, 'height': 850})
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("""if (!localStorage.getItem('fisica-portal-v1')) {
      localStorage.setItem('fisica-portal-v1','{"vectores":[0]}');
    }""")
    page.goto(url)
    expect(page).to_have_title('Ciencias Interactivas | Portal de aprendizaje')
    expect(page.locator('#module-list article')).to_have_count(7)
    expect(page.locator('#module-list')).to_contain_text('33 % completado')
    page.locator('#search').fill('dinámica')
    expect(page.locator('#module-list article')).to_have_count(1)
    page.locator('[data-route="quimica"]').click()
    expect(page).to_have_url(url+'#quimica')
    expect(page.locator('#module-list article')).to_have_count(7)
    expect(page.locator('#module-list h3')).to_have_text(['Estructura atómica', 'Masa atómica promedio', 'Tabla periódica', 'Configuración electrónica', 'Números cuánticos', 'Nomenclatura inorgánica', 'Reacciones químicas'])
    page.locator('#module-list [data-route="configuracion-electronica"]').click()
    expect(page.get_by_role('heading', level=1)).to_have_text('Configuración electrónica')
    expect(page.locator('.formula').first.locator('sub')).to_have_text('Cl')
    page.get_by_role('tab', name='Ejemplo resuelto').click()
    expect(page.locator('.answer')).to_contain_text('[Kr] 5s²')
    page.get_by_role('tab', name='Práctica').click()
    for index, choice in enumerate([0, 1, 2, 1], start=1):
        expect(page.locator('.quiz-meta')).to_contain_text(f'Pregunta {index} de 4')
        page.locator(f'[data-choice="{choice}"]').click()
        page.locator('#check').click()
        expect(page.locator('.answer')).to_contain_text('¡Correcto!')
        page.locator('#next').click()
    expect(page.locator('[aria-label="Progreso en Química"]')).to_contain_text('4/50')
    page.reload()
    expect(page.locator('[aria-label="Progreso en Química"]')).to_contain_text('4/50')
    page.locator('#module-list [data-route="configuracion-electronica"]').click()
    page.get_by_role('tab', name='Laboratorio').click()
    expect(page.locator('[data-config]')).to_have_text('[Kr] 5s2')
    for element, orbitals, m in [('1', 3, '0'), ('2', 5, '+2')]:
        page.locator('#chem-element').select_option(element)
        expect(page.locator('.orbital')).to_have_count(orbitals)
        expect(page.locator('.orbital.last span')).to_have_text(m)
    expect(page.locator('[data-config]')).to_have_text('[Kr] 4d10')
    page.go_back()
    expect(page).to_have_url(url+'#quimica')
    expect(page.get_by_role('heading', name='Módulos de Química')).to_be_visible()
    page.locator('[data-route="fisica"]').click()
    expect(page.locator('#module-list article')).to_have_count(7)
    page.goto(url+'#vectores')
    page.get_by_role('tab', name='Laboratorio').click()
    expect(page.locator('#calc-result')).to_contain_text('43,301')
    page.get_by_role('tab', name='Materiales').click()
    pdf = page.get_by_role('link', name='Ver PDF').first.get_attribute('href')
    assert page.request.get(url + pdf).ok
    assert not errors, errors

    mobile = browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
    mobile.on('pageerror', lambda e: errors.append(str(e)))
    mobile.goto(url)
    mobile.locator('[data-route="quimica"]').tap()
    expect(mobile.get_by_role('heading', name='Módulos de Química')).to_be_visible()
    mobile.locator('#menu').tap()
    expect(mobile.locator('#menu')).to_have_attribute('aria-expanded', 'true')
    mobile.locator('#nav [data-route="configuracion-electronica"]').tap()
    expect(mobile.locator('#menu')).to_have_attribute('aria-expanded', 'false')
    mobile.get_by_role('tab', name='Laboratorio').tap()
    mobile.locator('#chem-element').select_option('2')
    expect(mobile.locator('.orbital.last span')).to_have_text('+2')
    assert mobile.evaluate('document.documentElement.scrollWidth === innerWidth')
    mobile.locator('#theme').tap()
    expect(mobile.locator('html')).to_have_class('dark')
    assert not errors, errors
    if os.getenv('PORTAL_CAPTURE'):
        mobile.locator('#theme').tap()
        mobile.screenshot(path=os.environ['PORTAL_CAPTURE'], full_page=True)
    browser.close()
server.shutdown()
print('OK: Física, Química, navegación, progreso, PDFs existentes y vista móvil.')
