/* Evenings for two: a lantern-lit walk, a slow dance, dinner, a song, the stars, a back-hug and a garden bench.
   Each one has its own small set, its own hour of the night, a pose for both people and words that fit who is speaking.
   For adult players only, every character here is an adult, and an evening is a quiet scene that never goes further than a hug. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { kit, painted } from './scenery.js';
import { clearing } from './realism.js';
import { ROOMS, makeCrowd } from './rooms.js';

const rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[Math.floor(Math.random() * a.length)];

/* pose: how the pair is placed and posed · hour: the time of night · mood: the colour of the light · room: metres of open ground
   needed around them · out: needs the open air · home: a room of Aiko's house · lot: a set of its own away from the map · acts: [line, new pose].
   The words: open [before the Static falls, after], say (by temperament), aiko, close */
export const EVENINGS = {
  lanternWalk: { pose: 'stroll', hour: 20.4, mood: 'lantern', room: 1.7, out: true, title: 'Lantern walk',
    open: ['The radio is still silent, so people here talk in lanterns. Tonight somebody has lit a whole path of them.', 'Somebody has lit the whole path. Every lantern carries a message that finally found its way home.'],
    say: { shy: 'I counted them while I waited for you. I was very early.', reserved: 'I lit these. I had help. I did most of them.', warm: 'There is no hurry. I like the long way best when you are on it.', playful: 'First one to walk into a lantern buys breakfast.', bold: 'I wanted the whole path to see who I am walking with.' },
    aiko: ['Then let us take the long way round.', 'Slower. I want to see every one of them.'], close: 'One lantern comes loose and drifts up over the trees. You both watch until it is a star.' },
  slowDance: { pose: 'waltz', acts: [[2, 'waist']], hour: 20.8, mood: 'lantern', room: 2, title: 'Slow dance',
    open: ['No signal, no songs on the air. But an old gramophone needs neither.', 'The old gramophone crackles, finds its place and plays something slow.'],
    say: { shy: 'I practised with a broom. You are much better company.', reserved: 'Your hand here. Like that. Now trust me for three steps.', warm: 'Never mind the steps. Just stay in time with me.', playful: 'If I step on your foot, it is choreography.', bold: 'Eyes on me. The floor can look after itself.' },
    aiko: ['I stopped counting a while ago. Did you?', 'One more song. Then one more after that.'], close: 'The record ends. Neither of you goes to turn it over.' },
  privateDinner: { pose: 'dinner', hour: 19.9, mood: 'lantern', room: 2, title: 'Dinner for two',
    open: ['Supplies are short while the Static lasts, so dinner is soup, bread and one very brave candle.', 'The supply boats are running again. There is soup, fresh bread, and a candle that keeps leaning in to listen.'],
    say: { shy: 'I made the soup three times. This is the one that survived.', reserved: 'I do not cook for many people. You are the whole list.', warm: 'Eat first. Then tell me everything, from the start.', playful: 'The bread is shaped like you. It is a compliment. Probably.', bold: 'I asked for the best table on the island. Then I carried it here myself.' },
    aiko: ['It is perfect. Even the burnt bit.', 'Nobody has saved me a seat in a long time.'], close: 'The soup goes cold while you talk. Neither of you notices.' },
  serenade: { pose: 'serenade', hour: 21, mood: 'lantern', room: 1.8, title: 'Serenade',
    open: ['The Static ate every song on the air. It never learned how to eat this one.', 'It is an old island song, from before the Static. Somebody had to remember it.'],
    say: { shy: 'I only know one song. I wrote it. It has your name in it.', reserved: 'I will play quietly. It is not meant for anyone else.', warm: 'Close your eyes if you like. The song knows the way.', playful: 'Requests are welcome, as long as it is this one.', bold: 'I could have played it for the whole square. I wanted you to hear it first.' },
    aiko: ['I will remember every note.', 'Play it again. From the beginning.'], close: 'The last note hangs in the air, and for once nobody wants to fill the quiet.' },
  stargazing: { pose: 'stargaze', hour: 22.4, mood: 'stars', room: 2, out: true, title: 'Stargazing',
    open: ['With every light on the coast gone dark, the sky has never been this full.', 'The lighthouse dims its lamp for an hour, so the sky can have its turn.'],
    say: { shy: 'That small one is shy too. Look, just beside the bright one. That is us.', reserved: 'I learned the names of all of these. I have just forgotten every one.', warm: 'Here, share the blanket. The stars are not going anywhere.', playful: 'That one looks like a spoon. So does that one. The sky is mostly spoons.', bold: 'Make a wish. I already got mine, so you can have my turn.' },
    aiko: ['There, a falling one. Do not tell me what you wished for.', 'Show me again. Which one is ours?'], close: 'A star falls, slow and bright, and both of you point at the same time.' },
  backhug: { pose: 'backhug', hour: 20.6, mood: 'lantern', room: 1.8, title: 'Back-hug',
    open: ['The evening turns cold. {n} steps in behind Aiko and wraps both arms around her.', 'Lanterns sway overhead. {n} steps in behind Aiko and wraps both arms around her.'],
    say: { shy: 'Is this all right? I can hear my own heart. You probably can too.', reserved: 'I watch the horizon all day. This is a better view.', warm: 'There. Now neither of us is cold.', playful: 'Guess who. You get one guess. It is me.', bold: 'The world can wait its turn. I have got you.' },
    aiko: ['Stay. Just like this.', 'I was cold until a minute ago.'], close: 'For a little while, nothing on the island needs saving.' },
  shoulderlean: { pose: 'shoulderlean', hour: 19.6, mood: 'lantern', room: 1.8, out: true, title: 'Garden bench',
    open: ['The garden kept growing through all the silence. There is one bench, and just enough room.', 'Someone has planted roses around the old bench. They have had a good year.'],
    say: { shy: 'I am not going to move. Not even if my arm falls asleep.', reserved: 'You do not have to say anything. I like this kind of quiet.', warm: 'Rest. I will wake you if anything interesting happens.', playful: 'This shoulder is reserved. Under your name. Until further notice.', bold: 'Fall asleep if you want. I will glare at anyone who makes a noise.' },
    aiko: ['Five more minutes. Then five more.', 'I did not know how tired I was.'], close: 'A moth circles the lantern, decides it likes it here, and stays.' },

  /* ---------- at home, never paid ---------- */
  homeTea: { pose: 'tea', hour: 16.4, exact: true, mood: 'morning', home: 'nook', title: 'Tea at home', icon: '🍵',
    open: ['Two cups, one pot, and the afternoon light coming in low across the floor.', 'Two cups, one pot. The radio is on in the next room, playing to nobody in particular.'],
    say: { shy: 'I brought my own cup. Then I thought that was strange. Then it was too late.', reserved: 'It is quiet here. I had forgotten that quiet could be friendly.', warm: 'Tell me about your day. The long version, with the boring parts.', playful: 'I put salt in yours. No I did not. Did I?', bold: 'I could get used to this chair. I am giving you fair warning.' },
    aiko: ['There is always a cup for you here.', 'Stay for the second pot. It is the better one.'], close: 'The pot runs dry long before the talking does.' },
  homeCook: { pose: 'cook', hour: 18.6, exact: true, mood: 'lantern', home: 'kitchen', title: 'Cooking together', icon: '🍲',
    open: ['The recipe says it serves four. The recipe has not met either of you.', 'Fresh vegetables from the market boats, one good knife, and nobody who has read the recipe.'],
    say: { shy: 'I can chop. I am good at chopping. Please do not ask me about seasoning.', reserved: 'You stir. I will watch the knife. We each have our talents.', warm: 'Taste this. Careful, it is hot. Now tell me it needs nothing.', playful: 'Is it meant to be that colour? Asking for a friend. The friend is the soup.', bold: 'Measure nothing. Trust me. When have I ever been wrong about soup?' },
    aiko: ['You are doing the washing up. That is the deal.', 'More pepper. More. All right, that was too much.'], close: 'It is far too salty. Both of you have seconds.' },
  homeRead: { pose: 'couch', hour: 20.2, exact: true, mood: 'lantern', home: 'living', title: 'Reading on the sofa', icon: '📖',
    open: ['One book, one lamp, one sofa that is a little too small. It works out.', 'One book, one lamp, one sofa that is a little too small. Rain would be perfect, but nobody complains.'],
    say: { shy: 'I will do the voices. Only if you do not look at me while I do them.', reserved: 'I read this alone once. I missed most of it, I think.', warm: 'Lean here. I will turn the pages.', playful: 'I already know who did it. It was the lighthouse. It is always the lighthouse.', bold: 'Skip to the good part. No? Fine. I will be patient. Watch me be patient.' },
    aiko: ['One more chapter. That is what I said an hour ago.', 'Read that line again. I like how you say it.'], close: 'Somewhere around chapter nine, the reading slows down, and then it stops.' },
  homeDance: { pose: 'waltz', acts: [[2, 'waist']], hour: 21, exact: true, mood: 'lantern', home: 'floor', title: 'Dancing in the living room', icon: '🕯️',
    open: ['You push the table against the wall. The gramophone does the rest.', 'You push the table against the wall and find a slow song. The neighbours can knock if they mind.'],
    say: { shy: 'Nobody is watching. That helps. You are watching. That helps more.', reserved: 'I do not dance in front of people. You are not people.', warm: 'Mind the rug. Mind the lamp. Never mind the rest.', playful: 'I have knocked over exactly one thing. New record.', bold: 'This is the best dance floor on the island. I have checked them all.' },
    aiko: ['Barefoot was a good idea.', 'If we bump into the sofa again, we are calling it choreography.'], close: 'The song ends. You keep turning for a while, just in case it comes back.' },
  homeSlow: { set: 'homeDance', dim: .22, pose: 'waltz', acts: [[2, 'waist'], [4, 'nose'], [5, 'deepkiss']], hour: 22.4, exact: true, mood: 'lantern', home: 'floor', title: 'A slow dance by candlelight', icon: '💃',
    open: ['You put out the lamp and light the candles, one after another. {n} holds out a hand.', 'You put out the lamp and light the candles, one after another. {n} holds out a hand and does not say a word.'],
    say: { shy: 'I practised this with a chair. You are much nicer than the chair.', reserved: 'I have wanted to ask you this all week.', warm: 'Come here. The whole world can wait for one song.', playful: 'No jokes tonight. Well, one. No. None.', bold: 'Give me your hand. Now look at me, not at your feet.' },
    aiko: ['Closer. You can come closer than that.', 'I can hear your heart from here.'], close: 'The song ends. Neither of them notices.',
    more: ['By the second verse there is no room left between you for the music.', { shy: 'If I say something now I will ruin it. So...', reserved: 'I am out of words. I do not think I need any.', warm: 'You are trembling a little. So am I.', playful: 'I had a line for this. It has gone. Come here.', bold: 'Tell me to stop, and I will. Otherwise...' }, 'Do not stop.', 'They part just long enough to breathe, foreheads together, both of them smiling. Then somebody leans in again.'] },
  homeStars: { pose: 'stargaze', hour: 22.6, exact: true, mood: 'stars', home: 'balcony', plan: ['sky', 'two', 'sky'], title: 'Stars from the balcony', icon: '🌠',
    open: ['The balcony is cold, the blanket is not, and the sky has put its best things out.', 'The balcony is cold and the blanket is not. Far off, the lighthouse blinks, as if it is in on it.'],
    say: { shy: 'If you see one fall, tell me. I am looking at the wrong thing. I mean, the other thing.', reserved: 'I could name them for you. Or we could just let them be.', warm: 'Here, take the bigger half of the blanket. Do not argue.', playful: 'I have named that one after your cooking. It is far away and still a bit dangerous.', bold: 'Best seat on the island, and I did not have to fight anyone for it.' },
    aiko: ['It is a good balcony. It is better with you on it.', 'Five more minutes. I said that already, I know.'], close: 'The kettle whistles inside. Neither of you moves.' },
  homeTalk: { pose: 'bedtalk', hour: 22, exact: true, mood: 'lantern', home: 'bedroom', title: 'A late talk', icon: '🌙',
    open: ['You sit on the edge of the bed with the lamp turned low, saying the things that only get said late.', 'You sit on the edge of the bed with the lamp turned low. It is easier to be honest at this hour.'],
    say: { shy: 'I practise what to say to you all day. Then it is night, and I just say it.', reserved: 'I do not tell people when I am tired. I am telling you.', warm: 'What are you carrying around that I could carry for a bit?', playful: 'Serious question. No jokes. ...I had one, but I am holding it in. Are you proud of me?', bold: 'Ask me anything. I will answer, even if I pull a face.' },
    aiko: ['Thank you for telling me. I will keep it safe.', 'You do not have to be all right tonight. Just be here.'], close: 'Outside, the last lamp on the road goes out. It feels like a good place to stop.' },
  homeGoodnight: { pose: 'temple', hour: 22.8, exact: true, mood: 'lantern', home: 'hall', acts: [[2, 'hug']], title: 'Goodnight', icon: '😴',
    open: ['It is late. {n} is at the door, and has been at the door for a quarter of an hour.', 'It is late. {n} has said goodnight four times now and is still here.'],
    say: { shy: 'Goodnight. I am going now. This is me, going.', reserved: 'Sleep well. That is an order. A gentle one.', warm: 'Goodnight, you. Lock the door, drink some water, dream something nice.', playful: 'Goodnight. Goodnight. One more. Goodnight.', bold: 'I am leaving before I talk myself out of it. Goodnight, Aiko.' },
    aiko: ['Goodnight. Text the lighthouse when you get home.', 'Come here first. Now you may go.'], close: 'The door closes. A moment later there is a very small knock, just to say it one more time.' },
  homeCoffee: { pose: 'coffee', hour: 7.6, exact: true, mood: 'morning', home: 'counter', title: 'Morning coffee', icon: '☕',
    open: ['Morning. The kitchen smells of coffee, and the light has only just found the window.', 'Morning. Coffee, the radio, the first boats going out. Nobody is in a hurry.'],
    say: { shy: 'I made it how you like it. I think. I wrote it down, once.', reserved: 'I am not awake yet. This is as pleasant as I get. Good morning.', warm: 'Sit, drink, wake up slowly. The world can have you in ten minutes.', playful: 'Your hair is having its own adventure. No, leave it. I am rooting for it.', bold: 'You are up early. Good. I wanted to be the first person you saw.' },
    aiko: ['You make better coffee than I do. Never tell anyone.', 'Ten more minutes. Then I will go and be a hero.'], close: 'Two cups in the sink. It looks like a home, somehow.' },

  /* ---------- a night out at Neon Harbor ---------- */
  clubNight: { pose: 'groove', acts: [[2, 'waist']], hour: 23, mood: 'club', lot: 1, title: 'Low Tide', icon: '🪩',
    open: ['Low Tide runs its own generator, so even the Static cannot turn the music off. The floor lights up under your shoes.', 'Low Tide, the oldest club in Neon Harbor. The floor lights up under your shoes, and the bass gets into your ribs.'],
    say: { shy: 'I do not know what to do with my arms. Is this right? What are you doing with yours?', reserved: 'I am only moving because the floor is. ...All right. This is quite good.', warm: 'Look at you! No, keep going, do that again!', playful: 'Watch this one. I invented it. Just now. I regret it already.', bold: 'Now this is my kind of battlefield. Keep up, Aiko!' },
    aiko: ['This one is slower. Come closer. Is this all right?', 'Slow song. Finally. Come here, I can hardly hear you.'], close: 'Somewhere above you the disco ball throws a hundred small moons across the room.' },
  clubStranger: { set: 'clubNight', pose: 'clubSequence', hour: 23.4, mood: 'club', lot: 1, title: 'Low Tide', open: ['', ''], say: {}, aiko: [], close: '' },
  clubKiss: { set: 'clubNight', pose: 'peck', hour: 23.6, mood: 'club', lot: 1, title: 'Low Tide', open: ['', ''], say: {}, aiko: [], close: '' },
  rooftop: { pose: 'toast', item: 'glass', acts: [[2, 'view'], [3, 'sidehug']], hour: 21.4, mood: 'lantern', lot: 2, big: 1.1, title: 'Rooftop party', icon: '🌆',
    open: ['Half the city is dark, so somebody carried the party up to the roof, where the stars could join in.', 'The whole harbour is lit, eighteen floors down, and somebody has put you in charge of the oranges.'],
    say: { shy: 'I have met six people. I remember none of their names. They were very nice.', reserved: 'I do not care for parties. I seem to care for this one.', warm: 'To you. To us. To whoever made these, they are dangerously good.', playful: 'I told everyone you wrestle sharks. Please just go with it.', bold: 'To the best-looking person on this roof! And to you as well. No, I mean you. Drink.' },
    aiko: ['Look, you can see the lighthouse from here.', 'All those windows. Somebody is home behind every one.'], close: 'The city hums below. Up here there is only the wind, the bulbs and an arm around your shoulder.' }
};
/* the lines of one evening: what is happening, what they say, what Aiko answers, and how it ends */
export function eveningLines(kind, name, temper, saved, indoors) {
  const e = EVENINGS[kind];   // indoors there are no lanterns overhead to mention
  return [['Narrator', e.open[saved && !(indoors && kind === 'backhug') ? 1 : 0].replace('{n}', name)], [name, e.say[temper] || e.say.warm], ['Aiko', pick(e.aiko)], ...(e.more ? [['Narrator', e.more[0]], [name, e.more[1][temper] || e.more[1].warm], ['Aiko', e.more[2]], ['Narrator', e.more[3]]] : []), ['Narrator', e.close]];
}

/* ---------- the sets ---------- */
const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
/* washi paper over bamboo hoops, lit from inside, with dark wooden caps at both ends */
const paperTex = () => canvas(64, 128, (g, w, h) => { const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, '#ff9a48'); r.addColorStop(.45, '#fff0c4'); r.addColorStop(.62, '#ffe0a0'); r.addColorStop(1, '#f07c34'); g.fillStyle = r; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(150,62,20,.34)'; for (let y = 14; y < h - 10; y += 11) g.fillRect(0, y, w, 1.6); g.fillStyle = '#4a2418'; g.fillRect(0, 0, w, 9); g.fillRect(0, h - 9, w, 9); });
const glowTex = () => canvas(64, 64, (g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(255,255,255,.42)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
const noteTex = (ch) => canvas(64, 64, (g, w) => { g.font = '700 50px system-ui,"Segoe UI Symbol",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 5; g.strokeStyle = 'rgba(120,52,20,.55)'; g.strokeText(ch, w / 2, w / 2 + 3); g.fillStyle = '#fff3c9'; g.fillText(ch, w / 2, w / 2 + 3); });
const streakTex = () => canvas(128, 16, (g, w, h) => { const r = g.createLinearGradient(0, 0, w, 0); r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(.85, 'rgba(210,230,255,.8)'); r.addColorStop(1, '#fff'); g.fillStyle = r; g.beginPath(); g.moveTo(0, h / 2); g.quadraticCurveTo(w * .8, 0, w - 2, h / 2); g.quadraticCurveTo(w * .8, h, 0, h / 2); g.fill(); });
const WOOD = '#8f5f38', DARK = '#5a3b28', IRON = '#3b3f4a', LEAF = ['#4c8a3d', '#5b9a45', '#3f7a3a'], ROSE = ['#ff6f91', '#ff9ec4', '#ffffff', '#e4476b', '#ffd166'];

export function createSets(x) {
  const { scene, solids, lite, note, sfx } = x;
  let shared = null, now = null, last = 0; const built = {};
  const share = () => shared || (shared = { paint: painted(), lamp: new THREE.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, emissive: '#ffb04a', emissiveIntensity: 2, roughness: .6 }), glow: glowTex(),
    paper: new THREE.MeshBasicMaterial({ map: paperTex(), color: new THREE.Color(1.5, 1.42, 1.3) }),
    lantern: new THREE.LatheGeometry([[0, .5], [.2, .5], [.24, .44], [.4, .3], [.47, .05], [.44, -.2], [.26, -.42], [.2, -.5], [0, -.5]].reverse().map(([r, y]) => new THREE.Vector2(r, y)), lite ? 10 : 18) });

  /* one baked group from a kit; lit parts glow */
  function bake(k, parent) { const g = new THREE.Group(), s = share(); k.parts().forEach((list, i) => { if (!list.length) return; const o = new THREE.Mesh(mergeGeometries(list), i ? s.lamp : s.paint); o.castShadow = !lite && !i; o.receiveShadow = true; g.add(o); }); parent.add(g); return g; }
  /* paper lanterns that sway: [x, y of the hook, z, size]. They hang from the hook, and a soft halo follows each one */
  function lanterns(list, parent, fly) {
    const s = share(), n = list.length, m = new THREE.InstancedMesh(s.lantern, s.paper, n), o = new THREE.Object3D(), pos = new Float32Array(n * 3), seed = list.map(() => rnd(0, 6.28)), col = new THREE.Color();
    for (let i = 0; i < n; i++) m.setColorAt(i, col.set(pick(['#ffffff', '#fff0dc', '#ffd9c4', '#ffe9ef'])));
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const halo = new THREE.Points(pg, new THREE.PointsMaterial({ map: s.glow, color: '#ffa94d', size: fly ? 1.5 : 1.15, transparent: true, opacity: .42, depthWrite: false, blending: THREE.AdditiveBlending })); m.frustumCulled = halo.frustumCulled = false; parent.add(m, halo);
    return (t) => { for (let i = 0; i < n; i++) { const [px, py, pz, size] = list[i], a = seed[i]; let hx = px, hy = py, hz = pz, sz = size;
      if (fly) { const u = ((t * .028 + a) % 1 + 1) % 1; hy = py + u * 9; hx = px + Math.sin(t * .3 + a * 3) * .5; hz = pz + Math.cos(t * .24 + a * 2) * .4; sz = size * Math.min(1, u * 9, (1 - u) * 5); }
      o.rotation.set(Math.sin(t * 1.1 + a) * .09, a, Math.sin(t * .9 + a * 2) * .1); o.position.set(hx, hy, hz); o.scale.set(sz * .8, sz, sz * .8); o.updateMatrix(); if (!fly) { /* swing from the hook, not from the middle */ o.translateY(-sz * .5); o.updateMatrix(); }
      m.setMatrixAt(i, o.matrix); pos[i * 3] = o.position.x; pos[i * 3 + 1] = o.position.y; pos[i * 3 + 2] = o.position.z; } m.instanceMatrix.needsUpdate = true; pg.attributes.position.needsUpdate = true; halo.material.opacity = .38 + Math.sin(t * 5.3) * .03 + Math.sin(t * 8.1) * .02; };
  }
  /* a village lamp post's little cousin: an iron crook with room for a lantern */
  const crook = (k, px, pz, h, dir) => { k.put('taper', IRON, .2, .16, .2, px, .08, pz); k.put('cyl', IRON, .055, h, .055, px, h / 2, pz); k.box(IRON, .42, .045, .045, px + dir * .19, h, pz); k.box(IRON, .2, .035, .035, px + dir * .1, h - .1, pz, 0, 0, dir * .8); return [px + dir * .36, h - .03, pz, .42]; };
  const post = (k, px, pz, h) => { k.box(DARK, .13, h, .13, px, h / 2, pz); k.put('ball', DARK, .2, .16, .2, px, h + .05, pz); k.box('#8f8778', .28, .16, .28, px, .08, pz); };
  /* a slack cord between two points with lanterns or small bulbs along it */
  const cord = (k, a, b, sag, n, out, size) => { const at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t], steps = 14, dir = new THREE.Vector3(), e = new THREE.Euler(), q = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0);
    for (let i = 0; i < steps; i++) { const u = at(i / steps), v = at((i + 1) / steps); dir.set(v[0] - u[0], v[1] - u[1], v[2] - u[2]); const len = dir.length(); e.setFromQuaternion(q.setFromUnitVectors(X, dir.normalize())); k.box('#2c2230', len * 1.04, .018, .018, (u[0] + v[0]) / 2, (u[1] + v[1]) / 2, (u[2] + v[2]) / 2, e.x, e.y, e.z); }
    for (let i = 0; i < n; i++) { const p = at((i + .5) / n); if (out) out.push([p[0], p[1], p[2], size * rnd(.88, 1.12)]); else k.light('ball', pick(['#ffe0a0', '#fff0c8', '#ffd0a0']), .085, .1, .085, p[0], p[1] - .06, p[2]); } };
  const candle = (k, px, py, pz, h = .16) => { k.put('cyl', '#fff6e4', .055, h, .055, px, py + h / 2, pz); k.light('cone', '#ffd98a', .035, .085, .035, px, py + h + .045, pz); };
  const roses = (k, px, pz, w, n) => { for (let i = 0; i < n; i++) k.put('stone', k.tint(pick(LEAF), .05), rnd(.2, .34), rnd(.22, .4), rnd(.2, .32), px + rnd(-w, w), rnd(.08, .34), pz + rnd(-.16, .16)); for (let i = 0; i < n * 1.4; i++) k.put('stone', pick(ROSE), .1, .1, .1, px + rnd(-w, w), rnd(.3, .56), pz + rnd(-.18, .2)); };
  const chair = (k, side) => { for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(DARK, .05, .46, .05, side * (.8 + a * .19), .23, b * .19); k.box(WOOD, .46, .06, .46, side * .8, .47, 0); k.box('#c0413a', .4, .05, .4, side * .8, .515, 0); for (const b of [-.19, .19]) k.box(DARK, .05, .62, .05, side * 1.01, .8, b, 0, 0, -side * .1); for (const y of [.72, .88, 1.04]) k.box(WOOD, .035, .07, .4, side * (1.01 + (y - .8) * .1), y, 0); };

  const MAKE = {
    /* two rows of lanterns that the pair walks between, and more of them rising far behind */
    lanternWalk(g) {
      const rows = []; for (let i = 0; i < 8; i++) for (const s of [-1, 1]) { if ((i + (s > 0)) % 2) continue; const r = new THREE.Group(), k = kit(), z = -3.2 + i * 1.5; const l = i % 4 < 2 ? crook(k, s * 1.45, z, 2.05, -s) : null;
        if (!l) { k.box(DARK, .3, .05, .3, s * 1.3, .03, z); k.light('box', '#ffd98a', .2, .26, .2, s * 1.3, .19, z); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(DARK, .03, .3, .03, s * 1.3 + a * .11, .19, z + b * .11); k.put('pyr', '#2d303a', .32, .14, .32, s * 1.3, .4, z); }
        bake(k, r); const tick = l ? lanterns([l], r) : null; g.core.add(r); rows.push({ r, tick, x: s * 1.45, z }); }
      const sky = lanterns(Array.from({ length: lite ? 8 : 20 }, () => { const a = rnd(-1, 1); return [a * 9, rnd(-1, 2), -rnd(5, 15), rnd(.4, .75)]; }), g.core, true);
      return { fit(blocked) { for (const o of rows) o.r.visible = !blocked(o.x, o.z); }, tick(t) { sky(t); for (const o of rows) if (o.tick && o.r.visible) o.tick(t); } };
    },
    /* a round wooden floor, candles along its edge, a gramophone and cords of lanterns overhead */
    slowDance(g) {
      const k = kit(), y = kit(), hang = []; k.put('cyl', DARK, 3.3, .05, 3.3, 0, .03, 0); k.put('cyl', '#a87547', 3.1, .05, 3.1, 0, .045, 0); for (let i = 0; i < 15; i++) { const px = -1.45 + i * .207, w = Math.sqrt(Math.max(.05, 1.52 * 1.52 - px * px)) * 2; k.box(k.tint('#b98352', .04), .19, .02, w, px, .075, 0); }
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; if (Math.sin(a) > .75) continue; candle(k, Math.cos(a) * 1.72, .02, Math.sin(a) * 1.72, rnd(.1, .2)); }
      /* gramophone on a crate */
      k.at(-1.75, 0, -1.25, .7, () => { k.box('#a5763f', .56, .5, .56, 0, .25, 0); for (const b of [.1, .4]) k.box(DARK, .6, .05, .6, 0, b, 0); k.box('#6d3a22', .42, .16, .42, 0, .58, 0); k.put('cyl', '#1c1a22', .36, .03, .36, 0, .675, 0); k.put('cyl', '#c0413a', .12, .034, .12, 0, .678, 0); k.put('cyl', '#d9a441', .045, .4, .045, -.16, .8, -.14, .3); k.put('cone', '#e6b84c', .46, .5, .46, -.12, 1.08, .06, -2.15); k.put('ball', '#7a4a18', .3, .3, .06, -.12, 1.2, .25, -.55); });
      post(y, -2.5, -1.7, 2.75); post(y, 2.5, -1.7, 2.75); post(y, 0, -3, 2.95); cord(y, [-2.5, 2.75, -1.7], [0, 2.95, -3], .3, 4, hang, .4); cord(y, [0, 2.95, -3], [2.5, 2.75, -1.7], .3, 4, hang, .4); cord(y, [-2.5, 2.75, -1.7], [2.5, 2.75, -1.7], .26, 14); bake(k, g.core); bake(y, g.yard); const sway = lanterns(hang, g.yard);
      let beat = 0, next = .6; const WALTZ = [0, 7, 12, -3, 4, 9, 5, 12, 17, 7, 14, 11]; return { tick(t) { sway(t); if (t > next && note) { next = t + .62; note(WALTZ[beat % 12] - 5, beat % 3 ? .05 : .09); beat++; } }, begin() { next = .6; beat = 0; } };
    },
    /* a small round table laid for two under a vine-covered frame */
    privateDinner(g) {
      const k = kit(), y = kit(), hang = []; k.put('cyl', '#fff3dc', .92, .035, .92, 0, .755, 0); k.put('taper', '#f4e3c6', 1.02, .5, 1.02, 0, .51, 0); k.put('cyl', '#c0413a', .5, .008, .5, 0, .776, 0); k.put('taper', DARK, .4, .3, .4, 0, .15, 0); chair(k, 1); chair(k, -1);
      for (const s of [-1, 1]) { k.put('cyl', '#ffffff', .24, .018, .24, s * .29, .782, .07); k.put('taper', '#7fa8d8', .16, .07, .16, s * .29, .82, .07, Math.PI); k.put('cyl', '#e8963a', .13, .01, .13, s * .29, .853, .07); k.put('taper', '#e9f3ff', .06, .1, .06, s * .16, .83, .27, Math.PI); k.box('#d8dde8', .012, .006, .15, s * .29, .776, .25); }
      k.box('#a5763f', .2, .06, .15, .02, .805, .24); for (const a of [-.05, .02, .08]) k.put('ball', k.tint('#d99a55', .04), .09, .08, .12, a, .85, .24); candle(k, -.07, .776, -.09, .2); candle(k, .05, .776, -.14, .27); candle(k, .15, .776, -.07, .15); k.put('taper', '#7fa8d8', .08, .14, .08, -.2, .84, -.22, Math.PI); for (let i = 0; i < 6; i++) k.put('stone', pick(ROSE), .075, .075, .075, -.2 + rnd(-.06, .06), .95 + rnd(-.02, .06), -.22 + rnd(-.05, .05));
      post(y, -1.85, -1.35, 2.5); post(y, 1.85, -1.35, 2.5); y.box(DARK, 4.2, .12, .14, 0, 2.55, -1.35); for (let i = 0; i < 9; i++) y.box(WOOD, .07, .07, .8, -1.8 + i * .45, 2.64, -1.35); for (let i = 0; i < (lite ? 14 : 34); i++) y.put('stone', y.tint(pick(LEAF), .06), rnd(.2, .42), rnd(.16, .3), rnd(.18, .34), rnd(-2, 2), 2.62 + rnd(-.1, .14), -1.35 + rnd(-.2, .2)); for (const s of [-1, 1]) for (let i = 0; i < 10; i++) y.put('stone', y.tint(pick(LEAF), .06), .2, .26, .2, s * 1.85 + rnd(-.1, .1), rnd(.3, 2.4), -1.3 + rnd(-.08, .12)); for (let i = 0; i < 16; i++) y.put('stone', pick(ROSE), .1, .1, .1, rnd(-2, 2), 2.55 + rnd(-.12, .16), -1.15 + rnd(-.05, .1));
      for (const px of [-1.25, -.42, .42, 1.25]) hang.push([px, 2.5 - (Math.abs(px) < 1 ? .1 : .22), -1.35, .42]); bake(k, g.core); bake(y, g.yard); return { tick: lanterns(hang, g.yard) };
    },
    /* a crate to sit things on, crooks with lanterns, and notes that float up from the strings */
    serenade(g) {
      const k = kit(), y = kit(), hang = []; for (const [px, pz, h, d] of [[-1.7, -.9, 2.1, 1], [1.75, -1, 2.2, -1], [.1, -2.2, 2.4, 1]]) hang.push(crook(y, px, pz, h, d)); candle(k, 1.25, 0, -.75, .14); candle(k, 1.42, 0, -.55, .1); candle(k, -1.35, 0, -.6, .16); y.at(-1.3, 0, -1.5, .4, () => { y.box('#a5763f', .6, .46, .5, 0, .23, 0); for (const b of [.08, .38]) y.box(DARK, .64, .05, .54, 0, b, 0); y.put('ball', '#d9c08a', .42, .3, .36, 0, .56, 0); }); roses(y, 1.6, -1.7, .5, lite ? 5 : 11); bake(k, g.core); bake(y, g.yard);
      const sway = lanterns(hang, g.yard), tex = ['♪', '♫', '♩'].map(noteTex), notes = Array.from({ length: 7 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex[i % 3], color: new THREE.Color(1.5, 1.35, 1), transparent: true, depthWrite: false, opacity: 0 })); g.core.add(s); return s; });
      let beat = 0, next = .8; const SONG = [0, 4, 7, 12, 7, 4, -3, 0, 4, 9, 4, 0, 5, 9, 12, 17, 12, 9, 7, 11, 14, 19, 14, 11];
      return { tick(t) { sway(t); notes.forEach((s, i) => { const u = (t * .24 + i / 7) % 1, on = t > 1; s.material.opacity = on ? Math.min(1, u * 6, (1 - u) * 2.4) : 0; s.position.set(-.42 + Math.sin(u * 5 + i * 2) * .24 + u * .35, 1.25 + u * 1.05, .3 - u * .25); s.scale.setScalar(.16 + .04 * Math.sin(i)); s.material.rotation = Math.sin(t * 1.6 + i) * .3; }); if (t > next && note) { next = t + .29; note(SONG[beat % 24], beat % 6 ? .05 : .085); beat++; } }, begin() { next = .8; beat = 0; } };
    },
    /* a quilt, cushions, a telescope, a constellation that belongs to them and the odd falling star */
    stargazing(g) {
      const k = kit(); for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) k.box((i + j) % 2 ? '#5b6fd0' : '#f2e6d0', .4, .035, .4, -1 + i * .4, .025, -.72 + j * .4); for (const s of [-1.21, 1.21]) k.box('#c0413a', .05, .04, 2.02, s, .026, .08); for (const s of [-.94, 1.1]) k.box('#c0413a', 2.46, .04, .05, 0, .026, s); k.put('ball', '#ff9ec4', .5, .22, .34, .72, .13, -.62, 0, .3); k.put('ball', '#ffd166', .5, .22, .34, -.78, .13, -.6, 0, -.3);
      k.at(1.75, 0, -.85, -.5, () => { for (const a of [0, 2.1, 4.2]) k.put('cyl', DARK, .04, 1.1, .04, Math.cos(a) * .2, .5, Math.sin(a) * .2, -Math.sin(a) * .38, 0, Math.cos(a) * .38); k.put('ball', IRON, .12, .12, .12, 0, 1.04, 0); k.put('cyl', '#d9a441', .13, .62, .13, 0, 1.18, -.06, -.95); k.put('cyl', '#6d3a22', .15, .1, .15, 0, 1.33, -.27, -.95); k.put('cyl', '#6d3a22', .09, .16, .09, 0, 1.0, .2, -.95); });
      k.put('cyl', '#7fa8d8', .1, .22, .1, -1.35, .12, .05); k.put('taper', '#f6efe6', .08, .08, .08, -1.5, .05, .22, Math.PI); k.put('taper', '#f6efe6', .08, .08, .08, -1.28, .05, .34, Math.PI); k.box(DARK, .2, .03, .2, 1.45, .02, .3); k.light('box', '#ffcf7a', .12, .17, .12, 1.45, .12, .3); k.put('pyr', '#2d303a', .22, .1, .22, 1.45, .26, .3); bake(k, g.core);
      const s = share(), far = new THREE.Group(), pts = [[-5.4, 1], [-3, 3.6], [0, 1.9], [3, 3.6], [5.4, 1], [3.8, -2.4], [0, -5.6], [-3.8, -2.4]], pos = [], line = []; for (const [a, b] of pts) pos.push(a, b, 0); pts.forEach(([a, b], i) => { const [c, d] = pts[(i + 1) % pts.length]; line.push(a, b, 0, c, d, 0); });
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); const dots = new THREE.Points(pg, new THREE.PointsMaterial({ map: s.glow, color: new THREE.Color(1.7, 1.8, 2.2), size: 3, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })), lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(line, 3)); const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: '#a9c4ff', transparent: true, opacity: 0, depthWrite: false, fog: false })); far.add(dots, lines); far.position.set(7, 29.5, -62); far.scale.setScalar(1.05); far.rotation.set(.45, .12, .1); g.core.add(far);
      const streak = Array.from({ length: 3 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(13, .5), new THREE.MeshBasicMaterial({ map: shared.streak || (shared.streak = streakTex()), transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); m.rotation.z = -.5 - i * .06; g.core.add(m); return m; });
      return { tick(t) { dots.material.opacity = Math.min(1, t / 2.4) * (.85 + Math.sin(t * 2.3) * .12); lines.material.opacity = Math.min(1, Math.max(0, (t - 2.2) / 2.2)) * .5; streak.forEach((m, i) => { const u = ((t + 4.6 - i * 3.1) % 9.3) / 1.15; m.visible = u > 0 && u < 1 && t > .4; if (!m.visible) return; m.position.set(-34 + i * 15 + u * 24, 41 - i * 3 - u * 13, -66); m.material.opacity = Math.sin(u * Math.PI) * .95; }); } };
    },
    /* cords of paper lanterns close overhead */
    backhug(g) {
      const k = kit(), y = kit(), hang = []; post(y, -2.35, -1.5, 2.7); post(y, 2.35, -1.5, 2.7); post(y, -3, -3.6, 3); post(y, 3, -3.6, 3); cord(y, [-2.35, 2.7, -1.5], [2.35, 2.7, -1.5], .42, 6, hang, .44); cord(y, [-3, 3, -3.6], [3, 3, -3.6], .4, 7, hang, .46); cord(y, [-2.35, 2.7, -1.5], [-3, 3, -3.6], .2, 5); cord(y, [2.35, 2.7, -1.5], [3, 3, -3.6], .2, 5); for (const [a, b] of [[-1.5, -1], [-1.72, -.8], [1.5, -1.05], [1.75, -.82], [1.55, -.62]]) candle(k, a, 0, b, rnd(.1, .22)); roses(y, -2.35, -1.3, .32, lite ? 4 : 8); roses(y, 2.35, -1.3, .32, lite ? 4 : 8); bake(k, g.core); bake(y, g.yard); return { tick: lanterns(hang, g.yard) };
    },
    /* roses on both sides of the bench, an arch of leaves behind it and one lantern */
    shoulderlean(g) {
      const k = kit(), y = kit(), hang = []; roses(k, -1.45, -.35, .42, lite ? 6 : 13); roses(k, 1.45, -.35, .42, lite ? 6 : 13); for (const s of [-1, 1]) { for (const pz of [-.75, -1.05]) k.box('#f3ead6', .07, 2.1, .07, s * 1.15, 1.05, pz); for (let i = 0; i < 6; i++) k.box('#f3ead6', .05, .05, .32, s * 1.15, .35 + i * .32, -.9); }
      for (let i = 0; i < 13; i++) { const a = i / 12 * Math.PI, px = Math.cos(a) * 1.15, py = 2.08 + Math.sin(a) * .62; for (const pz of [-.75, -1.05]) k.box('#f3ead6', .31, .06, .06, px, py, pz, 0, 0, a + Math.PI / 2); if (i % 2) k.box('#f3ead6', .05, .05, .32, px, py, -.9); for (let j = 0; j < (lite ? 2 : 5); j++) k.put('stone', k.tint(pick(LEAF), .06), rnd(.18, .32), rnd(.16, .28), rnd(.16, .28), px + rnd(-.12, .12), py + rnd(-.1, .14), -.9 + rnd(-.2, .22)); for (let j = 0; j < (lite ? 1 : 3); j++) k.put('stone', pick(ROSE), .1, .1, .1, px + rnd(-.14, .14), py + rnd(-.14, .14), -.68 + rnd(-.05, .06)); }
      hang.push([0, 2.62, -.9, .46], crook(y, -2.3, -.5, 2.1, 1), crook(y, 2.4, -.8, 2.2, -1)); bake(k, g.core); bake(y, g.yard); const inner = lanterns(hang.slice(0, 1), g.core), outer = lanterns(hang.slice(1), g.yard); return { bench: true, tick(t) { inner(t); outer(t); } };
    }
  };

  /* what the rooms in rooms.js are built with */
  const A = { lite, crook, post, cord, candle, chair, lanterns, crowd: (g, list, kind) => makeCrowd(g, list, kind, { load3d: x.load3d, lite, scene }),
    /* three soft puffs that rise and fade */
    steam(parent, px, py, pz) { const s = share(), puffs = Array.from({ length: 4 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: s.glow, color: '#ffffff', transparent: true, depthWrite: false, opacity: 0 })); parent.add(m); return m; }); return (t) => puffs.forEach((m, i) => { const u = (t * .3 + i / 4) % 1; m.position.set(px + Math.sin(u * 5 + i) * .05, py + u * .42, pz); m.scale.setScalar(.1 + u * .2); m.material.opacity = Math.sin(u * Math.PI) * .22; }); },
    /* a slow tune from the gramophone */
    tune(song, gap, shift) { let next = .6, i = 0; return { begin() { next = .6; i = 0; }, tick(t) { if (t > next && note) { next = t + gap; note(song[i % song.length] + shift, i % 3 ? .05 : .09); i++; } } }; },
    /* four to the floor: kick on the beat, a hat between, and a bass line under it */
    beat(q) { if (sfx) sfx(q % 2 ? 'hat' : 'kick'); if (note && q % 2) note([-24, -24, -21, -24, -17, -19, -21, -19][(q >> 1) % 8], .1); if (note && q % 16 === 6) note([0, 3, 7, 10][(q >> 4) % 4], .05); } };
  const maker = (kind) => MAKE[kind] || (ROOMS[kind] && ((g) => ROOMS[kind](g, A)));
  function build(kind) { if (built[kind]) return built[kind]; const g = new THREE.Group(); g.core = new THREE.Group(); g.yard = new THREE.Group(); g.add(g.core, g.yard); built[kind] = Object.assign({ g }, maker(kind)(g)); g.visible = false; scene.add(g); return built[kind]; }

  /* the lute, held by whoever is playing: its strings run up towards the left hand */
  let lute = null;
  function instrument() {
    if (lute) return lute; const k = kit(); k.put('ball', '#a8642f', .3, .4, .17, 0, 0, 0); k.put('ball', '#e6b878', .27, .37, .09, 0, 0, .055); k.put('cyl', '#3a1d14', .085, .012, .085, 0, .05, .1, Math.PI / 2); k.box('#6d3a22', .12, .025, .02, 0, -.11, .1); k.box('#6d3a22', .045, .4, .035, 0, .36, .05); k.box('#4a2418', .07, .13, .03, 0, .6, .035, -.35); for (const a of [-1, 1]) for (const b of [.57, .62]) k.put('ball', '#f3ead6', .03, .02, .02, a * .045, b, .03); for (const a of [-.012, -.004, .004, .012]) k.box('#fff6e4', .003, .66, .003, a, .22, .108);
    lute = bake(k, new THREE.Group()); lute.position.set(-.05, 1.12, .235); lute.rotation.set(-.08, .12, -1.02); return lute;
  }

  /* place: { mid, side, reach } in the world; indoors only the part around the pair is shown */
  function show(kind, place, player, indoors) {
    const E = EVENINGS[kind] || {}; hide(); kind = E.set || kind; if (!maker(kind)) return null;
    const s = build(kind); now = s; last = 0; s.g.visible = true; s.g.yard.visible = !indoors; s.g.position.set(place.mid.x, E.lot ? 0 : indoors ? .04 : 0, place.mid.z); s.g.rotation.y = Math.atan2(place.side.x, place.side.z);
    const c = Math.cos(s.g.rotation.y), i = Math.sin(s.g.rotation.y); if (s.fit) s.fit((lx, lz) => { const wx = place.mid.x + lx * c + lz * i, wz = place.mid.z - lx * i + lz * c; return lz > (place.reach || 0) + 3.4 || solids.some((o) => Math.hypot(o.x - wx, o.z - wz) < o.r + .35); });
    /* no blades of grass through the quilt or the dance floor */
    const ahead = Math.max(place.reach || 0, kind === 'stargazing' ? 2.6 : 0); clearing.line.value.set(place.mid.x, place.mid.z, place.mid.x + place.side.x * ahead, place.mid.z + place.side.z * ahead); clearing.wide.value = E.lot || E.home ? -9 : kind === 'lanternWalk' ? 1.15 : 1.7; s.g.updateMatrixWorld(true); if (s.crowd) { if (!E.set) for (const p of s.crowd.all) p.busy = false; s.crowd.show(true); }
    if (kind === 'serenade' && player) player.add(instrument()); if (s.begin) s.begin(); s.tick(0, 0); return s;
  }
  function hide() { clearing.wide.value = -9; if (lute && lute.parent) lute.parent.remove(lute); if (now) { now.g.visible = false; if (now.crowd) now.crowd.show(false); } now = null; }
  /* somebody from the crowd, to dance with: the figure stops dancing by itself while busy */
  const crowd = (id) => { const s = build('clubNight'), n = s.crowd.all.find((p) => p.id === id) || s.crowd.add(id); for (const p of s.crowd.all) p.busy = p === n; return n; };
  return { crowd, show, hide, tick: (t) => { if (!now) return; now.tick(t, Math.max(0, Math.min(.06, t - last))); last = t; share().lamp.emissiveIntensity = 2 + Math.sin(t * 9) * .12 + Math.sin(t * 5.7) * .14; } };
}
