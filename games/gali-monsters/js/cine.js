// Story cinematics, ambient life, the battle wipe and catch celebrations.
import * as THREE from 'three';
import { G, H, $, show, toast, Sound, sheet } from './stage.js';

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
// [sky top, sky bottom, orb, [hinglish title, lines], [english], [hindi]]
const CH = [
  ['#2b1055', '#e8762a', '#ffe8a0', ['Khaali Diary', 'Dadi ki diary gayab hai. Aur uske saare panne ab khaali pade hain.', 'Gali mein kuch ajeeb sarsarahat hai, Kabir.'], ['The Empty Diary', 'Dadi’s diary is gone, and its pages are blank.', 'Something is rustling in the lane, Kabir.'], ['खाली डायरी', 'दादी की डायरी गायब है। उसके पन्ने खाली पड़े हैं।', 'गली में कुछ अजीब सरसराहट है, कबीर।']],
  ['#1d4e89', '#f4a261', '#fff1c1', ['Dadi ka Raaz', 'Dadi aangan mein baithi hain, jaise kab se intezaar kar rahi ho.', 'Har monster ek kahani hai. Kahaniyan khul gayi hain.'], ['Dadi’s Secret', 'Dadi waits in the courtyard, as if she knew.', 'Every monster is a story, and the stories are loose.'], ['दादी का राज़', 'दादी आँगन में बैठी हैं, जैसे कब से इंतज़ार हो।', 'हर मॉन्स्टर एक कहानी है। कहानियाँ खुल गई हैं।']],
  ['#118ab2', '#ffd166', '#ffffff', ['Thandi Chai', 'Raju ka chulha jal raha hai, par paani ubalta hi nahi.', 'Kisi ko garmi bahut pasand aa gayi hai.'], ['The Cold Chai', 'Raju’s stove burns, yet the water will not boil.', 'Somebody has grown very fond of the heat.'], ['ठंडी चाय', 'राजू का चूल्हा जल रहा है, पर पानी उबलता नहीं।', 'किसी को गर्मी बहुत पसंद आ गई है।']],
  ['#0a9396', '#e9d8a6', '#fff6c8', ['Stumps ke Peeche', 'Chintu ke paas bhi ek matka hai. Aur bahut saara ghamand.', 'Pehli asli takkar.'], ['Behind the Stumps', 'Chintu has a matka too, and plenty of swagger.', 'Your first real face-off.'], ['स्टंप के पीछे', 'चिंटू के पास भी एक मटका है। और बहुत घमंड।', 'पहली असली टक्कर।']],
  ['#3a0ca3', '#f72585', '#ffd6ff', ['Parchhai', 'Sharma ji ne raat ko ek badi parchhai dekhi.', 'Use dhoondne ke liye dost chahiye. Teen alag dost.'], ['The Shadow', 'Sharma ji saw a very large shadow last night.', 'To find it you need friends. Three of them.'], ['परछाईं', 'शर्मा जी ने रात को एक बड़ी परछाईं देखी।', 'उसे ढूँढने के लिए तीन अलग दोस्त चाहिए।']],
  ['#03071e', '#5a189a', '#e0e7ff', ['Raat Aa Gayi', 'Streetlight ek ek karke bujh rahi hain.', 'Park mein koi kahani suna raha hai. Khud ko.'], ['Nightfall', 'The streetlights go out, one by one.', 'In the park, someone is telling a story. To herself.'], ['रात आ गई', 'स्ट्रीटलाइट एक-एक करके बुझ रही हैं।', 'पार्क में कोई खुद को कहानी सुना रहा है।']],
  ['#10002b', '#3c096c', '#caf0f8', ['Raatori', 'Usne diary churayi nahi thi. Use bas koi sunane wala chahiye tha.', 'Samne jao. Darr ke bhi.'], ['Raatori', 'She never stole the diary. She wanted someone to read to her.', 'Face her, even if you are scared.'], ['रातोरी', 'उसने डायरी चुराई नहीं थी। उसे बस कोई सुनाने वाला चाहिए था।', 'सामने जाओ। डरते हुए भी।']],
  ['#10002b', '#3c096c', '#caf0f8', ['Raatori', 'Park ke andhere mein do aankhen chamak rahi hain.', 'Himmat rakho.'], ['Raatori', 'Two eyes shine in the dark of the park.', 'Hold your nerve.'], ['रातोरी', 'पार्क के अंधेरे में दो आँखें चमक रही हैं।', 'हिम्मत रखो।']],
  ['#f77f00', '#fcbf49', '#fff3b0', ['Ghar Wapsi', 'Diary haath mein hai. Dadi darwaze par khadi hain.', 'Kuch kahaniyan lautne ke baad shuru hoti hain.'], ['Homecoming', 'The diary is in your hands. Dadi is at the door.', 'Some stories start after you come home.'], ['घर वापसी', 'डायरी हाथ में है। दादी दरवाज़े पर हैं।', 'कुछ कहानियाँ लौटने के बाद शुरू होती हैं।']],
  ['#0077b6', '#ff9e00', '#ffffff', ['Poora Sheher', 'Aath Ustad, sau se zyada kahaniyan, aur ek khula sheher.', 'Chalo, Kabir. Raasta tumhara hai.'], ['The Whole City', 'Eight Ustads, many stories and an open city.', 'Go, Kabir. The road is yours.'], ['पूरा शहर', 'आठ उस्ताद, ढेरों कहानियाँ और खुला शहर।', 'चलो कबीर, रास्ता तुम्हारा है।']],
  ['#1f5a3a', '#f2d48a', '#fff6d8', ['Chaar Mohar', 'Dadi ke nakshe par chaar jagah dheere dheere mit rahi hain.', 'Pehla raasta train ka hai. Chai ki khushboo ki taraf.'], ['The Four Seals', 'Four places on Dadi’s map are slowly fading.', 'The first road is by rail, towards the smell of tea.'], ['चार मोहर', 'दादी के नक्शे पर चार जगहें धीरे-धीरे मिट रही हैं।', 'पहला रास्ता रेल का है। चाय की ख़ुशबू की तरफ़।']],
  ['#0b1030', '#e0256a', '#5fe3ff', ['Raat ka Sheher', 'Metro Nagar mein har signboard apna naam bhool gaya hai.', 'Kisi ko phir se batti jalani hogi.'], ['The City of Night', 'In Metro Nagar every signboard has forgotten its name.', 'Somebody has to turn the lights back on.'], ['रात का शहर', 'मेट्रो नगर में हर साइनबोर्ड अपना नाम भूल गया है।', 'किसी को फिर से बत्ती जलानी होगी।']],
  ['#1a0808', '#ff6a1a', '#ffd24a', ['Aag ka Dweep', 'Samundar ke beech ek pahaad hai jo neend mein bolta hai.', 'Kisi ne uski kahani churane ki koshish ki hai.'], ['The Island of Fire', 'Far out at sea there is a mountain that talks in its sleep.', 'Someone has tried to steal its story.'], ['आग का द्वीप', 'समंदर के बीच एक पहाड़ है जो नींद में बोलता है।', 'किसी ने उसकी कहानी चुराने की कोशिश की है।']],
  ['#4a6ad8', '#f8d8f0', '#ffffff', ['Baadalon ke Upar', 'Ek pankh, jo hawa se bhi halka hai. Ek darbar, jahan koi nahi gaya.', 'Upar dekho, Kabir.'], ['Above the Clouds', 'One feather, lighter than air. One court, where nobody has been.', 'Look up, Kabir.'], ['बादलों के ऊपर', 'एक पंख, जो हवा से भी हल्का है। एक दरबार, जहाँ कोई नहीं गया।', 'ऊपर देखो, कबीर।']],
  ['#7a2fb0', '#ffb81f', '#fff8e0', ['Jo Yaad Hai', 'Naksha poora hua. Har jagah ka naam, har naam ki ek kahani.', 'Aur ek kahani abhi bhi sun rahi hai. Raat ko, baadalon ke upar.'], ['What We Remember', 'The map is whole. Every place has a name, every name a story.', 'And one story is still listening. At night, above the clouds.'], ['जो याद है', 'नक्शा पूरा हुआ। हर जगह का नाम, हर नाम की एक कहानी।', 'और एक कहानी अब भी सुन रही है। रात को, बादलों के ऊपर।']],
  ['#7a2fb0', '#f2b32a', '#fff1c1', ['Nani ke Postcard', 'Saat card. Saat naam. Pachaas saal ki der.', 'Kavya ke jhole mein ab kisi aur ki yaadein hain.'], ['Nani’s Postcards', 'Seven cards. Seven names. Fifty years late.', 'Kavya’s bag now carries someone else’s memories.'], ['नानी के पोस्टकार्ड', 'सात कार्ड। सात नाम। पचास साल की देर।', 'काव्या के झोले में अब किसी और की यादें हैं।']],
  ['#1a0f3a', '#c9185b', '#ffd6a0', ['Adhe Raste', 'Har card ke saath jhola halka hota hai. Dil bhaari.', 'Agla naam pahaad ka hai. Aakhri card Nani ne apne paas rakha hai.'], ['Halfway', 'With every card the bag grows lighter, and the heart heavier.', 'The mountain is next. Nani is keeping the last card herself.'], ['आधे रास्ते', 'हर कार्ड के साथ झोला हल्का होता है। दिल भारी।', 'अगला नाम पहाड़ का है। आखिरी कार्ड नानी ने अपने पास रखा है।']],
  ['#f2762a', '#ffd07a', '#ffffff', ['Der se Pahunchi Chitthi', 'Der se pahunchi chitthi bhi pahunchti hai.', 'Aur ab Kavya apna pehla card likh rahi hai. Aaj hi post karegi.'], ['A Letter, Late', 'A letter that arrives late still arrives.', 'And now Kavya is writing her own first card. She will post it today.'], ['देर से पहुँची चिट्ठी', 'देर से पहुँची चिट्ठी भी पहुँचती है।', 'और अब काव्या अपना पहला कार्ड लिख रही है। आज ही पोस्ट करेगी।']],
];
const css = document.createElement('style');
css.textContent = `
#film{position:fixed;inset:0;z-index:9;overflow:hidden;display:grid;align-content:end;text-align:center;cursor:pointer;animation:fin .6s both;color:#fff6e4}
#film svg{position:absolute;inset:-4%;width:108%;height:108%;animation:ken 12s ease-out both}
#film .t{position:relative;padding:60px 22px calc(34px + env(safe-area-inset-bottom));background:linear-gradient(0deg,rgba(6,4,14,.92) 55%,transparent)}
#film small{display:block;color:var(--gold);font-weight:800;font-size:17px;animation:up .7s .3s both}
#film h2{margin:0 0 8px;font-size:clamp(34px,9cqmin,72px);line-height:1.05;font-weight:800;text-shadow:0 4px 0 var(--pink);animation:up .7s .55s both}
#film p{margin:6px auto;max-width:36ch;font-size:clamp(18px,2.8cqmin,23px);line-height:1.35;animation:up .8s 1.3s both}#film p+p{animation-delay:2.6s;color:#ffe3b0}
#film em{display:block;margin-top:14px;font-style:normal;font-size:14px;opacity:.7;animation:up .6s 3.4s both}
#vo{position:absolute;right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));z-index:1;min-height:44px;padding:3px 16px 0;border-radius:12px;background:rgba(6,4,14,.6);font-weight:700;color:#fff6e4}#film .pot{animation:float 4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
#film .spark{animation:rise 5s linear infinite}
@keyframes fin{from{opacity:0}}@keyframes ken{from{scale:1}to{scale:1.12}}@keyframes up{from{opacity:0;translate:0 24px}}
@keyframes float{50%{translate:0 -22px;rotate:8deg}}@keyframes rise{from{translate:0 0;opacity:1}to{translate:20px -420px;opacity:0}}
#wipe{position:fixed;inset:0;z-index:8;pointer-events:none;background:repeating-conic-gradient(from 0deg,var(--pink) 0 15deg,#0d2a30 15deg 30deg);animation:wipe .9s cubic-bezier(.7,0,.3,1) forwards}
@keyframes wipe{0%{clip-path:circle(0 at 50% 50%);rotate:0deg}45%{clip-path:circle(120% at 50% 50%)}100%{clip-path:circle(0 at 50% 50%);rotate:90deg}}
.conf{position:fixed;z-index:8;top:-14px;width:9px;height:14px;border-radius:2px;pointer-events:none;animation:conf 1.9s cubic-bezier(.3,.6,.7,1) forwards}
@keyframes conf{to{translate:var(--dx) 105cqh;rotate:720deg;opacity:.4}}
#title h1{animation:up .9s cubic-bezier(.2,1.4,.4,1) both}#title p{animation:up .9s .2s both}#start{animation:up .9s .35s both}`;
document.head.append(css);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const art = ([top, bot, orb], n) => {
  let b = '', x = -20; for (let i = 0; x < 820; i++) { const w = 46 + (i * 37 + n * 13) % 50, h = 110 + (i * 71 + n * 29) % 190; b += `<rect x="${x}" y="${640 - h}" width="${w}" height="${h + 400}" fill="#170d24"/>`; for (let y = 660 - h; y < 620; y += 30) for (let u = x + 9; u < x + w - 12; u += 20) if ((u + y + i) % 3 === 0) b += `<rect x="${u}" y="${y}" width="8" height="12" rx="2" fill="#ffc857"/>`; x += w + 4; }
  let s = ''; for (let i = 0; i < 26; i++) s += `<circle class="spark" style="animation-delay:${-(i * .41) % 5}s" cx="${(i * 173 + n * 61) % 800}" cy="${520 + (i * 47) % 300}" r="${2 + i % 3}" fill="#ffd66b"/>`;
  return `<svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${top}"/><stop offset=".72" stop-color="${bot}"/></linearGradient></defs><rect width="800" height="900" fill="url(#sk)"/><circle cx="${180 + n * 53 % 440}" cy="190" r="74" fill="${orb}"/><circle cx="${180 + n * 53 % 440}" cy="190" r="120" fill="${orb}" opacity=".18"/>${b}<g class="pot"><ellipse cx="400" cy="370" rx="66" ry="58" fill="#b5532c"/><rect x="366" y="300" width="68" height="24" rx="8" fill="#c9683c"/><path d="M338 370q62 26 124 0" stroke="#ffb81f" stroke-width="8" fill="none"/><circle cx="378" cy="358" r="11" fill="#fff"/><circle cx="422" cy="358" r="11" fill="#fff"/><circle cx="380" cy="360" r="5" fill="#1d1210"/><circle cx="420" cy="360" r="5" fill="#1d1210"/></g>${s}</svg>`;
};
let filming = false;
export function film(n) {
  const c = CH[Math.min(n, CH.length - 1)]; if (!c || filming) return Promise.resolve();
  const lang = G.S.opts.lang, [title, a, b] = c[lang === 'english' ? 4 : lang === 'hindi' ? 5 : 3], back = G.mode;
  filming = true; G.mode = 'talk'; G.halt();
  const e = document.createElement('div'); e.id = 'film'; e.setAttribute('role', 'dialog');
  e.innerHTML = `${art(c, n)}<div class="t"><small>${lang === 'hindi' ? 'कहानी' : 'Kahani'} · ${n + 1}</small><h2>${esc(title)}</h2><p>${esc(a)}</p><p>${esc(b)}</p><em>${lang === 'english' ? 'Tap to continue' : 'Aage badhne ke liye tap karo'}</em></div>`;
  const vo = document.createElement('button'); vo.id = 'vo'; const von = () => G.S.opts.film !== false, lab = () => { vo.textContent = von() ? 'Voice on' : 'Voice off'; }; lab(); vo.onclick = (ev) => { ev.stopPropagation(); G.S.opts.film = !von(); lab(); von() ? speak() : G.hush?.(); }; e.append(vo); const speak = () => G.narrate?.(`${title}. ${a} ${b}`, lang);
  document.body.append(e); G.tuneKey = 'k' + n; Sound.play('quest'); if (von()) setTimeout(() => { if (e.isConnected) speak(); }, 700);
  return new Promise((res) => {
    const t0 = performance.now();
    const done = (ev) => { ev?.preventDefault(); if (performance.now() - t0 < 600) return; removeEventListener('keydown', key, true); e.remove(); G.hush?.(); G.tuneKey = null; filming = false; G.mode = back; res(); };
    const key = (ev) => { ev.stopImmediatePropagation(); if (['Enter', 'Space', 'Escape', 'KeyE'].includes(ev.code)) done(ev); };
    e.addEventListener('click', done); addEventListener('keydown', key, true);
  });
}
G.film = film;

// "Kahani" button: watch any chapter reached so far
const kb = document.createElement('button'); kb.id = 'bStory'; kb.textContent = 'Kahani';
$('#tools .row').append(kb);
kb.onclick = async () => {
  if (G.mode !== 'play') return; const s = G.S, lang = s.opts.lang, at = Math.min(s.ch, 9);
  G.mode = 'menu';
  const list = []; for (let i = 0; i <= at; i++) if (i !== 7) list.push({ i, t: CH[i][lang === 'english' ? 4 : lang === 'hindi' ? 5 : 3][0], s: CH[i][lang === 'english' ? 4 : lang === 'hindi' ? 5 : 3][1], dot: CH[i][1] });
  if (s.ch >= 9) for (const [q, need] of [[10, 1], [11, 4], [12, 8], [13, 10], [14, 13]]) if ((s.x.arc || 0) >= need) list.push({ i: q, t: CH[q][lang === 'english' ? 4 : lang === 'hindi' ? 5 : 3][0], s: CH[q][lang === 'english' ? 4 : lang === 'hindi' ? 5 : 3][1], dot: CH[q][1] });
  if (s.x.hero === 'kavya') { list.length = 0; for (const [q, need] of [[15, 2], [16, 8], [17, 11]]) if ((s.x.kv || 0) >= need) list.push({ i: q, t: CH[q][lang === 'english' ? 4 : lang === 'hindi' ? 5 : 3][0], s: CH[q][lang === 'english' ? 4 : lang === 'hindi' ? 5 : 3][1], dot: CH[q][1] }); } const k = await sheet('Kahani', list); G.mode = 'play'; if (k >= 0) film(list[k].i);
};

// ---------- fireflies at night, petals by day
const N = 90, geo = new THREE.BufferGeometry(), pos = new Float32Array(N * 3), seed = [];
for (let i = 0; i < N; i++) { seed.push([Math.random() * 6.28, Math.random(), Math.random()]); pos.set([(Math.random() - .5) * 18, Math.random() * 3, (Math.random() - .5) * 18], i * 3); }
geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const dot = document.createElement('canvas'); dot.width = dot.height = 32; { const g = dot.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, '#fff'); r.addColorStop(.35, 'rgba(255,255,255,.8)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); }
const mat = new THREE.PointsMaterial({ size: .07, map: new THREE.CanvasTexture(dot), transparent: true, depthWrite: false, color: '#ffd9e6' }), life = new THREE.Points(geo, mat); life.frustumCulled = false;
let T = 0, mode = '', caught = null;
H.tick.push((dt) => {
  const s = G.S, p = G.hero.root.position; T += dt;
  if (!life.parent) G.scene.add(life);
  const night = s.hour > 18.4 || s.hour < 5.6;
  life.visible = !calm && !G.W.inside(p.x, p.y, p.z) && !G.W.R.cold && (G.W.storm || 0) < .3;
  if (life.visible) {
    mat.color.set(night ? '#d8ff6a' : '#ffb7c9'); mat.size = night ? .09 : .055; mat.blending = night ? THREE.AdditiveBlending : THREE.NormalBlending;
    for (let i = 0; i < N; i++) {
      const j = i * 3, [a, b, c] = seed[i];
      pos[j] += Math.sin(T * (.4 + b) + a) * dt * .35 + (night ? 0 : dt * .25); pos[j + 2] += Math.cos(T * (.3 + c) + a) * dt * .35;
      pos[j + 1] += night ? Math.sin(T * (1 + b) + a) * dt * .25 : -dt * (.18 + c * .2);
      if (pos[j + 1] < p.y + .05 || pos[j + 1] > p.y + 4.5 || Math.abs(pos[j] - p.x) > 10 || Math.abs(pos[j + 2] - p.z) > 10) { pos[j] = p.x + (Math.random() - .5) * 18; pos[j + 2] = p.z + (Math.random() - .5) * 18; pos[j + 1] = p.y + (night ? .3 + Math.random() * 2 : 1 + Math.random() * 3); }
    }
    geo.attributes.position.needsUpdate = true;
  }
  // battle wipe and catch confetti
  if (G.mode !== mode) { if (G.mode === 'battle' && !calm) { const w = document.createElement('div'); w.id = 'wipe'; document.body.append(w); setTimeout(() => w.remove(), 950); G.buzz?.([30, 50, 60]); } mode = G.mode; }
  const n = s.stats.caught; if (caught !== null && n === caught + 1) { G.buzz?.([25, 40, 25, 40, 80]); if (!calm) for (let i = 0; i < 70; i++) { const c = document.createElement('i'); c.className = 'conf'; c.style.cssText = `left:${Math.random() * 100}vw;background:hsl(${Math.random() * 360} 90% 62%);animation-delay:${Math.random() * .5}s;--dx:${(Math.random() - .5) * 160}px`; document.body.append(c); setTimeout(() => c.remove(), 2600); } } caught = n;
  // a new chapter gets its own cinematic, once
  if (G.mode === 'play' && !filming && (s.flags.cine ?? -1) < s.ch && s.ch !== 7) { const first = s.flags.cine === undefined; s.flags.cine = s.ch; if (!(first && s.ch >= 9)) film(s.ch); G.save(); }
});
