"""Create responsive variants of existing hero photos. Requires Pillow at build time."""
from pathlib import Path
from PIL import Image
import json
root=Path(__file__).resolve().parents[1]
pages=json.loads((root/'content/seo-pages.json').read_text())
articles=json.loads((root/'content/journal.json').read_text())['articles']
names={v['image'] for v in pages.values()} | {a['image'] for a in articles if a['status']=='published'}
out=root/'assets/images/responsive';out.mkdir(exist_ok=True)
manifest={}
for name in sorted(names):
    with Image.open(root/'assets/images'/name) as im:
        variants=[]
        for width in (640,960,1440,1920):
            if width >= im.width: continue
            height=round(im.height*width/im.width)
            filename=f'{Path(name).stem}-{width}.webp'
            im.resize((width,height),Image.LANCZOS).save(out/filename,'WEBP',quality=82,method=6)
            variants.append({'file':filename,'width':width})
        if variants: manifest[name]=variants
(root/'content/responsive-images.json').write_text(json.dumps(manifest,indent=2)+'\n')
