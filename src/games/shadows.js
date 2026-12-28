/* Cascaded sun shadows: up to three shadow pictures of the same sun. The nearest is small and razor sharp, the middle one covers the
   street, the widest covers the whole island and is drawn only now and then. Each point on screen uses the finest picture it lies in and
   blends into the next one at its edge. */
import * as THREE from 'three';

const C = THREE.ShaderChunk, begin = C.lights_fragment_begin, pars = C.shadowmap_pars_fragment;
const one = (i) => `getShadow(directionalShadowMap[${i}], directionalLightShadows[${i}].shadowMapSize, directionalLightShadows[${i}].shadowIntensity, directionalLightShadows[${i}].shadowBias, directionalLightShadows[${i}].shadowRadius, vDirectionalShadowCoord[${i}])`;
const edge = (i) => `max(abs(vDirectionalShadowCoord[${i}].x / vDirectionalShadowCoord[${i}].w - .5), abs(vDirectionalShadowCoord[${i}].y / vDirectionalShadowCoord[${i}].w - .5))`;
C.shadowmap_pars_fragment = pars + `
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
  float mkCascade() {
    float a = smoothstep(.4, .485, ${edge(0)}), s = 1.; if (a < 1.) s = ${one(0)}; if (a <= 0.) return s;
    #if NUM_DIR_LIGHT_SHADOWS > 2
      float b = smoothstep(.41, .49, ${edge(1)}), m = 1.; if (b < 1.) m = ${one(1)}; if (b > 0.) m = mix(m, ${one(2)}, b); return mix(s, m, a);
    #else
      return mix(s, ${one(1)}, a);
    #endif
  }
#endif`;
C.lights_fragment_begin = begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]+;/, (m) => `
    #if NUM_DIR_LIGHT_SHADOWS > 1
      #if UNROLLED_LOOP_INDEX == 0
        directLight.color *= receiveShadow ? mkCascade() : 1.;
      #endif
    #else
      ${m}
    #endif`);

/* half width in metres, picture size, how often it is drawn (every n frames), how far ahead of the player it is centred */
const PLAN = { one: [[22, 2048, 1, 0]], ultra: [[13, 2048, 1, 2.5], [76, 2048, 10, 20]], max: [[8.5, 2048, 1, 2], [27, 4096, 1, 9], [84, 2048, 10, 24]], extreme: [[8.5, 4096, 1, 2], [30, 4096, 1, 10], [90, 4096, 6, 24]] };
const OFF = new THREE.Vector3(18, 30, 12), DIR = OFF.clone().normalize(), R = new THREE.Vector3(0, 1, 0).cross(DIR).normalize(), U = DIR.clone().cross(R);
export function createCascades(scene, sun, limit) {
  const more = [0, 1].map(() => { const l = new THREE.DirectionalLight('#000000', 0); l.shadow.normalBias = .06; l.shadow.bias = -.0005; l.userData.cascade = true; return l; }), at = new THREE.Vector3(), ahead = new THREE.Vector3(); let plan = PLAN.one, n = 0, on = true;
  const all = () => [sun, ...more].slice(0, plan.length);
  function set(name, cast) {
    plan = PLAN[name] || PLAN.one; on = cast; n = 0; sun.castShadow = cast; more.forEach((l, i) => { const use = cast && i + 1 < plan.length; l.castShadow = use; if (use && !l.parent) scene.add(l, l.target); if (!use && l.parent) { scene.remove(l, l.target); } if (!use && l.shadow.map) { l.shadow.map.dispose(); l.shadow.map = null; } });
    all().forEach((l, i) => { const [w, px] = plan[i], s = l.shadow, size = Math.min(px, limit || px); Object.assign(s.camera, { left: -w, right: w, top: w, bottom: -w, near: 1, far: 60 + w * 1.6 }); s.camera.updateProjectionMatrix(); s.normalBias = i === 0 ? .02 + .012 * (w / 22) : w / size * 2.2; if (s.mapSize.x !== size) { s.mapSize.set(size, size); if (s.map) { s.map.dispose(); s.map = null; } } s.autoUpdate = plan[i][2] === 1; s.needsUpdate = true; });
  }
  /* each picture moves in whole dots of its own, so shadow edges never crawl */
  function follow(p, up, cam) {
    n++; if (cam) { cam.getWorldDirection(ahead).setY(0); if (ahead.lengthSq() > .001) ahead.normalize(); } all().forEach((l, i) => { const [w, , every, front] = plan[i], s = l.shadow; if (every > 1 && n % every !== 1 && s.map) return; if (every > 1) s.needsUpdate = true; const d = 2 * w / s.mapSize.x, back = plan.length > 1 ? w * .8 : 0;
      at.copy(p); if (cam && plan.length > 1) at.addScaledVector(ahead, front); at.y += Math.round(up * 2) / 2; const a = at.dot(R) / d, b = at.dot(U) / d; at.addScaledVector(R, (Math.round(a) - a) * d).addScaledVector(U, (Math.round(b) - b) * d); l.target.position.copy(at); l.position.copy(at).add(OFF).addScaledVector(DIR, back); l.target.updateMatrixWorld(); l.updateMatrixWorld(); });
  }
  return { set, follow, get count() { return on ? plan.length : 0; }, /* the picture that covers the street: sun beams in the mist are cut out with it */ get wide() { return on ? all()[Math.min(1, plan.length - 1)] : sun; }, dispose() { for (const l of more) if (l.shadow.map) l.shadow.map.dispose(); } };
}
