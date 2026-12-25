# ricava dal carattere del sito (Archivo variabile) i cinque tagli usati nel film
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
src = "../../assets/fonts/archivo-latin-wdth-normal.woff2"
for name, w, wd in [("AxBlack", 850, 125), ("AxBold", 700, 110), ("AxSemi", 600, 100), ("AxMed", 500, 100), ("AxNarrow", 700, 80)]:
    g = instancer.instantiateVariableFont(TTFont(src), {"wght": w, "wdth": wd}); g.flavor = None
    for r in g["name"].names:
        if r.nameID in (1, 4, 16, 6): r.string = name
        if r.nameID in (2, 17): r.string = "Regular"
    g["OS/2"].usWeightClass = 400; g["head"].macStyle = 0; g["OS/2"].fsSelection = 64
    g.save(name + ".ttf")
