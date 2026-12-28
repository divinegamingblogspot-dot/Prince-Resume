/* What the weather leaves behind: ground that gets wet, puddles that grow and dry, mist in the morning, thunder, drops on the lens,
   and sweat after a long run. It only sets the numbers that the shaders in surface.js and post.js read. */
import * as THREE from 'three';
import { wet, gloss, rain, sweat, indoors, caustic } from '../surface.js';
import { snowfall } from '../realism.js';
import { hillCode } from '../hill.js';

/* how foggy the air of each place is, how strongly the sun draws beams in it, and how shiny the floor is without any rain */
const PLACE = { home: [.05, 1, 0], sand: [.2, 1.1, 0], frost: [.24, .8, .06], neon: [.4, .5, .4], cove: [.06, 1, 0], ember: [.45, .7, 0], grove: [.42, 1.5, 0], skyreach: [.26, 1.2, .05], moon: [.3, .8, .1], reef: [.35, .9, .12], house: [0, .4, .14], hall: [.35, .8, .3], dungeon: [.5, .7, .16], arena: [.25, .6, .42], survival: [.06, 1.1, 0], city: [.08, .9, .05] };
const ease = (a, b, k) => a + (b - a) * k;
export function createNature({ pipe, P, hemi, sfx, calm, body }) {
  let water = 0, tired = 0, mist = .05, beam = 1, shine = 0, bolt = 0, next = 9, flash = 0;
  return {
    get wet() { return water; }, get tired() { return tired; }, soak(k) { water = k; },
    tick(dt, t, w) {
      const k = Math.min(1, dt * .8), [m, b, g] = PLACE[w.hall ? 'hall' : w.zone] || PLACE.home, pouring = w.state === 'rain' && !w.inside && !w.hall, hour = w.hour, dawn = w.zone === 'home' && hour != null ? Math.max(0, 1 - Math.abs(hour - 6.2) / 2.2) : 0;
      water = pouring ? Math.min(1, water + dt / 14) : Math.max(0, water - dt / 55); const here = w.zone === 'home' || w.zone === 'survival';
      mist = ease(mist, w.inside ? 0 : Math.min(1, m + dawn * .4 + (pouring ? .3 : 0) + (w.state === 'snow' ? .06 : 0)), k); beam = ease(beam, b * (pouring ? .35 : 1) * (.35 + .65 * w.day), k); shine = ease(shine, g, k * 2);
      wet.value = here && !w.inside && !w.hall ? water * (1 - Math.min(1, snowfall.value * 1.6)) : 0; rain.value = ease(rain.value, pouring ? 1 : 0, k); gloss.value = shine; indoors.value = w.inside || w.hall ? 1 : 0; caustic.value = ease(caustic.value, w.inside || w.hall ? 0 : w.under ? 1.1 : w.zone === 'reef' ? .62 : 0, k * 1.5);
      pipe.air({ mist, beam, under: !!w.under, sea: here && !w.inside && !w.hall, day: w.inside || w.hall ? 0 : w.day }); pipe.quiet(calm()); pipe.splash(pouring && !w.cine ? rain.value : 0);
      /* sprinting and fighting tire Aiko: she breathes harder and her skin shines until she has rested */
      const work = (P.quick || 1) > 1.2 && w.pace > .5 ? .055 : P.swing > 0 || P.dodge > .4 ? .12 : w.pace > .5 ? .004 : -.05; tired = Math.max(0, Math.min(1, tired + work * dt * (w.under ? 0 : 1))); sweat.value = 1; const u = body(); if (u) u.value = Math.max(0, tired - .3) / .7;
      /* thunder now and then: a double flash, then the sound a moment later */
      if (pouring) { next -= dt; if (next <= 0) { next = 9 + Math.random() * 16; if (!calm()) flash = .5; bolt = .5 + Math.random() * 1.6; } } if (bolt > 0 && (bolt -= dt) <= 0) sfx('thunder');
      if (flash > 0) { flash -= dt; const f = flash > .38 ? (flash - .38) * 8 : flash > .3 ? 0 : flash * 3; if (hemi) hemi.intensity *= 1 + f * 1.6; }
    }
  };
}

/* marks that magic leaves on the ground: scorched earth, frost, cracks, moss. They fade after a while */
export function createMarks(scene) {
  const N = 36, g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(2, 2, 6, 6); g.index = q.index; g.setAttribute('position', q.attributes.position); const at = new Float32Array(N * 4), how = new Float32Array(N * 4); g.setAttribute('at', new THREE.InstancedBufferAttribute(at, 4)); g.setAttribute('how', new THREE.InstancedBufferAttribute(how, 4)); g.instanceCount = N; let n = 0, live = 0;
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, uniforms: {},
    vertexShader: hillCode() + 'attribute vec4 at, how; varying vec2 v; varying vec4 h; void main(){ v = position.xy; h = how; float s = sin(how.w), c = cos(how.w); vec2 p = mat2(c, s, -s, c) * position.xy * at.w; gl_Position = projectionMatrix * viewMatrix * vec4(at.x + p.x, at.y + mkHill(at.xz + p), at.z + p.y, 1.); if (how.y <= 0.) gl_Position = vec4(0., 0., 9., 1.); }',
    fragmentShader: `varying vec2 v; varying vec4 h; float H(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float Q(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(H(i), H(i + vec2(1., 0.)), f.x), mix(H(i + vec2(0., 1.)), H(i + 1.), f.x), f.y); }
      void main(){ float d = length(v), n = Q(v * 4. + h.z) * .6 + Q(v * 11. + h.z) * .4, a = smoothstep(1., .35, d + (n - .5) * .7), life = clamp(h.y, 0., 1.); vec3 c; float k = h.x;
        if (k < .5) { c = mix(vec3(.02, .015, .012), vec3(1.6, .35, .05), smoothstep(.62, .74, n) * smoothstep(8., 12., h.y)); a *= .82; } else if (k < 1.5) { c = mix(vec3(.6, .82, 1.), vec3(.95, 1., 1.), n); a *= .55 + .4 * smoothstep(.5, .7, Q(v * 7. + h.z)); } else if (k < 2.5) { float r = abs(fract(atan(v.y, v.x) * 1.43 + n * 1.4) - .5); c = vec3(.05, .03, .07); a *= smoothstep(.16, .03, r) * .85; } else if (k < 3.5) { c = vec3(.05, .08, .1); a *= .42; } else if (k < 4.5) { c = vec3(.45, .6, .3); a *= .3 * smoothstep(.45, .7, n); } else { vec2 q = v * 3.2 + (n - .5); float w = min(abs(fract(q.x) - .5), abs(fract(q.y + q.x * .4) - .5)); c = vec3(.08, .06, .05); a *= smoothstep(.07, .015, w) * .8; }
        gl_FragColor = vec4(c, a * life);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 1; mesh.visible = false; scene.add(mesh);
  return {
    add(x, y, z, r, kind) { const i = n++ % N; at.set([x, y + .03 + (i % 9) * .0012, z, r], i * 4); how.set([kind, 13, Math.random() * 50, Math.random() * 6.28], i * 4); g.attributes.at.needsUpdate = g.attributes.how.needsUpdate = true; mesh.visible = true; live = 14; },
    tick(dt) { if (live <= 0) { mesh.visible = false; return; } live -= dt; for (let i = 0; i < N; i++) if (how[i * 4 + 1] > 0) how[i * 4 + 1] -= dt; g.attributes.how.needsUpdate = true; }
  };
}
