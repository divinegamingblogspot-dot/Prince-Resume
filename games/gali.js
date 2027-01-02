/* Gali Monsters: a full game of its own in /games/gali-monsters/. The hub shows it in a frame and takes its score from messages. */
(function(){"use strict";
window.MKGames=window.MKGames||{};
window.MKGames['gali-monsters']=function(stage,api){
  var box=document.createElement('div'),f=document.createElement('iframe');
  box.className='w3 gali-frame';f.src='/games/gali-monsters/';f.title='Gali Monsters';f.allow='fullscreen; autoplay; gamepad; screen-wake-lock; web-share; screen-orientation';f.setAttribute('allowfullscreen','');
  f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#063a3c';
  var row=document.createElement('div'),full=document.createElement('button'),done=document.createElement('button'),now=0;
  row.className='g-row gali-row';full.type=done.type='button';full.className='g-btn g-alt';done.className='g-btn';full.textContent='⛶ Full screen';done.textContent='Save my score';
  full.onclick=function(){(f.requestFullscreen||f.webkitRequestFullscreen||function(){}).call(f);f.focus()};done.onclick=function(){keep();api.over(now)};
  row.append(full,done);box.appendChild(f);stage.append(box,row);
  /* the game saves by itself when its page is left */
  function keep(){try{f.contentWindow.dispatchEvent(new f.contentWindow.Event('pagehide'))}catch(e){}}
  function hear(e){if(e.source!==f.contentWindow||e.origin!==location.origin||!e.data||e.data.gali!==1)return;if(e.data.ready)box.classList.add('own-exit');if(e.data.exit){var x=box.querySelector('.w3-close');if(x)x.click();else api.over(now);return}if(typeof e.data.score==='number')api.score(now=Math.max(0,Math.round(e.data.score)))}
  addEventListener('message',hear);f.onload=function(){try{f.contentWindow.focus()}catch(e){}};
  return function(){removeEventListener('message',hear);keep();f.remove();box.remove();row.remove()};
};
})();
