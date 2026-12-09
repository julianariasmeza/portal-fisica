"""Chequeos del módulo, de la versión pública y del regreso a Química."""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parent.parent / "dist"
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=root))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
slug = "nomenclatura-inorganica"

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM") or None, args=["--no-sandbox"])
    for w, h in [(1360,900),(390,844),(320,720)]:
        page = browser.new_page(viewport={"width": w, "height": h}, is_mobile=w<500, has_touch=w<500)
        page.route("https://fonts.googleapis.com/**", lambda route: route.abort())
        errors=[]
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.goto(base+"#quimica")
        expect(page.locator("#module-list h3").nth(-2)).to_have_text("Nomenclatura inorgánica")
        page.locator(f'#module-list [data-route="{slug}"]').click()
        expect(page.get_by_role("tab")).to_have_text(["Conceptos","Ejemplo resuelto","Práctica","Laboratorio","Materiales"])
        expect(page.locator(".concept-grid article")).to_have_count(7)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        page.get_by_role("tab", name="Ejemplo resuelto").click()
        expect(page.locator(".answer")).to_have_count(4)
        page.get_by_role("tab", name="Práctica").click()
        for i, answer in enumerate([1,2,0,1,2,0,1,2,0,1,2,0,1,2], 1):
            expect(page.locator(".quiz-meta")).to_contain_text(f"Pregunta {i} de 14")
            page.locator(f'[data-choice="{answer}"]').click()
            page.locator("#check").click()
            expect(page.locator(".answer")).to_contain_text("¡Correcto!")
            if i < 14:
                page.locator("#next").click()
        page.get_by_role("tab", name="Laboratorio").click()
        frame=page.frame_locator('.module-lab-frame')
        form=frame.get_by_role("button",name="Comprobar fórmula")
        form.click()
        expect(frame.locator("#feedback")).to_contain_text("Aún no es neutro")
        for j,(a,b,formula) in enumerate([(1,2,"CaCl₂"),(2,3,"Fe₂O₃"),(1,2,"Cu(OH)₂"),
            (2,3,"Al₂(SO₄)₃"),(2,1,"(NH₄)₂S"),(2,1,"(NH₄)₂SO₄"),(1,1,"MgCO₃")]):
            frame.locator("#compound").select_option(index=j)
            frame.locator("#plus").fill(str(a*2))
            frame.locator("#minus").fill(str(b*2))
            form.click()
            expect(frame.locator("#feedback")).to_contain_text("podés simplificar")
            frame.locator("#plus").fill(str(a))
            frame.locator("#minus").fill(str(b))
            form.click()
            expect(frame.locator(".formula")).to_have_text(formula)
        page.get_by_role("tab", name="Materiales").click()
        expect(page.get_by_role("link", name="Abrir presentación imprimible")).to_be_visible()
        expect(page.get_by_role("link", name="Ver PDF")).to_have_count(2)
        for prefix in ("practica", "solucionario"):
            response=page.request.get(base+f"materiales/{prefix}-{slug}.pdf")
            assert response.ok and response.body().startswith(b"%PDF-")
            assert page.request.get(base+f"materiales/{prefix}-{slug}.tex").status == 404
        page.get_by_role("link", name="Ver presentación", exact=True).click()
        expect(page.get_by_role("heading", level=1)).to_have_text("Nomenclatura inorgánica")
        for i in range(15):
            expect(page.locator("#counter")).to_have_text(f"{i+1} / 15")
            assert page.locator("#stage > section:not([hidden])").evaluate("""s => {
              const r=s.getBoundingClientRect();
              return [...s.querySelectorAll('.nom-grid article,.nom-lead')].every(e=>e.getBoundingClientRect().bottom <= r.bottom-4);
            }"""), i
            if i<14:
                page.get_by_role("button",name="Diapositiva siguiente").click()
        page.get_by_role("button",name="Ver todas las diapositivas").click()
        expect(page.get_by_role("button",name="Imprimir / PDF")).to_be_visible()
        expect(page.locator("#index-list li")).to_have_count(15)
        if w==1360:
            page.pdf(path="/tmp/nomen-presentation-check.pdf", prefer_css_page_size=True, print_background=True)
        page.get_by_role("button",name="Volver a la presentación").click()
        page.get_by_role("link",name="Volver a Química").click()
        expect(page).to_have_url(base+"#"+slug)
        assert not errors, errors
        page.close()
    browser.close()
server.shutdown()
print("Nomenclatura: cinco pestañas, 14 preguntas, 7 fórmulas, materiales y 15 diapositivas verificados en tres tamaños.")
