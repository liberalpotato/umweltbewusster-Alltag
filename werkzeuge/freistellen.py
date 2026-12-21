"""Stellt Fotos aus Erfahrungsberichten frei: Hintergrund weg, nur das Produkt bleibt.

Einmalig: python3 -m venv .venv && .venv/bin/pip install "rembg[cpu]" pillow
Aufruf:   .venv/bin/python werkzeuge/freistellen.py <foto> public/erfahrungen/<name>.webp

Ergebnis: WebP mit durchsichtigem Hintergrund, eng zugeschnitten, höchstens 900 px.
Danach das Ergebnis immer ansehen und der Person vor der Veröffentlichung zeigen.
"""
import sys
from PIL import Image, ImageOps
from rembg import remove, new_session

quelle, ziel = sys.argv[1], sys.argv[2]
modell = sys.argv[3] if len(sys.argv) > 3 else 'isnet-general-use'  # bei dunklen Produkten: birefnet-general
bild = ImageOps.exif_transpose(Image.open(quelle)).convert('RGB')
bild.thumbnail((2000, 2000))
frei = remove(bild, session=new_session(modell))
# Nur deutlich sichtbare Pixel für den Zuschnitt berücksichtigen (Rauschen am Rand ignorieren).
maske = frei.getchannel('A').point(lambda a: 255 if a > 40 else 0)
rahmen = maske.getbbox()
if rahmen:
    rand = 12
    rahmen = (max(0, rahmen[0] - rand), max(0, rahmen[1] - rand), min(frei.width, rahmen[2] + rand), min(frei.height, rahmen[3] + rand))
    frei = frei.crop(rahmen)
frei.thumbnail((900, 900))
frei.save(ziel, 'WEBP', quality=85)
print(f'{ziel}: {frei.width} x {frei.height} px')
