// Plays recorded human motion on any body: hands and feet as targets, so children, adults and big bellies all fit.
// Source: CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu (created with funding from NSF EIA-0196217).
import * as THREE from 'three';
export const MO = { d: null }; const W = 51;
export const loadMoves = () => MO.ready ||= fetch(new URL('../data/moves.json', import.meta.url)).then(r => r.json()).then(d => { for (const k in d) { const b = atob(d[k].d), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); d[k].a = new Int16Array(u.buffer); delete d[k].d; } MO.d = d; }).catch(() => { });
const P = 1 / 8000, R = 1 / 32767, D = 1 / 16000, SC = new Float32Array(W); { const put = (a, n, s) => { for (let i = 0; i < n; i++) SC[a + i] = s; }; put(0, 3, P); put(3, 16, R); put(19, 3, P); put(22, 4, R); put(26, 3, P); put(29, 4, R); put(33, 18, D); }
export class Pose { constructor() { this.v = new Float32Array(W); }
  /** phase 0..1 of a clip, with a weight to blend several */
  read(name, ph, w = 1, first = true) { const c = MO.d[name], n = c.f, x = ((ph % 1) + 1) % 1 * n, i = Math.floor(x) % n, j = (i + 1) % n, f = x - Math.floor(x), a = c.a, v = this.v; if (first) v.fill(0); let sgn = 1; for (const [s, e] of [[0, 3], [3, 7], [7, 11], [11, 15], [15, 19], [19, 22], [22, 26], [26, 29], [29, 33], [33, W]]) { sgn = 1; const q = e - s === 4; if (q) { let dd = 0; for (let k = s; k < e; k++) dd += a[i * W + k] * a[j * W + k]; const g = dd < 0 ? -1 : 1; let r = 0; if (!first) for (let k = s; k < e; k++) r += v[k] * a[i * W + k]; sgn = r < 0 ? -1 : 1; for (let k = s; k < e; k++) v[k] += (a[i * W + k] * (1 - f) + a[j * W + k] * f * g) * SC[k] * w * sgn; } else for (let k = s; k < e; k++) v[k] += (a[i * W + k] * (1 - f) + a[j * W + k] * f) * SC[k] * w; } return this; }
  q(i, o) { const v = this.v, s = [3, 7, 11, 15, 22, 29][i]; return o.set(v[s], v[s + 1], v[s + 2], v[s + 3]).normalize(); }
  p(i, o) { const v = this.v; return o.set(v[i], v[i + 1], v[i + 2]); }
}
