"""Validate the static SEO output and local links without external services."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree as ET
import json, sys

root = Path(__file__).resolve().parents[1]
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.tags=[]; self.schemas=[]; self.in_schema=False; self.buf=""
    def handle_starttag(self, tag, attrs):
        a=dict(attrs); self.tags.append((tag,a))
        if tag=="script" and a.get("type")=="application/ld+json": self.in_schema=True; self.buf=""
    def handle_data(self, data):
        if self.in_schema: self.buf+=data
    def handle_endtag(self, tag):
        if tag=="script" and self.in_schema:
            self.schemas.append(json.loads(self.buf)); self.in_schema=False

errors=[]; canonicals=set(); titles=set(); descriptions=set(); parsed={}
def check(condition, message):
    if not condition: errors.append(message)
for f in sorted(root.rglob("index.html")):
    p=Page(); p.feed(f.read_text()); parsed[f]=p
    metas={}; links={}
    for t,a in p.tags:
        if t=="meta": metas.setdefault(a.get("name") or a.get("property"),[]).append(a.get("content"))
        if t=="link": links.setdefault(a.get("rel"),[]).append(a.get("href"))
    rel=str(f.relative_to(root))
    can=links.get("canonical",[])
    check(len(can)==1 and can[0].startswith("https://") and can[0].endswith("/"),rel+" canonical")
    if not can: continue
    canonical=can[0]; check(canonical not in canonicals,rel+" duplicate canonical"); canonicals.add(canonical)
    expected="/" if f.parent==root else "/"+f.parent.relative_to(root).as_posix()+"/"
    check(urlsplit(canonical).path==expected,rel+" canonical path")
    title=metas.get("og:title",[])
    desc=metas.get("description",[])
    check(len(title)==1 and title[0] not in titles,rel+" title"); titles.update(title)
    check(len(desc)==1 and desc[0] not in descriptions,rel+" description"); descriptions.update(desc)
    check(metas.get("og:url")==can,rel+" og:url")
    for key in ["og:type","og:site_name","og:image","twitter:card","twitter:title","twitter:description","twitter:image","robots"]:
        check(len(metas.get(key,[]))==1,rel+" "+key)
    check("noindex" not in " ".join(metas.get("robots",[])),rel+" noindex")
    check(len(p.schemas)==1 and p.schemas[0].get("@context")=="https://schema.org",rel+" schema")
    image=metas.get("og:image",[""])[0]
    imagepath=urlsplit(image).path.lstrip("/")
    check(image.startswith("https://") and (root/imagepath).is_file(),rel+" social image")
    for t,a in p.tags:
        if t=="img":
            check("alt" in a,rel+" image alt")
            if a.get("src") and not a["src"].startswith(("data:","http:","https:")):
                check("width" in a and "height" in a,rel+" image dimensions "+a["src"])
        for key in ("srcset","imagesrcset"):
            for candidate in (a.get(key) or "").split(","):
                if not candidate.strip(): continue
                source=candidate.strip().split()[0]
                if not urlsplit(source).scheme:
                    check((f.parent/unquote(urlsplit(source).path)).is_file(),rel+" missing candidate "+source)
        if t=="img" and a.get("fetchpriority")=="high":
            check(a.get("loading")!="lazy",rel+" lazy high-priority image")
        href=a.get("href") if t in ("a","link") else a.get("src") if t in ("img","script") else None
        if not href: continue
        u=urlsplit(href)
        if u.scheme or u.netloc or not u.path: continue
        dest=(f.parent/unquote(u.path)).resolve()
        check(dest.exists(),rel+" missing "+href)
edges={f:set() for f in parsed}
for f,p in parsed.items():
    for tag,a in p.tags:
        if tag!="a" or not a.get("href"): continue
        u=urlsplit(a["href"])
        if u.scheme or u.netloc: continue
        dest=(f.parent/unquote(u.path)).resolve() if u.path else f
        if dest.is_dir(): dest=dest/"index.html"
        if dest not in parsed: continue
        edges[f].add(dest)
        if u.fragment:
            check(any(v.get("id")==unquote(u.fragment) for _,v in parsed[dest].tags),
                  str(f.relative_to(root))+" missing anchor "+a["href"])
seen=set(); pending=[root/"index.html"]
while pending:
    f=pending.pop()
    if f in seen: continue
    seen.add(f); pending.extend(edges.get(f,set())-seen)
check(seen==set(parsed),"Orphan pages: "+str(set(parsed)-seen))
ns={"s":"http://www.sitemaps.org/schemas/sitemap/0.9"}
sitemap=ET.parse(root/"sitemap.xml")
listed=[x.text for x in sitemap.findall("s:url/s:loc",ns)]
check(len(listed)==len(set(listed)) and set(listed)==canonicals,"sitemap/canonical mismatch")
robots=(root/"robots.txt").read_text()
check("Sitemap: " in robots and "Disallow: /\n" not in robots,"robots directives")
if errors:
    print("\n".join(errors)); sys.exit(1)
print(f"Validated {len(parsed)} pages, canonical URLs, metadata, JSON-LD, sitemap and local assets/links.")
