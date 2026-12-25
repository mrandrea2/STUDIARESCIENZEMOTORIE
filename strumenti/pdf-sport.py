"""Rigenera docs/sport-individuali.pdf e docs/sport-squadra.pdf dalle schede di data/sport/.
Da rilanciare quando cambiano le schede o i disegni.
Uso: python3 -m http.server 8766  (in un'altra finestra)  e poi  python3 strumenti/pdf-sport.py"""
import pathlib
from playwright.sync_api import sync_playwright

DOCS = pathlib.Path(__file__).resolve().parent.parent / "docs"
TITOLI = {"individuali": "Sport individuali", "squadra": "Sport di squadra"}
with sync_playwright() as p:
    b = p.chromium.launch()
    for k, t in TITOLI.items():
        g = b.new_context(service_workers="block").new_page()
        g.goto(f"http://localhost:8766/#/stampa/sport-{k}")
        g.wait_for_selector(".pr-tutti[data-ready]", timeout=60000)
        g.wait_for_timeout(600)
        g.evaluate("t => { document.title = t }", f"{t}, schede di Scienze motorie")
        pie = f'<div style="font:8px sans-serif;color:#46506B;width:100%;padding:0 15mm;display:flex;justify-content:space-between"><span>{t} · Scienze motorie, Liceo Galilei Verona</span><span class="pageNumber"></span></div>'
        out = DOCS / f"sport-{k}.pdf"
        g.pdf(path=str(out), format="A4", print_background=True, display_header_footer=True, header_template="<span></span>", footer_template=pie,
              margin={"top": "15mm", "bottom": "17mm", "left": "15mm", "right": "15mm"}, outline=True, tagged=True)
        print(out.name, out.stat().st_size // 1024, "KB")
        g.close()
