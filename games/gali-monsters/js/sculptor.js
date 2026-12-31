// Worker thread: sculpts monsters and people so the game never stops to wait for them.
import * as core from './core.js';
import { sculptSpecies } from './shapes.js';
import { sculptMachine } from './machines.js';
import { sculptPerson, loadFaces } from './bodies.js';
const bufs = (o, a = []) => { for (const k in o) { const v = o[k]; if (!v) continue; if (v.buffer) a.push(v.buffer); else if (typeof v === 'object') bufs(v, a); } return a; };
self.onmessage = async ({ data: { n, kind, id, cell } }) => { try { if (kind === 'person') await loadFaces(); const r = kind === 'machine' ? sculptMachine(id, cell, core) : kind === 'person' ? sculptPerson(id, cell, core) : sculptSpecies(id, cell, core); self.postMessage({ n, r }, [...new Set(bufs(r))]); } catch (e) { self.postMessage({ n, err: String(e && e.stack || e) }); } };
