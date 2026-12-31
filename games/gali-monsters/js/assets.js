// Streams sculpted creatures from worker threads, caches them, and forgets the ones not used lately.
import { toGeometry } from './sdf.js';
import * as core from './core.js';
const cache = new Map(), jobs = new Map(); let workers = [], n = 0, turn = 0, dead = false, uses = 0;
export const stats = { sculpted: 0, waiting: 0 };
export function startWorkers(k) { try { for (let i = 0; i < k; i++) { const w = new Worker(new URL('./sculptor.js', import.meta.url), { type: 'module' }); w.onmessage = ({ data }) => { const j = jobs.get(data.n); if (!j) return; jobs.delete(data.n); stats.waiting = jobs.size; data.err ? j.no(new Error(data.err)) : j.ok(data.r); }; w.onerror = () => { dead = true; for (const [q, j] of jobs) { jobs.delete(q); local(j.m).then(j.ok, j.no); } }; workers.push(w); } } catch (e) { dead = true; } }
async function local(m) { // no workers here: do it in line, one at a time
  await new Promise(r => setTimeout(r, 0)); if (m.kind === 'person') { const b = await import('./bodies.js'); await b.loadFaces(); return b.sculptPerson(m.id, m.cell, core); } if (m.kind === 'machine') return (await import('./machines.js')).sculptMachine(m.id, m.cell, core); return false ? 0 : (await import('./shapes.js')).sculptSpecies(m.id, m.cell, core); }
const run = (m) => dead || !workers.length ? local(m) : new Promise((ok, no) => { const id = ++n; jobs.set(id, { ok, no, m }); stats.waiting = jobs.size; workers[turn++ % workers.length].postMessage({ n: id, ...m }); });
/** geometry set for a species or a person; the same promise is shared by everyone who asks */
export function get(kind, id, cell) { const k = kind + id + cell, c = cache.get(k); if (c) { c.t = ++uses; return c.p; } const e = { t: ++uses, kind, live: 0, set: null }; e.p = run({ kind, id, cell }).then(r => { stats.sculpted++; const o = {}; for (const q in r) o[q] = q === 'face' ? r[q] : toGeometry(r[q]); o.box = bounds(r.body.pos); o.entry = e; return e.set = o; }); e.p.catch(() => cache.delete(k)); cache.set(k, e); trim(); return e.p; }
export const peek = (kind, id, cell) => cache.get(kind + id + cell)?.set;
function bounds(p) { const lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < p.length; i += 3) for (let a = 0; a < 3; a++) { if (p[i + a] < lo[a]) lo[a] = p[i + a]; if (p[i + a] > hi[a]) hi[a] = p[i + a]; } return { lo, hi }; }
function trim(max = 34) { if (cache.size <= max) return; const old = [...cache].filter(([, e]) => e.set && !e.live && e.kind === 'mon').sort((a, b) => a[1].t - b[1].t); for (const [k, e] of old.slice(0, cache.size - max)) { for (const q in e.set) e.set[q]?.dispose?.(); cache.delete(k); } }
