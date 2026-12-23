/* Extra shading and motion for Aiko in the site and admin viewer. Built into the top of vendor/nova-custom.js. */
import { aikoMotion, aikoShade } from './aiko-fx.js';
window.MKAikoFX = function (model) {
  const done = new Set();
  model.traverse((o) => { for (const m of [].concat(o.material || [])) {
    if (!m || done.has(m) || !m.isMeshStandardMaterial) continue; done.add(m);
    if (m.map) m.map.anisotropy = 16;
    if (/Eyes/.test(m.name)) { m.emissive.set('#ffffff'); m.emissiveMap = m.map; m.emissiveIntensity = .3; }
    else if (/Gold/.test(m.name)) { m.metalness = .8; m.roughness = .25; m.emissive.set('#ffb338'); m.emissiveIntensity = .2; }
    else if (!/Blush|Lashes|Teeth|Tongue/.test(m.name)) aikoShade(m, /Hair/.test(m.name), /Skin/.test(m.name));
    m.needsUpdate = true;
  } });
  return aikoMotion(model);
};
