/* The film camera. It cuts on the words: whoever speaks gets a close shot, the narrator gets the wide ones, and a long line gets a second angle.
   A shot is an anchor (a face, both faces, the middle of the pair, their hands), a distance, an angle and a height, each moving slowly from one value to another. */
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), ease = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }, mix = (a, b, k) => a + (b - a) * k, pair = (v) => (Array.isArray(v) ? v : [v, v]);
/* at: anchor · r: distance · a: angle from the open side, + towards Aiko's end · h: camera height above the anchor · up: how far above the anchor it looks · lens · s: seconds the move takes */
const SHOTS = {
  open: { at: 'mid', r: [4.1, 3.5], a: [.5, .22], h: [.75, .4], lens: 42, s: 5 }, wide: { at: 'mid', r: [3.5, 3.15], a: [-.34, -.12], h: [.42, .25], lens: 40, s: 5.5 }, push: { at: 'faces', r: [2.7, 2], a: [.2, .02], h: [.05, 0], lens: 38, s: 5, up: -.12 },
  two: { at: 'faces', r: [1.95, 1.7], a: [.2, -.12], h: [.03, .02], lens: 34, s: 5.5, up: -.07 }, near: { at: 'faces', r: [1.45, 1.2], a: [-.2, .16], h: [.02, .04], lens: 32, s: 5, up: -.03 },
  hero: { at: 'hero', face: 1, r: [1.3, 1.1], h: [.03, .05], lens: 30, s: 5 }, partner: { at: 'partner', face: 1, r: [1.3, 1.1], h: [.03, .05], lens: 30, s: 5 },
  table: { at: 'hands', r: [2.5, 2.15], a: [.34, -.08], h: [.62, .5], up: .2, lens: 42, s: 5.5 }, work: { at: 'hands', r: [1.4, 1.2], a: [-.2, .1], h: [.6, .5], up: .07, lens: 40, s: 5 },
  hands: { at: 'hands', r: [1.15, .92], a: [.34, .08], h: [.3, .2], lens: 34, s: 4 }, low: { at: 'mid', r: [2.9, 2.5], a: [.75, .4], h: [-.55, -.4], up: .3, lens: 44, s: 5 }, crane: { at: 'mid', r: [3.4, 3], a: [-.6, -.25], h: [2.1, 1.1], lens: 42, s: 6 },
  orbit: { at: 'faces', r: [2.15, 1.95], a: [-.95, .95], h: [.06, .06], up: -.12, lens: 36, s: 9 }, pull: { at: 'faces', r: [1.9, 4], a: [0, .3], h: [.05, 1.2], up: -.2, lens: 40, s: 7 }, behind: { at: 'faces', r: [2.6, 2.3], a: [3.5, 3.3], h: [.2, .12], up: .05, lens: 42, s: 5.5, back: 1 },
  sky: { at: 'mid', r: [3.75, 3.65], a: [.1, -.1], h: [.42, .36], up: [.3, .95], lens: 58, s: 6 }, full: { at: 'mid', r: [3.6, 3.3], a: [.4, .1], h: [.12, .05], up: .05, lens: 40, s: 5 }, phone: { at: 'faces', r: [1.02, .98], a: [.24, .2], h: [.12, .1], up: -.02, lens: 40, s: 5 }
};
/* what the narrator's lines are filmed with, scene by scene, and what a long moment settles on */
const PLAN = {
  onLap: ['full', 'two', 'near'], lapSit: ['full', 'two', 'near'], closeDance: ['full', 'orbit', 'two'], partnerSpin: ['full', 'full', 'orbit'], playDance: ['full', 'low', 'full'], clubSequence: ['full', 'low', 'orbit'],
  hug: ['push', 'orbit', 'near'], longhug: ['full', 'orbit', 'two'], sidehug: ['push', 'near'], cheek: ['push', 'near'], forehead: ['push', 'near'], temple: ['push', 'near'], hand: ['full', 'hands', 'two'], nose: ['two', 'near'], neck: ['push', 'near'], blanket: ['full', 'near', 'two'], deepkiss: ['push', 'near', 'orbit'], whisper: ['two', 'near'], hands: ['full', 'hands', 'two'], sit: ['full', 'two'], cuddle: ['full', 'two', 'near'], dance: ['full', 'orbit', 'two'],
  waist: ['full', 'orbit', 'two'], groove: ['full', 'low', 'orbit'], stroll: ['open', 'hands', 'two', 'crane'], waltz: ['open', 'orbit', 'two', 'crane'], dinner: ['open', 'hands', 'two', 'crane'], serenade: ['open', 'low', 'two', 'crane'], stargaze: ['sky', 'two', 'sky'], backhug: ['open', 'hands', 'near', 'orbit'], shoulderlean: ['open', 'hands', 'near', 'crane'],
  tea: ['open', 'two', 'wide'], cook: ['open', 'two', 'wide'], coffee: ['open', 'two', 'near'], couch: ['open', 'near', 'crane'], bedtalk: ['open', 'two', 'near'], wave: ['full', 'two'], highfive: ['full', 'two'], shake: ['full', 'hands', 'two'], selfie: ['phone', 'phone'], joke: ['two', 'full'], snack: ['two', 'full'], toast: ['full', 'hands', 'two'], game: ['full', 'hands', 'two'], view: ['full', 'behind', 'two'], read: ['two', 'work', 'near'], craft: ['table', 'work', 'two'], teach: ['full', 'low', 'full'],
  peck: ['two', 'near', 'orbit'], kiss: ['push', 'near', 'orbit', 'pull'], longkiss: ['push', 'near', 'orbit', 'pull']
};
/* something happens here that must be seen whole: the first shot is kept this long before anybody gets a close-up */
const HOLD = { onLap: 3.2, partnerSpin: 6.2, playDance: 9, closeDance: 3.4, clubSequence: 4, lapSit: 2.6, highfive: 3.6, shake: 3.4, toast: 3.6, game: 4.2, wave: 2.6, craft: 3.4, cook: 3.4, snack: 3, teach: 4, groove: 3, waltz: 3.5, waist: 3, longhug: 5, hug: 2.4, read: 2.6, tea: 2.6, coffee: 2.6 };
/* whole bodies are the point here, so a speaker is filmed together with the other one, not alone */
const BODY = { onLap: 'two', partnerSpin: 'full', playDance: 'full', closeDance: 'two', clubSequence: 'two', lapSit: 'two', groove: 'two', teach: 'full', waltz: 'two', waist: 'two', view: 'two', longhug: 'two', craft: 'table', read: 'two', hands: 'two', sit: 'two', bedtalk: 'two', cook: 'two', stroll: 'two' };
/* the camera has to stay in front of a wall, or at the table's own height, in some rooms */
export function createDirector() {
  let shot = null, name = '', since = 0, next = 0, plan = PLAN.hug, said = false, held = 0, now = '', flip = 1, wide = 1, walls = false; const spot = V(), smooth = V(), look = V(), dir = V(), focus = V();
  const cut = (n) => { if (walls && SHOTS[n].back) n = 'two'; if (n === name && since < 2) return; name = n; shot = SHOTS[n]; since = 0; smooth.set(1e9, 0, 0); };
  return {
    /* o.big: how much wider the first shots have to be for a set; o.walls: nothing may be filmed from behind */
    begin(kind, o = {}) { now = kind; held = 0; plan = o.plan || PLAN[kind] || ['full', 'two', 'near']; next = 0; said = false; name = ''; flip = o.k || 1; wide = o.big || 1; walls = !!o.walls; since = 9; cut(plan[next++]); },
    /* a new pose inside the same scene keeps rolling with its own plan */
    turn(kind) { now = kind; held = 0; plan = PLAN[kind] || plan; next = 0; cut(plan[next++]); },
    /* a line begins: who is 'hero', 'partner' or null for the narrator */
    line(who) { if (!shot) return; if (!said) { said = true; if (who === null) return; } if (since < 1.1 || held < (HOLD[now] || 1.1)) return; if (who && BODY[now]) return cut(name === BODY[now] ? plan[next++ % plan.length] : (next++, BODY[now])); if (who && !(PLAN.selfie === plan)) cut(who); else cut(plan[next++ % plan.length]); },
    get focus() { return focus; }, get name() { return name; },
    /* sc: { mid, side, along, k }, pts: { hero, partner, faces, mid, hands } in world space, turns: which way each face points */
    frame(cam, sc, pts, turns, dt) {
      since += dt; held += dt; if (since > (shot.s || 5) + 1.4) { const settle = shot.face ? (next % 2 ? 'two' : plan[next % plan.length]) : plan[next % plan.length]; next++; cut(settle === name ? 'two' : settle); }
      const u = ease(since / (shot.s || 5) * .94 + .03), at = pts[shot.at] || pts.faces; spot.copy(at);
      if (smooth.x > 1e8) smooth.copy(spot); else smooth.lerp(spot, 1 - Math.exp(-dt * 5));
      const tall = cam.aspect < 1 ? Math.min(1.5, 1 / Math.sqrt(cam.aspect)) : 1, apart = pts.hero.distanceTo(pts.partner), big = shot.at === 'mid' ? wide : shot.face ? 1 : 1 + Math.max(0, apart - .75) * .62, r = mix(...pair(shot.r), u) * tall * big, h = mix(...pair(shot.h), u), s = sc.side, al = sc.along;
      if (shot.face) { /* in front of the face that speaks, leaning to the open side, a little further round as it moves in */
        const f = turns[shot.at]; dir.set(f.x * .78 + s.x * mix(.8, .62, u), 0, f.z * .78 + s.z * mix(.8, .62, u)); if (dir.lengthSq() < .05) dir.copy(s); dir.normalize();
      } else { const a = mix(...pair(shot.a), u) * flip; dir.set(s.x * Math.cos(a) + al.x * Math.sin(a), 0, s.z * Math.cos(a) + al.z * Math.sin(a)); }
      cam.position.set(smooth.x + dir.x * r + Math.sin(since * 1.27) * .005, Math.max(.3, smooth.y + h + Math.sin(since * 1.71) * .005), smooth.z + dir.z * r);
      look.set(smooth.x, smooth.y + mix(...pair(shot.up || 0), u) - (shot.face ? .035 : 0), smooth.z); cam.lookAt(look); focus.copy(smooth); return shot.lens;
    }
  };
}
