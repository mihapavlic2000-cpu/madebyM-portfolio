"""Podmnožice pisav → src/assets/fonts/*.woff2

Izvor so datoteke @fontsource v node_modules (latin in latin-ext za vsako
težo). Fontsource jih reže za vse jezike sveta; ta stran potrebuje samo
slovenske in angleške znake. Skripta vsako datoteko obreže na znake, ki jih
stran res uporablja ali jih lahko uporabi (imena igralcev v naslovih), in
odvrže glife, ki jih nobena izbira na strani ne vklopi (ulomki, tabelarične
številke, alternativne oblike).

Zakaj dve datoteki na težo in ne ena: Big Shoulders Display je spremenljiva
pisava, ki je fontTools ne zna združiti; Barlow bi se dalo, a deljenje z
unicode-range pomeni, da angleška stran brez šumnikov drugega dela sploh ne
naloži. Rezultat je commitan; gradnja na Vercelu Pythona ne potrebuje.

    pip install --user fonttools brotli
    python scripts/subset-fonts.py

Po zagonu preveri izpis (velikosti pred in po) in fonts.css: obsegi spodaj
morajo biti isti kot unicode-range tam, sicer brskalnik naloži napačen del.
"""
import os
import sys
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NM = os.path.join(ROOT, 'node_modules')
OUT = os.path.join(ROOT, 'src', 'assets', 'fonts')

# Izmerjeno 4. 12. 2026 na vseh izrisanih straneh: poleg ASCII se pojavijo
# NBSP © · × á ã é ê Č č ı Š š Ž ž – — ’ € ← →. Obsegi so namerno nekoliko
# širši (Latin-1 in Latin Extended-A v celoti), da novo ime igralca ne pade
# na nadomestno pisavo.
LATIN = (
    '0020-007E,00A0-00FF,0131,0152-0153,02C6,02DA,02DC,'
    '2013-2014,2018-201E,2020-2022,2026,2030,2039-203A,20AC,2122'
)
# Puščic ← → nobena od pisav nima; brskalnik ju izriše v nadomestni pisavi
# (tako je bilo že pred podmnožicami).
EXT = '0100-0130,0132-0151,0154-017F,0218-021B'

BS = NM + '/@fontsource-variable/big-shoulders-display/files/big-shoulders-display-{}-wght-normal.woff2'
BARLOW = NM + '/@fontsource/barlow/files/barlow-{}-{}-normal.woff2'

JOBS = [('bs-latin', BS.format('latin'), LATIN), ('bs-ext', BS.format('latin-ext'), EXT)]
for w in (400, 500, 600):
    JOBS += [(f'barlow-{w}-latin', BARLOW.format('latin', w), LATIN), (f'barlow-{w}-ext', BARLOW.format('latin-ext', w), EXT)]


def codepoints(spec):
    out = []
    for part in spec.split(','):
        a, _, b = part.partition('-')
        out += range(int(a, 16), int(b or a, 16) + 1)
    return out


os.makedirs(OUT, exist_ok=True)
before = after = 0
for name, src, spec in JOBS:
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.layout_features = ['kern', 'liga', 'calt', 'ccmp', 'locl', 'mark', 'mkmk']
    opts.name_IDs = ['*']  # licenca in avtorstvo ostaneta v datoteki (OFL)
    opts.notdef_outline = True
    font = TTFont(src)
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=codepoints(spec))
    sub.subset(font)
    dest = os.path.join(OUT, name + '.woff2')
    font.flavor = 'woff2'
    font.save(dest)
    a, b = os.path.getsize(src), os.path.getsize(dest)
    before += a
    after += b
    print(f'{name:18} {a / 1024:6.1f} KB -> {b / 1024:5.1f} KB  ({len(font.getGlyphOrder())} glifov)')

print(f'{"skupaj":18} {before / 1024:6.1f} KB -> {after / 1024:5.1f} KB')
sys.exit(0)
