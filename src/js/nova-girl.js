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
  '.ng .hair{fill:url(#ngHair)}.ng .hairb{fill:url(#ngHairB)}.ng .strand{fill:none;stroke:#8f84ff;stroke-width:1.1;stroke-linecap:round;opacity:.55}.ng .skin{fill:url(#ngSkin)}.ng .skin2{fill:#f3c8b4}.ng .tee{fill:#f4f6fb}.ng .lash{fill:none;stroke:#2a1a3a;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.ng .ink{fill:none;stroke:#3a2430;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
  '.ng .acc{fill:var(--theme-accent,#6aa6ff)}.ng .accs{stroke:var(--theme-accent,#6aa6ff)}.ng .white{fill:#fff}' +
  '.ng .blush{opacity:.5;transition:opacity .3s}.ng .blush ellipse{fill:#ff8fa6}' +
  '.ng .iris{fill:url(#ngIris)}.ng .pup{fill:#160f3a}.ng .hl{fill:#fff}' +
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
  '.ng .brow{fill:none;stroke:#2c2480;stroke-width:1.9;stroke-linecap:round;transition:transform .25s}' +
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
    var s = side === 'l' ? -1 : 1, cy = 64.5;
    return '<g class="eye ' + side + '"><g class="e-open">' +
      '<path d="M' + (cx - 10.5) + ' ' + cy + ' Q' + cx + ' ' + (cy - 12) + ' ' + (cx + 10.5) + ' ' + cy + ' Q' + cx + ' ' + (cy + 11.5) + ' ' + (cx - 10.5) + ' ' + cy + 'Z" class="white"/>' +
      '<g class="look"><ellipse cx="' + cx + '" cy="' + (cy + .6) + '" rx="8.4" ry="10.2" class="iris"/><ellipse cx="' + cx + '" cy="' + (cy + 1.2) + '" rx="3.6" ry="5.4" class="pup"/>' +
      '<path d="M' + (cx - 7) + ' ' + (cy + 5) + ' Q' + cx + ' ' + (cy + 11) + ' ' + (cx + 7) + ' ' + (cy + 5) + '" fill="none" stroke="#9ff3ff" stroke-width="1.6" opacity=".55"/>' +
      '<ellipse cx="' + (cx - 2.6) + '" cy="' + (cy - 3.6) + '" rx="2.7" ry="3.1" class="hl"/><circle cx="' + (cx + 3.2) + '" cy="' + (cy + 4.6) + '" r="1.35" class="hl"/><circle cx="' + (cx + 1.2) + '" cy="' + (cy + .6) + '" r=".7" class="hl"/></g>' +
      '<path d="M' + (cx - 11.4) + ' ' + (cy + .6) + ' Q' + (cx - 5) + ' ' + (cy - 11.6) + ' ' + cx + ' ' + (cy - 12) + ' Q' + (cx + 6) + ' ' + (cy - 11.6) + ' ' + (cx + 11.4) + ' ' + (cy - .4) + '" class="lash"/>' +
      '<path d="M' + (cx + s * 9.6) + ' ' + (cy - 2.6) + ' L' + (cx + s * 13.4) + ' ' + (cy - 5.4) + '" class="lash" style="stroke-width:2.2"/>' +
      '<path d="M' + (cx - 7) + ' ' + (cy + 8.2) + ' Q' + cx + ' ' + (cy + 11.6) + ' ' + (cx + 7) + ' ' + (cy + 8.2) + '" class="ink" style="stroke-width:.9;opacity:.5"/>' +
      '<path d="M' + (cx - 8) + ' ' + (cy - 11.6) + ' Q' + cx + ' ' + (cy - 15) + ' ' + (cx + 8) + ' ' + (cy - 11.6) + '" class="ink" style="stroke-width:.9;opacity:.28"/></g>' +
      '<path class="e-closed lash" d="M' + (cx - 9) + ' ' + (cy + 3) + ' Q' + cx + ' ' + (cy - 7) + ' ' + (cx + 9) + ' ' + (cy + 3) + '"/>' +
      '<path class="e-wink lash" d="M' + (cx - 9) + ' ' + (cy + 1) + ' Q' + cx + ' ' + (cy + 9) + ' ' + (cx + 9) + ' ' + (cy + 1) + '"/>' +
      '<path class="e-heart" fill="#ff4f79" d="M' + cx + ' ' + (cy + 12) + ' C' + (cx - 14) + ' ' + (cy + 2) + ' ' + (cx - 8) + ' ' + (cy - 10) + ' ' + cx + ' ' + (cy - 3) + ' C' + (cx + 8) + ' ' + (cy - 10) + ' ' + (cx + 14) + ' ' + (cy + 2) + ' ' + cx + ' ' + (cy + 12) + 'Z"/></g>';
  };
  var svg =
  '<svg class="ng" viewBox="0 0 120 150" role="img" aria-label="Nova, the site assistant" xmlns="http://www.w3.org/2000/svg">' +
  '<defs>' +
  '<radialGradient id="ngIris" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#b9fbff"/><stop offset=".35" stop-color="#4fd2e8"/><stop offset=".72" stop-color="#4a6fe0"/><stop offset="1" stop-color="#3a2a9c"/></radialGradient>' +
  '<linearGradient id="ngHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5cf0"/><stop offset=".5" stop-color="#4b3fc4"/><stop offset="1" stop-color="#2c2480"/></linearGradient>' +
  '<linearGradient id="ngHairB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b31a8"/><stop offset="1" stop-color="#1f1a63"/></linearGradient>' +
  '<linearGradient id="ngSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0e6"/><stop offset="1" stop-color="#ffd9c8"/></linearGradient>' +
  '<linearGradient id="ngLip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8fa6"/><stop offset="1" stop-color="#e8607f"/></linearGradient>' +
  '</defs>' +
  /* long back hair */
  '<g class="tailL"><path class="hairb" d="M30 50 C12 60 6 96 12 128 C16 142 24 146 30 138 C28 118 30 100 36 84Z"/><path d="M22 70 C18 92 18 112 22 130" class="strand"/></g>' +
  '<g class="tailR"><path class="hairb" d="M90 50 C108 60 114 96 108 128 C104 142 96 146 90 138 C92 118 90 100 84 84Z"/><path d="M98 70 C102 92 102 112 98 130" class="strand"/></g>' +
  '<path class="hairb" d="M27 62 C20 14 100 14 93 62 L94 108 Q60 122 26 108Z"/>' +
  /* slim torso: cropped jacket over white tee */
  '<g class="arm l"><path d="M40 114 Q27 119 24 138" fill="none" class="accs" stroke-width="9.5" stroke-linecap="round"/><path d="M40 114 Q27 119 24 138" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="2.2" stroke-linecap="round" transform="translate(-2 0)"/><g><ellipse cx="23.5" cy="142" rx="5" ry="5.6" class="skin"/></g></g>' +
  '<path class="tee" d="M43 108 L44 150 L76 150 L77 108Z"/>' +
  '<path class="acc" d="M36 150 L37 121 Q38 108 49 105 L55 108 L52 150Z"/><path class="acc" d="M84 150 L83 121 Q82 108 71 105 L65 108 L68 150Z"/>' +
  '<path d="M50 105 Q60 114 70 105 L66 104 Q60 109 54 104Z" fill="#fff" opacity=".95"/>' +
  '<path d="M52 108 L52 128 M68 108 L68 128" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".85"/>' +
  '<circle cx="60" cy="133" r="7.2" class="white"/><circle cx="60" cy="133" r="7.2" fill="none" class="accs" stroke-width="1.2"/><text x="60" y="137" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="800" font-size="10" fill="#222">N</text>' +
  '<g class="arm r"><path d="M80 114 Q93 119 96 138" fill="none" class="accs" stroke-width="9.5" stroke-linecap="round"/><path d="M80 114 Q93 119 96 138" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="2.2" stroke-linecap="round" transform="translate(2 0)"/><g><ellipse cx="96.5" cy="142" rx="5" ry="5.6" class="skin"/></g></g>' +
  '<path d="M53 88 L53 104 Q60 109 67 104 L67 88Z" class="skin2"/><path d="M53 96 Q60 101 67 96" fill="none" stroke="#e9b9a4" stroke-width="1.4" opacity=".7"/>' +
  /* head */
  '<g class="head">' +
  '<g class="ahoge"><path d="M60 22 C55 10 65 4 71 11" fill="none" stroke="#5b4bd0" stroke-width="3" stroke-linecap="round"/></g>' +
  '<path class="skin" d="M27 62 C27 40 44 33 60 33 C76 33 93 40 93 62 C93 78 82 92 72 96 Q60 102 48 96 C38 92 27 78 27 62Z"/>' +
  '<path d="M27 64 C28 78 38 92 48 96 Q54 98 58 98.5 C46 95 33 86 30 72Z" fill="#f3c2ad" opacity=".45"/>' +
  '<ellipse cx="28.5" cy="66" rx="3.2" ry="5" class="skin"/><ellipse cx="91.5" cy="66" rx="3.2" ry="5" class="skin"/>' +
  '<g class="blush"><ellipse cx="38" cy="76" rx="7" ry="3.8"/><ellipse cx="82" cy="76" rx="7" ry="3.8"/></g>' +
  '<path d="M34.5 75.5 l2 -3 M38 76.5 l2 -3 M41.5 77 l2 -3 M78.5 77 l2 -3 M82 76.5 l2 -3 M85.5 75.5 l2 -3" stroke="#ff6f8f" stroke-width=".9" stroke-linecap="round" opacity=".55"/>' +
  eye(44, 'l') + eye(76, 'r') +
    '<path d="M60 70.5 q-1.6 1.6 0 2.4" class="ink" style="stroke-width:1.1;opacity:.5"/>' +
  /* mouths */
  '<g class="m m-smile"><path class="ink" d="M53 79 Q60 85.5 67 79" style="stroke-width:2.1"/><path d="M52.2 78.4 l-1.4 -1.4 M67.8 78.4 l1.4 -1.4" class="ink" style="stroke-width:1.4"/></g>' +
  '<g class="m m-open"><path d="M52.5 77.5 Q60 92 67.5 77.5 Q60 79.5 52.5 77.5Z" fill="#8a1f45" stroke="#3a2430" stroke-width="1.8" stroke-linejoin="round"/><path d="M54.5 78.4 Q60 80.4 65.5 78.4 L65 80 Q60 81.6 55 80Z" fill="#fff"/><path d="M55.5 85.5 Q60 90 64.5 85.5 Q60 83 55.5 85.5Z" fill="url(#ngLip)"/></g>' +
  '<g class="m m-tongue"><path d="M53 78.5 Q60 86 67 78.5" class="ink" style="stroke-width:2.1"/><path d="M60 83 Q61 90 66 88.5 Q67.6 84 64 82Z" fill="#ff8fa6" stroke="#3a2430" stroke-width="1.4"/></g>' +
  '<g class="m m-o"><ellipse cx="60" cy="82" rx="3.6" ry="5" fill="#8a1f45" stroke="#3a2430" stroke-width="1.8"/></g>' +
  '<g class="m m-flat"><path class="ink" d="M55.5 81 L64.5 81"/></g>' +
  '<g class="m m-talk"><ellipse cx="60" cy="81" rx="4.6" ry="4" fill="#8a1f45" stroke="#3a2430" stroke-width="1.8"/></g>' +
  '<g class="m m-smile2"><path class="ink" d="M54 79.5 Q60 84.5 66 79.5"/></g>' +
  '<g class="m m-wavy"><path class="ink" d="M52 81 q3 -4 6 0 t6 0 t6 0"/></g>' +
  '<g class="m m-sad"><path class="ink" d="M54.5 83 Q60 77.5 65.5 83"/></g>' +
  /* bangs: side-swept with strand detail, long face-framing locks */
  '<path class="hair" d="M25 66 C18 20 102 20 95 66 C94 52 92 44 88 39 C85 48 79 51 73 51 C70 46 65 42 58 40 C55 45 48 50 41 51 C35 49 31 45 29 39 C26 46 25 55 25 66Z"/>' +
  '<path d="M52 28 C46 34 42 42 41 50 M70 28 C76 34 80 42 82 48" class="strand"/>' +
  '<path class="hair" d="M27 64 C23 78 24 96 30 112 C34 100 34 84 33 66Z"/><path class="hair" d="M93 64 C97 78 96 96 90 112 C86 100 86 84 87 66Z"/>' +
  '<path d="M33 40 Q27 52 26 63" stroke="#63e6ec" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M36 40 Q30 51 29 61" stroke="#c5fbff" stroke-width="1" stroke-linecap="round" fill="none" opacity=".8"/>' +
  '<path class="brow l" d="M33.5 49.5 Q43 44 53 47.4"/><path class="brow r" d="M67 47.4 Q77 44 86.5 49.5"/>' +
  '<g class="pin"><path d="M88 32 l2.4 5.2 5.6 .7 -4.1 3.9 1 5.6 -4.9 -2.7 -4.9 2.7 1 -5.6 -4.1 -3.9 5.6 -.7Z" fill="#ffd45e" stroke="#c8932a" stroke-width=".9"/></g>' +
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
