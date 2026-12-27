"""Generate static journal pages from content/journal.json using only Python's standard library."""
from pathlib import Path
from html import escape
from urllib.parse import quote
import json, re
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'content/journal.json').read_text())
articles=[a for a in data['articles'] if a['status']=='published']
drafts=[a for a in data['articles'] if a['status']=='draft']
from datetime import date, datetime
for a in articles:
 words=sum(len(p.split()) for s in a['sections'] for p in s['paragraphs'])
 a['minutes']=max(1,(words+179)//180)
 a['displayDate']=datetime.strptime(a['date'],'%Y-%m-%d').strftime('%d %b %Y')
base=data['canonicalBase'].rstrip('/')+'/'
home=(root/'index.html').read_text()
def extract(pattern): return re.search(pattern,home,re.S)[0]
sprite=extract(r'<svg class="sprite".*?</svg>')
header=extract(r'<header class="site-header".*?</header>')
footer=extract(r'<footer class="site-footer".*?</footer>')
booking=extract(r'<dialog id="booking-dialog".*?</dialog>')
tools=extract(r'<div class="floating-tools".*?</script>')
def esc(x): return escape(str(x),quote=True)
def chrome(depth):
 prefix='../'*depth
 def links(s):
  s=s.replace('src="assets/shivshrushti-official-logo.png"',f'src="{prefix}assets/shivshrushti-official-logo.png"')
  s=s.replace('href="about/index.html"',f'href="{prefix}about/index.html"')
  s=s.replace('href="contact/index.html"',f'href="{prefix}contact/index.html"')
  s=s.replace('href="stay/index.html"',f'href="{prefix}stay/index.html"')
  s=s.replace('href="location/index.html"',f'href="{prefix}location/index.html"')
  s=s.replace('href="index.html#gallery"',f'href="{prefix}index.html#gallery"')
  s=re.sub(r'href="#(home|experiences|dining|contact)"',lambda m:f'href="{prefix}index.html#{m[1]}"',s)
  s=s.replace('href="journal/index.html"',f'href="{prefix}journal/index.html" aria-current="page"')
  s=s.replace('href="#journal"',f'href="{prefix}journal/index.html" aria-current="page"')
  s=s.replace('href="#gallery"',f'href="{prefix}index.html#gallery"')
  s=s.replace('href="#home"',f'href="{prefix}index.html#home"')
  return s
 return links(header),links(footer),prefix
def schema(obj): return '<script type="application/ld+json">'+json.dumps(obj,ensure_ascii=False).replace('<','\\u003c')+'</script>'
def page(title,desc,body,depth,canonical,image,structured,article=False):
 h,f,p=chrome(depth)
 ogimage=base.rsplit('/journal/',1)[0]+'/assets/images/'+image
 return f'''<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title><meta name="description" content="{esc(desc)}">
<meta name="theme-color" content="#244653">
<link rel="canonical" href="{esc(canonical)}">
<meta property="og:type" content="{'article' if article else 'website'}">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{esc(canonical)}"><meta property="og:image" content="{esc(ogimage)}">
<link rel="icon" href="{p}assets/shivshrushti-official-logo.png" type="image/png">
<link rel="stylesheet" href="{p}css/fonts.css"><link rel="stylesheet" href="{p}css/styles.css">
<link rel="stylesheet" href="{p}css/landscape.css"><link rel="stylesheet" href="{p}css/journal.css">
<script src="{p}js/journal-data.js" defer></script><script src="{p}js/journal.js" defer></script>
{schema(structured)}
</head><body class="journal-page {'journal-article' if article else 'journal-index'}">
<a class="skip-link" href="#main">Skip to content</a>{sprite}
{h}
<main id="main">{body}</main>
{f}
{booking}
{tools}
</body></html>'''
def breadcrumbs(a=None,prefix=''):
 items=[('Home',prefix+'index.html'),('Travel Journal',prefix+'journal/index.html' if a else '')]
 if a: items.append((a['title'],''))
 return '<nav class="journal-breadcrumb" aria-label="Breadcrumb"><ol>'+''.join('<li>'+(f'<a href="{esc(url)}">{esc(label)}</a>' if url else f'<span aria-current="page">{esc(label)}</span>')+'</li>' for label,url in items)+'</ol></nav>'
def crumbdata(a=None):
 items=[('Home',base.rsplit('/journal/',1)[0]+'/'),('Travel Journal',base)]
 if a:items.append((a['title'],base+a['slug']+'/'))
 return {'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':i+1,'name':name,'item':url} for i,(name,url) in enumerate(items)]}
def card(a,kind='article-card'):
 url=a['slug']+'/index.html'
 return f'''<article class="{kind}" data-article="{esc(a['slug'])}">
<a class="journal-card-image" href="{url}"><img src="../assets/images/{esc(a['image'])}" alt="{esc(a['alt'])}" loading="lazy" decoding="async"></a>
<div class="journal-card-copy"><p class="journal-meta"><span>{esc(a['category'])}</span><time datetime="{a['date']}">{a['displayDate']}</time><span>{a['minutes']} min read</span></p>
<h3><a href="{url}">{esc(a['title'])}</a></h3><p>{esc(a['excerpt'])}</p>
<a class="text-link" href="{url}" aria-label="Read {esc(a['title'])}">Read Guide <span aria-hidden="true">↗</span></a></div></article>'''
categories=['Travel Guides','Things to Do','Itineraries','Experiences','Nearby Places','Travel Tips']
icons=['⌁','≈','↝','✧','⌖','☼']
category_html=''.join(f'<button type="button" data-category="{esc(c)}" aria-pressed="false"><span aria-hidden="true">{icons[i]}</span>{esc(c)}</button>' for i,c in enumerate(categories))
plans=[('Getting There',['how-to-reach-tapola-from-mumbai','how-to-reach-tapola-from-pune','how-to-reach-tapola-from-satara']),('Plan Your Stay',['one-day-tapola-trip','two-day-tapola-trip','3-day-tapola-itinerary']),('Explore Tapola',['places-to-visit-near-tapola','things-to-do-in-tapola','best-time-to-visit-tapola'])]
lookup={a['slug']:a for a in data['articles']}
plan_html=''
for title,slugs in plans:
 links=''
 for slug in slugs:
  a=lookup[slug]
  links+=f'<li><a href="{slug}/index.html">{esc(a["title"])}</a></li>' if a['status']=='published' else f'<li><span>{esc(a["title"])} <small>Draft in progress</small></span></li>'
 plan_html+=f'<article><h3>{title}</h3><ul>{links}</ul></article>'
featured=''.join(card(a,'featured-article') for a in articles[:3])
cards=''.join(card(a) for a in articles)
destinations=[('Tapola Lake','Shivsagar Lake and the Koyna backwaters','lake-opt.webp','things-to-do-in-tapola'),('Mahabaleshwar','Hill town, viewpoints and Venna Lake','sahyadri.webp','places-to-visit-near-tapola'),('Bamnoli','A village on the Shivsagar Lake shore','offer-paddle.webp','places-to-visit-near-tapola'),('Kaas Plateau','Seasonal wildflowers in the Western Ghats','sahyadri.webp','places-to-visit-near-tapola')]
dest_html=''.join(f'<article class="destination-card"><a href="{slug}/index.html"><img src="../assets/images/{img}" alt="{esc("Sahyadri hills, regional landscape" if img=="sahyadri.webp" else "Paddle boat on Shivsagar Lake" if img=="offer-paddle.webp" else "Shivsagar Lake")}" loading="lazy" decoding="async"><h3>{esc(name)}</h3></a><p>{esc(desc)}</p><small class="destination-photo-note">Regional view</small></article>' for name,desc,img,slug in destinations)
body=f'''
<section class="journal-hero">
 <img class="journal-hero-image" src="../assets/images/lake-opt.webp" alt="Shivsagar Lake and the hills near Tapola" fetchpriority="high">
 <div class="journal-hero-shade"></div>
 <div class="wrap journal-hero-layout"><div class="journal-hero-copy">
  <p class="journal-kicker">Shivshrushti Travel Journal</p>
  <h1>Discover Tapola.<br>Plan Your Escape.</h1>
  <p>Travel guides, local experiences and everything you need to plan an unforgettable trip to Tapola.</p>
  <form class="journal-search" role="search" id="journal-search"><label class="sr-only" for="article-query">Search articles</label><input id="article-query" type="search" placeholder="Search guides and destinations"><button type="submit">Search <span aria-hidden="true">↗</span></button></form>
 </div>
 <a class="hero-feature" href="{articles[0]['slug']}/index.html"><img src="../assets/images/deluxe-balcony.webp" alt="View from a Shivshrushti balcony"><span><small>Featured guide</small><strong>{esc(articles[0]['title'])}</strong><em>Read guide ↗</em></span></a></div>
 <div class="journal-floating" aria-hidden="true"><span>Travel guides</span><span>Local experiences</span><span>Itineraries</span></div>
</section>
<section class="journal-interest section-pad"><div class="wrap">
 <p class="journal-kicker">Explore the journal</p><h2>Explore by Interest</h2>
 <nav class="category-navigation" aria-label="Filter articles by interest"><button type="button" data-category="All" aria-pressed="true">All guides</button>{category_html}</nav>
</div></section>
<section class="journal-featured section-pad"><div class="wrap">
 <p class="journal-kicker">Editor's selection</p><h2>Featured Travel Guides</h2>
 <div class="featured-grid">{featured}</div>
</div></section>
<section class="journal-plan section-pad"><div class="wrap">
 <p class="journal-kicker">Travel planning</p><h2>Plan Your Trip</h2>
 <div class="journal-plan-grid">{plan_html}</div>
</div></section>
<section class="journal-latest section-pad" id="articles"><div class="wrap">
 <p class="journal-kicker">The journal</p><h2>Latest Articles</h2>
 <p class="journal-filter-status" id="filter-status" role="status" aria-live="polite">Showing {len(articles)} guides</p>
 <div class="journal-article-grid" id="article-grid">{cards}</div>
 <p id="no-results" hidden>No guides match your search. Try another term or select All guides.</p>
 <button class="button button-green journal-more" id="load-more" type="button" hidden>Load more guides</button>
</div></section>
<section class="journal-destinations section-pad"><div class="wrap">
 <p class="journal-kicker">Around the region</p><h2>Nearby Destinations</h2>
 <div class="destination-grid">{dest_html}</div>
</div></section>
<section class="journal-stay"><img src="../assets/images/room-view-opt.webp" alt="" loading="lazy"><div class="journal-stay-shade"></div>
 <div class="wrap"><h2>Make Shivshrushti Your Base for Exploring Tapola.</h2>
 <div class="journal-stay-actions"><a class="button button-gold" href="../stay/index.html">Explore Rooms ↗</a><a class="button journal-outline" href="../offers/index.html">View Packages ↗</a></div></div>
</section>'''
index_schema={'@context':'https://schema.org','@graph':[{'@type':'Blog','name':'Shivshrushti Travel Journal','url':base,'description':'Travel guides and planning resources for Tapola.','blogPost':[{'@type':'BlogPosting','headline':a['title'],'url':base+a['slug']+'/','datePublished':a['date']} for a in articles]},crumbdata()]}
(root/'journal').mkdir(exist_ok=True)
(root/'journal/index.html').write_text(page('Tapola Travel Journal | Shivshrushti','Explore Tapola travel guides, itineraries and practical planning advice from Shivshrushti.',body,1,base,'lake-opt.webp',index_schema))
for a in articles:
 slug=a['slug']; url=base+slug+'/'
 toc=''.join(f'<li><a href="#section-{i+1}">{esc(s["title"])}</a></li>' for i,s in enumerate(a['sections']))
 sections=''.join(f'<section id="section-{i+1}"><h2>{esc(s["title"])}</h2>'+''.join(f'<p>{esc(p)}</p>' for p in s['paragraphs'])+'</section>' for i,s in enumerate(a['sections']))
 refs=''.join(f'<li><a href="{esc(s["url"])}" target="_blank" rel="noopener">{esc({"tapola":"Maharashtra Tourism: Tapola","maha":"Maharashtra Tourism: Mahabaleshwar","pune":"Maharashtra Tourism: Pune","kaas":"Maharashtra Tourism: Kaas Plateau","panchgani":"Maharashtra Tourism: Panchgani","property":"Shivshrushti: About","packages":"Shivshrushti: Packages"}[s["label"]])}</a></li>' for s in a['sources'])
 related=''.join(f'<li><a href="../{b["slug"]}/index.html">{esc(b["title"])}</a></li>' for b in articles if b!=a)
 words=sum(len(p.split()) for s in a['sections'] for p in s['paragraphs'])
 minutes=max(1,round(words/180))
 minutes=a['minutes']
 origin={'how-to-reach-tapola-from-mumbai':'Mumbai','how-to-reach-tapola-from-pune':'Pune'}.get(slug)
 mapurl=('https://www.google.com/maps/dir/?api=1&origin='+quote(origin)+'&destination='+quote(a['mapQuery'])) if origin else 'https://www.google.com/maps/search/?api=1&query='+quote(a['mapQuery'])
 embed='https://maps.google.com/maps?q='+quote(a['mapQuery'])+'&output=embed'
 articlebody=f'''<article>
 <div class="wrap journal-article-heading">{breadcrumbs(a,'../../')}
 <p class="journal-kicker">{esc(a['category'])}</p><h1>{esc(a['title'])}</h1><p class="journal-deck">{esc(a['excerpt'])}</p>
 <p class="journal-meta"><time datetime="{a['date']}">{a['displayDate']}</time><span>{minutes} min read</span></p></div>
 <figure class="journal-article-hero"><img src="../../assets/images/{esc(a['image'])}" alt="{esc(a['alt'])}" fetchpriority="high"></figure>
 <div class="wrap journal-reading-layout">
 <aside class="journal-toc"><h2>In this guide</h2><nav aria-label="Table of contents"><ol>{toc}</ol></nav></aside>
 <div class="journal-reading-copy">{sections}
 <section><h2>Explore on the map</h2><iframe class="journal-map" title="Map of {esc(a['mapQuery'])}" src="{esc(embed)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="text-link" href="{esc(mapurl)}" target="_blank" rel="noopener">Open live directions or map ↗</a></section>
 <section class="journal-sources"><h2>Sources and further reading</h2><ul>{refs}</ul></section>
 <section><h2>Stay at Shivshrushti</h2><p>Explore the rooms and ask the property about current packages for your dates.</p><div class="journal-stay-actions"><a class="button button-green" href="../../stay/index.html">Explore Rooms</a><a class="text-link" href="../../offers/index.html">View Packages ↗</a></div></section>
 <section><h2>Related guides</h2><ul>{related}</ul></section>
 </div></div></article>'''
 struct={'@context':'https://schema.org','@graph':[{'@type':'BlogPosting','headline':a['title'],'description':a['excerpt'],'image':base.rsplit('/journal/',1)[0]+'/assets/images/'+a['image'],'datePublished':a['date'],'dateModified':a['date'],'author':{'@type':'Organization','name':'Shivshrushti Agro Tourism'},'mainEntityOfPage':url},crumbdata(a)]}
 folder=root/'journal'/slug;folder.mkdir(exist_ok=True)
 (folder/'index.html').write_text(page(a['title']+' | Shivshrushti Travel Journal',a['excerpt'],articlebody,2,url,a['image'],struct,True))
# Keep browser search data separate from the static presentation.
search=[{k:a[k] for k in ('slug','title','category','tags','excerpt','minutes')} for a in articles]
(root/'js/journal-data.js').write_text('window.JOURNAL_ARTICLES = '+json.dumps(search,ensure_ascii=False)+';\n')

# Keep the generated journal pages consistent with the site-wide SEO configuration.
import subprocess, sys
subprocess.run([sys.executable, str(root/'scripts/build-seo.py')], check=True)
