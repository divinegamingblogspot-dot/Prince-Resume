/* Phones play in landscape. We first ask the phone to turn the screen itself (full screen + orientation lock). Where that is not
   allowed, such as in Safari, the game is drawn turned by 90 degrees and every touch is translated, so holding the phone sideways just works. */
export function createLandscape({ box, touch, store }) {
  const small = () => Math.min(screen.width || innerWidth, screen.height || innerHeight) < 620, st = { turned: false, on: store.get('mk:w3:land') !== false }; let typing = false, asked = false, tick = 0;
  const active = () => touch && small() && document.body.classList.contains('g-playing') && document.contains(box);
  function fit() {
    const turn = active() && st.on && !typing && innerHeight > innerWidth; if (turn !== st.turned) { st.turned = turn; box.classList.toggle('w3-turn', turn); }
    const w = box.clientWidth, h = box.clientHeight, flat = (active() || !(touch && small())) && w > h && w >= 560; /* a wide box on a computer or tablet gets the same tidy layout as a phone held sideways */ box.classList.toggle('w3-land', flat); box.classList.toggle('w3-phone', active());
  }
  /* full screen and orientation lock are only allowed straight after a tap */
  async function lock() {
    if (asked || !active() || !st.on) return; asked = true;
    try { const root = document.documentElement, o = screen.orientation; if (!o || !o.lock) return; if (!document.fullscreenElement && root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' }); await o.lock('landscape'); } catch (e) { /* the turned view covers it */ } fit();
  }
  const tap = () => lock(), focus = (e) => { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName) && !/range|checkbox|color/.test(e.target.type || '')) { typing = true; fit(); } }, blur = () => { if (typing) { typing = false; setTimeout(fit, 120); } };
  if (!touch) { addEventListener('resize', fit); setTimeout(fit, 0); tick = setInterval(fit, 1000); }   /* touch screens get the same below */
  if (touch) { box.addEventListener('pointerup', tap); box.addEventListener('focusin', focus); box.addEventListener('focusout', blur); addEventListener('resize', fit); tick = setInterval(fit, 700); setTimeout(fit, 0); }
  return {
    fit, get turned() { return st.turned; }, get on() { return st.on; },
    set(on) { st.on = on; store.set('mk:w3:land', on); asked = false; if (!on) { try { screen.orientation.unlock(); } catch (e) { /* not locked */ } } else lock(); fit(); },
    /* where a touch is inside the game box, whichever way it is drawn */
    at(e) { if (st.turned) return { x: e.clientY, y: innerWidth - e.clientX }; const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; },
    /* the middle and half size of an element in the same coordinates */
    of(node) { const r = node.getBoundingClientRect(), c = this.at({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }); return { x: c.x, y: c.y, r: Math.min(r.width, r.height) / 2 }; },
    stop() { clearInterval(tick); removeEventListener('resize', fit); if (touch) { try { screen.orientation.unlock(); } catch (e) { /* not locked */ } if (document.fullscreenElement === document.documentElement) document.exitFullscreen().catch(() => {}); } },
  };
}
