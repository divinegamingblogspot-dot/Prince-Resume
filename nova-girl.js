/* Nova's look: an original anime-style girl, drawn as inline SVG (no image files). Emotions follow the existing
   #pageBot data-mood / data-expression values, so every Nova trigger (clicks, chat, scroll, thinking) animates her.
   Only transform/opacity animation; eyes follow the pointer; fully static under prefers-reduced-motion. */
(function () {
  'use strict';
  var root = document.getElementById('pageBot'), chara = root && root.querySelector('.bot-character');
  if (!chara || chara.querySelector('.ng')) return;
  var css = '#pageBot .bot-character>*:not(.ng){display:none!important}' +
  '#pageBot .bot-character{animation:none!important;width:100%!important;height:100%!important;left:0!important;right:0!important;bottom:0!important;transform:none!important}' +
  '#pageBot .bot-shadow{display:block!important}' +
  '.ng{position:absolute;left:50%;bottom:0;width:112px;height:140px;margin-left:-56px;overflow:visible;pointer-events:none;transform-origin:50% 95%;animation:ngFloat 4s ease-in-out infinite}' +
  '.ng *{transform-box:fill-box}' +
  '.ng .hair{fill:#7a4a3a}.ng .hair2{fill:#5e362a}.ng .skin{fill:#ffe3d4}.ng .skin2{fill:#f6c9b6}.ng .ink{fill:none;stroke:#3a2430;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
  '.ng .acc{fill:var(--theme-accent,#6aa6ff)}.ng .accs{stroke:var(--theme-accent,#6aa6ff)}.ng .white{fill:#fff}' +
  '.ng .blush{fill:#ff8fa6;opacity:.42;transition:opacity .3s}' +
  '.ng .iris{fill:url(#ngIris)}.ng .pup{fill:#1d1238}.ng .hl{fill:#fff}' +
  /* groups that swap per mood */
  '.ng .e-closed,.ng .e-heart,.ng .e-wink,.ng .m,.ng .fx,.ng .a2{display:none}.ng .m-smile{display:block}' +
  '.ng .look{transform:translate(var(--lx,0px),var(--ly,0px));transition:transform .12s linear}' +
  '.ng .eye .e-open{transform-origin:50% 55%}.ng.blink .eye .e-open{animation:ngBlink .2s 1}' +
  '.ng .head{transform-origin:50% 100%}.ng.nod .head{animation:ngNod 1.4s ease-in-out 1}' +
  '.ng .ahoge{transform-origin:50% 100%}.ng.wig .ahoge{animation:ngAhoge 1.1s ease-in-out 1}' +
  '.ng .tailL{transform-origin:100% 0}.ng .tailR{transform-origin:0 0}.ng.wig .tailL{animation:ngSway 1.6s ease-in-out 1}.ng.wig .tailR{animation:ngSway 1.6s ease-in-out 1 reverse}' +
  '.ng .pin{transform-origin:50% 50%}.ng.wig .pin{animation:ngTwinkle 1.2s ease-in-out 1}' +
  '.ng .arm{transform-box:view-box}.ng .arm.r{transform-origin:82px 114px}.ng .arm.l{transform-origin:38px 114px}' +
  '#pageBot.ng-wave .ng .arm.r{animation:ngWave 1.2s ease-in-out 3}' +
  '#pageBot:hover .ng .arm.r{animation:ngWave 1.2s ease-in-out 2}' +
  '.ng .brow{fill:none;stroke:#4a2e2a;stroke-width:2.2;stroke-linecap:round;transition:transform .25s}' +
  /* ---- moods ---- */
  '[data-mood="happy"] .ng .m-smile,[data-mood="idle"] .ng .m-open,[data-mood="surprised"] .ng .m-smile,[data-mood="love"] .ng .m-smile,[data-mood="wink"] .ng .m-smile,[data-mood="excited"] .ng .m-smile,[data-mood="thinking"] .ng .m-smile,[data-mood="speaking"] .ng .m-smile,[data-mood="confused"] .ng .m-smile,[data-mood="concerned"] .ng .m-smile,[data-mood="listening"] .ng .m-smile{display:none}' +
  '[data-mood="happy"] .ng .m-open{display:block}[data-mood="idle"] .ng .m-smile{display:block}' +
  /* wink */
  '[data-mood="wink"] .ng .m-tongue{display:block}[data-mood="wink"] .ng .eye.r .e-open{display:none}[data-mood="wink"] .ng .eye.r .e-wink{display:block}[data-mood="wink"] .ng .head{transform:rotate(-5deg);animation:none}' +
  /* surprised */
  '[data-mood="surprised"] .ng .m-o{display:block}[data-mood="surprised"] .ng .eye .e-open{transform:scale(1.14);animation:none}[data-mood="surprised"] .ng .pup{transform:scale(.7);transform-origin:center}[data-mood="surprised"] .ng .brow{transform:translateY(-5px)}[data-mood="surprised"] .ng .fx-bang{display:block;animation:ngPop .5s ease-out both}[data-mood="surprised"] .ng{animation:ngHop .5s ease-out 1}' +
  /* love */
  '[data-mood="love"] .ng .eye .e-open{display:none}[data-mood="love"] .ng .eye .e-heart{display:block;animation:ngBeat .8s ease-in-out 5}[data-mood="love"] .ng .m-open{display:block}[data-mood="love"] .ng .m-smile{display:none}[data-mood="love"] .ng .blush{opacity:.8}[data-mood="love"] .ng .fx-heart{display:block}' +
  /* thinking */
  '[data-mood="thinking"] .ng .m-flat{display:block}[data-mood="thinking"] .ng .look{--lx:4px;--ly:-4px}[data-mood="thinking"] .ng .head{transform:rotate(4deg);animation:none}[data-mood="thinking"] .ng .brow.r{transform:translateY(-4px) rotate(-8deg)}[data-mood="thinking"] .ng .fx-dots{display:block}[data-mood="thinking"] .ng .fx-dots g{animation:ngDots 1.2s 4}' +
  /* speaking */
  '[data-mood="speaking"] .ng .m-talk{display:block;animation:ngTalk .28s ease-in-out infinite alternate;transform-origin:50% 30%}' +
  /* listening */
  '[data-mood="listening"] .ng .m-smile2{display:block}[data-mood="listening"] .ng .head{transform:rotate(-4deg);animation:none}' +
  /* excited */
  '[data-mood="excited"] .ng .e-open{display:none}[data-mood="excited"] .ng .eye .e-closed{display:block}[data-mood="excited"] .ng .m-open{display:block}[data-mood="excited"] .ng .m-smile{display:none}[data-mood="excited"] .ng .fx-spark{display:block}[data-mood="excited"] .ng .arm.r,[data-mood="excited"] .ng .arm.l{animation:ngWave .9s ease-in-out infinite}[data-mood="excited"] .ng .arm.l{animation-name:ngWaveL}[data-mood="excited"] .ng{animation:ngBounce .5s ease-in-out infinite}' +
  /* confused */
  '[data-mood="confused"] .ng .m-wavy{display:block}[data-mood="confused"] .ng .brow.l{transform:translateY(-4px) rotate(10deg)}[data-mood="confused"] .ng .brow.r{transform:translateY(1px) rotate(8deg)}[data-mood="confused"] .ng .head{transform:rotate(7deg);animation:none}[data-mood="confused"] .ng .fx-q{display:block;animation:ngPop .6s ease-out both}[data-mood="confused"] .ng .look{--lx:-3px}' +
  /* concerned */
  '[data-mood="concerned"] .ng .m-sad{display:block}[data-mood="concerned"] .ng .brow.l{transform:translateY(-2px) rotate(-14deg)}[data-mood="concerned"] .ng .brow.r{transform:translateY(-2px) rotate(14deg)}[data-mood="concerned"] .ng .fx-sweat{display:block;animation:ngDrip 1.6s ease-in infinite}' +
  '[data-mood="wink"] .ng .fx-spark{display:block}' +
  '[data-mood="love"] .ng .fx-heart g{animation:ngRise 1.6s ease-out 2}[data-mood="love"] .ng .fx-heart g:nth-child(2){animation-delay:.6s}' +
  '[data-mood="excited"] .ng .fx-spark g,[data-mood="wink"] .ng .fx-spark g{animation:ngTwinkle .8s ease-in-out 3}[data-mood="excited"] .ng .fx-spark g:nth-child(2),[data-mood="wink"] .ng .fx-spark g:nth-child(2){animation-delay:.3s}' +
  '@keyframes ngFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}' +
  '@keyframes ngBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}' +
  '@keyframes ngNod{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}' +
  '@keyframes ngAhoge{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(7deg)}}' +
  '@keyframes ngSway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}' +
  '@keyframes ngTwinkle{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.25);opacity:.75}}' +
  '@keyframes ngWave{0%,100%{transform:rotate(0)}15%,45%,75%{transform:rotate(-95deg)}30%,60%,90%{transform:rotate(-125deg)}}@keyframes ngWaveL{0%,100%{transform:rotate(0)}15%,45%,75%{transform:rotate(95deg)}30%,60%,90%{transform:rotate(125deg)}}' +
  '@keyframes ngBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}' +
  '@keyframes ngDots{0%,100%{opacity:.25}50%{opacity:1}}' +
  '@keyframes ngTalk{from{transform:scaleY(.45)}to{transform:scaleY(1.15)}}' +
  '@keyframes ngBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}' +
  '@keyframes ngHop{0%{transform:translateY(0)}40%{transform:translateY(-10px)}100%{transform:translateY(0)}}' +
  '@keyframes ngPop{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}' +
  '@keyframes ngRise{0%{transform:translateY(8px) scale(.6);opacity:0}30%{opacity:1}100%{transform:translateY(-16px) scale(1);opacity:0}}' +
  '@keyframes ngDrip{0%{transform:translateY(-3px);opacity:0}30%{opacity:1}100%{transform:translateY(10px);opacity:0}}' +
  '@media(prefers-reduced-motion:reduce){.ng,.ng *{animation:none!important;transition:none!important}}';
  var st = document.createElement('style'); st.id = 'nova-girl-style'; st.textContent = css; document.head.append(st);

  var eye = function (cx, side) {
    return '<g class="eye ' + side + '"><g class="e-open">' +
      '<ellipse cx="' + cx + '" cy="68" rx="9" ry="11.5" class="white"/>' +
      '<g class="look"><ellipse cx="' + cx + '" cy="69" rx="7.4" ry="10" class="iris"/><ellipse cx="' + cx + '" cy="70" rx="3.6" ry="5.4" class="pup"/>' +
      '<ellipse cx="' + (cx - 2.6) + '" cy="64" rx="2.6" ry="3" class="hl"/><circle cx="' + (cx + 3) + '" cy="74" r="1.4" class="hl"/></g>' +
      '<path d="M' + (cx - 9.5) + ' 62 Q' + cx + ' 53 ' + (cx + 9.5) + ' 62" class="ink" style="stroke-width:3.2"/></g>' +
      '<path class="e-closed ink" d="M' + (cx - 8) + ' 69 Q' + cx + ' 59 ' + (cx + 8) + ' 69" style="stroke-width:3"/>' +
      '<path class="e-wink ink" d="M' + (cx - 8) + ' 68 Q' + cx + ' 76 ' + (cx + 8) + ' 68" style="stroke-width:3"/>' +
      '<path class="e-heart" fill="#ff4f79" d="M' + cx + ' 78 C' + (cx - 14) + ' 68 ' + (cx - 8) + ' 56 ' + cx + ' 63 C' + (cx + 8) + ' 56 ' + (cx + 14) + ' 68 ' + cx + ' 78Z"/></g>';
  };
  var svg =
  '<svg class="ng" viewBox="0 0 120 150" role="img" aria-label="Nova, the site assistant" xmlns="http://www.w3.org/2000/svg">' +
  '<defs><radialGradient id="ngIris" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="#7fe0f0"/><stop offset=".55" stop-color="#4b7de8"/><stop offset="1" stop-color="#6a3fc4"/></radialGradient></defs>' +
  /* back hair + side tails */
  '<g class="tailL"><path class="hair2" d="M24 60 C8 66 6 96 14 116 C22 112 26 100 28 86Z"/></g>' +
  '<g class="tailR"><path class="hair2" d="M96 60 C112 66 114 96 106 116 C98 112 94 100 92 86Z"/></g>' +
  '<path class="hair2" d="M22 62 C16 18 104 18 98 62 L100 100 Q88 112 76 100 L44 100 Q32 112 20 100Z"/>' +
  /* body: hoodie */
  '<g class="arm l"><path d="M40 114 Q22 118 19 140" fill="none" class="accs" stroke-width="12" stroke-linecap="round"/><circle cx="19" cy="143" r="6" class="skin"/></g>' +
  '<path class="acc" d="M32 150 L33 122 Q34 108 48 106 L72 106 Q86 108 87 122 L88 150Z"/>' +
  '<path d="M48 106 Q60 118 72 106" fill="#fff" opacity=".9"/><path d="M52 112 L50 128 M68 112 L70 128" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>' +
  '<circle cx="60" cy="136" r="8" class="white"/><text x="60" y="140" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="800" font-size="11" fill="#222">N</text>' +
  '<g class="arm r"><path d="M80 114 Q98 118 101 140" fill="none" class="accs" stroke-width="12" stroke-linecap="round"/><circle cx="101" cy="143" r="6" class="skin"/></g>' +
  '<rect x="52" y="96" width="16" height="14" rx="6" class="skin2"/>' +
  /* head */
  '<g class="head">' +
  '<g class="ahoge"><path d="M60 26 C54 12 66 6 72 14" fill="none" stroke="#7a4a3a" stroke-width="3.4" stroke-linecap="round"/></g>' +
  '<ellipse cx="60" cy="66" rx="35" ry="32" class="skin"/>' +
  '<ellipse cx="26" cy="68" rx="4" ry="6" class="skin"/><ellipse cx="94" cy="68" rx="4" ry="6" class="skin"/>' +
  '<ellipse cx="36" cy="80" rx="7" ry="4.2" class="blush"/><ellipse cx="84" cy="80" rx="7" ry="4.2" class="blush"/>' +
  eye(44, 'l') + eye(76, 'r') +
  '<path class="brow l" d="M36 52 Q44 48 52 51"/><path class="brow r" d="M68 51 Q76 48 84 52"/>' +
  /* mouths */
  '<g class="m m-smile"><path class="ink" d="M53 84 Q60 91 67 84"/></g>' +
  '<g class="m m-open"><path d="M52 82 Q60 98 68 82Z" fill="#7a1f3a" stroke="#3a2430" stroke-width="2" stroke-linejoin="round"/><path d="M55 90 Q60 94 65 90 Q60 87 55 90Z" fill="#ff8fa6"/></g>' +
  '<g class="m m-tongue"><path d="M53 83 Q60 91 67 83" class="ink"/><path d="M60 88 Q61 95 66 93 Q68 88 64 86Z" fill="#ff8fa6" stroke="#3a2430" stroke-width="1.6"/></g>' +
  '<g class="m m-o"><ellipse cx="60" cy="87" rx="4.2" ry="5.6" fill="#7a1f3a" stroke="#3a2430" stroke-width="2"/></g>' +
  '<g class="m m-flat"><path class="ink" d="M55 86 L65 86"/></g>' +
  '<g class="m m-talk"><ellipse cx="60" cy="86" rx="5" ry="4.4" fill="#7a1f3a" stroke="#3a2430" stroke-width="2"/></g>' +
  '<g class="m m-smile2"><path class="ink" d="M54 84 Q60 89 66 84"/></g>' +
  '<g class="m m-wavy"><path class="ink" d="M52 86 q3 -4 6 0 t6 0 t6 0"/></g>' +
  '<g class="m m-sad"><path class="ink" d="M54 88 Q60 82 66 88"/></g>' +
  /* bangs, front hair, pin */
  '<path class="hair" d="M23 66 C17 22 103 22 97 66 C95 54 91 46 85 43 C84 50 82 54 79 56 C76 50 72 46 68 44 C66 50 64 53 60 55 C56 53 54 50 52 44 C48 46 44 50 41 56 C38 54 36 50 35 43 C29 46 25 54 23 66Z"/>' +
  '<path d="M33 40 Q28 52 27 62" stroke="#63e6ec" stroke-width="3.4" stroke-linecap="round" fill="none"/>' +
  '<g class="pin"><path d="M88 34 l2.6 5.6 6 .8 -4.4 4.2 1.1 6 -5.3 -2.9 -5.3 2.9 1.1 -6 -4.4 -4.2 6 -.8Z" fill="#ffd45e" stroke="#c8932a" stroke-width="1"/></g>' +
  '</g>' +
  /* effects */
  '<g class="fx fx-heart"><g><path fill="#ff4f79" d="M100 40 c-6 -5 -2 -11 0 -8 c2 -3 6 3 0 8Z"/></g><g><path fill="#ff7aa0" d="M16 46 c-5 -4 -2 -9 0 -6 c2 -3 5 2 0 6Z"/></g></g>' +
  '<g class="fx fx-dots"><g><circle cx="92" cy="30" r="2.4" fill="currentColor"/></g><g style="animation-delay:.2s"><circle cx="100" cy="24" r="2.8" fill="currentColor"/></g><g style="animation-delay:.4s"><circle cx="109" cy="16" r="3.3" fill="currentColor"/></g></g>' +
  '<g class="fx fx-bang"><path d="M104 14 l3 14 M104 33 l0 3" stroke="#ff5a6a" stroke-width="4" stroke-linecap="round"/></g>' +
  '<g class="fx fx-q"><text x="98" y="30" font-size="26" font-weight="800" font-family="Space Grotesk,sans-serif" fill="#8a6af0">?</text></g>' +
  '<g class="fx fx-sweat"><path d="M100 50 q-6 10 0 13 q6 -3 0 -13Z" fill="#7fd6ff" stroke="#3b8fc4" stroke-width="1.2"/></g>' +
  '<g class="fx fx-spark"><g><path d="M14 28 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" fill="#ffd45e"/></g><g><path d="M104 22 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6Z" fill="#fff4b0" stroke="#e8b830" stroke-width=".6"/></g></g>' +
  '</svg>';
  chara.insertAdjacentHTML('beforeend', svg);
  root.style.color = root.style.color || 'var(--theme-text,#333)';
  if (!root.dataset.mood) root.dataset.mood = 'idle';

  /* a little life without a permanent animation loop: short one-shot animations on a timer (SVG animations force layout every frame, so none run forever) */
  var lifeT, idleMoods = { idle: 1, happy: 1 };
  function life() {
    if (!document.hidden && idleMoods[root.dataset.mood || 'idle']) {
      svgE.classList.add('blink'); setTimeout(function () { svgE.classList.remove('blink'); }, 260);
      if (Math.random() < .45) { var k = Math.random() < .5 ? 'wig' : 'nod'; svgE.classList.add(k); setTimeout(function () { svgE.classList.remove(k); }, 1800); }
    }
    lifeT = setTimeout(life, 2800 + Math.random() * 3200);
  }
  var svgE = chara.querySelector('.ng'); if (!window.matchMedia('(prefers-reduced-motion:reduce)').matches) lifeT = setTimeout(life, 2200);
  /* temporary moods fall back to idle so nothing animates forever */
  var revT, temp = { wink: 1, surprised: 1, love: 1, excited: 1, confused: 1, concerned: 1, speaking: 1, listening: 1 };
  new MutationObserver(function () { clearTimeout(revT); var m = root.dataset.mood; if (temp[m]) revT = setTimeout(function () { if (temp[root.dataset.mood]) { root.dataset.mood = 'idle'; if (root.dataset.expression) root.dataset.expression = 'idle'; } }, m === 'speaking' ? 2600 : 3800); }).observe(root, { attributes: true, attributeFilter: ['data-mood'] });
  /* wave hello once */
  root.classList.add('ng-wave'); setTimeout(function () { root.classList.remove('ng-wave'); }, 3600);
  /* eyes follow the pointer (desktop, cheap: one rAF-throttled handler) */
  var fine = window.matchMedia('(pointer:fine)').matches, reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches, svgEl = svgE, ticking = false, px = 0, py = 0;
  if (fine && !reduce) document.addEventListener('pointermove', function (e) {
    px = e.clientX; py = e.clientY; if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false; var r = svgEl.getBoundingClientRect(); if (!r.width) return;
      var dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * .45), d = Math.max(60, Math.hypot(dx, dy));
      svgEl.style.setProperty('--lx', (dx / d * 3.2).toFixed(2) + 'px'); svgEl.style.setProperty('--ly', (dy / d * 3.2).toFixed(2) + 'px');
    });
  }, { passive: true });
})();
