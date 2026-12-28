/* A real mirror: the room is drawn a second time from behind the glass. Only the mirror Aiko stands in front of works at a time, and only when she is near. */
import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { stage } from '../stride.js';

let turn = -1; const at = new THREE.Vector3();
export function makeMirror(w, h) {
  const touch = matchMedia('(pointer:coarse)').matches, px = touch ? 420 : 900, m = new Reflector(new THREE.PlaneGeometry(w, h), { textureWidth: Math.round(px * w / Math.max(w, h)), textureHeight: Math.round(px * h / Math.max(w, h)), clipBias: .003, multisample: touch ? 0 : 4, color: '#8b9296' });
  const look = m.onBeforeRender; m.getRenderTarget().mirror = true; m.name = 'mirror'; let first = true;
  m.onBeforeRender = (r, s, c) => { const hero = stage.hero, id = Math.floor(performance.now() / 12); if (stage.lite && !first || turn === id) return; if (hero && m.getWorldPosition(at).distanceToSquared(hero.position) > 81 && !first) return; turn = id; first = false; look.call(m, r, s, c); };
  return m;
}
