#!/usr/bin/env python3
"""Writes the finished header menu (src/nav-menu.json) into every page, so the first header a visitor sees is the final one.
Also places nav-plus.css, uplift.css and nav-plus.js. Safe to run any number of times; scripts/bust_cache.py runs it for you."""
import glob, html, json, os, re
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
M = json.load(open('src/nav-menu.json', encoding='utf-8')); HI = json.load(open('i18n/hi.json', encoding='utf-8'))
TWINS = {'/', '/studio', '/contact', '/start-a-project', '/free-audit', '/roas-calculator', '/free-templates', '/book', '/quote-estimator', '/hiring', '/seo-checklist'}   # pages with a /hi/ version
ICON = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4 4"/></svg>'
e = lambda t: html.escape(t, quote=True)

def address(f):
    p = '/' + re.sub(r'\.html$', '', f.replace(os.sep, '/')); return re.sub(r'(^|/)index$', r'\1', p)

def language(here):
    """The language button floats at the bottom left of every page (nav-plus.css, .mk-lang)"""
    if here.startswith('/portal'): return ''
    if here.startswith('/hi/'): return '<button type="button" class="mk-lang" lang="en" aria-label="Switch to English">English</button>'
    return '<button type="button" class="mk-lang" lang="hi" aria-label="हिन्दी में देखें (view in Hindi)">हिन्दी</button>'

def menu(here):
    hi = here.startswith('/hi/'); t = (lambda s: e(HI.get(s, s))) if hi else e
    to = lambda u: '/hi' + u if hi and u in TWINS else u
    same = lambda u: (to(u).rstrip('/') or '/') == (here.rstrip('/') or '/')
    cur = lambda u: ' aria-current="page"' if same(u) else ''
    link = lambda x: f'<a href="{to(x[0])}"{cur(x[0])}>{t(x[1])}</a>'
    out = f'<div class="mk-mhead"><button type="button" class="mk-find" data-find>{ICON}{t("Search all pages")}</button></div>' + ''.join(map(link, M['left']))
    for gid, name, items in M['groups']:
        on = ' active' if any(same(i[0]) for i in items if not (gid == 'work' and i[0] == '/play')) else ''   # Games is listed twice; Playground is its home
        out += (f'<div class="mk-group" data-g="{gid}"><button type="button" class="mk-gbtn{on}" aria-expanded="false" aria-haspopup="true">{t(name)}<i aria-hidden="true"></i></button><div class="mk-panel">'
                + ''.join(f'<a href="{to(u)}"{cur(u)}>{t(a)}<span class="mk-d">{t(d)}</span></a>' for u, a, d in items) + '</div></div>')
    out += ''.join(map(link, M['right'])) + f'<button type="button" class="mk-find desk" data-find aria-label="{t("Search all pages (press /)")}">{ICON}<kbd>/</kbd></button>'
    return out + f'<a class="nav-cta" href="{to(M["cta"][0])}">{t(M["cta"][1])}</a>'

def helix_menu():
    """Helix keeps its own dark full-screen header, but with the same menu as every other page."""
    a = lambda u, l: f'<a href="{u}"' + (' class="on" aria-current="page"' if u == '/helix' else '') + f'>{e(l)}</a>'
    dd = lambda g: f'<div class="hx-dd"><button type="button" aria-haspopup="true" aria-expanded="false">{e(g[1])}<i></i></button><div class="hx-menu">' + ''.join(a(i[0], i[1]) for i in g[2]) + '</div></div>'
    return ''.join(a(*x) for x in M['left']) + ''.join(map(dd, M['groups'])) + ''.join(a(*x) for x in M['right']) + f'<a class="cta" href="{M["cta"][0]}">{e(M["cta"][1])}</a>'

HELIX_LANG = """<style>.mk-lang{position:fixed;left:max(18px,env(safe-area-inset-left));bottom:max(18px,env(safe-area-inset-bottom));z-index:7;min-height:46px;padding:0 18px;border:1px solid var(--hx-line);border-radius:999px;background:rgba(8,10,22,.78);color:#fff;font:600 15px/1 Inter,"Noto Sans Devanagari",system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:border-color .2s,transform .2s}.mk-lang:hover{border-color:var(--hx-a);transform:translateY(-2px)}.mk-lang:focus-visible{outline:3px solid var(--hx-a);outline-offset:3px}body.cine .mk-lang{opacity:0;pointer-events:none}@media(max-width:1500px){.mk-lang{bottom:128px}}@media(max-width:700px){.mk-lang{left:12px;bottom:176px;min-height:44px}}</style>
<script>(function(){var b=document.querySelector('.mk-lang'),K='mk:lang',on=false;try{on=localStorage.getItem(K)==='hi'}catch(e){}b.onclick=function(){try{localStorage.setItem(K,on?'en':'hi')}catch(e){}location.reload()};if(!on)return;b.textContent='English';b.lang='en';b.setAttribute('aria-label','Switch to English');fetch('/i18n/hi.json').then(function(r){return r.json()}).then(function(d){[].forEach.call(document.querySelectorAll('.hx-nav,.hx-title,.hx-dock,.mk-crumbs'),function(r){var w=document.createTreeWalker(r,4),n,l=[];while(n=w.nextNode())l.push(n);l.forEach(function(n){var k=n.data.replace(/\\s+/g,' ').trim();if(d[k])n.data=n.data.replace(n.data.trim(),d[k])})})}).catch(function(){})})()</script>"""

def main():
    n = done = 0
    for f in sorted(glob.glob('*.html') + glob.glob('*/*.html')):
        old = s = open(f, encoding='utf-8').read()
        if f == 'helix.html':
            s = re.sub(r'(<nav class="hx-nav"[^>]*>).*?(</nav>)', lambda m: m.group(1) + helix_menu() + m.group(2), s, count=1, flags=re.S)
            s = re.sub(r'<!--lang-->.*?<!--/lang-->', '', s, flags=re.S).replace('</body>', '<!--lang-->' + language('/helix') + HELIX_LANG + '<!--/lang--></body>', 1)
        else:
            m = re.search(r'<script[^>]*\bsrc="((?:\.\./)*)tidy\.js', s)
            if not m or '<header class="inner-top"' not in s: continue
            up = m.group(1); done += 1
            s, k = re.subn(r'(<header class="inner-top".*?)<nav\b[^>]*\binner-nav\b[^>]*>.*?</nav>', lambda k: k.group(1) + f'<nav class="inner-nav mk-nav" aria-label="{e(HI.get("Main navigation", "Main navigation") if f.startswith("hi/") else "Main navigation")}">' + menu(address(f)) + '</nav>', s, count=1, flags=re.S)
            assert k, f
            s = re.sub(r'<script[^>]*src="(?:\.\./)*nav-plus\.js[^"]*"[^>]*></script>', '', s)
            s = re.sub(r'<link[^>]*href="(?:\.\./)*(?:nav-plus|uplift)\.css[^"]*"[^>]*>', '', s)
            s = re.sub(r'<button type="button" class="mk-lang"[^>]*>[^<]*</button>', '', s)
            s = s.replace('</header>', f'</header>{language(address(f))}<script src="{up}nav-plus.js" defer></script>', 1)
            s = s.replace('</head>', f'<link rel="stylesheet" href="{up}nav-plus.css"></head>', 1)
            s, k = re.subn(r'(<script[^>]*src="(?:\.\./)*site-look\.js)', f'<link rel="stylesheet" href="{up}uplift.css">\\1', s, count=1)
            assert k, f
        if s != old: open(f, 'w', encoding='utf-8').write(s); n += 1
    print('menu in', done, 'pages')
if __name__ == '__main__': main()
