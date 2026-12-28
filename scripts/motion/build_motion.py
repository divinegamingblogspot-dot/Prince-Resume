#!/usr/bin/env python3
"""Turns motion-capture recordings into games/motion.bin, the library that src/games/mocap.js searches while Aiko walks, runs, turns and waits.
The recordings come from the CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu, funded by NSF EIA-0196217), as BVH files converted by
Bruce Hahne; both are free to use, change and share. Needs numpy and an internet connection the first time:  python3 scripts/motion/build_motion.py
Every frame is stored as what the game's own rig understands: ankles relative to the hips in leg lengths, arm directions, and a few body angles."""
import gzip, json, os, re, struct, sys, urllib.request
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); CACHE = os.environ.get('MOCAP_CACHE', '/tmp/mocap'); os.makedirs(CACHE, exist_ok=True)
BASE = 'https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data/%03d/%s.bvh'
# name, first second, last second (None: to the end), kind: 0 moving, 1 standing about
CLIPS = [(n, 0, None, 0) for n in '16_15 16_31 16_58 07_12 07_04 16_11 16_12 16_13 16_14 16_17 16_18 16_19 16_20 16_33 16_34 16_35 16_36 16_37 16_38 16_39 16_40 16_41 16_42 16_43 16_44 16_08 16_57 16_55 16_48 16_49 16_50 16_51 16_52 16_53 16_54 09_01 09_05 69_16 69_18 69_20 69_24 69_28 69_31'.split()] + [('40_10', 2, 32, 1), ('40_11', 2, 26, 1)]
FPS, STEPS = 30, 1400

def load(name):
    p = os.path.join(CACHE, name + '.bvh')
    if not os.path.exists(p): urllib.request.urlretrieve(BASE % (int(name.split('_')[0]), name), p)
    lines = open(p).read().split('\n'); joints, stack, i = [], [], 0
    while not lines[i].startswith('MOTION'):
        t = lines[i].split(); i += 1
        if not t: continue
        if t[0] in ('ROOT', 'JOINT'): joints.append({'name': t[1], 'parent': stack[-1] if stack else -1, 'ch': []}); cur = len(joints) - 1
        elif t[0] == 'End': joints.append({'name': 'End_' + joints[stack[-1]]['name'], 'parent': stack[-1], 'ch': []}); cur = len(joints) - 1
        elif t[0] == '{': stack.append(cur)
        elif t[0] == '}': stack.pop()
        elif t[0] == 'OFFSET': joints[stack[-1]]['off'] = np.array(list(map(float, t[1:4])))
        elif t[0] == 'CHANNELS': joints[stack[-1]]['ch'] = t[2:]
    n = int(lines[i + 1].split()[1]); dt = float(lines[i + 2].split()[2]); data = np.array([list(map(float, l.split())) for l in lines[i + 3:i + 3 + n] if l.strip()]); return joints, data, dt

def rot(axis, deg):
    a = np.radians(deg); c, s = np.cos(a), np.sin(a); o, z = np.ones_like(a), np.zeros_like(a)
    m = {'X': [o, z, z, z, c, -s, z, s, c], 'Y': [c, z, s, z, o, z, -s, z, c], 'Z': [c, -s, z, s, c, z, z, z, o]}[axis]; return np.stack(m, -1).reshape(-1, 3, 3)

def positions(joints, d):
    P, R, at = {}, {}, 0
    for k, j in enumerate(joints):
        t = np.tile(j['off'], (len(d), 1)); r = np.tile(np.eye(3), (len(d), 1, 1))
        for c in j['ch']:
            v = d[:, at]; at += 1
            if c.endswith('position'): t[:, 'XYZ'.index(c[0])] = v + (j['off']['XYZ'.index(c[0])])
            else: r = r @ rot(c[0], v)
        if j['parent'] < 0: P[k], R[k] = t, r
        else: q = j['parent']; P[k] = P[q] + np.einsum('nij,nj->ni', R[q], t); R[k] = R[q] @ r
    return {j['name']: P[k] for k, j in enumerate(joints)}

unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-6)
def smooth(v, w):
    k = np.hanning(w * 2 + 1); k /= k.sum(); pad = np.pad(v, [(w, w)] + [(0, 0)] * (v.ndim - 1), mode='edge'); return np.stack([np.convolve(pad[:, i], k, 'valid') for i in range(v.shape[1])], 1)

def frames(name, a, b):
    joints, data, dt = load(name); step = max(1, round(1 / FPS / dt)); data = data[1:]; P = positions(joints, data)
    leg = np.median(np.linalg.norm(P['LeftUpLeg'] - P['LeftLeg'], axis=1) + np.linalg.norm(P['LeftLeg'] - P['LeftFoot'], axis=1))
    P = {k: smooth(v, 3)[::step] / leg for k, v in P.items()}; n = len(P['Hips']); s0, s1 = int(a * FPS), n if b is None else min(n, int(b * FPS)); P = {k: v[s0:s1] for k, v in P.items()}; n = s1 - s0
    up = np.array([0, 1., 0]); right = unit((P['RightUpLeg'] - P['LeftUpLeg'] + P['RightArm'] - P['LeftArm']) * [1, 0, 1]); fwd = np.cross(right, up) * -1.0
    toe = unit(((P['LeftToeBase'] - P['LeftFoot']) + (P['RightToeBase'] - P['RightFoot'])) * [1, 0, 1])
    if np.mean(np.sum(fwd * toe, 1)) < 0: fwd = -fwd
    fwd = unit(smooth(fwd, 7)); right = np.cross(fwd, up) * -1.0
    if np.mean(np.sum(right * (P['RightUpLeg'] - P['LeftUpLeg']), 1)) < 0: right = -right
    hip = (P['LeftUpLeg'] + P['RightUpLeg']) / 2; floor = np.percentile(np.minimum(P['LeftFoot'][:, 1], P['RightFoot'][:, 1]), 6)
    loc = lambda v, s=1: np.stack([np.sum(v * fwd, 1), np.sum(v * right, 1) * s, v[:, 1]], 1)
    out = []
    for side, s in (('Right', 1), ('Left', -1)): f = P[side + 'Foot'] - hip; l = loc(f, s); l[:, 2] = P[side + 'Foot'][:, 1] - floor; out.append(l)                                       # ankle: forward, outward, height above the ground
    for side in ('Right', 'Left'): t = P[side + 'ToeBase'] - P[side + 'Foot']; out.append(np.arctan2(t[:, 1], np.sum(t * fwd, 1))[:, None])                                                  # which way the foot points
    for side, s in (('Right', 1), ('Left', -1)): out.append(loc(unit(P[side + 'ForeArm'] - P[side + 'Arm']), s)); out.append(loc(unit(P[side + 'Hand'] - P[side + 'ForeArm']), s))
    spine = unit(P['Neck'] - hip); sh = unit(P['RightArm'] - P['LeftArm']); hp = unit(P['RightUpLeg'] - P['LeftUpLeg']); head = unit(P['Head'] - P['Neck'])
    ang = lambda v: np.arctan2(np.sum(v * fwd, 1), np.sum(v * right, 1))
    body = np.stack([np.arcsin(np.sum(spine * fwd, 1)), np.arcsin(np.sum(spine * right, 1)), ang(hp), np.arcsin(hp[:, 1]), ang(sh), np.arcsin(sh[:, 1]), np.arcsin(np.sum(head * fwd, 1)) , hip[:, 1] - floor], 1); out.append(body)
    root = smooth(hip * [1, 0, 1], 4); vel = np.gradient(root, axis=0) * FPS; yaw = np.unwrap(np.arctan2(fwd[:, 0], fwd[:, 2])); out.append(np.stack([np.sum(vel * fwd, 1), np.sum(vel * right, 1), np.gradient(yaw) * FPS], 1))
    return np.concatenate(out, 1)

if __name__ == '__main__':
    rows, ends, kinds, info = [], [], [], []
    for name, a, b, kind in CLIPS:
        F = frames(name, a, b); rows.append(F); ends.append(len(F)); kinds.append(kind); info.append((name, len(F), round(float(np.mean(F[:, -3])), 2)))
    A = np.concatenate(rows); lo, hi = A.min(0), A.max(0); D = A.shape[1]
    U = np.round((A - lo) / np.maximum(hi - lo, 1e-6) * STEPS).astype('<i4')    # finer than the recording itself
    head = json.dumps({'fps': FPS, 'steps': STEPS, 'dim': D, 'clips': ends, 'kinds': kinds, 'lo': [round(float(x), 5) for x in lo], 'hi': [round(float(x), 5) for x in hi], 'source': 'CMU Graphics Lab Motion Capture Database'}).encode(); head += b' ' * (-(len(head) + 4) % 4)
    # delta over time makes it pack well
    dU = U.copy(); s = 0
    for n in ends: dU[s + 1:s + n] = U[s + 1:s + n] - U[s:s + n - 1]; s += n
    b = (dU.T & 65535).astype('<u2'); raw = struct.pack('<I', len(head)) + head + (b & 255).astype('u1').tobytes() + (b >> 8).astype('u1').tobytes(); z = gzip.compress(raw, 9, mtime=0); open(os.path.join(ROOT, 'games', 'motion.bin'), 'wb').write(z)
    for i in info: print(i)
    print(len(A), 'frames,', D, 'numbers each,', len(raw), 'bytes ->', len(z))
