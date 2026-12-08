"""Regresión de los módulos de energía y gravitación: Playwright + Chromium."""
import os
import re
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
    for width, height in ((1280, 850), (390, 844)):
        page = browser.new_page(viewport={'width': width, 'height': height}, is_mobile=width < 500, has_touch=width < 500)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url)
        names = page.locator('#module-list h3').all_text_contents()
        assert len(names) == 7 and names[-2:] == ['Trabajo y energía', 'Gravitación'], names
        for slug, name, choices, example in (
            ('trabajo-energia', 'Trabajo y energía', [1, 3, 0, 2, 1], '9,90 m/s'),
            ('gravitacion', 'Gravitación', [2, 0, 3, 1, 2], '147 N'),
        ):
            page.goto(url + '#' + slug)
            expect(page.get_by_role('heading', level=1)).to_have_text(name)
            expect(page.locator('.concept-grid article')).to_have_count(5)
            page.get_by_role('tab', name='Ejemplo resuelto').click()
            expect(page.locator('.answer')).to_contain_text(example)
            if slug == 'trabajo-energia':
                page.get_by_role('tab', name='Materiales').click()
                for title, filename in (
                    ('Presentación del tema', 'presentacion-trabajo-energia'),
                    ('Práctica de ejercicios', 'practica-trabajo-energia'),
                ):
                    card = page.locator('.resource').filter(has_text=title)
                    for label, ext in (('Ver PDF', 'pdf'), ('Descargar PDF', 'pdf'), ('Descargar .tex', 'tex')):
                        link = card.get_by_role('link', name=label)
                        expect(link).to_have_attribute('href', f'materiales/{filename}.{ext}')
                        reply = page.request.get(url + link.get_attribute('href'))
                        assert reply.ok
                        assert reply.body().startswith(b'%PDF-' if ext == 'pdf' else bytes([92]) + b'documentclass')
            page.get_by_role('tab', name='Laboratorio').click()
            result = page.locator('#calc-result')
            if slug == 'trabajo-energia':
                expect(result).to_contain_text(re.compile(r'Ep = 49\b.*Ec = 49\b.*E total = 98\b'))
                assert page.locator('#ep').evaluate('(e) => e.value') == 50
                page.locator('#f3').press('End')
                expect(result).to_contain_text(re.compile(r'Ep = 0\b.*Ec = 98\b'))
                assert page.locator('#ep').evaluate('(e) => e.value') == 0
                page.locator('#f1').fill('0')
                expect(result).to_contain_text('mayores que cero')
                expect(page.locator('#energy-bars')).to_be_hidden()
            else:
                def get_force():
                    value = result.inner_text().split(' N')[0].split('= ')[1]
                    return float(value.replace(',', '.').replace('−', '-'))
                original = get_force()
                assert abs(original - 1.6675e-6) < 1e-9
                page.locator('#f3').fill('4')
                assert abs(get_force() / original - .25) < .001
                page.locator('#f3').fill('0')
                expect(result).to_contain_text('distancia positivas')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
            page.get_by_role('tab', name='Práctica').click()
            for n, choice in enumerate(choices, 1):
                expect(page.locator('.quiz-meta')).to_contain_text(f'Pregunta {n} de 5')
                page.locator(f'[data-choice="{choice}"]').click()
                page.locator('#check').click()
                expect(page.locator('.answer')).to_contain_text('¡Correcto!')
                if n < 5:
                    page.locator('#next').click()
            assert page.evaluate(f"JSON.parse(localStorage.getItem('fisica-portal-v1'))['{slug}'].length") == 5
        assert not errors, errors
        page.close()
    browser.close()
server.shutdown()
print('Energía y gravitación: OK en escritorio y móvil.')
