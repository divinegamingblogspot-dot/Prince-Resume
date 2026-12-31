// A monster on screen: skinned body, fur, eyes and springy procedural animation for every body plan.
import * as THREE from 'three';
import { creature, livingMaterial, strandMaterial } from './sdf.js';
import { eyeball } from './people.js';
import { Chain } from './cloth.js';
import { shapeOf } from './shapes.js';
import { DEX, TYPES } from './dex.js';
import * as assets from './assets.js';

const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const cfg = { cell: .015 };
export const cellFor = (id) => +(cfg.cell * Math.max(.85, Math.min(1.25, .7 + DEX[id].size * .3))).toFixed(4);
export const ready = (id) => assets.get('mon', id, cellFor(id));
const TMP = new THREE.Color(), BEND = { obj: 1, blob: 1, pod: 1 }, QUADS = new Set(['quad', 'frog', 'spider', 'crab', 'bug', 'dragon', 'auto']);

export class Monster {
  /** call ready(id) first; geo is what it resolves to */
  constructor(id, geo = assets.peek('mon', id, cellFor(id)), o = {}) {
    if (!geo) throw new Error('not sculpted yet: ' + id); this.id = id; this.geo = geo; geo.entry.live++; const D = this.def = DEX[id], c = this.shape = shapeOf(id); this.plan = c.plan || (['matkoo', 'neemli', 'raatori'].includes(id) ? 'quad' : id === 'bijlu' ? 'bird' : id === 'patangi' ? 'kite' : 'biped');
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body); this.h0 = geo.box.hi[1] - Math.min(0, geo.box.lo[1]); this.scale = D.size / .72 * (c.plan ? 1 : 1); this.body.scale.setScalar(this.scale); this.height = this.h0 * this.scale; this.width = Math.max(geo.box.hi[0], geo.box.hi[2], -geo.box.lo[2] * .8) * this.scale;
    const hard = /Loha|Mitti/.test(D.types) || c.plan === 'obj' || id === 'chaiku'; const cr = creature({ geo: geo.body, bones: c.bones, mat: livingMaterial({ sheen: hard ? 0 : .5, bump: hard ? .35 : 1 }) }); this.b = cr.bones; this.mesh = cr.mesh; this.body.add(cr.mesh); this.float = c.float || 0;
    if (geo.fur) { const f = this.fur = new THREE.SkinnedMesh(geo.fur, strandMaterial({ sway: .12, spec: .4 })); f.bind(cr.mesh.skeleton, cr.mesh.bindMatrix); f.boundingSphere = cr.mesh.boundingSphere; f.receiveShadow = true; this.body.add(f); }
    if (o.ch) { this.ch = 1; const h = 1.6 + (D.no * 1.7) % 3; this.mesh.material.userData.hue.value = h; if (this.fur) this.fur.material.userData.hue.value = h; }
    const [ex, ey, ez, er, ic, eb] = c.eyes, eo = cr.rest[eb], glow = id === 'raatori'; this.eyes = [1, -1].map(k => { const e = eyeball(er, ic); e.position.set(ex * k - eo.x, ey - eo.y, ez - eo.z); e.rotation.y = .18 * k; e.castShadow = false; if (glow) { e.material.emissiveIntensity = 1.1; e.material.emissive.set('#ffb648'); e.material.color.set('#ffc861'); } this.b[eb].add(e); return e; });
    const near = (() => { const P = geo.body.attributes.position, C = geo.body.attributes.color; let b = 9, k = 0; for (let i = 0; i < P.count; i += 3) { const d = Math.hypot(P.getX(i) - ex, P.getY(i) - ey - er * 1.4, P.getZ(i) - ez); if (d < b) { b = d; k = i; } } return new THREE.Color(C.getX(k), C.getY(k), C.getZ(k)); })();
    const lm = new THREE.MeshStandardMaterial({ color: near.multiplyScalar(.92), roughness: .7 }); this.lids = this.eyes.map(e => { const m = new THREE.Mesh(new THREE.SphereGeometry(er * 1.08, 16, 8, 0, 6.283, 0, 1.57), lm); m.position.copy(e.position); this.b[eb].add(m); return m; });
    if (c.mouth) { const [mx, my, mz, mw, mb] = c.mouth, mo = cr.rest[mb], m = this.mouth = new THREE.Mesh(new THREE.TorusGeometry(mw, Math.min(.0046, mw * .16), 6, 18, 2.4), new THREE.MeshStandardMaterial({ color: '#1a0a08', roughness: .5 })); m.position.set(mx - mo.x, my - mo.y + mw * .75, mz - mo.z - .004); m.rotation.z = Math.PI + .37; this.b[mb].add(m); }
    this.ribbonDef = this.plan === 'kite' ? (c.ribbon || ['#d81f6a', '#f39a12', '#1b8f8a']) : null; this.t = Math.random() * 9; this.blink = 2; this.act = null; this.actT = 0; this.mv = 0; this.hop = 0; this.faint = 0; this.flash = 0; this.white = 0; this.squash = 0; this.sv = 0; this.sleep = 0; this.base = Object.fromEntries(Object.entries(this.b).map(([k, b]) => [k, b.position.clone()]));
  }
  /** Maha Roop: bigger, glowing, with crystals circling it */
  goMaha(H) { this.maha = { H: H.map(h => new THREE.Color(h)), k: 0 }; const g = this.halo = new THREE.Group(); for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.055, 0), new THREE.MeshPhysicalMaterial({ color: H[i % 3], emissive: H[i % 3], emissiveIntensity: 1.6, roughness: .1, metalness: .2 })); m.scale.y = 2.1; g.add(m); } this.root.add(g); this.s0 = this.scale; }
  ribbon(scene) { if (!this.ribbonDef || this.chain) return; this.chain = new Chain({ n: 9, len: .07 * this.scale, r0: .014, r1: .01, mat: new THREE.MeshStandardMaterial({ color: this.ribbonDef[1], roughness: .7 }), parent: scene, anchor: o => this.b.body.localToWorld(o.set(0, -.3, -.05)) }); this.chain.beads.forEach((m, i) => { if (i % 2) { m.material = new THREE.MeshStandardMaterial({ color: this.ribbonDef[i % 3], roughness: .7 }); m.scale.x *= 3.4; } }); }
  show(v) { this.root.visible = v; this.chain?.beads.forEach(b => b.visible = v); }
  dispose() { if (this.gone_) return; this.gone_ = 1; this.geo.entry.live--; this.root.removeFromParent(); this.chain?.beads.forEach(b => b.removeFromParent()); this.mesh.material.dispose(); this.fur?.material.dispose(); }
  play(a) { this.act = a; this.actT = 0; }
  update(dt, { speed = 0 } = {}) {
    dt = Math.min(dt, .05); const t = this.t += dt, b = this.b, pl = this.plan, mv = this.mv += (Math.min(1, speed / 1.1) - this.mv) * Math.min(1, dt * 8), sp = Math.max(1, speed * 1.2), slow = Math.min(1.25, Math.max(.55, 1 / Math.sqrt(this.scale))); this.hop += dt * 7.5 * sp * mv * slow; const h = this.hop, br = Math.sin(t * 2.6 * slow), heavy = this.scale > 1.4 ? .45 : 1, legs4 = QUADS.has(pl);
    let y = Math.abs(Math.sin(h)) * (pl === 'snake' || pl === 'worm' ? .01 : pl === 'frog' ? .16 : legs4 ? .035 : .07) * mv * heavy + this.float * (1 + .18 * Math.sin(t * 2)), z = 0, rx = mv * .08 * heavy, rz = Math.sin(h) * .05 * mv, ry = 0, sq = br * .018 + (Math.abs(Math.sin(h)) - .5) * .1 * mv * heavy;
    if (this.act) {
      const u = (this.actT += dt); if (this.act === 'attack') { const k = u < .28 ? -u / .28 * .25 : u < .42 ? -.25 + (u - .28) / .14 * 1.25 : Math.max(0, 1 - (u - .42) / .4); z = k * .75; rx += k * .35 * heavy; sq += u < .28 ? -.12 : .1 * k; y += Math.max(0, k) * .12; if (u > .85) this.act = null; }
      else if (this.act === 'cast') { const k = Math.sin(Math.min(1, u / .8) * Math.PI); y += k * .2 * heavy; ry = heavy < 1 ? 0 : u < .8 ? u / .8 * 6.283 : 0; rx -= heavy < 1 ? k * .22 : 0; sq += k * .12; if (u > .85) this.act = null; }
      else if (this.act === 'hurt') { const k = Math.max(0, 1 - u / .5); z = -k * .3; rx -= k * .4 * heavy; rz += Math.sin(u * 50) * .12 * k; sq -= k * .12; if (u > .5) this.act = null; }
      else if (this.act === 'joy') { y += Math.abs(Math.sin(u * 8)) * .25 * heavy; ry = Math.sin(u * 4) * .5; if (u > 1.6) this.act = null; }
      else if (this.act === 'faint') this.faint = Math.min(1, u / .7);
    }
    // soft body: a damped spring drives squash and stretch
    const force = (sq - this.squash) * 260 - this.sv * 15; this.sv += force * dt; this.squash += this.sv * dt; const s = Math.max(-.3, Math.min(.35, this.squash)), fa = this.faint, sl = this.sleep; this.body.position.set(0, y * (1 - fa), z); this.body.rotation.set(rx, ry, rz + fa * 1.45); this.body.scale.set(this.scale * (1 - s * .55), this.scale * (1 + s - sl * .06), this.scale * (1 - s * .55));
    if (b.neck) { const w = pl === 'dragon' ? .22 : .16; b.neck.rotation.set(Math.sin(t * 1.5) * w * .5, Math.sin(t * 1.1) * w, Math.sin(t * 1.3 + 1) * w * .5); }
    if (b.head) { if (this.shape.spin) b.head.rotation.y += dt * (6 + (this.act ? 26 : 0) + mv * 8); else b.head.rotation.set(Math.sin(t * 1.3) * .05 - mv * .05 + sl * .35, Math.sin(t * .7) * .22 * (1 - mv), Math.sin(t * 1.1) * .06); }
    if (b.shell) b.shell.rotation.z = Math.sin(t * 2 + h) * .03 + s * .3;
    if (b.tail) { const up = BEND[pl] || this.id === 'chaiku', sw = pl === 'fish' || pl === 'dragon' ? .5 : pl === 'bird' ? .08 : pl === 'biped' || pl === 'quad' ? .32 : .22, f = pl === 'fish' ? 5 : 2.9; b.tail.rotation.set(up ? Math.sin(t * 2.2) * .12 : Math.sin(t * 2.4) * .1, up ? t * .3 % 6.28 : Math.sin(t * f + h * .5) * sw, up ? Math.cos(t * 1.7) * .14 : 0); if (b.tail2) b.tail2.rotation.set(Math.sin(t * 2.6 - 1) * .14, up ? 0 : Math.sin(t * f - 1) * sw * 1.05, Math.sin(t * 2.2 - .6) * .12); if (b.tail3) b.tail3.scale.setScalar(1 + Math.sin(t * 13) * .07); if (up && b.tail2) b.tail2.scale.setScalar(1 + Math.sin(t * 11) * .05); }
    const flap = pl === 'kite' ? Math.sin(t * 9) * .32 : pl === 'bug' && this.float ? Math.sin(t * (this.shape.fur ? 20 : 34)) * .5 : pl === 'bat' ? Math.sin(t * 8) * .6 : pl === 'bird' ? (this.act ? Math.sin(t * 34) * .8 + .5 : mv > .3 ? Math.sin(t * 16) * .35 * mv + .2 : Math.max(0, Math.sin(t * .9) - .85) * 3 * Math.sin(t * 28)) : pl === 'fish' ? Math.sin(t * 3) * .3 : this.shape.float && pl === 'obj' ? Math.sin(t * 7) * .35 : 0;
    for (const [n, k] of [['wingL', 1], ['wingR', -1]]) if (b[n]) b[n].rotation.set(0, Math.sin(t * 2.2) * .18 * k + (this.act ? Math.sin(t * 18) * .5 * k : 0), (this.act ? .3 : .05) * k);
    for (const [n, k, o] of [['armL', 1, 0], ['armR', -1, Math.PI], ['legL', 1, Math.PI], ['legR', -1, 0]]) if (b[n]) { const arm = n[0] === 'a', w = Math.sin(h + o) * .7 * mv * heavy; if (pl === 'bird' && arm) b[n].rotation.set(0, 0, flap * k * .9); else if (['kite', 'fish', 'bat'].includes(pl) || pl === 'bug' && arm || pl === 'obj' && this.shape.float) b[n].rotation.set(0, pl === 'kite' ? flap * k * (arm ? 1 : .5) : 0, pl === 'kite' ? 0 : flap * k * (arm ? 1 : .5)); else if (pl === 'spider' || pl === 'crab' || pl === 'bug') b[n].rotation.set(0, Math.sin(h * 1.6 + o) * .35 * mv, arm ? Math.sin(t * 2 + o) * .07 * k + (this.act === 'attack' ? .5 * k : 0) : 0); else if (pl === 'dragon') b[n].rotation.set(Math.sin(t * 1.8 + o) * .25, 0, 0); else if (legs4) b[n].rotation.set(w, 0, 0); else b[n].rotation.set(w, 0, arm ? Math.sin(t * 2 + o) * .08 * k + (this.act === 'cast' ? 1.4 * k : this.act === 'joy' ? 1.2 * k : 0) : 0); }
    this.blink -= dt; if (this.blink < -.15) this.blink = 1.4 + Math.random() * 3; const bl = fa > .5 || sl > .5 ? 1 : this.blink < 0 ? Math.sin(-this.blink / .15 * Math.PI) : 0; this.lids.forEach(l => l.rotation.x = -.75 + bl * 1.3 + (this.act === 'attack' ? .4 : 0));
    if (this.maha) { const q = this.maha; q.k = Math.min(1, q.k + dt * 2.2); this.scale = this.s0 * (1 + .28 * q.k); const R = this.width * 1.05 + .16, H = this.height * .62 * (1 + .28 * q.k); this.halo.children.forEach((m, i) => { const a = t * 1.3 + i * 1.047; m.position.set(Math.cos(a) * R, H + Math.sin(t * 2 + i) * .09 + this.float * this.scale, Math.sin(a) * R); m.rotation.y = t * 2 + i; m.scale.setScalar(q.k * (1 - fa)); m.scale.y *= 2.1; }); }
    this.flash = Math.max(0, this.flash - dt * 3.2); this.mesh.material.emissive.setScalar(Math.max(this.flash * .8, this.white * 2.5)); if (this.maha) this.mesh.material.emissive.add(TMP.copy(this.maha.H[0]).multiplyScalar(.05 + .035 * Math.sin(t * 4))); if (this.fur) this.fur.visible = !this.white && this.lod !== 1; this.chain?.step(dt);
  }
}
export { DEX, TYPES };
