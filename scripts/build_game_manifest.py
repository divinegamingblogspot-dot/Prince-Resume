#!/usr/bin/env python3
"""Stamps the 3D game's build: sizes and hashes of every download into games/hub.js (progress bar and check), the menu picture
version into src/games/art.js, the stylesheet's own mark into games/games.css, and the newest build number into games/build.json."""
import glob, hashlib, json, os, re, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
md5 = lambda b: hashlib.md5(b).hexdigest()[:8]
def info(p):
    b = open(p, 'rb').read()
    return [len(b), md5(b)]
if '--art' in sys.argv:   # before bundling, so the engine asks for the right pictures
    v = md5(b''.join(open(p, 'rb').read() for p in sorted(glob.glob('images/quest/*.webp'))))
    p = open('src/games/plus/pages.js', encoding='utf-8').read()
    open('src/games/plus/pages.js', 'w', encoding='utf-8').write(re.sub(r"/\*STORY\*/.*?/\*STORYEND\*/", "/*STORY*/'" + md5(open('games/story.json', 'rb').read()) + "'/*STORYEND*/", p))
    p = open('src/games/plus/lang.js', encoding='utf-8').read()
    open('src/games/plus/lang.js', 'w', encoding='utf-8').write(re.sub(r"/\*LANG\*/.*?/\*LANGEND\*/", "/*LANG*/'" + md5(b''.join(open(q, 'rb').read() for q in sorted(glob.glob('games/lang/*.json')))) + "'/*LANGEND*/", p))
    p = open('src/games/world3d.js', encoding='utf-8').read()
    open('src/games/world3d.js', 'w', encoding='utf-8').write(re.sub(r"/\*MOTION\*/.*?/\*MOTIONEND\*/", "/*MOTION*/'" + md5(open('games/motion.bin', 'rb').read()) + "'/*MOTIONEND*/", p))
    s = open('src/games/art.js', encoding='utf-8').read()
    open('src/games/art.js', 'w', encoding='utf-8').write(re.sub(r"/\*ART\*/.*?/\*ARTEND\*/", "/*ART*/'" + v + "'/*ARTEND*/", s)); sys.exit()
css = open('games/games.css', encoding='utf-8').read()
css = re.sub(r'\n?:root\{--mk-games:"[0-9a-f]*"\}\n?', '', css).rstrip() + '\n'
mark = md5(css.encode())
open('games/games.css', 'w', encoding='utf-8').write(css + ':root{--mk-games:"' + mark + '"}\n')
pack = {'engine': info('games/world3d.js'), 'models': {os.path.basename(p)[:-4]: info(p) + (info(p + 'z') if os.path.exists(p + 'z') else []) + (info(p[:-4] + '.lite.glbz') if os.path.exists(p[:-4] + '.lite.glbz') else []) for p in sorted(glob.glob('models/aiko/*.glb'))}}
s = open('games/hub.js', encoding='utf-8').read()
s = re.sub(r'/\*PACK\*/.*?/\*END\*/', lambda m: '/*PACK*/' + json.dumps(pack, separators=(',', ':')) + '/*END*/', s)
s = re.sub(r"/\*CSS\*/.*?/\*CSSEND\*/", "/*CSS*/'" + mark + "'/*CSSEND*/", s)
bare = re.sub(r"/\*BUILD\*/.*?/\*BUILDEND\*/", '', s)
build = md5(bare.encode())
s = re.sub(r"/\*BUILD\*/.*?/\*BUILDEND\*/", "/*BUILD*/'" + build + "'/*BUILDEND*/", s)
open('games/hub.js', 'w', encoding='utf-8').write(s)
json.dump({'v': build}, open('games/build.json', 'w'))
# Gali Monsters: its page carries the build it belongs to, build.json names the newest one; an open game compares the two (js/naya.js)
gm = 'games/gali-monsters/'; page = re.sub(r'<meta name="gm-build"[^>]*>\n?', '', open(gm + 'index.html', encoding='utf-8').read())
gv = md5(b''.join(open(p, 'rb').read() for p in sorted(glob.glob(gm + 'js/*.js') + glob.glob(gm + 'data/*.json'))) + re.sub(r'\?v=\w+', '', page).encode())
open(gm + 'index.html', 'w', encoding='utf-8').write(page.replace('<script type="importmap">', '<meta name="gm-build" content="' + gv + '">\n<script type="importmap">', 1))
json.dump({'v': gv}, open(gm + 'build.json', 'w')); print('gali monsters: build', gv)
print('manifest: build', build, '| engine', pack['engine'][0], 'bytes,', len(pack['models']), 'models')
