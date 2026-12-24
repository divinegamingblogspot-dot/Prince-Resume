#!/usr/bin/env python3
"""Build play.html from contact.html so it shares the site header, footer and theme."""
import re, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
s = open('contact.html', encoding='utf-8').read()
T = 'Free Online Games | marketerr Play'
D = 'Play free browser games on marketerr: runner, shooter, racer, tower defence, Ludo, puzzles and more, with leaderboards. No download or sign-up.'
s = re.sub(r'<script type="application/ld\+json".*?</script>', '', s, flags=re.S)
s = re.sub(r'<title>.*?</title>', f'<title>{T}</title>', s)
for k in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
    s = re.sub(rf'(<meta {k} content=")[^"]*', lambda m: m.group(1) + D, s)
for k in ('property="og:title"', 'name="twitter:title"', 'property="og:image:alt"', 'name="twitter:image:alt"'):
    s = re.sub(rf'(<meta {k} content=")[^"]*', lambda m: m.group(1) + T, s)
s = re.sub(r'<meta name="keywords"[^>]*>', '', s)
s = s.replace('workers.dev/contact"', 'workers.dev/play"').replace('data-page="contact"', 'data-page="play"')
s = s.replace('</head>', '<link rel="stylesheet" href="games/games.css"></head>')
s = re.sub(r'<style>\.ct-actions.*?</style>', '', s, flags=re.S)
main = ('<main class="inner-page portfolio-system"><div class="portfolio-breadcrumb"><a href="/">marketerr.OS</a><b>/</b><span>Play</span></div>'
        '<h1>Free games</h1><p>Pick a game, set a score and climb the leaderboard. No download or sign-up. Or dress and pose the characters in the <a href="/photo-studio">3D Photo Studio</a>.</p>'
        '<div id="arcade"><p>Loading games…</p></div><noscript><p>The games need JavaScript.</p></noscript></main>')
s = re.sub(r'<main.*</main>', lambda m: main, s, flags=re.S)
s = s.replace(' class="active" aria-current="page"', '')
s = s.replace('<script src="nova-girl.js', '<script src="games/hub.js" defer></script><script src="nova-girl.js')
s = re.sub(r'<script src="nova-girl\.js[^>]*></script>', '', s)
open('play.html', 'w', encoding='utf-8').write(s)
