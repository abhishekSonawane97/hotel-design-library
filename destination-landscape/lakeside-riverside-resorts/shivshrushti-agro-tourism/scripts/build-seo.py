"""Build static SEO metadata and discovery files. Uses the Python standard library."""
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET
from html import escape, unescape
import json, os, re

root = Path(__file__).resolve().parents[1]
origin = os.environ.get("SITE_ORIGIN", "https://shivshrushtiagro.com").rstrip("/")
if urlsplit(origin).scheme != "https" or urlsplit(origin).path:
    raise ValueError("SITE_ORIGIN must be an HTTPS origin without a path")
configured = json.loads((root/"content/seo-pages.json").read_text())
pages = {route:page for route,page in configured.items()
         if not route.startswith("journal/") or route == "journal/"}
articles = {a["slug"]: a for a in json.loads((root/"content/journal.json").read_text())["articles"] if a["status"] == "published"}
for slug, a in articles.items():
    route = "journal/"+slug+"/"
    pages[route] = {
        "title": a["title"]+" | Shivshrushti",
        "description": configured.get(route, {}).get("description", a["excerpt"]), "image": a["image"]
    }
dimensions = json.loads((root/"content/image-dimensions.json").read_text())
responsive = json.loads((root/"content/responsive-images.json").read_text())
def image_srcset(src):
    name = Path(urlsplit(src).path).name
    if name not in responsive: return ""
    directory = src.rsplit("/", 1)[0]
    return ", ".join(directory+"/responsive/"+v["file"]+" "+str(v["width"])+"w" for v in responsive[name])
image_alts = {
    "sahyadri.webp": "Hills and cloud over the Sahyadri landscape",
    "lake-opt.webp": "Shivsagar Lake framed by hills",
    "room-view-opt.webp": "View from a Shivshrushti room",
    "super-main.webp": "Super Deluxe Room interior",
    "deluxe-main.webp": "Deluxe Room interior",
    "cottage-room.webp": "Cottage Room interior",
    "deluxe-balcony.webp": "View from the Deluxe Room balcony",
    "offer-paddle.webp": "Paddle boating on the lake",
    "view-opt.webp": "Garden seating overlooking the hills at Shivshrushti"
}
def esc(value): return escape(str(value), quote=True)
def url(route=""): return origin + "/" + route
def attr(tag, name):
    m = re.search(r'(?<![\w-])'+re.escape(name)+r'\s*=\s*(["\'])(.*?)\1', tag, re.I|re.S)
    return unescape(m[2]) if m else None
def add_attr(tag, name, value):
    if attr(tag, name) is not None: return tag
    return tag[:-1].rstrip("/ ")+' '+name+'="'+esc(value)+'">'
def image_tag(m, sizes):
    tag = m[0]
    src = attr(tag, "src") or attr(tag, "data-src")
    if not src: return tag
    name = Path(urlsplit(src).path).name
    if name not in dimensions: return tag
    if attr(tag, "src") is None: tag = add_attr(tag, "src", src)
    width, height = dimensions[name]
    tag = add_attr(add_attr(tag, "width", width), "height", height)
    if attr(tag, "fetchpriority") == "high":
        srcset = image_srcset(src)
        if srcset:
            tag = re.sub(r'\s+(?:srcset|sizes)=(["\']).*?\1', '', tag, flags=re.I|re.S)
            tag = add_attr(add_attr(tag, "srcset", srcset), "sizes", sizes)
    if name != "shivshrushti-official-logo.png" and attr(tag, "fetchpriority") != "high":
        tag = add_attr(tag, "loading", "lazy")
        tag = add_attr(tag, "decoding", "async")
    return tag
def breadcrumb(route, title):
    items = [("Home", url()), ("Travel Journal", url("journal/"))]
    if route != "journal/": items.append((title, url(route)))
    return {"@type":"BreadcrumbList", "itemListElement":[
        {"@type":"ListItem","position":i,"name":name,"item":link}
        for i,(name,link) in enumerate(items,1)]}
lodging_id = url()+"#lodging"
website_id = url()+"#website"
business = {
    "@type":"LodgingBusiness", "@id":lodging_id,
    "name":"Shivshrushti Agro Tourism & River Camp",
    "url":url(), "telephone":"+917588369776",
    "image":url("assets/images/room-view-opt.webp"),
    "address":{"@type":"PostalAddress","streetAddress":"Tapola Road, Velapur",
               "addressRegion":"Maharashtra","postalCode":"412806","addressCountry":"IN"}
}
def graph(route, page):
    canonical = url(route)
    image = url("assets/social/"+Path(page["image"]).stem+".jpg")
    webpage = {"@type":"WebPage","@id":canonical+"#webpage","url":canonical,
               "name":page["title"],"description":page["description"],
               "isPartOf":{"@id":website_id},"primaryImageOfPage":{"@type":"ImageObject","url":image}}
    nodes = [webpage]
    if not route:
        nodes += [{"@type":"WebSite","@id":website_id,"url":url(),"name":"Shivshrushti Agro Tourism & River Camp",
                   "publisher":{"@id":lodging_id}}, business]
        webpage["about"] = {"@id":lodging_id}
    if route.startswith("stay/") and route != "stay/":
        name = {"stay/super-deluxe-room/":"Super Deluxe Room","stay/deluxe-room/":"Deluxe Room",
                "stay/cottage-room/":"Cottage Room"}[route]
        roomid = canonical+"#room"
        nodes.append({"@type":"HotelRoom","@id":roomid,"name":name,"description":page["description"],
                      "url":canonical,"image":image,"containedInPlace":{"@id":lodging_id}})
        webpage["mainEntity"] = {"@id":roomid}
    if route.startswith("journal/"):
        slug = route.removeprefix("journal/").rstrip("/")
        if not slug:
            nodes.append({"@type":"Blog","@id":canonical+"#blog","name":"Shivshrushti Travel Journal",
                          "url":canonical,"publisher":{"@id":lodging_id},
                          "blogPost":[{"@id":url("journal/"+s+"/")+"#article"} for s in articles]})
        else:
            a = articles[slug]
            nodes.append({"@type":"BlogPosting","@id":canonical+"#article",
                          "headline":a["title"],"description":page["description"],"image":image,
                          "datePublished":a["date"],"dateModified":a.get("modified",a["date"]),
                          "author":{"@type":"Organization","name":"Shivshrushti Agro Tourism"},
                          "publisher":{"@id":lodging_id},"mainEntityOfPage":{"@id":canonical+"#webpage"}})
            webpage["mainEntity"] = {"@id":canonical+"#article"}
        if slug:
            crumb = breadcrumb(route, articles[slug]["title"])
            crumb["@id"] = canonical+"#breadcrumb"
            nodes.append(crumb); webpage["breadcrumb"] = {"@id":crumb["@id"]}
    return {"@context":"https://schema.org","@graph":nodes}

for route, page in pages.items():
    file = root/route/"index.html"
    html = file.read_text()
    head_match = re.search(r'<head\b[^>]*>([\s\S]*?)</head>', html, re.I)
    if not head_match: raise ValueError("Missing head: "+str(file))
    head = head_match[1]
    head = re.sub(r'<title\b[^>]*>[\s\S]*?</title>', '', head, flags=re.I)
    head = re.sub(r'<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>[\s\S]*?</script>', '', head, flags=re.I)
    def keep_tag(m):
        tag = m[0]
        name = (attr(tag,"name") or "").lower()
        prop = (attr(tag,"property") or "").lower()
        rel = (attr(tag,"rel") or "").lower()
        if tag.lower().startswith("<meta") and (name in ("description","robots","theme-color","msvalidate.01","google-site-verification") or name.startswith("twitter:") or prop.startswith("og:")): return ""
        if tag.lower().startswith("<link") and (rel in ("canonical","icon","apple-touch-icon") or (rel == "preload" and attr(tag,"as") == "image")): return ""
        return tag
    head = re.sub(r'<(?:meta|link)\b[^>]*>', keep_tag, head, flags=re.I)
    prefix = "../" * len(Path(route).parts) if route else ""
    canonical = url(route)
    image = url("assets/social/"+Path(page["image"]).stem+".jpg")
    kind = "article" if route.startswith("journal/") and route != "journal/" else "website"
    sizes = "(max-width: 767px) 100vw, 55vw" if route in ("stay/","offers/") else "100vw"
    hero = next((m[0] for m in re.finditer(r'<img\b[^>]*>', html, re.I) if attr(m[0],"fetchpriority") == "high"), None)
    fields = [
        '<title>'+esc(page["title"])+'</title>',
        '<meta name="description" content="'+esc(page["description"])+'">',
        '<meta name="robots" content="index, follow, max-image-preview:large">',
        '<meta name="theme-color" content="#244653">',
        '<link rel="canonical" href="'+esc(canonical)+'">',
        '<link rel="icon" href="'+prefix+'favicon.ico" sizes="16x16 32x32">',
        '<link rel="icon" type="image/png" sizes="16x16" href="'+prefix+'assets/icons/favicon-16.png">',
        '<link rel="icon" type="image/png" sizes="32x32" href="'+prefix+'assets/icons/favicon-32.png">',
        '<link rel="apple-touch-icon" sizes="180x180" href="'+prefix+'assets/icons/apple-touch-icon.png">'
    ]
    if hero and attr(hero, "src"):
        hero_src = attr(hero, "src")
        preload = '<link rel="preload" as="image" fetchpriority="high" href="'+esc(hero_src)+'"'
        srcset = image_srcset(hero_src)
        if srcset: preload += ' imagesrcset="'+esc(srcset)+'" imagesizes="'+esc(sizes)+'"'
        fields.append(preload+'>')
    for key, value in {
        "og:title":page["title"],"og:description":page["description"],"og:type":kind,
        "og:url":canonical,"og:image":image,"og:image:width":"1200","og:image:height":"630",
        "og:image:alt":image_alts.get(page["image"],page["title"]),
        "og:site_name":"Shivshrushti Agro Tourism & River Camp","og:locale":"en_IN"
    }.items():
        fields.append('<meta property="'+key+'" content="'+esc(value)+'">')
    for key,value in {"twitter:card":"summary_large_image","twitter:title":page["title"],
                      "twitter:description":page["description"],"twitter:image":image,
                      "twitter:image:alt":image_alts.get(page["image"],page["title"])}.items():
        fields.append('<meta name="'+key+'" content="'+esc(value)+'">')
    for env,name in [("GOOGLE_SITE_VERIFICATION","google-site-verification"),("BING_SITE_VERIFICATION","msvalidate.01")]:
        if os.environ.get(env): fields.append('<meta name="'+name+'" content="'+esc(os.environ[env])+'">')
    fields.append('<script type="application/ld+json">'+json.dumps(graph(route,page),ensure_ascii=False).replace("<","\\u003c")+'</script>')
    # Keep unrelated head markup intact and make regeneration idempotent.
    head = re.sub(r'\n[ \t]*(?:\n[ \t]*)+', '\n', head).strip()
    replacement = "<head>\n"+"\n".join(fields)+"\n"+head+"\n</head>"
    html = html[:head_match.start()]+replacement+html[head_match.end():]
    html = re.sub(r'<img\b[^>]*>', lambda m: image_tag(m, sizes), html, flags=re.I)
    if not route:
        for image_name, alt in image_alts.items():
            html = re.sub(r'(<img\b[^>]*src="[^"]*'+re.escape(image_name)+r'"[^>]*class="hero-image[^"]*"[^>]*|<img\b[^>]*class="hero-image[^"]*"[^>]*src="[^"]*'+re.escape(image_name)+r'"[^>]*)',lambda m:m[0].replace('alt=""','alt="'+esc(alt)+'"'),html)
    file.write_text(html)

ns = "http://www.sitemaps.org/schemas/sitemap/0.9"
ET.register_namespace("",ns)
tree = ET.Element("{"+ns+"}urlset")
for route in pages:
    entry = ET.SubElement(tree,"{"+ns+"}url")
    ET.SubElement(entry,"{"+ns+"}loc").text = url(route)
    if route.startswith("journal/") and route != "journal/":
        a = articles[route.split("/")[1]]
        ET.SubElement(entry,"{"+ns+"}lastmod").text = a.get("modified",a["date"])
ET.indent(tree,space="  ")
(root/"sitemap.xml").write_bytes(ET.tostring(tree,encoding="utf-8",xml_declaration=True)+b"\n")
(root/"robots.txt").write_text("User-agent: *\nAllow: /\nDisallow: /content/\nDisallow: /scripts/\n\nSitemap: "+url("sitemap.xml")+"\n")
