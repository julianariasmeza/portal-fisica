"""Verifica la balanza, los recursos y la impresión en la salida pública."""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parents[1] / "dist"
server = ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv("CHROMIUM") or None,args=["--no-sandbox"])
    for width,height in [(1360,900),(390,844),(320,720)]:
        pg=b.new_page(viewport={"width":width,"height":height},is_mobile=width<500,has_touch=width<500)
        pg.route("https://fonts.googleapis.com/**",lambda route:route.abort())
        err=[]
        pg.on("pageerror",lambda e:err.append(str(e)))
        pg.goto(url+"#reacciones-quimicas")
        expect(pg.get_by_role("tab")).to_have_text(["Conceptos","Ejemplo resuelto","Práctica","Laboratorio","Materiales"])
        expect(pg.locator(".concept-grid article")).to_have_count(7)
        assert pg.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        pg.get_by_role("tab",name="Ejemplo resuelto").click()
        expect(pg.locator(".answer")).to_have_count(4)
        pg.get_by_role("tab",name="Práctica").click()
        for i,k in enumerate([0,2,1,2,0,1,2,0,1,2,0,1],1):
            pg.locator(f'[data-choice="{k}"]').click()
            pg.locator("#check").click()
            expect(pg.locator(".answer")).to_contain_text("¡Correcto!")
            if i<12:pg.locator("#next").click()
        pg.get_by_role("tab",name="Laboratorio").click()
        fr=pg.frame_locator(".module-lab-frame")
        submit=fr.get_by_role("button",name="Comprobar balanceo")
        submit.click()
        expect(fr.locator("#feedback")).to_contain_text("Todavía no coincide: O")
        for i,coeffs in enumerate([[2,1,2],[4,3,2],[1,1,1],[1,2,1,1],[1,1,1,2],[1,5,3,4],[1,6,4,4]]):
            fr.locator("#reaction").select_option(index=i)
            fr.locator("#hint").click()
            expect(fr.locator("#feedback")).to_be_visible()
            for j,c in enumerate(coeffs):fr.locator(f"#coef-{j}").fill(str(c*2))
            submit.click()
            expect(fr.locator("#feedback")).to_contain_text("no está en proporción mínima")
            for j,c in enumerate(coeffs):fr.locator(f"#coef-{j}").fill(str(c))
            submit.click()
            expect(fr.locator("#feedback")).to_contain_text("¡Balanceada!")
        assert fr.locator("main").evaluate("m => m.scrollWidth <= m.clientWidth+1")
        pg.get_by_role("tab",name="Materiales").click()
        expect(pg.get_by_role("link",name="Ver PDF")).to_have_count(2)
        for stem in ("practica","solucionario"):
            f=f"materiales/{stem}-reacciones-quimicas"
            assert pg.request.get(url+f+".pdf").body().startswith(b"%PDF-")
            assert pg.request.get(url+f+".tex").status==404
        pg.get_by_role("link",name="Ver presentación",exact=True).click()
        for i in range(16):
            expect(pg.locator("#counter")).to_have_text(f"{i+1} / 16")
            assert pg.locator("#stage > section:not([hidden])").evaluate("""s=>{
              const limit=s.querySelector('.foot').getBoundingClientRect().top;
              return [...s.querySelectorAll('.nom-grid article,.nom-lead')].every(e=>e.getBoundingClientRect().bottom<=limit-3);
            }"""),i
            if i<15:pg.get_by_role("button",name="Diapositiva siguiente").click()
        pg.get_by_role("button",name="Ver todas las diapositivas").click()
        expect(pg.locator("#index-list li")).to_have_count(16)
        expect(pg.get_by_role("button",name="Imprimir / PDF")).to_be_visible()
        if width==1360 and os.getenv("RX_PRINT_PDF"):
            pg.pdf(path=os.environ["RX_PRINT_PDF"],prefer_css_page_size=True,print_background=True)
        pg.get_by_role("button",name="Volver a la presentación").click()
        pg.get_by_role("link",name="Volver a Química").click()
        expect(pg).to_have_url(url+"#reacciones-quimicas")
        assert not err,err
        pg.close()
    b.close()
server.shutdown()
print("Reacciones: 16 diapositivas, 12 preguntas, 7 balances y protección LaTeX comprobados en tres tamaños.")
