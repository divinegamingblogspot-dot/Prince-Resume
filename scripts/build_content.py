#!/usr/bin/env python3
"""Turns what is written in the admin panel into fixed pages, so Google reads it straight away:
  1. every published post becomes blog/<address>.html and is added to sitemap.xml and feed.xml
  2. wording changed under Website > Page text is written into the pages
Runs every hour on GitHub (.github/workflows/content-build.yml). Uses only the public key, so it sees only published content.
Test without a connection:  python3 scripts/build_content.py --file sample.json"""
import datetime as dt, glob, html, json, os, re, sys, urllib.request
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
B = 'https://marketerr.divinegamingblogspot.workers.dev'; e = lambda s: html.escape(str(s or ''), quote=True); STATE = 'i18n/built-content.json'
norm = lambda t: re.sub(r'\s+', ' ', html.unescape(t)).strip()

def fetch():
    if '--file' in sys.argv: return json.load(open(sys.argv[sys.argv.index('--file') + 1], encoding='utf-8'))
    c = open('supabase-config.js', encoding='utf-8').read(); url = re.search(r"url:\s*['\"]([^'\"]+)", c).group(1).rstrip('/'); key = re.search(r"anonKey:\s*['\"]([^'\"]+)", c).group(1)
    def get(p):
        h = {'apikey': key, 'Accept': 'application/json'}
        if key.startswith('eyJ'): h['Authorization'] = 'Bearer ' + key
        return json.load(urllib.request.urlopen(urllib.request.Request(url + '/rest/v1/' + p, headers=h), timeout=30))
    s = get('site_settings?select=value&key=eq.page_text')
    return {'posts': get('posts?published=eq.true&select=*&order=published_on.desc&limit=500'), 'page_text': (s[0]['value'] if s else {}) or {}, 'headline': ((get('site_settings?select=value&key=eq.headline_test') or [{}])[0].get('value') or {})}

# ---------- articles ----------
def link(u): u = u.strip(); return u if re.match(r'(https?://|mailto:|/[^/]|[a-z0-9-]+(\.html)?($|[#?]))', u, re.I) and not re.search(r'[\s"<>]', u) else ''
def inline(t):
    out, last = '', 0
    for m in re.finditer(r'\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)', t):
        out += e(t[last:m.start()]); last = m.end()
        if m.group(1): out += f'<strong>{e(m.group(1))}</strong>'
        else:
            u = link(m.group(3)); u = '/' + u if u and not re.match(r'(https?:|mailto:|/)', u, re.I) else u; ext = u.startswith('http') and not u.startswith(B)
            out += f'<a href="{e(u)}"' + (' target="_blank" rel="noopener nofollow"' if ext else '') + f'>{e(m.group(2))}</a>' if u else e(m.group(2))
    return out + e(t[last:])
def body(text):
    out, heads = [], []
    for block in re.split(r'\n\s*\n', (text or '').replace('\r', '')):
        lines = [l for l in block.split('\n') if l.strip()]; i = 0
        while i < len(lines):
            l = lines[i].strip()
            if l.startswith('### '): out.append(f'<h3>{inline(l[4:])}</h3>'); i += 1
            elif l.startswith('## '):
                k = re.sub(r'[^a-z0-9]+', '-', l[3:].lower()).strip('-')[:50] or f'part-{len(heads)}'; k = k if k not in [h[0] for h in heads] else f'{k}-{len(heads)}'; heads.append((k, l[3:])); out.append(f'<h2 id="{k}">{inline(l[3:])}</h2>'); i += 1
            elif re.match(r'[-*] ', l) or re.match(r'\d+[.)] ', l):
                tag = 'ul' if l[0] in '-*' else 'ol'; pat = r'[-*] ' if tag == 'ul' else r'\d+[.)] '; items = []
                while i < len(lines) and re.match(pat, lines[i].strip()): items.append(re.sub('^' + pat, '', lines[i].strip())); i += 1
                out.append(f'<{tag}>' + ''.join(f'<li>{inline(x)}</li>' for x in items) + f'</{tag}>')
            else:
                para = []
                while i < len(lines) and not re.match(r'(#{2,3} |[-*] |\d+[.)] )', lines[i].strip()): para.append(lines[i].strip()); i += 1
                out.append('<p>' + inline(' '.join(para)) + '</p>')
    toc = '<nav class="post-toc" aria-label="In this article"><strong>In this article</strong><ul>' + ''.join(f'<li><a href="#{k}">{e(t)}</a></li>' for k, t in heads) + '</ul></nav>' if len(heads) >= 3 else ''
    return toc + '\n'.join(out)
def article(p, others):
    s = open('post.html', encoding='utf-8').read(); url = f"{B}/blog/{p['slug']}"; d = (p.get('published_on') or p['created_at'])[:10]; upd = (p.get('updated_at') or d)[:10]; title = p.get('meta_title') or p['title']; full = f'{title} | marketerr' if len(title) < 52 else title
    desc = norm(p.get('excerpt') or ''); desc = desc if len(desc) <= 160 else desc[:157].rsplit(' ', 1)[0] + '…'; cover = p.get('cover_url') if re.match(r'https://', p.get('cover_url') or '') else ''; img = cover or f'{B}/images/og-image.png'; mins = max(1, round(len(re.findall(r'\w+', p['body'])) / 200))
    s = re.sub(r'<title>.*?</title>', lambda m: f'<title>{e(full)}</title>', s, count=1, flags=re.S); s = re.sub(r'<meta name="robots"[^>]*>', '<meta name="robots" content="index,follow,max-image-preview:large">', s, count=1)
    if 'name="robots"' not in s: s = s.replace('</title>', '</title><meta name="robots" content="index,follow,max-image-preview:large">', 1)
    def meta(attr, key, val):
        nonlocal s
        tag = f'<meta {attr}="{key}" content="{e(val)}">'; pat = rf'<meta {attr}="{re.escape(key)}"[^>]*>'
        s = re.sub(pat, lambda m: tag, s, count=1) if re.search(pat, s) else s.replace('</title>', '</title>' + tag, 1)
    for a, k, v in (('name', 'description', desc), ('property', 'og:title', title), ('property', 'og:description', desc), ('property', 'og:type', 'article'), ('property', 'og:url', url), ('property', 'og:image', img), ('name', 'twitter:title', title), ('name', 'twitter:description', desc), ('name', 'twitter:image', img), ('property', 'article:published_time', d)): meta(a, k, v)
    s = re.sub(r'<link rel="canonical"[^>]*>', '', s).replace('</title>', f'</title><link rel="canonical" href="{url}">', 1); s = re.sub(r'<script type="application/ld\+json">.*?</script>', '', s, flags=re.S)
    ld = {"@context": "https://schema.org", "@graph": [{"@type": "BlogPosting", "@id": url + "#article", "headline": p['title'][:110], "description": desc, "datePublished": d, "dateModified": max(d, upd), "image": img, "mainEntityOfPage": url, "inLanguage": "en-IN", "wordCount": len(re.findall(r'\w+', p['body'])), "author": {"@type": "Person", "name": "Prince Dixit", "url": B + "/about"}, "publisher": {"@id": B + "/#prince-dixit"}}, {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": B + "/"}, {"@type": "ListItem", "position": 2, "name": "Blog", "item": B + "/blog"}, {"@type": "ListItem", "position": 3, "name": p['title'], "item": url}]}]}
    s = s.replace('</head>', '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script></head>', 1)
    def put(i, val, attr=''): 
        nonlocal s
        s = re.sub(rf'(<(\w+)[^>]*id="{i}"[^>]*>).*?(</\2>)', lambda m: m.group(1) + val + m.group(3), s, count=1, flags=re.S)
    put('pKick', e((p.get('category') or 'Blog').upper())); put('pTitle', e(p['title'])); put('pDeck', e(p.get('excerpt'))); put('pTags', ''.join(f'<span>{e(t)}</span>' for t in (p.get('tags') or [])[:8]))
    put('pMeta', f'<time datetime="{d}">{dt.date.fromisoformat(d).strftime("%d %B %Y").lstrip("0")}</time> · {mins} min read · Prince Dixit'); put('pCover', f'<img src="{e(cover)}" alt="{e(p["title"])}" fetchpriority="high">' if cover else ''); s = s.replace('id="pBody">', 'id="pBody">' + body(p['body']), 1).replace('id="pAfter" hidden', 'id="pAfter"', 1)
    rel = sorted((o for o in others if o['slug'] != p['slug']), key=lambda o: -(3 * (o.get('category') == p.get('category')) + len(set(o.get('tags') or []) & set(p.get('tags') or []))))[:3]
    put('pRelated', ('<h2>Related articles</h2><ul>' + ''.join(f'<li><a href="/blog/{o["slug"]}">{e(o["title"])}</a></li>' for o in rel) + '</ul>') if rel else '')
    s = re.sub(r'<script>\(function\(\)\{\s*var cfg=window\.MARKETERR_SUPABASE.*?</script>', '', s, count=1, flags=re.S)
    return re.sub(r'(href|src)="(?!https?:|/|#|mailto:|tel:|data:|\.\./)([^"]+\.(?:css|js|svg|woff2|png|webmanifest|html|xml)[^"]*)"', r'\1="../\2"', s)

def posts(P, state):
    old = state.get('posts', {}); fixed = {os.path.basename(f)[:-5] for f in glob.glob('blog/*.html')} - set(old); P = [p for p in P if re.fullmatch(r'[a-z0-9][a-z0-9-]{2,80}', p['slug']) and p['slug'] not in fixed]; now = {}
    for p in P:
        new = article(p, P); f = f"blog/{p['slug']}.html"; now[p['slug']] = (p.get('updated_at') or p.get('published_on') or '')[:10]
        if not os.path.exists(f) or open(f, encoding='utf-8').read() != new: open(f, 'w', encoding='utf-8').write(new); print('wrote', f)
    for k in set(old) - set(now):
        if os.path.exists(f'blog/{k}.html'): os.remove(f'blog/{k}.html'); print('removed', k)
    s = open('sitemap.xml', encoding='utf-8').read()
    for k in set(old) | set(now): s = re.sub(rf'[ \t]*<url><loc>{re.escape(B)}/blog/{k}</loc>.*?</url>\n?', '', s, flags=re.S)
    s = s.replace('</urlset>', ''.join(f'  <url><loc>{B}/blog/{k}</loc><lastmod>{v}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>\n' for k, v in now.items()) + '</urlset>'); open('sitemap.xml', 'w', encoding='utf-8').write(s)
    r = open('feed.xml', encoding='utf-8').read(); r = re.sub(r'\s*<!--admin-posts-->.*?<!--/admin-posts-->', '', r, flags=re.S)
    if P:
        items = ''.join(f"<item><title>{e(p['title'])}</title><link>{B}/blog/{p['slug']}</link><guid>{B}/blog/{p['slug']}</guid><pubDate>{dt.datetime.fromisoformat((p.get('published_on') or p['created_at'])[:10]).strftime('%a, %d %b %Y 06:00:00 +0530')}</pubDate><description>{e(p.get('excerpt'))}</description></item>" for p in P)
        i = r.find('<item>'); i = i if i > 0 else r.rindex('</channel>'); r = r[:i] + '<!--admin-posts-->' + items + '<!--/admin-posts-->' + r[i:]
    open('feed.xml', 'w', encoding='utf-8').write(r); json.dump(sorted(now), open('blog/auto.json', 'w')); state['posts'] = now

# ---------- page text ----------
def swap(s, table):
    """Replaces whole pieces of text (between tags) and the title and description. `table` is {old: new}."""
    skip = re.compile(r'(<script\b.*?</script>|<style\b.*?</style>|<!--.*?-->|<svg\b.*?</svg>)', re.S | re.I); parts = skip.split(s)
    def one(m):
        t = m.group(1); k = norm(t); v = table.get(k)
        return '>' + (re.match(r'\s*', t).group(0) + e(v).replace('&#x27;', "'").replace('&quot;', '"') + re.search(r'\s*$', t).group(0) if v else t) + '<'
    for i in range(0, len(parts), 2): parts[i] = re.sub(r'>([^<]+)<', one, parts[i])
    s = ''.join(parts)
    return re.sub(r'(<meta (?:name|property)="(?:og:|twitter:)?(?:title|description)" content=")([^"]*)"', lambda m: m.group(1) + (e(table[norm(m.group(2))]) if norm(m.group(2)) in table else m.group(2)) + '"', s)
def headline(t, state):   # the heading that won a test in Admin > Headline test
    old = state.get('headline') or {}; page = t.get('page') or 'index'; new = {'page': page, 'text': norm(t['b'])[:160]} if t.get('keep') == 'b' and t.get('b') and re.fullmatch(r'[a-z0-9-]+', page) and os.path.exists(page + '.html') else {}
    if new.get('page') == old.get('page') and new.get('text') == old.get('text'): return
    pat = re.compile(r'(<main\b.*?<h1\b[^>]*>)(.*?)(</h1>)', re.S)
    if old: f = old['page'] + '.html'; h = open(f, encoding='utf-8').read(); open(f, 'w', encoding='utf-8').write(pat.sub(lambda m: m.group(1) + old['was'] + m.group(3), h, count=1))
    if new: f = page + '.html'; h = open(f, encoding='utf-8').read(); m = pat.search(h); new['was'] = m.group(2); open(f, 'w', encoding='utf-8').write(pat.sub(lambda m: m.group(1) + e(new['text']) + m.group(3), h, count=1))
    state['headline'] = new
def page_text(T, state):
    old = state.get('page_text', {}); T = {k: {norm(a): norm(b) for a, b in v.items() if norm(b)} for k, v in (T or {}).items() if re.fullmatch(r'[a-z0-9-]+', k) and isinstance(v, dict) and os.path.exists(k + '.html')}
    for k in sorted(set(old) | set(T)):
        s = s0 = open(k + '.html', encoding='utf-8').read(); s = re.sub(r'<script type="application/json" id="mk-baked">.*?</script>', '', s, flags=re.S)
        if old.get(k): s = swap(s, {b: a for a, b in old[k].items()})
        if T.get(k): s = swap(s, T[k]); s = s.replace('</head>', '<script type="application/json" id="mk-baked">' + json.dumps(T[k], ensure_ascii=False).replace('<', '\\u003c') + '</script></head>', 1)
        if s != s0: open(k + '.html', 'w', encoding='utf-8').write(s); print('text updated:', k)
    state['page_text'] = T
if __name__ == '__main__':
    state = json.load(open(STATE, encoding='utf-8')) if os.path.exists(STATE) else {}; data = fetch(); posts(data['posts'], state); page_text(data['page_text'], state); headline(data.get('headline') or {}, state)
    json.dump(state, open(STATE, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True); print(len(state['posts']), 'admin posts;', sum(map(len, state['page_text'].values())), 'changed texts')
