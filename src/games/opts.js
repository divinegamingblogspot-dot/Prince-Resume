/* The picture settings a player can change by hand, kept on this device. No imports, so every module can read it first.
   What a graphics level may use at most is decided in post.js; these switches only turn parts of it off or choose between them. */
const KEY = 'mk:w3:fx';
export const CHOICES = { style: ['anime', 'mix', 'real'], smooth: ['msaa', 'fxaa', 'taa', 'off'], tone: ['filmic', 'agx', 'neutral'], lut: ['natural', 'cinema', 'golden', 'moonlit', 'film', 'vivid', 'noir'], camera: ['third', 'shoulder', 'first'], weather: ['auto', 'clear', 'rain', 'snow', 'petals', 'fireflies'] };
export const FIRST = { style: 'real', smooth: 'msaa', tone: 'filmic', lut: 'natural', camera: 'third', weather: 'auto', light: true, fog: true, mirror: true, expo: true, flare: true, lens: true, grain: true, blur: false, upscale: true, strands: true, physics: true, body: true, rails: true, mocap: true, detail: true, relief: true, glass: true };
let o = null; const heard = [];
export function opts() {
  if (o) return o; let raw = {}; try { raw = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* first visit or private mode */ }
  o = {}; for (const k in FIRST) o[k] = CHOICES[k] ? (CHOICES[k].includes(raw[k]) ? raw[k] : FIRST[k]) : typeof raw[k] === 'boolean' ? raw[k] : FIRST[k]; return o;
}
export function setOpt(k, v) { opts()[k] = v; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* private mode */ } for (const f of heard.slice()) f(k, v); }
export function setAll(p) { Object.assign(opts(), p); try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* private mode */ } for (const f of heard.slice()) f('*'); }
/* told whenever something changes; returns a function that stops listening */
export function onOpt(f) { heard.push(f); return () => { const i = heard.indexOf(f); if (i >= 0) heard.splice(i, 1); }; }
