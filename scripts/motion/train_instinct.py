#!/usr/bin/env python3
"""Trains the small neural network that chooses what Aiko does when she is left alone (src/games/plus/instinct.js).
Teacher: the rules below say how fitting each gesture is in a situation. 60 000 made-up situations are shown to a network with one hidden layer
until it gives the same judgement by itself, also for mixtures nobody wrote a rule for. Run: python3 scripts/motion/train_instinct.py"""
import json, os, re
import numpy as np
IN = ['rain', 'cold', 'heat', 'night', 'dawn', 'tired', 'hurt', 'won', 'friend', 'sea', 'height', 'wait', 'fought', 'feast']
OUT = ['stretch', 'dust', 'lookout', 'shiver', 'palm', 'fan', 'breath', 'yawn', 'skygaze', 'hello', 'watch', 'hum']
rng = np.random.default_rng(7)
def judge(x):
    r = dict(zip(IN, x.T)); s = np.zeros((len(x), len(OUT))); c = {k: i for i, k in enumerate(OUT)}
    s[:, c['stretch']] = .7 + 1.6 * r['dawn'] + .5 * r['wait'] - 1.6 * r['rain'] - 1.2 * r['hurt']
    s[:, c['dust']] = .1 + 2.6 * r['fought'] + .5 * r['heat'] - r['rain']
    s[:, c['lookout']] = .5 + 2.4 * r['height'] + 1.2 * r['sea'] - 1.8 * r['night']
    s[:, c['shiver']] = -1.6 + 4.4 * r['cold'] + 1.6 * r['rain'] * r['night'] + .8 * r['night'] - 3 * r['heat']
    s[:, c['palm']] = -3 + 5.4 * r['rain'] - 1.5 * r['cold']
    s[:, c['fan']] = -2.4 + 5 * r['heat'] + .8 * r['tired'] - 3 * r['cold'] - 2 * r['rain']
    s[:, c['breath']] = -2.4 + 4.8 * r['tired'] + 2.2 * r['hurt']
    s[:, c['yawn']] = -1 + 2.4 * r['night'] * (1 - r['feast']) + 1.2 * r['dawn'] + 1.1 * r['wait'] - 2 * r['won'] - r['fought']
    s[:, c['skygaze']] = -.6 + 2.5 * r['night'] * (1 - r['rain']) + 1.2 * r['height'] + .8 * r['sea']
    s[:, c['hello']] = -2.6 + 4.6 * r['friend'] + .6 * r['feast'] - 1.2 * r['hurt']
    s[:, c['watch']] = -.7 + 2.1 * r['wait'] - 1.4 * r['feast'] - .8 * r['tired']
    s[:, c['hum']] = -.5 + 2.8 * r['feast'] + 1.5 * r['won'] + .6 * r['sea'] - 1.6 * r['hurt'] - r['tired']
    e = np.exp(1.35 * (s - s.max(1, keepdims=True))); return e / e.sum(1, keepdims=True)
def situations(n):
    x = rng.random((n, len(IN))); on = rng.random((n, len(IN))) < .34; x = np.where(on, .4 + .6 * x, x * .12); x[:, 11] = rng.random(n); x[:, 2] *= 1 - x[:, 1]; x[:, 4] *= 1 - x[:, 3]; return x
H = 18; A = rng.normal(0, .5, (len(IN), H)); a = np.zeros(H); B = rng.normal(0, .5, (H, len(OUT))); b = np.zeros(len(OUT)); P = [A, a, B, b]; M = [np.zeros_like(p) for p in P]; V = [np.zeros_like(p) for p in P]
X = situations(60000); Y = judge(X); t = 0
for epoch in range(60):
    for idx in np.array_split(rng.permutation(len(X)), 120):
        x, y = X[idx], Y[idx]; h = np.tanh(x @ A + a); z = h @ B + b; q = np.exp(z - z.max(1, keepdims=True)); q /= q.sum(1, keepdims=True); d = (q - y) / len(x); dh = d @ B.T * (1 - h * h); G = [x.T @ dh, dh.sum(0), h.T @ d, d.sum(0)]; t += 1
        for i, g in enumerate(G): M[i] = .9 * M[i] + .1 * g; V[i] = .999 * V[i] + .001 * g * g; P[i] -= .004 * (M[i] / (1 - .9 ** t)) / (np.sqrt(V[i] / (1 - .999 ** t)) + 1e-8)
T = situations(8000); q = np.tanh(T @ A + a) @ B + b; same = float(np.mean(q.argmax(1) == judge(T).argmax(1))); print('agrees with the teacher on %.1f %% of 8000 new situations' % (same * 100))
net = {'in': IN, 'out': OUT, 'a': np.round(A, 3).tolist(), 'ab': np.round(a, 3).tolist(), 'b': np.round(B, 3).tolist(), 'bb': np.round(b, 3).tolist()}
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'src', 'games', 'plus', 'instinct.js'); s = open(p, encoding='utf-8').read()
open(p, 'w', encoding='utf-8').write(re.sub(r'/\*NET\*/.*?/\*NETEND\*/', lambda m: '/*NET*/' + json.dumps(net, separators=(',', ':')) + '/*NETEND*/', s, flags=re.S))
