"""Regenerate social and browser icons from the existing images. Requires Pillow."""
from pathlib import Path
from PIL import Image, ImageOps
import json
root=Path(__file__).resolve().parents[1]
pages=json.loads((root/'content/seo-pages.json').read_text())
articles=json.loads((root/'content/journal.json').read_text())['articles']
images={p['image'] for p in pages.values()} | {a['image'] for a in articles if a['status']=='published'}
(root/'assets/social').mkdir(exist_ok=True)
for name in sorted(images):
    with Image.open(root/'assets/images'/name) as image:
        crop=ImageOps.fit(image.convert('RGB'),(1200,630),method=Image.LANCZOS)
        crop.save(root/'assets/social'/(Path(name).stem+'.jpg'),quality=85,optimize=True,progressive=True)
logo=Image.open(root/'assets/shivshrushti-official-logo.png').convert('RGBA')
(root/'assets/icons').mkdir(exist_ok=True)
for size,name in [(16,'favicon-16.png'),(32,'favicon-32.png'),(180,'apple-touch-icon.png')]:
    bg=Image.new('RGBA',(size,size),'#FFF9F0')
    bg.alpha_composite(ImageOps.contain(logo,(size,size),Image.LANCZOS))
    bg.convert('RGB').save(root/'assets/icons'/name,optimize=True)
icon=Image.open(root/'assets/icons/favicon-32.png').convert('RGBA')
icon.save(root/'favicon.ico',sizes=[(16,16),(32,32)])
