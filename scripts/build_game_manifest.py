#!/usr/bin/env python3
"""Writes the size and hash of every downloadable 3D game file into games/hub.js (used for the download progress bar)."""
import glob, hashlib, json, os, re
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def info(p):
    b = open(p, 'rb').read()
    return [len(b), hashlib.md5(b).hexdigest()[:8]]
pack = {'engine': info('games/world3d.js'), 'models': {os.path.basename(p)[:-4]: info(p) for p in sorted(glob.glob('models/aiko/*.glb'))}}
s = open('games/hub.js').read()
s = re.sub(r'/\*PACK\*/.*?/\*END\*/', lambda m: '/*PACK*/' + json.dumps(pack, separators=(',', ':')) + '/*END*/', s)
open('games/hub.js', 'w').write(s)
print('manifest: engine', pack['engine'][0], 'bytes,', len(pack['models']), 'models')
