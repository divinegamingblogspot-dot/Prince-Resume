/* What Aiko's body does by itself: she is knocked by blows and finds her balance again, breathes harder when tired, puts both hands on what
   she carries, leans into what she pushes, and holds on in a strong wind. It runs after the walking code and before drawing. */
import * as THREE from 'three';
import { opts } from '../opts.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/* two-bone reach: turns the upper and lower arm so that the hand ends at a place in the world; the elbow points down and outward */
export function reach(rig, s, target, w = 1) {
  const n = s > 0 ? '_r' : '_l', b = rig.bone, A = b['upperarm' + n], B = b['lowerarm' + n], H = b['hand' + n]; if (!A || !B || !H || w <= .01) return; for (const o of [A, B, H]) o.updateWorldMatrix(true, false);
  const a = A.getWorldPosition(new THREE.Vector3()), e = B.getWorldPosition(new THREE.Vector3()), h = H.getWorldPosition(new THREE.Vector3()), L1 = a.distanceTo(e), L2 = e.distanceTo(h), d = target.clone().sub(a), l = clamp(d.length(), .12, (L1 + L2) * .995); d.normalize();
  const side = rig.side.clone().multiplyScalar(s * rig.face()), pole = new THREE.Vector3(0, -1, 0).addScaledVector(side, .55).addScaledVector(rig.f, -.25); pole.addScaledVector(d, -pole.dot(d)).normalize(); const c = clamp((L1 * L1 + l * l - L2 * L2) / (2 * L1 * l), -1, 1), up = d.clone().multiplyScalar(c).addScaledVector(pole, Math.sqrt(1 - c * c)), low = d.clone().multiplyScalar(l).addScaledVector(up, -L1).normalize();
  const split = (v) => [v.dot(rig.f), v.dot(side), v.y]; rig.point('upperarm' + n, 'lowerarm' + n, split(up), s, w); rig.model.updateMatrixWorld(true); rig.point('lowerarm' + n, 'hand' + n, split(low), s, w);
}
export function createReact({ hero, physics, nature }) {
  let fx = 0, fz = 0, vx = 0, vz = 0, t = 0, carry = 0, push = 0; const L = new THREE.Vector3(), R = new THREE.Vector3(), q = new THREE.Vector3();
  return {
    /* a blow from (x, z): the upper body is thrown the other way and swings back */
    hit(x, z, power = 1) { const a = hero.rotation.y, dx = hero.position.x - x, dz = hero.position.z - z, l = Math.hypot(dx, dz) || 1, f = (dx * Math.sin(a) + dz * Math.cos(a)) / l, s = (dx * Math.cos(a) - dz * Math.sin(a)) / l, k = clamp(power, .3, 1.6) * 5.2; vx += f * k; vz += s * k; },
    pose(rig, dt, o) {
      if (!rig || !opts().body) return; t += dt; const h = Math.min(dt, .033);
      for (let i = 0; i < 2; i++) { const u = h / 2; vx += (-fx * 95 - vx * 8.5) * u; vz += (-fz * 95 - vz * 8.5) * u; fx += vx * u; fz += vz * u; } fx = clamp(fx, -.5, .5); fz = clamp(fz, -.45, .45); const side = rig.face();
      if (Math.abs(fx) + Math.abs(fz) > .004) { rig.turn('spine_01', 'side', fx * .5); rig.turn('spine_02', 'side', fx * .6); rig.turn('neck_01', 'side', -fx * .5 + clamp(vx * .02, -.2, .2)); rig.turn('spine_01', 'forward', -fz * .5 * side); rig.turn('spine_02', 'forward', -fz * .4 * side); rig.shift(0, -Math.min(.05, Math.abs(fx) * .09 + Math.abs(fz) * .06), 0); }
      const tired = nature.tired; if (tired > .25 && !o.busy) { const k = (tired - .25) * 1.3, b = Math.sin(t * (3.2 + tired * 3.4)); rig.turn('spine_02', 'side', (b * .028 + .05 * (1 - o.pace)) * k); rig.turn('neck_01', 'side', -b * .016 * k); for (const n of ['clavicle_r', 'clavicle_l']) rig.turn(n, 'forward', b * .03 * k * (n === 'clavicle_r' ? 1 : -1)); }
      carry += ((physics && physics.holding() ? 1 : 0) - carry) * (1 - Math.exp(-dt * 12)); const pushing = physics ? physics.pushing() : 0; push += ((pushing > .4 && !carry ? 1 : 0) - push) * (1 - Math.exp(-dt * 8));
      if (carry > .02 && physics.grips(L, R)) { const kg = physics.holding().t.kg; rig.turn('spine_01', 'side', -.004 * kg * carry); rig.model.updateMatrixWorld(true); const right = q.copy(R).sub(hero.position).dot(rig.side) * side > 0; reach(rig, 1, right ? R : L, carry); reach(rig, -1, right ? L : R, carry); }
      else if (push > .02) { rig.turn('spine_01', 'side', .2 * push); rig.turn('neck_01', 'side', -.12 * push); rig.model.updateMatrixWorld(true); for (const s of [1, -1]) { L.copy(hero.position).addScaledVector(rig.f, .62).addScaledVector(rig.side, s * side * .17); L.y += .98 + Math.sin(t * 5 + s) * .01; reach(rig, s, L, push); } }
    }
  };
}
