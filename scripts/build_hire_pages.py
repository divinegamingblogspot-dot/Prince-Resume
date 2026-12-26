import re,json,html,sys,os
sys.path.insert(0,os.path.dirname(__file__))
from hire_data import P
B='https://marketerr.divinegamingblogspot.workers.dev'
tpl=open('landing-pages/seo.html').read()
i=tpl.index('<main'); j=tpl.index('</main>')
head,tail=tpl[:i],tpl[j:]
e=lambda s:html.escape(s,quote=True)
slugs={p['slug']:p for p in P}
for p in P:
    for r in p['rel']: assert r in slugs,(p['slug'],r)
def title(p):
    t=f"{p['kw']} | Prince Dixit, marketerr"
    return t if len(t)<=64 else f"{p['kw']} | marketerr"
def desc(p):
    d=p['intro']
    if len(d)<95:   # too short for a snippet: add the first sentence of the page's own 'why it matters' text
        f=p['fit'].split('. ')[0].strip().rstrip('.')+'.'
        d=(d.rstrip()+' '+f)

    return (d[:152].rsplit(' ',1)[0]+'…') if len(d)>155 else d
def page(p):
    url=f"{B}/hire/{p['slug']}"
    faqld=[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in p['faq']]
    ld={"@context":"https://schema.org","@graph":[
      {"@type":"WebPage","@id":url+"#webpage","url":url,"name":title(p),"description":desc(p),"inLanguage":"en-IN","isPartOf":{"@id":B+"/#website"}},
      {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":B+"/"},{"@type":"ListItem","position":2,"name":"Hire and services","item":B+"/hire/"},{"@type":"ListItem","position":3,"name":p['kw'],"item":url}]},
      {"@type":"FAQPage","mainEntity":faqld}]}
    if p['kind']=='svc':   # Service entity: what is offered, by whom, and where
        ld["@graph"].append({"@type":"Service","@id":url+"#service","name":p['kw'],"serviceType":p['kw'],"description":desc(p),"url":url,
          "provider":{"@type":"Person","name":"Prince Dixit","alternateName":"marketerr","url":B+"/about"},
          "areaServed":[{"@type":"City","name":"Delhi"},{"@type":"Country","name":"India"}],"availableLanguage":["en","hi"]})
    h=head
    h=re.sub(r'<title>.*?</title>',lambda m:f"<title>{e(title(p))}</title>",h,count=1,flags=re.S)
    h=re.sub(r'<meta name="description" content="[^"]*">',lambda m:f'<meta name="description" content="{e(desc(p))}">',h,count=1)
    h=re.sub(r'<meta name="keywords" content="[^"]*">',lambda m:f'<meta name="keywords" content="{e(p["keys"])}, Prince Dixit, marketerr, Delhi">',h,count=1)
    h=h.replace(B+'/hire/seo-services-small-business-delhi',url)
    h=re.sub(r'(<meta (?:property|name)="(?:og|twitter):title" content=")[^"]*',lambda m:m.group(1)+e(title(p)),h)
    h=re.sub(r'(<meta (?:property|name)="(?:og|twitter):description" content=")[^"]*',lambda m:m.group(1)+e(desc(p)),h)
    h=re.sub(r'(<meta property="og:image:alt" content=")[^"]*',lambda m:m.group(1)+e(p['kw']+' — marketerr'),h)
    h=re.sub(r'<script type="application/ld\+json">.*?</script>',lambda m:'<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False)+'</script>',h,count=1,flags=re.S)
    role=p['kind']=='role'
    eyebrow='HIRING · '+p['kw'].upper() if role else 'SERVICES · '+p['kw'].upper()
    acts=('<a class="inner-cta" href="../resume.html">View resume ↗</a> <a class="inner-cta" href="../resume.html">Recruiter profile ↗</a> <a class="inner-cta" href="../contact.html">Contact ↗</a>' if role else
          '<a class="inner-cta" href="../free-audit.html">Free website audit ↗</a> <a class="inner-cta" href="../quote-estimator.html">Cost estimator ↗</a> <a class="inner-cta" href="../start-a-project.html">Start a project ↗</a>')
    wrap='style="max-width:1180px;margin-inline:auto;padding-inline:clamp(18px,4vw,40px)"'
    cards=''.join(f'<article class="inner-card"><h3 aria-level="2">{e(a)}</h3><p>{e(b)}</p></article>' for a,b in p['bul'])
    faq=''.join(f'<article class="inner-card"><h3 aria-level="2">{e(q)}</h3><p>{e(a)}</p></article>' for q,a in p['faq'])
    rel=''.join(f'<article class="inner-card"><small>{"HIRING" if slugs[r]["kind"]=="role" else "SERVICES"}</small><h3 aria-level="2">{e(slugs[r]["kw"])}</h3><p>{e(slugs[r]["intro"][:140].rsplit(" ",1)[0])}…</p><a class="inner-cta" href="{r}.html">Read more ↗</a></article>' for r in p['rel'])
    bg=('<section data-hire="1" class="inner-section" '+wrap+'><div class="inner-label">BACKGROUND AT A GLANCE</div><h2>Where this experience comes from</h2><div class="inner-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))!important"><article class="inner-card"><h3 aria-level="2">Multybyte Marketing India</h3><p>E-commerce Operations, May 2026 to present, Delhi.</p></article><article class="inner-card"><h3 aria-level="2">marketerr studio</h3><p>Independent web, SEO and automation studio, 2026 to present.</p></article><article class="inner-card"><h3 aria-level="2">Crafts Banaras</h3><p>E-commerce Manager, March 2025 to 2026.</p></article><article class="inner-card"><h3 aria-level="2">Earlier roles</h3><p>Paraxion Management &amp; Consultant (telesales) and Unique Threads Sarees (orders and inventory), 2024.</p></article></div></section>') if role else (
        '<section data-hire="1" class="inner-section" '+wrap+'><div class="inner-label">HOW IT WORKS</div><h2>How a project with the studio runs</h2><p class="inner-lead">Every project follows the same six documented steps: say hello, understand, scope and written quote, build in stages, verify and hand over, then after-launch support. Read the full <a href="../studio.html">how I work</a> page.</p></section>')
    steps=('<section data-hire="1" class="inner-section" '+wrap+'><div class="inner-label">STEP BY STEP</div><h2>How it is done</h2><div class="inner-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))!important">'+''.join(f'<article class="inner-card"><h3 aria-level="2">{e(a)}</h3><p>{e(b)}</p></article>' for a,b in p['steps'])+'</div></section>') if p.get('steps') else ''
    main=(f'<main id="main-content"><section class="landing-hero"><div class="eyebrow">{e(eyebrow)}</div><h1>{e(p["h1"])}</h1><p>{e(p["intro"])}</p><div class="landing-actions">{acts}</div></section>'
      f'<section data-hire="1" class="inner-section" {wrap}><div class="inner-label">WHY IT MATTERS</div><h2>{e(p["kw"])}: what to know</h2><p class="inner-lead">{e(p["fit"])}</p><div class="inner-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))!important">{cards}</div></section>'
      f'{steps}{bg}'
      f'<section data-hire="1" class="inner-section" {wrap}><div class="inner-label">QUESTIONS</div><h2>Frequently asked questions</h2><div class="inner-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))!important">{faq}</div></section>'
      f'<section data-hire="1" class="inner-section" {wrap}><div class="inner-label">RELATED</div><h2>Related pages</h2><div class="inner-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))!important">{rel}</div><p class="landing-note">This page describes documented experience and services. It does not claim guaranteed rankings, sales or client results. <a href="index.html">All hire and service pages</a> · <a href="../about.html">About</a> · <a href="../resume.html">Resume</a>.</p></section>')
    if p.get('also'):   # what the merged pages covered
        also=''.join(f'<article class="inner-card"><h3 aria-level="3">{e(q["kw"])}</h3><p>{e(q["intro"])}</p><ul class="also">'+''.join(f'<li><b>{e(a)}:</b> {e(b)}</li>' for a,b in q['bul'][:4])+'</ul></article>' for q in p['also'])
        block=f'<section data-hire="1" class="inner-section" {wrap}><div class="inner-label">ALSO COVERED</div><h2>{"Related experience" if role else "What else this includes"}</h2><div class="inner-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))!important">{also}</div></section>'
        k=main.rindex('<section data-hire="1"'); k=main.rindex('<section data-hire="1"',0,k); main=main[:k]+block+main[k:]
    return h+main+tail
def finish(h,crumb):   # breadcrumb and clean addresses, the same as on the other pages
    last=f'<li><span aria-current="page" title="{e(crumb)}">{e(crumb)}</span></li>'; mid='' if crumb=='Hire and services' else '<li><a href="/hire/">Hire and services</a></li>'
    h=h.replace('<main id="main-content">','<main id="main-content"><div class="mk-crumbs" role="navigation" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>'+mid+last+'</ol></div>',1)
    i,j=h.index('<main'),h.index('</main>'); m=h[i:j]
    m=re.sub(r'<a ([^>]*?)href="\.\./([a-z-]+)\.html"',r'<a \1href="/\2"',m); m=re.sub(r'<a ([^>]*?)href="index\.html"',r'<a \1href="/hire/"',m); m=re.sub(r'<a ([^>]*?)href="([a-z0-9-]+)\.html"',r'<a \1href="/hire/\2"',m)
    return h[:i]+m+h[j:]
from hire_data import MERGE
for p in P: open(f"hire/{p['slug']}.html",'w').write(finish(page(p),p['kw']))
for old in MERGE:
    if os.path.exists(f'hire/{old}.html'): os.remove(f'hire/{old}.html')
# old addresses keep working
r=open('_redirects').read().split('\n# merged hire pages, round two')[0].rstrip()+'\n\n# merged hire pages, round two (25 Dec 2026)\n'
def at(x):
    while x in MERGE: x=MERGE[x]
    return x if x.startswith('/') else '/hire/'+x
head_lines=[]
for line in r.split('\n'):   # an older redirect must not point at a page that has now moved too
    q=line.split()
    if len(q)==3 and q[1].startswith('/hire/') and q[1][6:] in MERGE: line=f'{q[0]}  {at(q[1][6:])}  {q[2]}'
    head_lines.append(line)
open('_redirects','w').write('\n'.join(head_lines)+''.join(f'/hire/{o}  {at(o)}  301\n/hire/{o}.html  {at(o)}  301\n' for o in MERGE))
# hub
roles=[p for p in P if p['kind']=='role']; svcs=[p for p in P if p['kind']=='svc']
def lst(L): return ''.join(f'<article class="inner-card"><h3 aria-level="2">{e(p["kw"])}</h3><p>{e(p["h1"])}</p><a class="inner-cta" href="{p["slug"]}.html">Open ↗</a></article>' for p in L)
hub=dict(slug='index',kw='Hire Prince Dixit and Studio Services in Delhi',h1='Hire Prince Dixit, or use the studio: pages by role and service.',intro='Pages for recruiters and hiring managers (roles such as e-commerce executive, SEO executive and inventory executive) and for businesses that need a website, SEO or automation in Delhi and across India.',keys='hire e-commerce executive Delhi, SEO executive Delhi, website developer Delhi')
url=B+'/hire/'
h=head
h=re.sub(r'<title>.*?</title>',f"<title>{e(hub['kw'])} | marketerr</title>",h,count=1,flags=re.S)
h=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{e(hub["intro"][:155])}">',h,count=1)
h=re.sub(r'<meta name="keywords" content="[^"]*">',f'<meta name="keywords" content="{e(hub["keys"])}">',h,count=1)
h=h.replace(B+'/hire/seo-services-small-business-delhi',url)
h=re.sub(r'(<meta (?:property|name)="(?:og|twitter):title" content=")[^"]*',lambda m:m.group(1)+e(hub['kw']),h)
h=re.sub(r'(<meta (?:property|name)="(?:og|twitter):description" content=")[^"]*',lambda m:m.group(1)+e(hub['intro'][:155]),h)
ld={"@context":"https://schema.org","@graph":[{"@type":"CollectionPage","@id":url+"#webpage","url":url,"name":hub['kw'],"description":hub['intro'],"inLanguage":"en-IN"},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":B+"/"},{"@type":"ListItem","position":2,"name":"Hire and services","item":url}]}]}
h=re.sub(r'<script type="application/ld\+json">.*?</script>',lambda m:'<script type="application/ld+json">'+json.dumps(ld)+'</script>',h,count=1,flags=re.S)
wrap='style="max-width:1180px;margin-inline:auto;padding-inline:clamp(18px,4vw,40px)"'
g='style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))!important"'
main=(f'<main id="main-content"><section class="landing-hero"><div class="eyebrow">HIRE · SERVICES · DELHI</div><h1>{e(hub["h1"])}</h1><p>{e(hub["intro"])}</p><div class="landing-actions"><a class="inner-cta" href="../resume.html">View resume ↗</a> <a class="inner-cta" href="../contact.html">Contact ↗</a> <a class="inner-cta" href="../start-a-project.html">Start a project ↗</a></div></section>'
 f'<section class="inner-section" {wrap}><div class="inner-label">FOR RECRUITERS</div><h2>Roles</h2><div class="inner-grid" {g}>{lst(roles)}</div></section>'
 f'<section class="inner-section" {wrap}><div class="inner-label">FOR BUSINESSES</div><h2>Services</h2><div class="inner-grid" {g}>{lst(svcs)}</div></section></main>')
open('hire/index.html','w').write(finish(h+main+tail,'Hire and services'))
# sitemap
s=open('sitemap.xml').read()
s=re.sub(r'\s*<url><loc>[^<]*/hire/[^<]*</loc>.*?</url>','',s)
add=''.join(f'  <url><loc>{B}/hire/{x}</loc><lastmod>2026-12-25</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>\n' for x in ['']+[p['slug'] for p in P])
s=s.replace('</urlset>',add+'</urlset>'); open('sitemap.xml','w').write(s)
print(len(P),'pages + hub')
