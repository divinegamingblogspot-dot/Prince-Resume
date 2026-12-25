#!/usr/bin/env python3
"""Builds the Hindi pages in hi/ from the English ones and the dictionary i18n/hi.json, and links both versions with hreflang.
Text without a translation stays in English and is listed, so add it to i18n/hi.json. Run after changing any of these pages:
  python3 scripts/build_hi.py && python3 scripts/bust_cache.py"""
import json, os, re, sys
from bs4 import BeautifulSoup, Comment, NavigableString
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from page_kit import B, sitemap
D = json.load(open('i18n/hi.json', encoding='utf-8'))
PAGES = {
 'index': 'दिल्ली से ई-कॉमर्स ऑपरेशंस, SEO, Meta Ads और ऑटोमेशन। वेबसाइट, Google Sheets सिस्टम, मुफ़्त ऑडिट और मुफ़्त टूल।',
 'studio': 'marketerr Digital Systems, दिल्ली: वेबसाइट और लैंडिंग पेज, टेक्निकल SEO, ई-कॉमर्स और Google Sheets ऑटोमेशन। लिखित दायरा और साफ़ कीमत।',
 'contact': 'दिल्ली के ई-कॉमर्स, SEO और ऑटोमेशन विशेषज्ञ marketerr से ईमेल, WhatsApp या फ़ोन पर संपर्क करें, या मुफ़्त कॉल बुक करें।',
 'start-a-project': 'वेबसाइट, SEO या ऑटोमेशन प्रोजेक्ट का ब्योरा भेजें। काम शुरू होने से पहले लिखित दायरा, समय और कीमत मिलती है।',
 'free-audit': 'अपनी वेबसाइट का मुफ़्त लिखित SEO और स्पीड ऑडिट माँगें। जानें कि साइट को क्या रोक रहा है और पहले क्या ठीक करना है।',
 'roas-calculator': 'भारतीय ऑनलाइन स्टोर के लिए मुफ़्त ROAS कैलकुलेटर। GST, COD फ़ीस और रिटर्न के साथ ब्रेक-ईवन ROAS और मुनाफ़ा जानें।',
 'book': 'marketerr के साथ मुफ़्त छोटी कॉल बुक करें। दिन और समय चुनें, भारतीय समय में। वेबसाइट, SEO या ऑटोमेशन के बारे में बात करें।',
 'quote-estimator': 'वेबसाइट, SEO या ऑटोमेशन की कीमत का अंदाज़ा कुछ सेकंड में देखें। सर्विस, साइज़ और ऐड-ऑन चुनें, फिर लिखित कोटेशन पाएँ।',
 'hiring': 'रिक्रूटर के लिए Prince Dixit एक मिनट में: ई-कॉमर्स ऑपरेशंस, SEO, Sheets ऑटोमेशन और वेब। अनुभव, सबूत, रेज़्यूमे और संपर्क एक पेज पर।',
 'seo-checklist': '33 वेबसाइट और SEO जाँचों वाली मुफ़्त PDF, जिन्हें आप खुद लगभग एक घंटे में कर सकते हैं: Google, टाइटल, फ़ोन पर स्पीड, भरोसा और लोकल सर्च।',
 'free-templates': 'ऑनलाइन बेचने वालों के लिए मुफ़्त Google Sheets टेम्पलेट: स्टॉक ट्रैकर, ऑर्डर ट्रैकर और विज्ञापन मुनाफ़ा ट्रैकर।',
}
SAME = set(json.load(open('i18n/same.json', encoding='utf-8')))
norm = lambda t: re.sub(r'\s+', ' ', t).strip(); missing = {}
def tr(t, page):
    k = norm(t)
    if len(k) < 2 or not re.search('[A-Za-z]{2}', k): return None
    if k in D: return (' ' if t[:1].isspace() else '') + D[k] + (' ' if t[-1:].isspace() else '')
    if k not in SAME: missing.setdefault(k, page)
    return None
def ld(o, page):
    if isinstance(o, dict):
        o = {k: ld(v, page) for k, v in o.items()}
        if 'inLanguage' in o: o['inLanguage'] = 'hi-IN'
        return o
    if isinstance(o, list): return [ld(v, page) for v in o]
    if isinstance(o, str): return D.get(norm(o), o)
    return o
def alternates(name):
    en = B + '/' + ('' if name == 'index' else name); hi = B + '/hi/' + ('' if name == 'index' else name); return en, hi
os.makedirs('hi', exist_ok=True)
built = json.load(open('i18n/built-content.json', encoding='utf-8')).get('page_text', {}) if os.path.exists('i18n/built-content.json') else {}
for name, desc in PAGES.items():
    for old, new in built.get(name, {}).items():
        if old in D: D.setdefault(norm(new), D[old])
    en, hi = alternates(name); src = open(name + '.html', encoding='utf-8').read()
    tags = f'<link rel="alternate" hreflang="en-IN" href="{en}"><link rel="alternate" hreflang="hi-IN" href="{hi}"><link rel="alternate" hreflang="x-default" href="{en}">'
    src = re.sub(r'<link rel="alternate" hreflang="[^"]+" href="[^"]*"\s*/?>', '', src); src = re.sub(r'(<link rel="canonical"[^>]*>)', lambda m: m.group(1) + tags, src, count=1)
    open(name + '.html', 'w', encoding='utf-8').write(src)
    s = BeautifulSoup(src, 'html.parser'); s.html['lang'] = 'hi'
    for t in list(s.find_all(string=True)):
        if isinstance(t, Comment) or type(t) is not NavigableString: continue
        if any(p.name in ('script', 'style', 'svg', 'code', 'textarea') for p in t.parents): continue
        h = tr(str(t), name)
        if h is None: continue
        if t.parent.name == 'option' and not t.parent.has_attr('value'): t.parent['value'] = norm(str(t))   # forms keep sending the English value
        t.replace_with(NavigableString(h))
    for e in s.find_all(True):
        for a in ('placeholder', 'aria-label', 'title'):
            if e.get(a) and tr(e[a], name): e[a] = tr(e[a], name).strip()
    title = s.title.get_text()
    for m in s.find_all('meta'):
        k = m.get('name') or m.get('property') or ''
        if k in ('description', 'og:description', 'twitter:description'): m['content'] = desc
        if k in ('og:title', 'twitter:title'): m['content'] = title
        if k == 'og:locale': m['content'] = 'hi_IN'
        if k == 'og:url': m['content'] = hi
    s.find('link', rel='canonical')['href'] = hi
    for sc in s.find_all('script', type='application/ld+json'):
        o = ld(json.loads(sc.string), name); txt = json.dumps(o, ensure_ascii=False)
        txt = txt.replace(json.dumps(en + '#webpage'), json.dumps(hi + '#webpage')); txt = re.sub(r'("@type": "(?:WebPage|WebApplication)"[^{}]*?"url": ")' + re.escape(en) + '"', lambda m: m.group(1) + hi + '"', txt); sc.string = txt
    for e in s.find_all(['a', 'link', 'script', 'img', 'source', 'video']):   # one folder deeper; Hindi pages link to Hindi pages where they exist
        for a in ('href', 'src', 'poster'):
            v = e.get(a)
            if not v or re.match(r'(https?:|//|#|mailto:|tel:|data:)', v): continue
            path, tail = re.match(r'([^?#]*)(.*)', v).groups()
            if e.name == 'a':
                clean = '/' + re.sub(r'\.html$', '', path.lstrip('/')); clean = '/' if clean in ('/index', '/') else clean
                key = 'index' if clean == '/' else clean[1:]
                if key in PAGES and path != '': v = ('/hi/' + ('' if key == 'index' else key)) + tail
                elif not v.startswith('/'): v = '/' + v
            elif not v.startswith('/'): v = '../' + v
            e[a] = v
    out = str(s)
    out = re.sub(r'"((?:nova-brain|nova-live|pwa)\.js\?v=)', r'"../\1', out).replace('.test(location.hash))location.replace("/marketing', '.test(location.hash))location.replace("/marketing')
    out = out.replace('</head>', '<link rel="preload" href="/i18n/hi.json" as="fetch" crossorigin></head>', 1)
    open(f'hi/{name}.html', 'w', encoding='utf-8').write(out)
sitemap(['hi/' + ('' if n == 'index' else n) for n in PAGES], '0.7')
print(len(PAGES), 'Hindi pages built.', len(missing), 'texts without a translation:')
for k, p in missing.items(): print('  ', p, '|', k[:120])
