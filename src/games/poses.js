/* How two people stand, sit, dance and hold on to each other. Every pose moves: it leans in, holds, lets go and breathes.
   p: helpers from saga.js. f is forward and side is + towards the character's left; hold is a point in the world both can reach for.
   their(bone) is where a bone of the other person is. Returns true when the kind is known here. */
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); }, bump = (t, a, b, c, d) => ease((t - a) / (b - a)) * (1 - ease((t - c) / (d - c)));

/* which poses sink into a seat, need the bench, stand side by side, or are close enough for the camera to go in */
export const GAP = { onLap: .3, lapSit: .42, playDance: 1.05, closeDance: .4, clubSequence: .58, partnerSpin: .7, deepkiss: .34, neck: .33, blanket: .4, kiss: .36, longkiss: .36, peck: .4, nose: .37, temple: .34, hug: .46, longhug: .42, sidehug: .4, cheek: .4, forehead: .32, hand: .72, whisper: .34, dance: .52, waltz: .52, waist: .4, groove: 1.15, hands: .56, stroll: .56, sit: .52, cuddle: .4, backhug: .2, shoulderlean: .4, stargaze: .46, dinner: 1.5, tea: 1.5, serenade: 1.04,
  wave: 1.35, highfive: .98, shake: .98, selfie: .4, joke: 1.05, snack: .95, toast: .98, game: 1.1, view: .62, read: .44, craft: .62, teach: 1.5, cook: .86, coffee: .95, couch: .4, bedtalk: .46 };
export const BESIDE = { onLap: 1, lapSit: 1, blanket: 1, hands: 1, stroll: 1, sit: 1, cuddle: 1, shoulderlean: 1, stargaze: 1, backhug: 1, sidehug: 1, selfie: 1, view: 1, read: 1, craft: 1, teach: 1, cook: 1, couch: 1, bedtalk: 1 };
export const DROP = { onLap: -.4, lapSit: -.42, blanket: -.4, sit: -.4, cuddle: -.4, shoulderlean: -.4, dinner: -.4, tea: -.4, couch: -.42, bedtalk: -.38, stargaze: -.83 };
export const BENCH = { onLap: 1, lapSit: 1, blanket: 1, sit: 1, cuddle: 1, shoulderlean: 1 };
/* turned a little towards the camera while facing each other: [Aiko, the other] */
export const OPEN = { serenade: [.5, 1.15], clubSequence: [.4, .4], partnerSpin: [.3, .3], playDance: [.5, .5], dinner: [.16, .16], tea: [.16, .16], groove: [.55, .55], wave: [.3, .3], highfive: [.25, .25], shake: [.3, .3], joke: [.45, .45], snack: [.5, .5], toast: [.35, .35], game: [.25, .25], coffee: [.5, .5] };
export const KISSES = { deepkiss: 1, kiss: 1, longkiss: 1, peck: 1 };
/* nothing here needs romance, so everyone may do it: any player, any character */
export const FRIENDLY = { wave: 1, highfive: 1, shake: 1, selfie: 1, joke: 1, snack: 1, toast: 1, game: 1, view: 1, read: 1, craft: 1, teach: 1, groove: 1 };
export const MOOD = { onLap: 'tender', lapSit: 'tender', playDance: 'laugh', closeDance: 'tender', clubSequence: 'happy', partnerSpin: 'happy', highfive: 'happy', selfie: 'happy', joke: 'laugh', snack: 'happy', toast: 'happy', game: 'happy', groove: 'happy', wave: 'happy', shake: 'smile', view: 'smile', read: 'think', craft: 'focus', teach: 'focus', cook: 'happy', coffee: 'tender', tea: 'smile', couch: 'tender', bedtalk: 'tender', sidehug: 'happy', longhug: 'happy', nose: 'tender', temple: 'tender', waist: 'tender', waltz: 'tender', dance: 'tender', hands: 'tender', stroll: 'happy', cuddle: 'tender', backhug: 'tender', shoulderlean: 'tender', serenade: 'tender', dinner: 'happy', stargaze: 'smile' };
/* how far a light kiss has leaned in: up, a moment, and back to smile about it */
/* a long kiss comes in waves: they kiss, part for a breath with their foreheads together, and lean in again */
export const wave = (t) => (t < 13 ? t : 4 + (t - 13) % 9);
export const rest = (kind, t) => (kind === 'deepkiss' ? bump(wave(t), 9.4, 10.1, 12, 12.8) : 0);
export const lean = (kind, t) => (kind === 'peck' ? bump(t, .3, 1.5, 2.5, 3.5) : kind === 'nose' ? .55 + .45 * bump(t, .2, 1.3, 5.2, 6.4) : kind === 'deepkiss' ? ease((t - .1) / 1.5) * (1 - .78 * bump(wave(t), 9.2, 9.9, 12.1, 12.9)) : { cheek: 1, forehead: 1, temple: 1, neck: 1, hand: 1 }[kind] ? .3 + .7 * Math.max(bump(t, .2, 1.3, 2.9, 4.1), bump(t, 8.2, 9.2, 10.2, 11.2)) : 1);
/* sounds that belong to a moment in a pose: [seconds, sound] */
export const CUES = { clubSequence: [[.8, 'clap'], [2.6, 'clap'], [4.4, 'clap']], partnerSpin: [[1.3, 'chime'], [4.4, 'chime']], playDance: [[.55, 'clap'], [1.6, 'clap'], [5.3, 'clap'], [8.4, 'love']], highfive: [[.98, 'clap'], [3.02, 'clap']], toast: [[1.32, 'clink']], selfie: [[1.9, 'shutter']], game: [[.55, 'tick'], [1.05, 'tick'], [1.55, 'tick'], [2.05, 'pop']], longhug: [[1.2, 'love']], peck: [[1.55, 'chime']], teach: [[.6, 'attack'], [1.7, 'attack'], [2.8, 'attack'], [3.9, 'attack'], [5, 'attack']] };

/* short gestures start again while a long line is still being read */
const LOOP = { playDance: 9.6, closeDance: 7.2, clubSequence: 8.4, partnerSpin: 6.2, highfive: 7.4, shake: 6.6, toast: 8.4, wave: 6.4, view: 9 };
export function posePair(p, kind, role, t) {
  const { dirOf, arm, sideOf, head, spine, sit, near, reach, hold, their, own } = p, hero = role === 'hero', L = 'l', R = 'r', both = (fn) => { for (const s of [L, R]) fn(s, sideOf(s)); };
  const slow = Math.sin(t * .9 + (hero ? 0 : 1.3)), breathe = Math.sin(t * 1.6 + (hero ? 0 : .8)) * .01, by = (fw, side, up) => hold.clone().add(dirOf(fw, side, up)), at = (v, fw, side, up) => v.clone().add(dirOf(fw, side, up)), rest = (s, x) => arm(s, dirOf(.06, x * .24, -.97), dirOf(.22, x * .02, -.97));
  if (LOOP[kind]) t %= LOOP[kind];
  switch (kind) {
    case 'onLap': {
      /* she sits across their knees like on a chair with arms: one arm around the shoulders, the other hand held. Scenes.js puts her there */
      if (hero) {
        p.sit(.97, .06, .3, -.95, .03); spine(-.06 + breathe, near * .16);
        both((s, x) => { if (x === near) reach(s, at(their('neck_01'), -.02, x * .16, -.05), dirOf(-.5, x * .3, .5)); else reach(s, by(0, 0, .03), dirOf(-.1, x * .8, -.5)); });
        head(.1, near * (.2 + slow * .04));
      } else {
        p.sit(1, -.04, .04, -1, .06); spine(-.12 + breathe, 0);
        const back = at(their('spine_03'), -.02, 0, -.05), front = hold.clone(), behind = Math.sign(back.clone().sub(own('pelvis')).dot(dirOf(0, 1, 0)) - front.clone().sub(own('pelvis')).dot(dirOf(0, 1, 0))) || 1;
        both((s, x) => (x === behind ? reach(s, at(back, .02, x * .12, 0), dirOf(-.2, x, -.4)) : reach(s, front, dirOf(-.2, x * .9, -.5))));
        head(.02, -behind * .13 + slow * .03);
      }
      return true;
    }
    case 'lapSit': {
      /* Close seated embrace with bent knees and relaxed, non-explicit posture. */
      sit(.72, .42, .46, -.78); spine(-.12 + breathe, near * .12);
      both((s, x) => { if (hero) reach(s, by(-.12, x * .16, .02), dirOf(-.3, x * .5, -.7)); else arm(s, dirOf(.12, x * .42, -.72), dirOf(.2, -x * .5, -.65)); });
      head(hero ? .22 : .12, near * (hero ? .28 : .18)); return true;
    }
    case 'playDance': {
      /* the silliest dance on the island, an arm's length apart: pointing, a shoulder shuffle, and reeling in a fish that is not there */
      const b = t * Math.PI * 1.7 + (hero ? 0 : .5), hit = Math.abs(Math.sin(b)), sway = Math.sin(b / 2), u = t / 9.6 * 3, w = [0, 1, 2].map((i) => Math.max(0, 1 - Math.min(Math.abs(u - i - .5), 3 - Math.abs(u - i - .5)) * 1.3)), sum = w[0] + w[1] + w[2] || 1;
      p.sit(.08 + hit * .18, -.98, -.1 - hit * .18, -.97, .16); spine(.03 + hit * .05, sway * .14 * (w[1] + .5));
      both((s, x) => {
        const lead = s === R, up = Math.sin(b / 2) * .5 + .5, reel = b + (x > 0 ? 0 : Math.PI);
        const hi = (lead ? dirOf(.3, x * .55, .8).lerp(dirOf(.5, -x * .3, -.6), 1 - up) : dirOf(-.12, x * .72, -.68)).multiplyScalar(w[0]).add(dirOf(.3, x * (.5 + sway * x * .16), -.7).multiplyScalar(w[1])).add(dirOf(.55, x * .28, -.5).multiplyScalar(w[2])).multiplyScalar(1 / sum);
        const lo = (lead ? dirOf(.25, x * .4, .9).lerp(dirOf(.6, -x * .5, -.6), 1 - up) : dirOf(.4, -x * .85, .05)).multiplyScalar(w[0]).add(dirOf(.75, -x * .3, .4).multiplyScalar(w[1])).add(dirOf(.7, -x * .35 + Math.cos(reel) * .25, .3 + Math.sin(reel) * .4).multiplyScalar(w[2])).multiplyScalar(1 / sum);
        arm(s, hi, lo);
      });
      head(.02 + hit * .05, sway * .12); return true;
    }
    case 'closeDance': {
      const sway = Math.sin(t * 2.4), counter = Math.cos(t * 2.4);
      spine(.04 + breathe, sway * .11);
      both((s, x) => { if ((hero && x === near) || (!hero && x !== near)) reach(s, by(.02, x * .1, -.12 + counter * .025), dirOf(.1, x, -.3)); else arm(s, dirOf(.46, x * .62, -.24), dirOf(.56, -x * .2, .12)); });
      head(.1, -sway * .08); return true;
    }
    /* ---------- evenings ---------- */
    case 'backhug':
      /* the partner's arms close around her waist from behind, and her hands rest on top of theirs */
      if (hero) { spine(-.05 + breathe, slow * .02); both((s, x) => reach(s, by(-.05, x * .1, x > 0 ? .1 : .07), dirOf(-.45, x * .3, -.8))); head(-.02, (-.24 + slow * .05) * p.lean); }
      else { spine(.12 + breathe, 0); both((s, x) => reach(s, by(.02, x * .13, x > 0 ? .02 : -.02), dirOf(.1, x, -.25))); head(.22, (.04 - slow * .05) * p.lean); } return true;
    case 'shoulderlean': case 'blanket': case 'couch': {
      const book = kind === 'couch'; p.sit(1, -.06, .06, -1); if (hero) spine(-.03, near * .2); else spine(-.05 + breathe, near * .04);
      both((s, x) => { if (book) reach(s, by(-.02, x === near ? -x * .06 : x * .15, hero ? .01 : -.01), dirOf(-.4, x * .5, -.8)); else if (x === near) reach(s, by(-.05, -x * .055, hero ? .05 : 0), dirOf(-.5, x * .35, -.8)); else arm(s, dirOf(.22, x * .16, -.95), dirOf(.8, -x * .34, -.42)); });
      const up = book && !hero ? bump(t % 9, 3, 4, 5.4, 6.4) : 0; if (hero) head(book ? .2 : .08, near * (.74 + slow * .015)); else head((book ? .3 : .05) - up * .25, near * (.3 + up * .3)); return true; }
    case 'stargaze': {
      /* on the blanket: knees drawn up, feet flat, faces turned to the sky */
      p.sit(.78, .5, .52, -.82); spine(hero ? -.16 : -.24, near * (hero ? .16 : .05)); const point = bump(t, 1.6, 2.8, 11, 12.2);
      both((s, x) => { if (hero) arm(s, dirOf(.62, x * .1, -.72), dirOf(.72, -x * .5, -.05)); else if (x === near) arm(s, dirOf(-.45, x * .5, -.75), dirOf(-.35, x * .3, -.9)); else arm(s, dirOf(.55, x * .2, -.75).lerp(dirOf(.55, x * .34, .72), point), dirOf(.7, -x * .4, -.05).lerp(dirOf(.42, x * .26 + slow * .04, .9), point)); });
      const look = hero ? bump(t % 10, 5, 6, 7.4, 8.4) : 0; head(-.34 + look * .3, near * (hero ? .34 + look * .2 : .12)); return true; }
    case 'dinner':
      p.sit(1, -.06, .1, -1); spine(.2 + breathe, 0);
      /* the hands on the side away from the camera meet across the table, the other rests beside the plate */
      both((s, x) => { if (x === -p.view) reach(s, by(-.1, x * .01, hero ? .035 : 0), dirOf(-.2, x * .6, -.8)); else arm(s, dirOf(.4, x * .34, -.84), dirOf(.86, -x * .42, .06)); }); head(.02 + slow * .02, p.view * (.12 + slow * .03)); return true;
    case 'tea': { /* cups lifted in turn */
      p.sit(1, -.06, .1, -1); const sip = bump((t + (hero ? 0 : 2.6)) % 5.2, .8, 1.6, 2.4, 3.2), face = own('head'); spine(.13 + breathe - sip * .06, 0);
      both((s, x) => { if (s === R) { const cup = at(own('spine_03'), .34, x * .06, -.12), mouth = at(face, .16, x * .05, -.03); reach(s, cup.lerp(mouth, sip), dirOf(-.1, x * .7, -.7)); } else arm(s, dirOf(.42, x * .3, -.84), dirOf(.9, -x * .3, .02)); }); head(.05 - sip * .16, p.view * .1 + slow * .04); return true; }
    case 'serenade':
      if (hero) { spine(.02 + breathe, slow * .035); both((s, x) => arm(s, dirOf(.34, x * .2, -.9), dirOf(.55, -x * .62, .5))); head(.05, .16 + slow * .06); }
      /* one hand on the neck of the lute, the other on the strings, wherever the instrument is */
      else { spine(.03, slow * .03); const on = (a, b, c) => p.root.localToWorld(p.V(a, b, c)), pluck = Math.sin(t * 10.8); reach(L, on(.315 + Math.sin(t * 1.3) * .02, 1.29, .2), dirOf(-.2, .8, -.7)); reach(R, on(-.16, 1.115 + pluck * .018, .335), dirOf(-.3, -.9, -.2)); head(.1, .1 + slow * .05); } return true;
    /* ---------- closer ---------- */
    case 'sidehug': {
      const squeeze = bump(t % 6, 1, 1.8, 2.6, 3.4); spine(.01 + breathe, near * (.05 + squeeze * .06));
      both((s, x) => { if (x !== near) return arm(s, dirOf(.1, x * .24, -.95), dirOf(.42, -x * .1, -.85)); if (hero) reach(s, at(their('spine_02'), -.14, near * .07, .02), dirOf(-.7, near * .2, -.5)); else reach(s, at(their('spine_03'), -.02, near * .19, .15), dirOf(-.5, near * .4, .1)); }); head(.03, near * (.3 + squeeze * .16)); return true; }
    case 'nose': { /* noses brush from side to side, and somebody always laughs first */
      const rub = Math.sin(t * 3.1) * .055 * bump(t, 1.2, 1.8, 4.8, 5.6); spine(.05 + breathe, slow * .015);
      both((s, x) => { if (hero) reach(s, at(their('spine_03'), -.1, x * .13, .06), dirOf(-.1, x * .7, -.7)); else reach(s, at(their('pelvis'), -.03, x * .16, .14), dirOf(-.2, x, -.3)); }); head(.27 * p.k2 + .04, (hero ? .06 : -.06) + rub * (hero ? 1 : -1)); return true; }
    case 'temple':
      if (hero) { spine(.02 + breathe, .04); both((s, x) => arm(s, dirOf(.42, x * .2, -.86), dirOf(.7, -x * .5, .28))); head(.06, .16 * p.k2); } /* the one who is kissed */
      else { spine(.07 * p.k2, 0); both((s, x) => (s === R ? reach(s, at(their('spine_03'), -.02, x * .19, .1), dirOf(-.1, x * .8, -.5)) : reach(s, at(their('spine_02'), .1, x * .1, 0), dirOf(-.2, x, -.4)))); head(.36 * p.k2, -.2 * p.k2); } return true;
    case 'waist': { /* close and slow: hands at the waist, arms around the neck, hips following the beat */
      const beat = Math.sin(t * 2.5), roll = Math.sin(t * 1.25); spine(-.02 + breathe, beat * .055 * (hero ? 1 : -1));
      both((s, x) => { if (hero) reach(s, at(their('neck_01'), -.09, x * .13, -.02), dirOf(.2, x * .9, -.5)); else reach(s, at(their('pelvis'), -.05, x * .165, .13), dirOf(-.25, x, -.3)); }); head(hero ? -.05 : .12, roll * .1 * (hero ? 1 : -1)); return true; }
    case 'bedtalk': {
      const turn = near * .34; p.sit(1, -.1, .04, -1); spine(-.02 + breathe, near * .05); both((s, x) => { if (x === near) reach(s, by(-.04, -x * .05, hero ? .045 : 0), dirOf(-.5, x * .35, -.8)); else arm(s, dirOf(.16, x * .2, -.95), dirOf(.62, -x * .3, -.66)); }); head(.08, turn + slow * .05); return true; }
    /* ---------- music ---------- */
    case 'clubSequence': {
      const beat=t*2.9, sway=Math.sin(beat), lift=Math.max(0,Math.sin(beat*2));
      spine(.08+breathe,sway*.16);
      both((s,x)=>{
        const target=by(.18+lift*.12,x*(.24+Math.abs(sway)*.18),.08+lift*.12);
        if((hero && x===near)||(!hero && x!==near)) reach(s,target,dirOf(-.1,x*.7,-.5));
        else arm(s,dirOf(.5+lift*.12,x*.55,-.18),dirOf(.62,-x*.45,.18));
      });
      head(.12+lift*.04,sway*.16*(hero?1:-1)); return true;
    }
    case 'partnerSpin': {
      /* one joined hand goes up, she turns once underneath it, and they meet again. scenes.js turns her and moves the joined hand */
      const u = t % 3.1, lift = bump(u, .35, .95, 2.05, 2.6), step = Math.abs(Math.sin(t * Math.PI * 1.3));
      p.sit(.04 + step * .06, -.99, -.06 - step * .06, -.98, .16); spine(-.02 + breathe, slow * .04);
      both((s, x) => {
        if (s === (hero ? R : L)) reach(s, by(0, 0, 0), dirOf(-.15, x * .8, -.4 + lift * .5));
        else if (hero) arm(s, dirOf(.05, x * (.32 + lift * .3), -.9), dirOf(.25, x * (.1 + lift * .3), -.85)); else arm(s, dirOf(.25, x * .42, -.8), dirOf(.75, -x * .25, -.1 + lift * .2));
      });
      head(.04 - (hero ? 0 : lift * .06), slow * .05); return true;
    }
    case 'groove': { /* two beats a second; three patterns that melt into each other, and the two of them are never quite the same */
      const b = t * Math.PI * 2 + (hero ? 0 : .35), hit = Math.abs(Math.sin(b)), sway = Math.sin(b / 2), u = (t * .25 + (hero ? 0 : .33)) % 1 * 3, w = [0, 1, 2].map((i) => Math.max(0, 1 - Math.min(Math.abs(u - i - .5), 3 - Math.abs(u - i - .5)) * 1.25)), sum = w[0] + w[1] + w[2] || 1;
      p.sit(.1 + hit * .22, -.98, -.1 - hit * .22, -.97, .16); spine(.03 + hit * .05, sway * .1);
      both((s, x) => { const a = Math.sin(b / 2 + (x > 0 ? 0 : Math.PI)), up = dirOf(.35, x * .72, .35 + a * .35).multiplyScalar(w[0]).add(dirOf(.3 + a * .25, x * .55, -.6).multiplyScalar(w[1])).add(dirOf(.6, x * (.4 + a * .2), .1 + a * .4).multiplyScalar(w[2])).multiplyScalar(1 / sum), low = dirOf(.15, -x * .25 + a * .3, .95).multiplyScalar(w[0]).add(dirOf(.75, -x * .35, .45 + a * .35).multiplyScalar(w[1])).add(dirOf(.55, x * .15, .7 - a * .4).multiplyScalar(w[2])).multiplyScalar(1 / sum); arm(s, up, low); }); head(.04 + hit * .07, sway * .16); return true; }
    /* ---------- between friends ---------- */
    case 'wave': { const w = bump(t, .1, .5, 3.2, 4), sw = Math.sin(t * 8.2 + (hero ? 0 : .7)) * .42; spine(-.02 + breathe, w * .04); both((s, x) => (s === R ? arm(s, dirOf(.06, x * .24, -.97).lerp(dirOf(.24, x * .82, .34), w), dirOf(.22, 0, -.97).lerp(dirOf(.16, x * .12 + sw, .95), w)) : rest(s, x))); head(-.02, .1 * w + slow * .04); return true; }
    case 'highfive': { /* wind up, clap, laugh, and once more down low */
      const up = bump(t, .1, .6, 1.15, 1.6), hit = bump(t, .78, .98, 1.08, 1.3), low = bump(t, 2.2, 2.7, 3.2, 3.7), slap = bump(t, 2.86, 3.02, 3.1, 3.3); spine(.03 + (hit + slap) * .08 - up * .03 * (1 - hit), 0);
      both((s, x) => { if (s !== R) return low > .02 || up > .02 ? arm(s, dirOf(-.1, x * .4, -.9), dirOf(.3, -x * .3, -.7)) : rest(s, x); const hi = by(-.2 + hit * .13, x * .03, .42 + hit * .03), lo = by(-.2 + slap * .14, x * .03, -.12), side = at(own('pelvis'), .12, x * .26, -.04); reach(s, side.lerp(hi, up).lerp(lo, low), dirOf(-.2, x * .8, -.6)); }); head(-.04 * up, slow * .05); return true; }
    case 'shake': { const pump = Math.sin(t * 8.5) * .045 * bump(t, .7, .9, 2.4, 3); spine(.06 + breathe, 0); both((s, x) => (s === R ? reach(s, by(-.075, x * .02, -.02 + pump).lerp(at(own('pelvis'), .14, x * .25, 0), 1 - ease(t / .6)), dirOf(-.2, x * .6, -.8)) : rest(s, x))); head(.04 + Math.max(0, pump), slow * .05); return true; }
    case 'selfie': { /* she holds the phone out, both lean in */
      const u = ease(t / .7); spine(.02, near * .1); both((s, x) => { if (x === near) return hero ? reach(s, at(their('spine_02'), -.12, near * .05, .04), dirOf(-.7, near * .2, -.5)) : reach(s, at(their('spine_03'), -.03, near * .17, .16), dirOf(-.5, near * .4, .1)); if (hero) reach(s, at(own('neck_01'), .44 * u + .08, x * .3, .1 * u - .12), dirOf(0, x * .7, -.7)); else reach(s, at(own('head'), .14, x * .15, -.03 + slow * .01), dirOf(.1, x * .8, -.6)); }); head(-.03, near * (.3 + Math.sin(t * 1.4) * .05)); return true; }
    case 'joke': { const laugh = ease((t - 2.1) / .5), ha = Math.sin(t * 11) * .035 * laugh * (.5 + .5 * Math.cos(t * .8)); if (hero) { spine(.04 + laugh * .13 + ha, laugh * .06); both((s, x) => (s === R ? reach(s, at(own('pelvis'), .14, x * .24, .02).lerp(at(own('head'), .13, x * .04, -.07), laugh), dirOf(.2, x * .7, -.7)) : arm(s, dirOf(.3, x * .2, -.9), dirOf(.5, -x * .8, -.1)))); head(.02 + laugh * .1 + ha, .1); }
      else { spine(.02 - laugh * .1 + ha, slow * .03); both((s, x) => { const g = Math.sin(t * 3.4 + x) * (1 - laugh); arm(s, dirOf(.32 + g * .12, x * .36, -.84), dirOf(.72, x * (.1 + g * .35), .32 + g * .3)); }); head(-laugh * .16 + ha, slow * .1); } return true; }
    case 'snack': { const bite = bump((t + (hero ? 0 : 1.3)) % 2.9, .5, 1, 1.5, 2.1); spine(.03 + breathe, 0); both((s, x) => (s === R ? reach(s, at(own('spine_03'), .3, x * .1, -.1).lerp(at(own('head'), .17, x * .04, -.06), bite), dirOf(-.1, x * .7, -.7)) : arm(s, dirOf(.22, x * .22, -.94), dirOf(.72, -x * .45, .02)))); head(.04 + bite * .05, slow * .08); return true; }
    case 'toast': case 'coffee': { /* clink, then drink */
      const clink = kind === 'toast' ? bump(t, .6, 1.25, 1.5, 2.1) : 0, sip = bump(kind === 'toast' ? t : (t + (hero ? 0 : 2)) % 5, kind === 'toast' ? 2.2 : 1, kind === 'toast' ? 2.8 : 1.7, kind === 'toast' ? 4 : 2.5, kind === 'toast' ? 4.7 : 3.3); spine(.03 - sip * .06 + breathe, 0);
      both((s, x) => (s === R ? reach(s, at(own('spine_03'), .28, x * .08, -.06).lerp(by(-.07, x * .015, .16), clink).lerp(at(own('head'), .16, x * .045, -.045), sip), dirOf(-.05, x * .8, -.6)) : kind === 'coffee' ? reach(s, at(own('spine_03'), .27, -x * .01, -.09), dirOf(-.1, x * .7, -.7)) : arm(s, dirOf(-.24, x * .82, -.66), dirOf(.34, -x * .86, -.4)))); head(.03 - sip * .18, slow * .06); return true; }
    case 'game': { /* rock, paper, scissors */
      const pump = Math.max(bump(t, .3, .5, .55, .75), bump(t, .8, 1, 1.05, 1.25), bump(t, 1.3, 1.5, 1.55, 1.75)), show = bump(t, 1.8, 2.05, 3.2, 3.8), won = ease((t - 3.3) / .5) * (p.win === (hero ? 1 : -1) ? 1 : 0), lost = ease((t - 3.3) / .5) * (p.win === (hero ? -1 : 1) ? 1 : 0); spine(.08 - won * .14 + lost * .12, 0);
      both((s, x) => { const mine = s === R ? by(-.2 + show * .06, x * .04, .02 + pump * .16) : by(-.24, x * .04, -.06), up = at(own('head'), .06, x * .3, .24 + Math.sin(t * 9) * .02), down = at(own('pelvis'), .1, x * .2, .02); reach(s, mine.lerp(up, won).lerp(down, lost), dirOf(-.2, x * .8, -.5)); }); head(.1 - won * .2 + lost * .16, slow * .05); return true; }
    case 'view': { const show = bump(t, .4, 1.1, 5.4, 6.2), w = Math.sin(t * .5) * .1; spine(-.02 + breathe, near * .02); both((s, x) => { if (!hero && x !== near) arm(s, dirOf(.06, x * .24, -.97).lerp(dirOf(.86, x * .42 + w, .3), show), dirOf(.22, 0, -.97).lerp(dirOf(.9, x * .34 + w, .34), show)); else if (hero && x !== near) reach(s, at(own('pelvis'), .12, x * .24, .03).lerp(at(own('head'), .15, x * .06, .07), bump(t, 1.4, 2.1, 5, 5.8)), dirOf(0, x, -.2)); else rest(s, x); }); head(-.04, -near * (hero ? .02 : .2) * show + slow * .04); return true; }
    case 'read': { const point = !hero ? bump(t % 6, 1.4, 2, 3.4, 4) : 0; spine(.07 + breathe, near * .06); both((s, x) => { const q = by(-.03, x === near ? -x * .02 : x * .15, 0); if (x === near && !hero) q.add(dirOf(.02, near * .06 * point + .02 * Math.sin(t * 3) * point, .08 * point)); reach(s, q, dirOf(-.3, x * .7, -.7)); }); const look = hero ? bump(t % 7, 3.6, 4.2, 5.4, 6) : 0; head(.32 - look * .26, near * (.12 + look * .3)); return true; }
    case 'craft': { const w = Math.sin(t * (hero ? 4.2 : 5.4)), c = Math.cos(t * (hero ? 4.2 : 5.4)); spine(.17 + breathe, near * .04); both((s, x) => reach(s, by(-.1 + (s === R ? w * .035 : 0), x * .1 + near * .05 + (s === R ? c * .04 : 0), .05 + (s === R ? Math.abs(w) * .05 : 0)), dirOf(-.4, x * .7, -.5))); const look = bump((t + (hero ? 0 : 3)) % 7, 3, 3.6, 4.8, 5.4); head(.34 - look * .28, near * (.06 + look * .34)); return true; }
    case 'cook': { const w = Math.sin(t * (hero ? 3 : 9)), c = Math.cos(t * 3); spine(.12 + breathe, near * .03); both((s, x) => { if (hero) reach(s, s === R ? by(-.04 + w * .05, near * -.42 + c * .05, .22) : by(-.1, near * -.42 + x * .13, .06), dirOf(-.3, x * .8, -.4)); else reach(s, s === R ? by(-.05, near * -.42 + x * .03, .08 + Math.abs(w) * .09) : by(-.05, near * -.42 + x * .1, .04), dirOf(-.3, x * .8, -.4)); }); const look = bump((t + (hero ? 0 : 2.6)) % 6, 2.6, 3.2, 4.6, 5.2); head(.3 - look * .25, near * (.04 + look * .42)); return true; }
    case 'pet': reach(R, hold, dirOf(-.2, sideOf(R) * .7, -.6)); arm(L, dirOf(.5, sideOf(L) * .2, -.8), dirOf(.75, -sideOf(L) * .25, -.55)); head(.3, 0); return true;
    /* the arms of a long, close kiss: hers around the neck and in the hair, theirs at the waist and between the shoulders */
    case 'clinch': { /* the arm nearest the camera stays low, so nothing hides the kiss */ const drift = Math.sin(t * .7) * .025; both((s, x) => { const front = x === p.view; if (hero) { if (front) reach(s, at(their('spine_02'), .08, x * .16, .06 + drift), dirOf(-.2, x * .8, -.6)); else reach(s, at(their('head'), -.13, x * .07, -.07 + drift), dirOf(.1, x * .8, -.6)); } else if (front) reach(s, at(their('pelvis'), .05, x * .14, .1 + drift), dirOf(-.25, x, -.3)); else reach(s, at(their('spine_03'), .12, x * .04, -.02 + drift), dirOf(-.1, x, -.35)); }); return true; }
    case 'neck': /* a light kiss just below the ear; she tips her head away a little to let it happen */
      if (hero) { spine(.02 + breathe, .05 * p.k2); both((s, x) => (s === R ? reach(s, at(their('neck_01'), -.08, x * .1, -.03), dirOf(.1, x * .9, -.5)) : reach(s, at(their('spine_03'), -.05, x * .2, .04), dirOf(-.1, x * .8, -.5)))); head(-.02, -.34 * p.k2); }
      else { spine(.12 * p.k2, 0); both((s, x) => reach(s, at(their('pelvis'), s === R ? .08 : -.02, x * .15, s === R ? .24 : .14), dirOf(-.25, x, -.3))); head(.46 * p.k2, -.16 * p.k2); } return true;
    case 'caress': if (hero) reach(R, at(their('head'), -.03, sideOf(R) * .13, -.1), dirOf(-.1, sideOf(R) * .9, -.6)); return true;
    default: return false;
  }
}
