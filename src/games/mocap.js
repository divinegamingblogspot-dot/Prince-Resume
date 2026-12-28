/*! Movement data: mocap.cs.cmu.edu, Carnegie Mellon University. The database was created with funding from NSF EIA-0196217. */
/* Motion matching. A library of recorded human movement (games/motion.bin, made by scripts/motion/build_motion.py from the CMU motion-capture
   database) is searched several times a second for the moment that best fits what the person is doing: where they are heading, how fast, how
   sharply they turn, and where their feet are right now. The body then flows into that moment. Feet that stand are pinned to the ground.
   Positions are in leg lengths, so the same recording fits every body. */

/* places in one frame: right and left ankle, foot angles, right and left arm, body, root */
const RF = 0, LF = 3, RP = 6, LP = 7, ARM = 8, BODY = 20, ROOT = 28, DIM = 31, SPAN = [6, 12, 21], FEAT = 24;
let bank = null, asked = null;
export const motionReady = () => !!bank;
export function loadMotion(version = 1) {
  return asked || (asked = fetch('/games/motion.bin?v=' + version).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((b) => { const u = new Uint8Array(b, 0, 2); return u[0] === 31 && u[1] === 139 ? new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : b; }).then((b) => { bank = unpack(b); return bank; }).catch(() => { asked = null; return null; }));
}
function unpack(buf) {
  const n0 = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n0))), low = new Uint8Array(buf, 4 + n0), N = h.clips.reduce((a, b) => a + b, 0), high = low.subarray(N * DIM), F = new Float32Array(N * 2 * DIM);
  for (let d = 0; d < DIM; d++) { const k = (h.hi[d] - h.lo[d]) / h.steps; let i = d * N, at = 0; for (const n of h.clips) { let v = 0; for (let j = 0; j < n; j++, i++) { let q = low[i] | (high[i] << 8); if (q > 32767) q -= 65536; v = j ? v + q : q; F[(at + j) * DIM + d] = h.lo[d] + v * k; } at += n; } }
  /* everything once more in a mirror: twice the choice for nothing */
  for (let i = 0; i < N; i++) { const a = i * DIM, b = (N + i) * DIM; for (let k = 0; k < 3; k++) { F[b + RF + k] = F[a + LF + k]; F[b + LF + k] = F[a + RF + k]; } F[b + RP] = F[a + LP]; F[b + LP] = F[a + RP]; for (let k = 0; k < 6; k++) { F[b + ARM + k] = F[a + ARM + 6 + k]; F[b + ARM + 6 + k] = F[a + ARM + k]; } for (let k = 0; k < 8; k++) F[b + BODY + k] = F[a + BODY + k] * (k >= 1 && k <= 5 ? -1 : 1); F[b + ROOT] = F[a + ROOT]; F[b + ROOT + 1] = -F[a + ROOT + 1]; F[b + ROOT + 2] = -F[a + ROOT + 2]; }
  const clips = h.clips.concat(h.clips), kinds = h.kinds.concat(h.kinds), T = N * 2, end = new Int32Array(T), kind = new Uint8Array(T), X = new Float32Array(T * FEAT), ok = []; let at = 0;
  clips.forEach((n, c) => { for (let j = 0; j < n; j++) { end[at + j] = at + n - 1; kind[at + j] = kinds[c]; } at += n; });
  /* what each frame is compared by: the path it leads to, and how the feet stand and move */
  for (let i = 0; i < T; i++) { const x = i * FEAT, a = i * DIM; let px = 0, pz = 0, yaw = 0, s = 0; for (let j = 1; j <= 21; j++) { const f = Math.min(end[i], i + j) * DIM; yaw += F[f + ROOT + 2] / 30; pz += (F[f + ROOT] * Math.cos(yaw) - F[f + ROOT + 1] * Math.sin(yaw)) / 30; px += (F[f + ROOT] * Math.sin(yaw) + F[f + ROOT + 1] * Math.cos(yaw)) / 30; if (j === SPAN[s]) { X.set([px, pz, Math.sin(yaw), Math.cos(yaw)], x + s * 4); s++; } }
    const b = (i < end[i] ? i + 1 : i) * DIM, c = (i < end[i] ? i : Math.max(0, i - 1)) * DIM; for (let k = 0; k < 6; k++) { X[x + 12 + k] = F[a + k]; X[x + 18 + k] = (F[b + k] - F[c + k]) * 30; } if (i + 8 < end[i]) ok.push(i); }
  const W = new Float32Array(FEAT); for (let k = 0; k < FEAT; k++) { let m = 0, v = 0; for (let i = 0; i < T; i++) m += X[i * FEAT + k]; m /= T; for (let i = 0; i < T; i++) v += (X[i * FEAT + k] - m) ** 2; W[k] = (k < 12 ? (k % 4 < 2 ? 1.25 : .7) : k < 18 ? .75 : .55) / Math.sqrt(v / T + 1e-5); for (let i = 0; i < T; i++) X[i * FEAT + k] *= W[k]; }
  /* what "standing" measures in the recordings: hip height and the angle of a flat foot */
  let hip = 0, flat = 0, m = 0; for (let i = 0; i < N; i++) if (kind[i] === 1) { hip += F[i * DIM + BODY + 7]; flat += (F[i * DIM + RP] + F[i * DIM + LP]) / 2; m++; }
  return { F, X, W, ok: Int32Array.from(ok), end, kind, T, hip: hip / m, flat: flat / m };
}
/* the number of recorded moments, for the settings page */
export const motionSize = () => (bank ? bank.T : 0);

export function createMatcher() {
  const q = new Float32Array(FEAT), out = new Float32Array(DIM), off = new Float32Array(DIM), offV = new Float32Array(DIM), prev = new Float32Array(DIM), cur = new Float32Array(DIM); let i = -1, t = 0, wait = 0, live = false, jumps = 0, asked = 0, was = 0, was2 = .016;
  const read = (f, to) => { const a = Math.floor(f), b = Math.min(bank.end[a], a + 1), k = f - a, F = bank.F; for (let d = 0; d < DIM; d++) to[d] = F[a * DIM + d] + (F[b * DIM + d] - F[a * DIM + d]) * k; };
  function search(idle, now) { const { X, ok, kind } = bank, want = idle ? 1 : 0; let best = 1e9, at = -1; for (let n = 0; n < ok.length; n++) { const f = ok[n]; if (kind[f] !== want) continue; let s = 0; const x = f * FEAT; for (let k = 0; k < FEAT; k++) { const d = X[x + k] - q[k]; s += d * d; if (s > best) break; } if (Math.abs(f - now) < 4) s *= .8; if (s < best) { best = s; at = f; } } return [at, best]; }
  return {
    get frame() { return t; }, get jumps() { return jumps; }, stop() { live = false; },
    /* v: speed in leg lengths a second (as the recordings know it), turn: how fast the body turns, rate: how fast time runs in the recording.
       next: [speed, angle still to turn] the player is asking for: the path of the next two thirds of a second is worked out from it, so a stop, a start or a
       turn is chosen before it happens */
    step(dt, v, turn, rate, next = null) {
      if (!bank) return null; const idle = v < .12; wait -= dt; if (next && live && Math.abs(next[0] - asked) > .7) { asked = next[0]; wait = 0; }
      if (live) { t += dt * 30 * rate; if (t > bank.end[i] - 1) { t = bank.end[i] - 1; wait = 0; } }
      if (!live || wait <= 0 || (idle ? 1 : 0) !== was) {
        let px = 0, pz = 0, yaw = 0, s = 0; for (let j = 1; j <= 21; j++) { const e = Math.exp(-j / 5), u = next ? next[0] + (v - next[0]) * e : v; if (next) yaw = next[1] * (1 - Math.exp(-j / 4)); else yaw += Math.max(-3.4, Math.min(3.4, turn)) * Math.exp(-j / 9) / 30; px += u * Math.sin(yaw) / 30; pz += u * Math.cos(yaw) / 30; if (j === SPAN[s]) { q.set([px, pz, Math.sin(yaw), Math.cos(yaw)], s * 4); s++; } }
        for (let k = 0; k < 6; k++) { q[12 + k] = live ? out[k] : 0; q[18 + k] = live ? (out[k] - prev[k]) / Math.max(.008, was2) : 0; } for (let k = 0; k < FEAT; k++) q[k] *= bank.W[k];
        const now = Math.floor(t), standing = idle && live && was === 1 && t < bank.end[i] - 12; if (!standing) { const [f] = search(idle, live ? now : -99); if (f >= 0 && (!live || Math.abs(f - now) > 6)) { if (live) { read(t, cur); read(f, prev); for (let d = 0; d < DIM; d++) { off[d] = out[d] - prev[d]; offV[d] = 0; } } i = f; t = f; jumps++; } if (!live) { live = true; off.fill(0); } } was = idle ? 1 : 0; wait = idle ? 1.2 : .13;
      }
      prev.set(out); was2 = dt; read(t, out);
      /* what was left over from the last moment dies away like a well-damped spring */
      const y = 13; for (let d = 0; d < DIM; d++) { const j = offV[d] + off[d] * y, e = Math.exp(-y * dt); off[d] = (off[d] + j * dt) * e; offV[d] = (offV[d] - j * y * dt) * e; out[d] += off[d]; } return out;
    },
    /* how fast this moment of the recording really moves, in leg lengths a second */
    pace: () => (bank && live ? Math.hypot(bank.F[Math.floor(t) * DIM + ROOT], bank.F[Math.floor(t) * DIM + ROOT + 1]) : 0)
  };
}
export const PART = { RF, LF, RP, LP, ARM, BODY, ROOT }, library = () => bank;
