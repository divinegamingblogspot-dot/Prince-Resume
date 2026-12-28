/* Real glass: light is bent on its way through, a little differently for red, green and blue, takes on the colour of the glass, and the sky and the
   sun mirror on the outside. What stands behind is taken from the picture that is being drawn, once a frame and only while glass can be seen. */
import * as THREE from 'three';
import { add, bake, seeded } from './kit.js';
import { hillCode } from '../hill.js';
import { skyLow, skyHigh } from '../surface.js';
import { opts, onOpt } from '../opts.js';

const shared = { tGrab: { value: null }, gOn: { value: 0 }, gSun: { value: new THREE.Vector3(-.35, .6, .5).normalize() }, gSunC: { value: new THREE.Color('#fff') } }; let rt = null, done = -1, broken = false;
/* a copy of everything solid that has been drawn so far, with small versions of it for frosted glass */
function grab(renderer, scene) {
  const id = renderer.info.render.frame; if (id === done) return; done = id; const cur = renderer.getRenderTarget(); if (!cur || cur.mirror || broken || !opts().glass) { shared.gOn.value = 0; return; }
  const sun = scene.children.find((o) => o.isDirectionalLight && o.intensity > 0); if (sun) { shared.gSun.value.copy(sun.position).sub(sun.target.position).normalize(); shared.gSunC.value.copy(sun.color).multiplyScalar(Math.min(1.4, sun.intensity * .4)); }
  try {
    if (!rt || rt.width !== cur.width || rt.height !== cur.height) { if (rt) rt.dispose(); rt = new THREE.WebGLRenderTarget(cur.width, cur.height, { type: cur.texture.type, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); renderer.initRenderTarget(rt); }
    const gl = renderer.getContext(), from = renderer.properties.get(cur), to = renderer.properties.get(rt), src = from.__webglMultisampledFramebuffer || from.__webglFramebuffer; if (!src || !to.__webglFramebuffer) throw new Error('no buffer');
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, src); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, to.__webglFramebuffer); gl.blitFramebuffer(0, 0, cur.width, cur.height, 0, 0, cur.width, cur.height, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.bindFramebuffer(gl.FRAMEBUFFER, src);
    renderer.state.bindTexture(gl.TEXTURE_2D, renderer.properties.get(rt.texture).__webglTexture); gl.generateMipmap(gl.TEXTURE_2D); renderer.state.unbindTexture(); shared.tGrab.value = rt.texture; shared.gOn.value = 1;
  } catch (e) { broken = true; shared.gOn.value = 0; }
}
/* thick: metres of glass the light travels through; rough: 0 clear to 1 frosted; inner: light of its own; dense: how strongly it colours */
export function glass(color, { ior = 1.48, thick = .2, rough = 0, inner = 0, dense = 1 } = {}) {
  const m = new THREE.ShaderMaterial({ transparent: true, fog: false, uniforms: Object.assign({ color: { value: new THREE.Color(color) }, ior: { value: ior }, thick: { value: thick }, rough: { value: rough }, inner: { value: inner }, dense: { value: dense }, low: skyLow, high: skyHigh }, shared),
    vertexShader: hillCode() + 'varying vec3 vP, vN2; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vec3 n = normalMatrix * normal; vN2 = (vec4(n, 0.) * viewMatrix).xyz; w.y += mkHill(w.xz); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform sampler2D tGrab; uniform vec3 color, low, high, gSun, gSunC; uniform float ior, thick, rough, inner, dense, gOn; uniform mat4 projectionMatrix; varying vec3 vP, vN2;
    void main(){ vec3 V = normalize(cameraPosition - vP), N = normalize(vN2); if (dot(N, V) < 0.) N = -N; float nv = clamp(dot(N, V), 0., 1.), F = .04 + .96 * pow(1. - nv, 5.), way = thick * (.25 + nv * .9);
      vec3 soak = exp(-(1.02 - color) * dense * (.35 + 1.5 * way / max(thick, 1e-3) * .6 + (1. - nv) * .5)), c = vec3(0.); float a = 1.;
      if (gOn > .5) { for (int i = 0; i < 3; i++) { vec3 r = refract(-V, N, 1. / (ior + (float(i) - 1.) * .022 / (1. + thick * 2.5))); vec4 q = projectionMatrix * viewMatrix * vec4(vP + r * way, 1.); vec2 u = q.xy / q.w * .5 + .5; vec2 px = u * vec2(textureSize(tGrab, 0)); float lod = .5 * log2(max(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px))), 1.)); u = clamp(u, .002, .998); c[i] = textureLod(tGrab, u, max(rough * 5., min(lod, 5.)))[i]; } c *= soak; } else { c = color * mix(low, vec3(1.), .4) * .5; a = .34 + .6 * F; }
      vec3 R = reflect(-V, N), sky = mix(low, high, smoothstep(-.05, .6, R.y)) * smoothstep(-.35, .2, R.y); c = mix(c, sky * 1.15, F * (1. - rough * .5));
      /* the sun outside, and once more, softer, from the inside of the far wall */
      float s = max(dot(R, gSun), 0.), e = mix(420., 28., rough); vec3 back = refract(-V, N, 1. / ior); back = reflect(back, -N); float s2 = max(dot(back, gSun), 0.); c += gSunC * (pow(s, e) * mix(9., .8, rough) + pow(s2, 40.) * .55 * soak + pow(1. - nv, 2.5) * .12 * soak); c += color * inner * (.35 + .65 * nv);
      gl_FragColor = vec4(c, a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`.replace('uniform mat4 projectionMatrix; ', 'uniform mat4 mkProj; ').replace('projectionMatrix * viewMatrix', 'mkProj * viewMatrix') });
  m.uniforms.mkProj = { value: new THREE.Matrix4() }; m.onBeforeRender = (r, scene, cam) => { grab(r, scene); m.uniforms.mkProj.value.copy(cam.projectionMatrix); }; m.forceSinglePass = true; return m;
}
const round = (list, n = 40) => new THREE.LatheGeometry(list.map(([a, b]) => new THREE.Vector2(a, b)), n);
const S = {}; const shape = (k) => S[k] || (S[k] = { globe: () => new THREE.SphereGeometry(.5, 56, 40), bottle: () => round([[0, -.25], [.105, -.25], [.125, -.235], [.13, -.2], [.13, .02], [.12, .07], [.075, .125], [.042, .155], [.04, .225], [.05, .232], [.05, .25], [.032, .25], [.03, .16], [0, .1]]), liquid: () => round([[0, -.225], [.09, -.225], [.106, -.2], [.106, -.07], [0, -.07]], 28), cork: () => round([[0, .2], [.03, .2], [.034, .285], [0, .285]], 16), vase: () => round([[0, 0], [.1, 0], [.12, .02], [.16, .16], [.15, .28], [.085, .42], [.075, .5], [.12, .58], [.105, .58], [.062, .5], [.07, .42], [.13, .27], [0, .06]]), drop: () => round([[0, -.5], [.24, -.42], [.38, -.2], [.4, .02], [.28, .26], [.12, .44], [0, .6]], 44) }[k]());
export const GLASSES = ['#8fe3c4', '#ffb35c', '#8fc4ff', '#ff8fb0'];
/* a corked bottle with something coloured in it; the physics can break it */
export function bottle(g, i = 0) { const c = GLASSES[i % GLASSES.length], put = (geo, m) => { const o = new THREE.Mesh(shape(geo), m); g.add(o); return o; }; add(g, shape('liquid'), ['#2f9c7a', '#d9701f', '#3a6fd0', '#d0426e'][i % 4], 1); add(g, shape('cork'), '#b98a5a', 1); put('bottle', glass(c, { thick: .16, dense: .7 })).renderOrder = 2; }

/* the glassblower's corner: a table with vases and floats, and a big clear globe on a pillar in which the whole village stands on its head */
export function createGlassCorner({ scene, places, solids }) {
  const p = places.spot('home', seeded('glass corner'), 11, 30, 2); if (!p) return null; const g = new THREE.Group(), turn = Math.atan2(-p[0], -p[1]), W = '#8a5a34', D = '#5d3b22';
  add(g, 'box', W, [2.1, .07, .8], [0, .84, 0]); for (const x of [-.94, .94]) for (const z of [-.3, .3]) add(g, 'box', D, [.09, .82, .09], [x, .41, z]); add(g, 'box', D, [1.86, .07, .07], [0, .22, 0]); add(g, 'box', '#e9e2f4', [.62, .012, .84], [.1, .882, 0]);
  add(g, 'cyl', '#b9b2a6', [.72, .12, .72], [1.95, .06, .1]); add(g, 'cyl', '#cfc8bb', [.46, .8, .46], [1.95, .52, .1]); add(g, 'cyl', '#b9b2a6', [.62, .1, .62], [1.95, .97, .1]); add(g, 'tor', '#f2c14e', [.3, .3, .5], [1.95, 1.04, .1], [Math.PI / 2, 0, 0]); for (const x of [-.72, -.3]) add(g, 'tor', '#f2c14e', [.15, .15, .3], [x, .89, .05], [Math.PI / 2, 0, 0]); bake(g);
  const put = (geo, m, s, x, y, z) => { const o = new THREE.Mesh(shape(geo), m); if (typeof s === 'number') o.scale.setScalar(s); else o.scale.set(...s); o.position.set(x, y, z); o.renderOrder = 2; g.add(o); return o; };
  put('globe', glass('#f2fbff', { thick: 1.05, ior: 1.5, dense: .35 }), .82, 1.95, 1.47, .1); put('globe', glass('#ffb35c', { thick: .5, dense: 1 }), .3, -.72, 1.05, .05); put('globe', glass('#6fd6c4', { thick: .42, dense: 1.1 }), .25, -.3, 1.02, .05); put('vase', glass('#8fc4ff', { thick: .2, dense: .9 }), .95, .18, .888, -.02); put('vase', glass('#ff8fb0', { thick: .16, rough: .55, dense: 1 }), [.72, .7, .72], .58, .876, .14); put('drop', glass('#c9a2ff', { thick: .3, dense: 1.1 }), .3, .88, 1.03, -.1);
  g.position.set(p[0], 0, p[1]); g.rotation.y = turn; scene.add(g); const at = (x, z) => [p[0] + Math.cos(turn) * x + Math.sin(turn) * z, p[1] - Math.sin(turn) * x + Math.cos(turn) * z]; for (const [x, r, h] of [[-.6, .5, .9], [.1, .5, .9], [.7, .5, .9], [1.95, .42, 1.9]]) { const q = at(x, 0); solids.push({ x: q[0], z: q[1], r, h }); }
  return { at: p, g, front: at(0, 1.5), turn, globe: at(1.95, .1) };
}
export function dropGlass() { if (rt) rt.dispose(); rt = null; done = -1; broken = false; shared.tGrab.value = null; shared.gOn.value = 0; }
onOpt((k) => { if (k === 'glass' || k === '*') done = -1; });
