#!/usr/bin/env python3
"""Writes a gzipped twin (.glbz) next to every 3D person in models/aiko and models/cast. Same data, about 35 % smaller to download;
the games unpack it in the browser and fall back to the .glb. Run after changing any model, then scripts/build_world3d.sh."""
import glob, gzip, os
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def pack(p):
    raw = open(p, 'rb').read(); out = p + 'z'
    if os.path.exists(out) and gzip.decompress(open(out, 'rb').read()) == raw: return len(raw), os.path.getsize(out)
    z = gzip.compress(raw, 9, mtime=0); open(out, 'wb').write(z); return len(raw), len(z)
with ThreadPoolExecutor(2) as ex: r = list(ex.map(pack, sorted(glob.glob('models/*/*.glb'))))
print('%d models, %.1f MB -> %.1f MB' % (len(r), sum(a for a, _ in r) / 1048576, sum(b for _, b in r) / 1048576))
