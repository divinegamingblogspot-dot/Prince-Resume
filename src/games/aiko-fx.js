/* Secondary motion for Aiko: springy hair, blinking, breathing and small eye movements, layered on top of her animations.
   Works on bones and morphs only, so it needs no three.js import. restore() before the mixer runs, apply() after it. */
export function aikoMotion(model) {
  const bone = (n) => model.getObjectByName(n), hair = ['hair_01', 'hair_02', 'hair_03'].map(bone), eyes = ['eye_l', 'eye_r'].map(bone), chest = bone('spine_02');
  const blinks = []; model.traverse((o) => { const d = o.morphTargetDictionary; if (d && 'Blink' in d && !o.userData.outline) blinks.push([o.morphTargetInfluences, d.Blink]); });
  const faces = []; model.traverse((o) => { const d = o.morphTargetDictionary; if (d && !o.userData.outline) faces.push([o.morphTargetInfluences, d]); });
  let talking = 0, mood = 'Smile', feel = 0;
  const morph = (name, v) => { for (const [inf, d] of faces) if (name in d) { keep(inf, d[name]); inf[d[name]] = Math.max(inf[d[name]], v); } };
  const saved = [], keep = (o, k) => { if (o) saved.push([o, k, o[k]]); };
  const spring = hair.map(() => ({ x: 0, z: 0, vx: 0, vz: 0 }));
  let t = 0, nextBlink = 2, blink = 0, look = [0, 0], nextLook = 1, last = null, speed = 0, turn = 0;
  return {
    speak(line) { talking = Math.min(5, .5 + line.split(' ').length * .24); mood = /!/.test(line) ? 'Wow' : /\.\.\.|sorry|alone|lost/i.test(line) ? 'Sad' : /love|♥|heart|stay/i.test(line) ? 'Shy' : /\?/.test(line) ? 'Think' : 'Smile'; feel = talking + 1.5; },
    restore() { for (const [o, k, v] of saved) o[k] = v; saved.length = 0; },
    apply(dt, root) {
      if (!dt) return; t += dt;
      if (last) { const v = Math.hypot(root.position.x - last.x, root.position.z - last.z) / dt, a = Math.atan2(Math.sin(root.rotation.y - last.r), Math.cos(root.rotation.y - last.r)) / dt; speed += (Math.min(9, v) - speed) * Math.min(1, dt * 6); turn += (Math.max(-8, Math.min(8, a)) - turn) * Math.min(1, dt * 8); }
      last = { x: root.position.x, z: root.position.z, r: root.rotation.y };
      const wind = Math.sin(t * 1.7) * .035 + Math.sin(t * 3.1) * .015;
      spring.forEach((s, i) => {
        const h = hair[i]; if (!h) return;
        const k = i + 1, tx = speed * .028 * k + wind * k + Math.sin(t * 9 - i) * speed * .006, tz = turn * .024 * k + wind * .6;
        for (let n = 0; n < 2; n++) { const d = Math.min(dt, .05) / 2; s.vx += ((tx - s.x) * (70 - i * 14) - s.vx * 8) * d; s.vz += ((tz - s.z) * (70 - i * 14) - s.vz * 8) * d; s.x += s.vx * d; s.z += s.vz * d; }
        keep(h.rotation, 'x'); keep(h.rotation, 'z'); h.rotation.x += s.x; h.rotation.z += s.z;
      });
      if (chest) { keep(chest.scale, 'x'); keep(chest.scale, 'z'); const b = 1 + Math.sin(t * 1.9) * .006; chest.scale.x *= b; chest.scale.z *= b; }
      nextLook -= dt; if (nextLook <= 0) { nextLook = .6 + Math.random() * 2; look = [(Math.random() - .5) * .12, (Math.random() - .5) * .07]; }
      for (const e of eyes) if (e) { keep(e.rotation, 'y'); keep(e.rotation, 'x'); e.rotation.y += look[0]; e.rotation.x += look[1]; }
      nextBlink -= dt; if (nextBlink <= 0) { blink = .18; nextBlink = 2 + Math.random() * 3.5; }
      if (talking > 0) { talking -= dt; morph('Talk', Math.abs(Math.sin(t * 11) * Math.sin(t * 4.3 + 1)) * .75); }
      if (feel > 0) { feel -= dt; morph(mood, Math.min(1, feel * 1.5) * (mood === 'Smile' ? .45 : .35)); }
      if (blink > 0) { blink -= dt; const v = Math.sin(Math.max(0, blink) / .18 * Math.PI); for (const [inf, i] of blinks) { keep(inf, i); inf[i] = Math.max(inf[i], v); } }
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

