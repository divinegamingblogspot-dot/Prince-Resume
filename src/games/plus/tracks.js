/* Ground that gives way: every step in snow, sand and moon dust presses a real hollow into it, with a rim pushed up around it. A picture of 14 by 14
   metres follows Aiko; the graphics card adds steps to it, moves it along and slowly fills it again. The ground shaders read it (relief.js). */
import * as THREE from 'three';
import { detail } from '../relief.js';
import { snowfall } from '../realism.js';

const SPAN = 14, MAX = 12;
/* how deep a step sinks, in metres, and how fast it fills again (seconds) */
const SOIL = { frost: [.075, 90], sand: [.045, 70], cove: [.04, 60], reef: [.045, 40], moon: [.06, 400] };
export function createTracks(renderer) {
  const side = matchMedia('(pointer:coarse)').matches ? 768 : 1024, make = () => new THREE.WebGLRenderTarget(side, side, { depthBuffer: false, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); let a = null, b = null, cx = 0, cz = 0, queue = [], fill = 0, soil = '', on = false; const room = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), steps = Array.from({ length: MAX }, () => new THREE.Vector4()), turn = Array.from({ length: MAX }, () => new THREE.Vector4());
  const brush = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { old: { value: null }, shift: { value: new THREE.Vector2() }, fade: { value: 0 }, n: { value: 0 }, step: { value: steps }, turn: { value: turn } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `uniform sampler2D old; uniform vec2 shift; uniform float fade; uniform int n; uniform vec4 step[${MAX}], turn[${MAX}]; varying vec2 v;
      void main(){ vec2 u = v + shift; vec4 t = u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1. ? vec4(0.) : texture2D(old, u); t = max(t - vec4(fade), 0.);
        for (int i = 0; i < ${MAX}; i++) { if (i >= n) break; vec2 d = (v - .5) * ${SPAN}. - step[i].xy; vec2 q = vec2(d.x * turn[i].x - d.y * turn[i].y, d.x * turn[i].y + d.y * turn[i].x) / step[i].zw; float r = length(q), in_ = (1. - smoothstep(.72, 1.02, r)) * turn[i].z, rim = smoothstep(.85, 1.1, r) * (1. - smoothstep(1.1, 1.75, r)) * turn[i].z * .8; t.r = max(t.r, in_); t.g = max(t.g * (1. - in_), rim * (1. - t.r)); }
        gl_FragColor = vec4(t.rg, 0., 1.); }` });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), brush); quad.frustumCulled = false; room.add(quad);
  function paint(dx, dz) {
    const was = renderer.getRenderTarget(), sh = renderer.shadowMap.autoUpdate, need = renderer.shadowMap.needsUpdate; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = false; brush.uniforms.old.value = a.texture; brush.uniforms.shift.value.set(dx / SPAN, dz / SPAN); const n = Math.min(MAX, queue.length); brush.uniforms.n.value = n; for (let i = 0; i < n; i++) { const s = queue.shift(); steps[i].set(s[0] - cx, s[1] - cz, s[2], s[3]); turn[i].set(Math.cos(s[4]), Math.sin(s[4]), s[5], 0); }
    renderer.setRenderTarget(b); renderer.render(room, cam); renderer.setRenderTarget(was); renderer.shadowMap.autoUpdate = sh; renderer.shadowMap.needsUpdate = need; [a, b] = [b, a]; detail.trail.value = a.texture;
  }
  const press = (x, z, w, l, r, k = 1) => { if (on && Math.abs(x - cx) < SPAN / 2 && Math.abs(z - cz) < SPAN / 2 && queue.length < 60) queue.push([x, z, w, l, r, k]); };
  return {
    get on() { return on; }, press,
    /* a shoe: the ball of the foot and, behind it, the heel */
    foot(x, z, r, heel = true) { if (!on) return; press(x + Math.sin(r) * .045, z + Math.cos(r) * .045, .055, .1, r); if (heel) press(x - Math.sin(r) * .1, z - Math.cos(r) * .1, .03, .034, r, 1); else press(x - Math.sin(r) * .085, z - Math.cos(r) * .085, .05, .06, r, .9); },
    /* kind: the ground here; deep: 0 when the graphics level has no painted ground */
    tick(dt, hero, kind) {
      const k = kind === 'meadow' ? (snowfall.value > .25 ? 'snow' : '') : SOIL[kind] ? kind : ''; on = !!k && detail.on.value > 0; if (!on) { detail.trailAt.value.w = 0; if (soil) { soil = ''; queue.length = 0; } return; }
      if (!a) { a = make(); b = make(); } const [depth, secs] = k === 'snow' ? [.055 * Math.min(1, snowfall.value * 1.2), 75] : SOIL[k]; const cell = SPAN / side; let dx = 0, dz = 0; if (soil !== k || Math.hypot(hero.x - cx, hero.z - cz) > SPAN) { soil = k; cx = Math.round(hero.x / cell) * cell; cz = Math.round(hero.z / cell) * cell; dx = SPAN * 3; } else if (Math.hypot(hero.x - cx, hero.z - cz) > 1.4) { const nx = Math.round(hero.x / cell) * cell, nz = Math.round(hero.z / cell) * cell; dx = nx - cx; dz = nz - cz; cx = nx; cz = nz; }
      fill += dt; const due = fill > secs / 255; if (dx || dz || queue.length || due) { brush.uniforms.fade.value = due ? Math.floor(fill / (secs / 255)) / 255 : 0; if (due) fill = 0; paint(dx, dz); } detail.trailAt.value.set(cx, cz, SPAN, depth);
    }, dispose() { if (a) { a.dispose(); b.dispose(); } brush.dispose(); quad.geometry.dispose(); detail.trailAt.value.w = 0; }
  };
}
