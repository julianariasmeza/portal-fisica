"""Regresión de los temas iniciales de Química con Chromium/Playwright."""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parent.parent
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}/'
topics = [
    ('estructura-atomica', 'Estructura atómica'),
    ('masa-atomica-promedio', 'Masa atómica promedio'),
    ('tabla-periodica', 'Tabla periódica')
]

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM') or None, args=['--no-sandbox'])
    for w, h in [(1280, 800), (390, 844), (320, 720), (844, 390)]:
        page = browser.new_page(viewport={'width': w, 'height': h}, is_mobile=w < 900, has_touch=w < 900)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('https://fonts.googleapis.com/**', lambda route: route.abort())
        for index, (slug, title) in enumerate(topics, 1):
            page.goto(base + '#quimica')
            expect(page.locator('#module-list h3')).to_have_text([t for _, t in topics] + ['Configuración electrónica', 'Números cuánticos', 'Nomenclatura inorgánica', 'Reacciones químicas'])
            page.locator('#module-list [data-route="'+slug+'"]').click()
            expect(page.get_by_role('heading', exact=True, name=title, level=1)).to_be_visible()
            expect(page.get_by_role('tab')).to_have_text(['Conceptos', 'Ejemplo resuelto', 'Práctica', 'Laboratorio', 'Materiales'])
            expect(page.locator('.concept-grid article')).to_have_count(4)
            page.get_by_role('tab', name='Ejemplo resuelto').click()
            expect(page.locator('.answer')).to_contain_text(['10 e⁻', '35,45 u', 'grupo 17'][index-1])
            page.get_by_role('tab', name='Práctica').click()
            for i, correct in enumerate(((1,2,0,2,1),(0,1,2,0,1),(1,2,0,1,2))[index-1], 1):
                expect(page.locator('.quiz-meta')).to_contain_text(f'Pregunta {i} de 5')
                page.locator(f'[data-choice="{correct}"]').click()
                page.locator('#check').click()
                expect(page.locator('.answer')).to_contain_text('¡Correcto!')
                if i < 5:
                    page.locator('#next').click()
            page.get_by_role('tab', name='Laboratorio').click()
            calc = page.locator('#calc-result')
            if index == 1:
                expect(calc).to_contain_text('Electrones: 12')
                page.locator('#atom-q').fill('2')
                expect(calc).to_contain_text('Electrones: 10')
                page.locator('#atom-a').fill('5')
                expect(calc).to_contain_text('A ≥ Z')
            elif index == 2:
                expect(calc).to_contain_text('35,45 u')
                page.locator('#cl-abundance').focus()
                page.locator('#cl-abundance').press('End')
                expect(calc).to_contain_text('34,97 u')
            else:
                expect(calc).to_contain_text('no es alcalino')
                page.locator('#periodic-choice').select_option('1')
                expect(calc).to_contain_text('grupo 18')
                expect(calc).to_contain_text('bloque s')
            expect(page.get_by_role('link', name='Abrir actividad en la presentación')).to_be_visible()
            page.get_by_role('tab', name='Materiales').click()
            practice = page.locator('#module-content')
            expect(practice.get_by_role('heading', name='Archivos originales en LaTeX')).to_be_visible()
            stem = f'{index:02d}_practica_{slug.replace("-", "_")}'
            for label, ext in (('Ver PDF', 'pdf'), ('Descargar PDF', 'pdf'), ('Descargar .tex', 'tex')):
                path = f'materiales/{stem}.{ext}'
                expect(practice.get_by_role('link', name=label)).to_have_attribute('href', path)
                response = page.request.get(base + path)
                assert response.ok and response.body() == (root / path).read_bytes()
            page.get_by_role('link', name='Ver presentación').click()
            expect(page).to_have_url(base + 'presentaciones/'+slug+'.html')
            expect(page.get_by_role('heading', name=title, exact=True, level=1)).to_be_visible()
            page.get_by_role('button', name='Diapositiva siguiente').click()
            expect(page.locator('#counter')).to_contain_text('2 /')
            page.get_by_role('button', name='Ver todas las diapositivas').click()
            expect(page.get_by_role('button', name='Imprimir / PDF')).to_be_visible()
            assert page.locator('#index-list li').count() >= 8
            page.get_by_role('button', name='Volver a la presentación').click()
            back = page.get_by_role('link', name='Volver a Química')
            expect(back).to_be_visible()
            expect(back).to_have_attribute('href', '../#'+slug)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
            back.click()
            expect(page).to_have_url(base+'#'+slug)
            expect(page.get_by_role('heading', name=title, exact=True, level=1)).to_be_visible()
            expect(page.get_by_role('tab',name='Conceptos')).to_have_attribute('aria-selected','true')

        page.goto(base+'presentaciones/tabla-periodica.html#explorador')
        expect(page.locator('.pt-el')).to_have_count(118)
        expect(page.locator('#pt-result')).to_contain_text('Cl · Cloro · Z = 17 · grupo 17 · período 3 · halógeno · no metal · bloque p')
        page.locator('#pt-choice').select_option('1')
        expect(page.locator('#pt-result')).to_contain_text('Hidrógeno')
        expect(page.locator('#pt-result')).to_contain_text('fuera de los metales alcalinos')
        page.get_by_role('button', name='Colorear bloques').click()
        expect(page.get_by_role('button', name='Helio (He), número atómico 2', exact=True)).to_have_attribute('data-block', 's')
        page.locator('#pt-choice').select_option('58')
        expect(page.locator('#pt-result')).to_contain_text('lantánido')
        expect(page.locator('#pt-result')).to_contain_text('bloque f')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        assert not errors, errors
        page.close()
    browser.close()
server.shutdown()
print('Química inicial: cinco pestañas, cuestionarios, laboratorios, materiales y regreso correctos en escritorio y móvil.')
