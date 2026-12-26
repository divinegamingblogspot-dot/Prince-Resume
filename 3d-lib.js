/* marketerr: 3D element library. 34 models with metal, glass, light and shadow.
   This small file knows the list and puts a picture of the model on the page at once. The live 3D (vendor/models3d.js, built from
   src/js/models3d) is loaded only when a model is about to be seen, and only on devices that can draw it well; others keep the picture.
   Used by pages with a model switched on in /admin > 3D elements, by the show box (home-box.js) and by the admin panel.
   API: MK3D.list, MK3D.cats, MK3D.build(id,{size|scale|fill}), MK3D.mount([{id,p,s}]), MK3D.unmount(). */
(function () {
  'use strict';
  if (window.MK3D) return;
  var MAX = 6, ROOT = (function () { var s = document.currentScript; return s && s.src ? s.src.replace(/[^/]*$/, '') : '/'; })();
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var LIST = [
    ['Quantum Atom', 'Science'],
    ['Spiral Galaxy', 'Space'],
    ['Solar System Orrery', 'Space'],
    ['Wormhole Funnel', 'Space'],
    ['Orbital Station', 'Space'],
    ['Crystal Geode', 'Science'],
    ['Diamond Lattice', 'Science'],
    ['Mobius Ribbon', 'Geometry'],
    ['Hyperboloid Tower', 'Geometry'],
    ['Nested Polytope Core', 'Geometry'],
    ['Sierpinski Pyramid', 'Geometry'],
    ['Gimbal Engine', 'Machines'],
    ['Turbine Core', 'Machines'],
    ['Neural Network Sphere', 'Networks & Cities'],
    ['Holo City', 'Networks & Cities'],
    ['Data Globe', 'Networks & Cities'],
    ['Blockchain Ring', 'Networks & Cities'],
    ['Gear Train', 'Machines'],
    ['Pendulum Wave', 'Machines'],
    ['Fractal Tree', 'Nature'],
    ['Matrioshka Brain', 'Megastructures'],
    ['Birch Planet', 'Megastructures'],
    ['Nicoll-Dyson Beam', 'Megastructures'],
    ['Black Hole Civilization', 'Megastructures'],
    ['Orbital Ring', 'Megastructures'],
    ['Wormhole Gate', 'Megastructures'],
    ['Rocket Launch', 'Space'],
    ['Neutron Star', 'Space'],
    ['Radar Sweep', 'Machines'],
    ['Double Pendulum', 'Machines'],
    ['Menger Sponge', 'Geometry'],
    ['DNA Double Helix', 'Science'],
    ['Dyson Swarm Pulsar', 'Megastructures'],
    ['Space Elevator', 'Megastructures']
  ].map(function (x) { return { id: slug(x[0]), name: x[0], cat: x[1] }; }), BY = {}, CATS = [];
  LIST.forEach(function (e) { BY[e.id] = e; if (CATS.indexOf(e.cat) < 0) CATS.push(e.cat); });
  var DESC = {"quantum-atom": "A stylised atom: a dense nucleus ringed by electron shells. Real electrons sit in probability clouds, so tidy orbits are a simplification.", "spiral-galaxy": "Billions of stars arranged in spiral arms around a bright central bulge, the shape of galaxies like our Milky Way.", "solar-system-orrery": "An orrery is a mechanical model of the planets circling the Sun, each moving at its own speed.", "wormhole-funnel": "A theoretical tunnel through spacetime joining two distant points, drawn as a funnel. No wormhole has ever been observed.", "orbital-station": "A space station concept with a rotating habitat ring and solar panels, circling a planet.", "crystal-geode": "Crystals grow in clusters from mineral-rich water. A geode is a hollow rock lined with them.", "diamond-lattice": "The repeating crystal structure of diamond: every carbon atom bonds to four neighbours, which makes it extremely hard.", "mobius-ribbon": "A surface with only one side and one edge, made by giving a strip a half twist and joining its ends.", "hyperboloid-tower": "A curved tower built entirely from straight lines. The shape is strong and is used in cooling towers and some landmark buildings.", "nested-polytope-core": "Regular solid shapes nested inside one another, a classic picture of how shapes relate in geometry.", "sierpinski-pyramid": "A fractal made by removing the middle of a tetrahedron again and again, leaving smaller copies of itself.", "gimbal-engine": "Rings on pivots that keep an object level however the frame turns. Used in gyroscopes, compasses and camera stabilisers.", "turbine-core": "A bladed rotor that spins as air or fluid flows through it. It is the heart of jet engines and power plants.", "neural-network-sphere": "Layers of connected nodes: the structure behind artificial neural networks that learn patterns from data.", "holo-city": "A glowing city model with towers on a grid, a stylised picture of a connected smart city.", "data-globe": "A globe with data points and links across it, a way to picture worldwide connections and traffic.", "blockchain-ring": "Blocks linked in a ring, each pointing to the one before it, as in a blockchain ledger.", "gear-train": "Meshing gears pass motion and force along while changing speed and torque. The basis of clocks, cars and machines.", "pendulum-wave": "A row of pendulums with slightly different lengths drift in and out of step, making flowing wave patterns.", "fractal-tree": "A tree made from one repeating rule: every branch splits into smaller branches, so the parts resemble the whole.", "matrioshka-brain": "A hypothetical set of nested shells around a star that would use nearly all its energy for computing. Theoretical only.", "birch-planet": "A hypothetical engineered world: a shell built over a planet to multiply the living area. Theoretical only.", "nicoll-dyson-beam": "A hypothetical beam in which a swarm of solar collectors focuses the power of a whole star into one narrow stream. Theoretical only.", "black-hole-civilization": "A speculative idea of a civilization living around a black hole and drawing energy from the glowing disk of matter falling in.", "orbital-ring": "A hypothetical ring built in orbit around a planet that could carry structures and cables down to the ground. Theoretical only.", "wormhole-gate": "A speculative gateway where a wormhole would link two places in space. Purely theoretical.", "rocket-launch": "A rocket lifts off by burning fuel and throwing exhaust downward. The curve shows its path toward orbit.", "neutron-star": "The ultra-dense core left when a massive star collapses. A teaspoon of it would weigh billions of tonnes.", "radar-sweep": "A rotating beam that finds objects by bouncing radio waves off them, used in aviation, shipping and weather.", "double-pendulum": "A pendulum hung from another pendulum. Its motion is chaotic and never settles into a simple repeating pattern.", "menger-sponge": "A fractal cube with holes cut at every scale. In the limit it has infinite surface area but no volume.", "dna-double-helix": "Two strands twisting around each other, joined by base pairs: the shape of DNA, which carries genetic information.", "dyson-swarm-pulsar": "A hypothetical swarm of energy collectors orbiting a pulsar, a fast-spinning neutron star. Theoretical only.", "space-elevator": "A theoretical cable from the ground to a station in orbit, with climbers carrying cargo up. Not yet buildable."};

  /* can this device draw it well? (a real graphics chip, no data saver) */
  var good = null, engine = null;
  function able() {
    if (good !== null) return good; good = false;
    try {
      if ((navigator.connection && navigator.connection.saveData) || (navigator.deviceMemory && navigator.deviceMemory < 2)) return good;
      var x = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: !window.MK3D_ANY }); good = !!x; var e = x && x.getExtension('WEBGL_lose_context'); if (e) e.loseContext();
    } catch (_) {}
    return good;
  }
  function load() { if (!engine) engine = import(ROOT + 'vendor/models3d.js?v=3770cecd').catch(function (e) { engine = null; throw e; }); return engine; }

  function build(id, o) {
    var e = BY[id]; if (!e) return null; o = o || {};
    var box = document.createElement('div'), im = document.createElement('img'); box.className = 'k3-box' + (o.fill ? ' k3-fill' : ' s' + (o.size || 2)); box.setAttribute('data-k3', id); if (!o.label) box.setAttribute('aria-hidden', 'true');
    if (o.scale) box.style.setProperty('--s', o.scale); im.className = 'k3-img'; im.alt = o.label ? e.name : ''; im.decoding = 'async'; im.src = ROOT + 'images/3d/' + id + '.webp'; im.width = im.height = 560; im.draggable = false; box.append(im);
    if (!able()) return box;
    var going = false, start = function () { if (going) return; going = true; load().then(function (m) { if (!box.isConnected) { going = false; return; } var v = m.show(box, id, { c1: o.c1, c2: o.c2, zoom: o.zoom, grab: o.grab, fail: function () { box.classList.remove('live'); } }); box.classList.add('live'); box.mk3d = v; }).catch(function () {}); };
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); start(); } }, { rootMargin: '160px' }); io.observe(box); } else setTimeout(start, 60);
    return box;
  }
  var HOSTS = [], BOXES = [];
  function unmount() { BOXES.forEach(function (b) { if (b.mk3d) b.mk3d.stop(); }); HOSTS.forEach(function (h) { h.remove(); }); HOSTS = []; BOXES = []; }
  function host(kind) {
    var h;
    if (kind === 'banner') {
      var main = document.querySelector('main') || document.body, ref = main.querySelector('.inner-hero') || main.querySelector('section');
      var kept = main.querySelector('.k3-wait'); if (kept) kept.remove();
      h = document.createElement('section'); h.className = 'k3-banner'; h.setAttribute('aria-label', '3D models');
      if (ref && ref.parentNode) ref.parentNode.insertBefore(h, ref.nextSibling); else main.insertBefore(h, main.firstChild);
    } else { h = document.createElement('div'); h.className = 'k3-corner ' + (kind === 'right' ? 'r' : 'l'); h.setAttribute('aria-hidden', 'true'); document.body.appendChild(h); }
    return h;
  }
  function card(it, b) {
    var e = BY[it.id], c = document.createElement('article'), st = document.createElement('div'), inf = document.createElement('div'), h = document.createElement('h2'), t = document.createElement('span'), d = document.createElement('p');
    c.className = 'k3-card c' + (it.s >= 1 && it.s <= 4 ? Math.round(it.s) : 3); st.className = 'k3-stage'; inf.className = 'k3-info';
    h.textContent = e.name; t.className = 'k3-tag'; t.textContent = e.cat; d.textContent = DESC[e.id] || '';
    st.appendChild(b); inf.appendChild(t); inf.appendChild(h); inf.appendChild(d); c.appendChild(st); c.appendChild(inf); return c;
  }
  function mount(list) {
    unmount(); if (!list || !list.length) { var gap = document.querySelector('.k3-wait'); if (gap) gap.remove(); return; }
    var hosts = {};
    list.slice(0, MAX).forEach(function (it) {
      var kind = it.p === 'left' || it.p === 'right' ? it.p : 'banner', b;
      b = build(it.id, { size: it.s >= 1 && it.s <= 4 ? Math.round(it.s) : 3 }); if (!b) return;
      if (!hosts[kind]) { hosts[kind] = host(kind); HOSTS.push(hosts[kind]); }
      if (kind === 'banner') hosts[kind].appendChild(card(it, b)); else hosts[kind].appendChild(b); BOXES.push(b);
    });
  }
  window.MK3D = { list: LIST.map(function (e) { return { id: e.id, name: e.name, cat: e.cat, desc: DESC[e.id] || '' }; }), cats: CATS, build: build, mount: mount, unmount: unmount, able: able, load: load, max: MAX };
})();
