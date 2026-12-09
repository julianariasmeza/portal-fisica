"""Verifica el sitio público ya construido: Wrangler Pages dev o pages.dev."""
import os
import sys
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urljoin, urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
server = None
if len(sys.argv) > 1 and sys.argv[1] != '--local':
    BASE = sys.argv[1].rstrip('/') + '/'
else:
    DIST = ROOT / 'dist'
    assert (DIST/'404.html').is_file(), 'Primero generá dist/ con el comando del build.'

    class StaticPreview(SimpleHTTPRequestHandler):
        """Simula localmente la redirección de .html y las rutas no encontradas de Pages."""
        def do_GET(self):
            request = urlsplit(self.path)
            probe = Path(self.translate_path(request.path))
            if probe.is_file() and request.path.endswith('.html') and request.path != '/404.html':
                canonical = request.path.removesuffix('.html').removesuffix('/index') or '/'
                self.send_response(308)
                self.send_header('Location', canonical + (('?' + request.query) if request.query else ''))
                self.end_headers()
                return
            if not probe.is_file() and not probe.is_dir() and probe.with_suffix('.html').is_file() and not probe.suffix:
                self.path = request.path + '.html'
            return super().do_GET()

    server = ThreadingHTTPServer(('127.0.0.1',0), partial(StaticPreview,directory=str(DIST)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    BASE = f'http://127.0.0.1:{server.server_port}/'

COPYRIGHT = '© 2026 Clases de Matemática Paraíso. Todos los derechos reservados.'
CHEM = ['estructura-atomica', 'masa-atomica-promedio', 'tabla-periodica',
        'configuracion-electronica', 'numeros-cuanticos', 'nomenclatura-inorganica', 'reacciones-quimicas']
PHYS = ['vectores', 'relativo', 'mrua', 'graficas', 'dinamica', 'trabajo-energia', 'gravitacion']
TABS = ['Conceptos', 'Ejemplo resuelto', 'Práctica', 'Laboratorio', 'Materiales']

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM') or None, args=['--no-sandbox'])
    published_pdfs = set()
    for width, height in [(1280, 800), (390, 844)]:
        page = browser.new_page(viewport={'width': width, 'height': height},
                                is_mobile=width < 500, has_touch=width < 500)
        errors = []
        page.on('pageerror', lambda err: errors.append(str(err)))
        page.route('https://fonts.googleapis.com/**', lambda route: route.abort())
        page.goto(BASE+'#fisica')
        expect(page.locator('#module-list h3')).to_have_count(len(PHYS))
        expect(page.get_by_role('contentinfo')).to_contain_text(COPYRIGHT)
        page.goto(BASE+'#quimica')
        expect(page.locator('#module-list h3')).to_have_count(len(CHEM))
        expect(page.get_by_role('contentinfo')).to_contain_text(COPYRIGHT)
        for slug in PHYS + CHEM:
            page.goto(BASE+'#'+slug)
            expect(page.get_by_role('tab')).to_have_text(TABS)
            assert page.locator('.concept-grid article').count() > 0, slug

            page.get_by_role('tab', name='Ejemplo resuelto').click()
            expect(page.locator('.answer').first).to_be_visible()
            page.get_by_role('tab', name='Práctica', exact=True).click()
            page.locator('[data-choice]').first.click()
            page.locator('#check').click()
            expect(page.locator('.answer').first).to_be_visible()
            page.get_by_role('tab', name='Laboratorio').click()
            if slug == 'numeros-cuanticos':
                fr = page.frame_locator('iframe.module-lab-frame')
                expect(fr.locator('#res')).to_contain_text('Estado válido')
            elif slug == 'nomenclatura-inorganica':
                fr = page.frame_locator('iframe.module-lab-frame')
                expect(fr.locator('#balance')).to_contain_text('+1')
            elif slug == 'reacciones-quimicas':
                fr = page.frame_locator('iframe.module-lab-frame')
                expect(fr.locator('#counts')).to_contain_text('No coincide')
            elif slug == 'configuracion-electronica':
                expect(page.locator('[data-config]')).to_be_visible()
            else:
                expect(page.locator('#calc-result')).to_be_visible()

            page.get_by_role('tab', name='Materiales').click()
            expect(page.locator('a[href$=".tex"]')).to_have_count(0)
            links = page.get_by_role('link', name='Ver PDF').all()
            assert links, slug
            for link in links:
                href = link.get_attribute('href')
                if href not in published_pdfs:
                    reply = page.request.get(urljoin(BASE, href))
                    assert reply.ok and reply.body().startswith(b'%PDF-'), href
                    assert reply.body() == (ROOT/href).read_bytes(), href
                    published_pdfs.add(href)
                expect(page.locator(f'a[download][href="{href}"]')).to_have_count(1)
            if slug in CHEM:
                page.get_by_role('link', name='Ver presentación').click()
                url = urlsplit(page.url)
                assert url.path.rstrip('/').removesuffix('.html').endswith('/presentaciones/'+slug), url
                expect(page.locator('#stage h1')).to_be_visible()
                page.get_by_role('button', name='Diapositiva siguiente').click()
                expect(page.locator('#counter')).to_contain_text('2 /')
                page.get_by_role('button', name='Ver todas las diapositivas').click()
                expect(page.get_by_role('button', name='Imprimir / PDF')).to_be_visible()
                page.get_by_role('button', name='Volver a la presentación').click()
                page.get_by_role('link', name='Volver a Química').click()
                expect(page).to_have_url(BASE+'#'+slug)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), (slug, width)
        assert not errors, errors
        page.close()

    assert len(published_pdfs) == len(list((ROOT/'materiales').glob('*.pdf'))), published_pdfs
    check = browser.new_context()
    restricted = ['README.md', 'MIGRACION-CLOUDFLARE.md', '.git/config', 'scripts/build-cloudflare.mjs',
                  'tests/cloudflare-browser.py', '.github/workflows/compilar-latex.yml',
                  'presentaciones/plantilla.html', 'presentaciones/plantilla', '.env']
    restricted += [p.relative_to(ROOT).as_posix() for p in (ROOT/'materiales').glob('*.tex')]
    for path in restricted:
        reply = check.request.get(urljoin(BASE,path))
        assert reply.status in (403, 404), (path, reply.status)
        assert not reply.body().startswith(b'\\documentclass'), path
    browser.close()

if server:
    server.shutdown()

print(f'Salida pública: {len(PHYS)+len(CHEM)} módulos, {len(CHEM)} presentaciones, {len(published_pdfs)} PDF, '
      f'5 pestañas por módulo y {len(restricted)} rutas internas no públicas.')
