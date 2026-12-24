/* Photo mode: the world holds still, you orbit, zoom, light and filter the shot, then save it as a PNG. */
const FILTERS = [['Natural', 'none'], ['Warm', 'sepia(.25) saturate(1.25)'], ['Cool', 'hue-rotate(-12deg) saturate(1.1) brightness(1.03)'], ['Film', 'contrast(1.12) sepia(.18) saturate(.9)'], ['Vivid', 'saturate(1.5) contrast(1.05)'], ['Mono', 'grayscale(1) contrast(1.15)']];
const POSES = ['Idle', 'Wave_Hello', 'Dance', 'Flirty', 'Laugh', 'Namaste', 'Think', 'Jump'];

export function createPhoto(x) {
  const { box, renderer, cam, hero, pipe, life, audio } = x;
  let on = false, v = null, drag = null, exposure = 1, hour = 0;
  const el = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; };
  const layer = el('div', 'w3-photo'), bar = el('div', 'w3-photo-bar'), open = el('button', 'w3-photo-open', '📷'); open.type = 'button'; open.setAttribute('aria-label', 'Photo mode');
  layer.hidden = true; layer.appendChild(bar); box.append(open, layer);
  const slider = (name, min, max, step, value, fn) => { const l = el('label', '', name), i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step; i.value = value; i.oninput = () => fn(Number(i.value)); l.appendChild(i); return l; };
  const select = (name, list, fn) => { const l = el('label', '', name), s = el('select'); for (const n of list) s.appendChild(el('option', '', n)); s.onchange = () => fn(s.selectedIndex); l.appendChild(s); return l; };
  let filter = 'none';
  function enter() {
    if (on) return; on = true; v = { yaw: x.yaw() , pitch: .18, far: 4.2, height: 1.2, fov: 45 }; exposure = renderer.toneMappingExposure; hour = life.hour(); filter = 'none';
    const shut = el('button', '', '● Save photo'), out = el('button', '', 'Close'), clean = el('button', '', 'Hide controls'); const more = el('a', '', 'Full photo studio ↗'); more.href = '/photo-studio'; more.target = '_blank'; more.rel = 'noopener'; shut.type = out.type = clean.type = 'button';
    shut.onclick = save; out.onclick = exit; clean.onclick = () => { bar.hidden = true; };
    bar.hidden = false; bar.replaceChildren(
      slider('Zoom', 1.4, 14, .1, v.far, (n) => { v.far = n; }), slider('Height', .2, 3, .05, v.height, (n) => { v.height = n; }), slider('Lens', 20, 80, 1, v.fov, (n) => { v.fov = n; }),
      slider('Exposure', .5, 1.8, .02, exposure, (n) => { renderer.toneMappingExposure = n; }), slider('Time of day', 0, 23.9, .1, hour, (n) => { life.setHour(n); }),
      select('Filter', FILTERS.map((f) => f[0]), (i) => { filter = FILTERS[i][1]; renderer.domElement.style.filter = filter === 'none' ? '' : filter; }),
      select('Pose', POSES, (i) => x.pose(POSES[i])), clean, shut, more, out);
    layer.hidden = false; box.classList.add('w3-shooting');
  }
  function exit() {
    if (!on) return; on = false; layer.hidden = true; box.classList.remove('w3-shooting'); renderer.domElement.style.filter = ''; renderer.toneMappingExposure = exposure; life.setHour(hour); x.pose('Idle'); cam.fov = 58; cam.updateProjectionMatrix();
  }
  function camera() {
    cam.position.set(hero.position.x - Math.sin(v.yaw) * Math.cos(v.pitch) * v.far, hero.position.y + v.height + Math.sin(v.pitch) * v.far, hero.position.z - Math.cos(v.yaw) * Math.cos(v.pitch) * v.far);
    cam.lookAt(hero.position.x, hero.position.y + v.height, hero.position.z); if (cam.fov !== v.fov) { cam.fov = v.fov; cam.updateProjectionMatrix(); }
  }
  /* the drawing buffer is only readable in the same task as the render */
  function save() {
    camera(); pipe.render(); const src = renderer.domElement, c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
    const g = c.getContext('2d'); if ('filter' in g) g.filter = filter; g.drawImage(src, 0, 0); g.filter = 'none';
    g.font = '600 ' + Math.round(c.height / 45) + 'px system-ui,sans-serif'; g.fillStyle = 'rgba(255,255,255,.75)'; g.textAlign = 'right'; g.fillText("Aiko's Quest · marketerr", c.width - 14, c.height - 14);
    const a = el('a'); a.href = c.toDataURL('image/png'); a.download = 'aiko-photo-' + Date.now() + '.png'; document.body.appendChild(a); a.click(); a.remove(); audio.sfx('shutter');
  }
  layer.onpointerdown = (e) => { if (e.target !== layer) return; { const p = x.at(e); drag = [p.x, p.y]; } layer.setPointerCapture(e.pointerId); bar.hidden = false; };
  layer.onpointermove = (e) => { if (!drag) return; const p = x.at(e); v.yaw -= (p.x - drag[0]) * .008; v.pitch = Math.max(-.12, Math.min(1.2, v.pitch + (p.y - drag[1]) * .004)); drag = [p.x, p.y]; };
  layer.onpointerup = layer.onpointercancel = () => { drag = null; };
  layer.onwheel = (e) => { e.preventDefault(); v.far = Math.max(1.4, Math.min(14, v.far + e.deltaY * .004)); };
  open.onclick = enter;
  return { enter, exit, camera, on: () => on };
}
