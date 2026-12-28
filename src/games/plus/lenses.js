/* Other ways to look at the game: over the shoulder, through Aiko's eyes, and a slow film on rails when nobody has touched anything for a while. */
import * as THREE from 'three';
import { opts, setOpt, CHOICES } from '../opts.js';

export const VIEWS = { third: 'Behind Aiko', shoulder: 'Over the shoulder', first: 'Through her eyes' };
export function createLenses({ hero, P, cam, pipe, say, box, model, blocked, calm }) {
  let k = 0, eye = 0, idle = 0, film = 0, path = null, u = 0, hidden = false; const right = new THREE.Vector3(), aim = new THREE.Vector3(), at = new THREE.Vector3(), was = new THREE.Vector3(), look = new THREE.Vector3(), head = new THREE.Vector3();
  const show = (on) => { const m = model(); if (m && hidden === on) { m.visible = on; hidden = !on; } };
  /* rails: a closed curve round Aiko that keeps clear of walls */
  function rails() { const p = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + P.face; let r = 3.4 + Math.sin(i * 2.4) * 1.3; while (r > 1.7 && blocked(hero.position.x + Math.sin(a) * r, hero.position.z + Math.cos(a) * r)) r -= .5; p.push(new THREE.Vector3(hero.position.x + Math.sin(a) * r, hero.position.y + 1.25 + Math.sin(i * 1.7) * .62, hero.position.z + Math.cos(a) * r)); } return new THREE.CatmullRomCurve3(p, true, 'centripetal'); }
  return {
    get first() { return eye > .5; }, get film() { return film > .3; }, touched() { idle = 0; },
    next() { const l = CHOICES.camera, n = l[(l.indexOf(opts().camera) + 1) % l.length]; setOpt('camera', n); say('Camera: ' + VIEWS[n], 1.6); },
    /* o: yaw, pitch, far, free: the player is in control and nothing else is using the camera */
    frame(dt, t, o) {
      const want = o.free ? opts().camera : 'third', e = 1 - Math.exp(-dt * 9); k += ((want === 'shoulder' ? 1 : 0) - k) * e; eye += ((want === 'first' ? 1 : 0) - eye) * e; show(eye < .55);
      if (k > .01) { right.set(-Math.cos(o.yaw), 0, Math.sin(o.yaw)); const f = o.far * (1 - k * .52), c = Math.cos(o.pitch * (1 - k * .35)), s = Math.sin(o.pitch * (1 - k * .35)); let off = .62 * k; if (blocked(hero.position.x + right.x * .9, hero.position.z + right.z * .9)) off *= .2; aim.set(o.aim.x + right.x * off, o.aim.y + .18 * k, o.aim.z + right.z * off); cam.position.set(aim.x - Math.sin(o.yaw) * c * f, aim.y + s * f, aim.z - Math.cos(o.yaw) * c * f); look.copy(aim).addScaledVector(at.set(Math.sin(o.yaw), 0, Math.cos(o.yaw)), k * 1.6); cam.lookAt(look); }
      if (eye > .01) { const p = (.38 - o.pitch) * 1.7, bob = Math.min(1, o.pace) * (calm() ? 0 : 1); head.set(hero.position.x + Math.sin(o.yaw) * .1, hero.position.y + 1.6 + Math.sin(t * 11) * .016 * bob, hero.position.z + Math.cos(o.yaw) * .1); was.copy(cam.position).lerp(head, Math.min(1, eye * 1.02)); cam.position.copy(was); look.set(was.x + Math.sin(o.yaw) * Math.cos(p), was.y + Math.sin(p), was.z + Math.cos(o.yaw) * Math.cos(p)); cam.lookAt(look); if (eye > .9) P.face = o.pace > .1 ? P.face : o.yaw; }
      /* nobody there: the camera leaves on rails, with the lens on Aiko's face */
      idle = o.free && !o.pace && !o.fight && opts().rails && want === 'third' ? idle + dt : 0; const on = idle > 32; if (on && !path) { path = rails(); u = 0; } film += ((on ? 1 : 0) - film) * (1 - Math.exp(-dt * (on ? .9 : 6))); if (film < .004 && !on) { if (path) { path = null; pipe.focus(0, 0); } }
      if (path && film > .004) { u = (u + dt / 58) % 1; path.getPointAt(u, at); was.copy(cam.position).lerp(at, film); cam.position.copy(was); look.set(o.aim.x, o.aim.y + (hero.position.y + 1.38 - o.aim.y) * film, o.aim.z); cam.lookAt(look); pipe.focus(was.distanceTo(look), .011 * film); }
      box.classList.toggle('w3-film', film > .3);
    },
    reset() { k = eye = film = idle = 0; path = null; show(true); }
  };
}
