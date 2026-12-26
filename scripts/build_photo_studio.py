#!/usr/bin/env python3
"""Builds photo-studio.html from the shared page shell (privacy.html), so header, footer and theme always match the other pages.
Run after changing the shell or the text below: python3 scripts/build_photo_studio.py && python3 scripts/bust_cache.py"""
import json, os, re
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BASE = 'https://marketerr.divinegamingblogspot.workers.dev'
TITLE, DESC = '3D Photo Studio: Pose and Style Aiko and Friends | marketerr', 'Free 3D fashion photo studio in your browser. Choose a model, outfit, fabric, set, light and pose, then save a photo or a short clip.'
s = open('privacy.html', encoding='utf-8').read()
s = re.sub(r'<title>.*?</title>', '<title>' + TITLE + '</title>', s, count=1)
s = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + DESC, s, count=1)
for k, v in (('og:title', TITLE), ('og:description', DESC), ('twitter:title', TITLE), ('twitter:description', DESC), ('og:image:alt', 'marketerr 3D photo studio'), ('twitter:image:alt', 'marketerr 3D photo studio')):
    s = re.sub(r'(<meta (?:property|name)="' + re.escape(k) + r'" content=")[^"]*', lambda m, v=v: m.group(1) + v, s, count=1)
s = s.replace(BASE + '/privacy', BASE + '/photo-studio').replace('data-page="privacy"', 'data-page="photo-studio"')
crumb = {'@context': 'https://schema.org', '@graph': [{'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE + '/'}, {'@type': 'ListItem', 'position': 2, 'name': 'Play', 'item': BASE + '/play'}, {'@type': 'ListItem', 'position': 3, 'name': '3D Photo Studio', 'item': BASE + '/photo-studio'}]}, {'@type': 'WebApplication', 'name': 'marketerr 3D Photo Studio', 'url': BASE + '/photo-studio', 'applicationCategory': 'DesignApplication', 'operatingSystem': 'Any', 'description': DESC, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'INR'}}]}
s = re.sub(r'<script type="application/ld\+json">.*?</script>', '<script type="application/ld+json">' + json.dumps(crumb, ensure_ascii=False, separators=(',', ':')) + '</script>', s, count=1, flags=re.S)
main = '''<main class="ps"><div class="ps-top"><div><h1>3D Photo Studio</h1><p>Choose a model, dress them, set the light and strike a pose. Then save the picture, or record a short clip.</p></div><nav class="ps-links" aria-label="More"><a href="/play/aikos-quest">Play Aiko's Quest</a><a href="/nova">Meet Nova</a></nav></div><div class="st" id="photoStudio"><p class="st-busy" style="position:static;align-self:center;justify-self:center;text-align:center"><button type="button" class="btn primary" id="stStart">Start the studio</button><br><small>Loads the 3D studio only when you press this.</small></p></div><noscript><p>The studio needs JavaScript and 3D graphics.</p></noscript></main><link rel="stylesheet" href="games/studio.css"><script>(function(){var b=document.getElementById('stStart');function go(){b.disabled=true;b.textContent='Preparing the studio…';var s=document.createElement('script');s.src='/games/world3d.js';s.async=true;s.onload=function(){var q=new URLSearchParams(location.search),o={};if(q.get('who'))o.who=q.get('who').replace(/[^a-z]/g,'');window.mkStudio=MKStudio(document.getElementById('photoStudio'),{start:o})};s.onerror=function(){document.querySelector('.st-busy').textContent='The studio could not load. Check your connection and refresh the page.'};document.body.appendChild(s)}b.addEventListener('click',go);if(/[?&]who=/.test(location.search))go()})()</script>'''
s = re.sub(r'<main\b.*</main>', lambda m: main, s, count=1, flags=re.S)
open('photo-studio.html', 'w', encoding='utf-8').write(s)
print('photo-studio.html', len(s))
