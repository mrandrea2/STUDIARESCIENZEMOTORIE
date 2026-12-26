"""Rigenera i PDF docs/mini-manuali-<classe>.pdf dalla pagina di stampa del sito.
Da rilanciare ogni volta che cambiano i testi in data/manuali/.
Uso: python3 -m http.server 8766  (in un'altra finestra)  e poi  python3 strumenti/pdf-manuali.py [3 4]  (senza numeri: tutte le classi)"""
import pathlib, sys
from playwright.sync_api import sync_playwright

DOCS = pathlib.Path(__file__).resolve().parent.parent / "docs"
CLASSI = {1: "prime", 2: "seconde", 3: "terze", 4: "quarte", 5: "quinte"}
PIE = '<div style="font:8px sans-serif;color:#46506B;width:100%;padding:0 15mm;display:flex;justify-content:space-between"><span>Mini manuali di Scienze motorie · Liceo Galilei Verona</span><span class="pageNumber"></span></div>'
with sync_playwright() as p:
    b = p.chromium.launch()
    for n, nome in CLASSI.items():
        if sys.argv[1:] and str(n) not in sys.argv[1:]:
            continue
        g = b.new_page()
        g.goto(f"http://localhost:8766/#/stampa/classe-{n}")
        g.wait_for_selector(".mp-s[data-ready]")
        g.wait_for_timeout(500)
        g.evaluate("t => { document.title = t }", f"Mini manuali di Scienze motorie, classi {nome}")
        out = DOCS / f"mini-manuali-{nome}.pdf"
        g.pdf(path=str(out), format="A4", print_background=True, display_header_footer=True, header_template="<span></span>", footer_template=PIE,
              margin={"top": "16mm", "bottom": "17mm", "left": "15mm", "right": "15mm"}, outline=True, tagged=True)
        print(out.name, out.stat().st_size // 1024, "KB")
        g.close()
