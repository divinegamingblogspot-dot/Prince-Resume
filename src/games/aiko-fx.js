/* Life in a face and in hair: moods that change smoothly, eyes that meet yours, a mouth that follows the words, springy hair, blinking and breathing.
   Works on bones and face shapes only, so it needs no three.js import. restore() before the mixer runs, apply() after it. */
const MOODS = { calm: { Smile: .1 }, smile: { Smile: .5 }, happy: { Smile: .45, HappyEyes: .5 }, laugh: { Smile: .7, HappyEyes: .9 }, shy: { Shy: .7, Smile: .22, Blush: .8 }, think: { Think: .8 }, sad: { Sad: .8 }, angry: { Angry: .7 }, wow: { Wow: .55 }, tender: { Smile: .32, Shy: .3, Blush: .5 }, wink: { Wink: 1, Smile: .5 }, focus: { Angry: .28 }, kiss: { Kiss: .95, HappyEyes: .25, Blush: .3 }, flirt: { Smile: .42, Blush: .4, HappyEyes: .16 }, sultry: { Smile: .26, HappyEyes: .3, Blush: .35 } };
/* what the mouth does for each sound */
const SOUND = { a: { Talk: .95 }, e: { Talk: .5, Smile: .35 }, i: { Talk: .32, Smile: .5 }, o: { Talk: .5, Wow: .42 }, u: { Kiss: .55, Talk: .2 }, w: { Kiss: .6, Talk: .12 }, m: {}, b: {}, p: {}, f: { Talk: .14 }, v: { Talk: .16 }, l: { Talk: .36 }, r: { Talk: .26, Kiss: .2 }, s: { Talk: .14, Smile: .3 }, t: { Talk: .22 }, n: { Talk: .2 }, h: { Talk: .4 }, y: { Talk: .3, Smile: .4 }, ' ': { Talk: .05 } }, SHAPES = ['Talk', 'Smile', 'Wow', 'Kiss'];
/* tiny looks that cross a face for a third of a second and are gone */
const MICRO = [['Smile', .24], ['Think', .32], ['Wow', .1], ['Angry', .13], ['Sad', .12], ['Shy', .22], ['HappyEyes', .2]];
/* what a line sounds like: used for faces and for voices */
export const guess = (line) => (/\bha(ha)+|hehe|joke|funny|laugh/i.test(line) ? 'laugh' : /love|heart|♥|kiss|stay with|beautiful|hold (my|your) hand/i.test(line) ? 'tender' : /sorry|alone|lost|miss(ed)? |cry|goodbye|afraid/i.test(line) ? 'sad' : /never|stop|enough|fight|enemy|careful|danger/i.test(line) ? 'focus' : /\?/.test(line) ? 'think' : /!/.test(line) ? 'happy' : 'smile');
export function aikoMotion(model) {
  const bone = (n) => model.getObjectByName(n), hair = ['hair_01', 'hair_02', 'hair_03'].map(bone), eyes = ['eye_l', 'eye_r'].map(bone), head = bone('head'), chest = bone('spine_02');
  const blinks = [], faces = []; model.traverse((o) => { const d = o.morphTargetDictionary; if (!d || o.userData.outline) return; faces.push([o.morphTargetInfluences, d]); if ('Blink' in d) blinks.push([o.morphTargetInfluences, d.Blink]); });
  const saved = [], keep = (o, k) => { if (o) saved.push([o, k, o[k]]); }, morph = (name, v) => { if (v > .004) for (const [inf, d] of faces) if (name in d) { keep(inf, d[name]); inf[d[name]] = Math.min(1, Math.max(inf[d[name]], v)); } };
  const spring = hair.map(() => ({ x: 0, z: 0, vx: 0, vz: 0 })), now = {}, mouth = { Talk: 0, Smile: 0, Wow: 0, Kiss: 0 }; let text = '', at = 0, base = 'calm', mood = 'calm', feel = 0, target = null;
  let exert = 0, lung = 0, heart = 0, dark = 0, wide = 1, micro = null, nextMicro = 2 + Math.random() * 3; let t = Math.random() * 9, nextBlink = 2, blink = 0, twice = false, look = [0, 0], goal = [0, 0], nextLook = 1, last = null, speed = 0, turn = 0;
  return {
    speak(line) { text = line.toLowerCase().replace(/[^a-z ,.!?]/g, ''); at = 0; mood = guess(line); feel = Math.min(9, text.length / 14) + 1.8; },
    /* a mood for a while (seconds), or for good when no time is given */
    mood(name, secs) { if (!MOODS[name]) return; if (secs) { mood = name; feel = secs; } else base = name; },
    /* a place to look at, in world space, or null for looking around */
    watch(p) { target = p; },
    get talking() { return !!text; }, /* 0 bright day, 1 night */ set dark(v) { dark = v; }, /* 0 at rest, 1 out of breath */ set exert(v) { exert = v; }, get feeling() { return feel > 0 ? mood : base; },
    restore() { for (let i = saved.length - 1; i >= 0; i--) saved[i][0][saved[i][1]] = saved[i][2]; saved.length = 0; },
    apply(dt, root) {
      if (!dt) return; t += dt; const ease = (k) => 1 - Math.exp(-dt * k);
      if (last) { const v = Math.hypot(root.position.x - last.x, root.position.z - last.z) / dt, a = Math.atan2(Math.sin(root.rotation.y - last.r), Math.cos(root.rotation.y - last.r)) / dt; speed += (Math.min(9, v) - speed) * Math.min(1, dt * 6); turn += (Math.max(-8, Math.min(8, a)) - turn) * Math.min(1, dt * 8); }
      last = { x: root.position.x, z: root.position.z, r: root.rotation.y }; const wind = Math.sin(t * 1.7) * .035 + Math.sin(t * 3.1) * .015;
      spring.forEach((s, i) => {
        const h = hair[i]; if (!h) return; const k = i + 1, tx = speed * .028 * k + wind * k + Math.sin(t * 9 - i) * speed * .006, tz = turn * .024 * k + wind * .6;
        for (let n = 0; n < 2; n++) { const d = Math.min(dt, .05) / 2; s.vx += ((tx - s.x) * (70 - i * 14) - s.vx * 8) * d; s.vz += ((tz - s.z) * (70 - i * 14) - s.vz * 8) * d; s.x += s.vx * d; s.z += s.vz * d; } if (s.x < -.045 * k) { s.x = -.045 * k; if (s.vx < 0) s.vx *= -.2; }
        keep(h.rotation, 'x'); keep(h.rotation, 'z'); h.rotation.x += s.x; h.rotation.z += s.z;
      });
      if (chest) { keep(chest.scale, 'x'); keep(chest.scale, 'z'); /* breath, and under it the heart: both faster and stronger after running, fighting or a kiss */ lung += dt * (1.9 + exert * 3.4); heart = (heart + dt * (1.05 + exert * 1.15)) % 1; const beat = Math.exp(-heart * 14) + .6 * Math.exp(-Math.pow((heart - .24) * 16, 2)), b = 1 + Math.sin(lung) * .006 * (1 + exert * 1.9) + beat * .0016 * (.35 + exert * 1.6); chest.scale.x *= b; chest.scale.z *= b; }
      /* eyes: small darts, and towards whoever matters when they are within view */
      nextLook -= dt; if (nextLook <= 0) { nextLook = target ? .5 + Math.random() * 1.4 : .6 + Math.random() * 2.2; goal = target ? [(Math.random() - .5) * .05, (Math.random() - .5) * .035] : [(Math.random() - .5) * .3, (Math.random() - .5) * .12]; }
      let gx = goal[0], gy = goal[1]; if (target && head) { const e = head.matrixWorld.elements, dx = target.x - e[12], dy = target.y - e[13] - .05, dz = target.z - e[14], a = Math.atan2(dx, dz) - Math.atan2(Math.sin(root.rotation.y), Math.cos(root.rotation.y)), side = Math.atan2(Math.sin(a), Math.cos(a)), up = Math.atan2(dy, Math.hypot(dx, dz)); if (Math.abs(side) < 1.1) { gx += Math.max(-.42, Math.min(.42, side * .8)); gy -= Math.max(-.2, Math.min(.2, up * .7)); } }
      look[0] += (gx - look[0]) * ease(22); look[1] += (gy - look[1]) * ease(22); for (const e of eyes) if (e) { keep(e.rotation, 'z'); keep(e.rotation, 'x'); e.rotation.z += look[0]; e.rotation.x += look[1]; }
      /* moods blend into each other */
      if (feel > 0) feel -= dt; const want = MOODS[feel > 0 ? mood : base] || {}; for (const k of new Set([...Object.keys(now), ...Object.keys(want)])) { now[k] = (now[k] || 0) + ((want[k] || 0) * (.92 + .08 * Math.sin(t * .9 + k.length)) - (now[k] || 0)) * ease(want[k] ? 5 : 3.4); if (now[k] < .003 && !want[k]) delete now[k]; }
      /* the words, about fourteen letters a second, with a rest at commas and full stops */
      let shape = {}; if (text) { const c = text[Math.floor(at)] || '', stop = /[,.!?]/.test(c); at += dt * (stop ? 3.2 : 14); shape = stop ? {} : SOUND[c] || SOUND.t; if (at >= text.length) text = ''; }
      for (const k of SHAPES) { mouth[k] += ((shape[k] || 0) - mouth[k]) * ease(k === 'Talk' ? 26 : 18); } const open = mouth.Talk + mouth.Wow;
      for (const k in now) morph(k, k === 'Smile' || k === 'Wow' || k === 'Kiss' ? Math.max(now[k] * (1 - Math.min(.6, open * .6)), mouth[k] || 0) : now[k]); morph('Talk', mouth.Talk); morph('Wow', mouth.Wow); morph('Kiss', mouth.Kiss); if (!now.Smile) morph('Smile', mouth.Smile);
      /* lines in the skin follow the face: smile, frown, raised brows (drawn in surface.js) */
      if (model.userData.fold) model.userData.fold.value.set(Math.min(1, Math.max(0, Math.max(now.Smile || 0, mouth.Smile) * 1.3 - .35 + (now.HappyEyes || 0) * .4)), Math.min(1, (now.Angry || 0) * 1.1 + (now.Think || 0) * .3), Math.min(1, (now.Wow || 0) * 1.3 + (now.Sad || 0) * .6 + (now.Think || 0) * .35));
      nextMicro -= dt; if (nextMicro <= 0) { const m = MICRO[Math.floor(Math.random() * MICRO.length)]; micro = { k: m[0], v: m[1] * (.6 + Math.random() * .4), t: 0, len: .22 + Math.random() * .24 }; nextMicro = 1.6 + Math.random() * 4.2; } if (micro) { micro.t += dt; if (micro.t >= micro.len) micro = null; else morph(micro.k, micro.v * Math.sin(micro.t / micro.len * Math.PI)); }
      if (model.userData.pupil) { const m = feel > 0 ? mood : base, want = 1 + dark * .3 + (/tender|flirt|kiss|sultry|shy/.test(m) ? .28 : /wow|happy/.test(m) ? .1 : /angry|focus/.test(m) ? -.14 : 0); wide += (want - wide) * ease(2.2); model.userData.pupil.value = wide * (1 + Math.sin(t * 2.3) * .012); }
      nextBlink -= dt; if (nextBlink <= 0) { blink = .17; twice = !twice && Math.random() < .2; nextBlink = twice ? .24 : 1.8 + Math.random() * 3.6; }
      if (blink > 0) { blink -= dt; const v = Math.sin(Math.max(0, blink) / .17 * Math.PI); for (const [inf, i] of blinks) { keep(inf, i); inf[i] = Math.max(inf[i], v); } }
    },
  };
}

/* cel shading extras: tinted shadows, sun-side rim and, on hair, the bright anime highlight band */
export function aikoShade(m, hair, skin) {
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
      vec3 nV = normalize(vViewPosition);
      float edge = pow(1. - clamp(dot(normal, nV), 0., 1.), 3.);
      float dark = 1. - smoothstep(.15, .55, dot(outgoingLight, vec3(.333)) / max(dot(diffuseColor.rgb, vec3(.333)), .08) * .5);
      outgoingLight *= mix(vec3(1.), ${skin ? 'vec3(1.06,.9,.92)' : 'vec3(.9,.86,1.08)'}, dark);
      outgoingLight += ${hair ? 'vec3(1.,.55,.82)' : 'vec3(.72,.88,1.)'} * smoothstep(.35, .75, edge) * ${hair ? '.55' : '.4'} * (.35 + .65 * clamp(normal.y * .6 + normal.x * .6 + .4, 0., 1.));
      ${hair ? `vec3 wn = inverseTransformDirection(normal, viewMatrix); float band = smoothstep(.09, .02, abs(wn.y - .42 + sin(wn.x * 38.) * .035 + sin(wn.z * 31.) * .03));
      outgoingLight += mix(diffuseColor.rgb, vec3(1.), .55) * band * .5 * clamp(dot(normal, nV), 0., 1.);` : ''}
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'aiko' + hair + skin;
}

