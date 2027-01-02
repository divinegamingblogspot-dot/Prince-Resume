/* The installed app: nothing but the game. A loading screen that lights a rope of lanterns while files arrive, then the real village behind
   the title, and one tap to begin. Used by /aiko when it was opened from the home screen or from the Android app (html has the class a-app). */
(function(){"use strict";
var html=document.documentElement;if(!html.classList.contains('a-app'))return;
var TIPS=['Two different elements on one enemy react. Fire and water make steam.','Hold Jump in the air to unfold the glider.','A dodge at the very last moment slows time down.','Boxes and pots can be lifted. Attack throws them.','Hold the attack button, wait for the ring, then let go.','The sun, the rain and the hour change who you meet in the village.','Run down a hill and jump: the glider carries you much further.','Friends remember what you did together. Ask them.','Two tall rocks stand in every region, with something on top.','Menu, Settings, Picture: choose the look that suits your device.','Motes of light belong to the shrine. It makes you stronger.','Press 📷 at any time. The world waits while you pose.'];
/* ---------- the Android app keeps its own copy of the saves: the browser part writes localStorage to disk only about once a minute ---------- */
(function(){
  var A=window.MKApk,S='mk:stamp';if(!A||!A.keep)return;
  function mine(k){return /^mk:/.test(k)&&k!==S}
  function all(){var v={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(mine(k))v[k]=localStorage.getItem(k)}return v}
  try{var c=JSON.parse(A.kept()||'null'),here=Number(localStorage.getItem(S))||0;if(c&&c.at>here){Object.keys(all()).forEach(function(k){if(!(k in c.v))localStorage.removeItem(k)});for(var k in c.v)localStorage.setItem(k,c.v[k]);localStorage.setItem(S,c.at);if(window.console)console.info('saves: newer copy of the app used')}}catch(e){}
  function put(){setTimeout(function(){try{var at=Math.max(Date.now(),(Number(localStorage.getItem(S))||0)+1);if(A.keep(JSON.stringify({at:at,v:all()})))localStorage.setItem(S,at)}catch(e){}},0)}
  addEventListener('pagehide',put);addEventListener('mk-keep',put);document.addEventListener('visibilitychange',function(){if(document.hidden)put()});
})();
var $=function(s){return root.querySelector(s)},root=document.getElementById('a-boot'),fill=0,want=0,raf=0,tip=Math.floor(Math.random()*TIPS.length),tipT=0,state='load',ctl=null,leaving=0;
if(!root)return;
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
/* ---------- the rope of lanterns ---------- */
var N=9,rope=$('.a-rope'),lamps=[];
(function(){var s='<svg viewBox="0 0 900 118" aria-hidden="true"><path class="a-line" d="M6 14 Q 450 96 894 14"/>';for(var i=0;i<N;i++){var u=(i+.5)/N,x=6+888*u,y=(1-u)*(1-u)*14+2*u*(1-u)*96+u*u*14;s+='<g class="a-lamp" style="--d:'+(i*.37%1.9).toFixed(2)+'s;transform-origin:'+x.toFixed(1)+'px '+y.toFixed(1)+'px" transform-box="view-box"><path class="a-line" d="M'+x+' '+y+'v9"/><circle class="a-halo" cx="'+x+'" cy="'+(y+27)+'" r="30"/><rect class="a-cap" x="'+(x-8)+'" y="'+(y+8)+'" width="16" height="4" rx="1.5"/><path class="a-paper" d="M'+(x-9)+' '+(y+12)+'h18q9 15 0 30h-18q-9 -15 0 -30z"/><path class="a-rib" d="M'+(x-13)+' '+(y+22)+'h26M'+(x-13)+' '+(y+32)+'h26"/><rect class="a-cap" x="'+(x-7)+'" y="'+(y+42)+'" width="14" height="4" rx="1.5"/></g>'}
  rope.innerHTML=s+'</svg>';lamps=[].slice.call(rope.querySelectorAll('.a-lamp'))})();
function paint(){for(var i=0;i<N;i++){var k=Math.max(0,Math.min(1,fill*N-i));lamps[i].style.setProperty('--on',k.toFixed(2))}$('.a-pc').textContent=Math.floor(fill*100)+'%';rope.setAttribute('aria-valuenow',Math.floor(fill*100))}
function loop(t){raf=requestAnimationFrame(loop);if(fill<want){fill=Math.min(want,fill+Math.max(.002,(want-fill)*.09));paint()}if(t-tipT>5600){tipT=t;nextTip()}}
function nextTip(){var p=$('.a-tip');p.classList.add('out');setTimeout(function(){tip=(tip+1)%TIPS.length;p.textContent=TIPS[tip];p.classList.remove('out')},380)}
function say(t){$('.a-what').textContent=t}
function mb(n){return (n/1048576).toFixed(1)}
var upd=false;
function sound(on){put('mk:app:mute',on?'0':'1');var b=$('.a-sound');b.textContent=on?'Sound on':'Sound off';b.setAttribute('aria-pressed',String(on));window.MKMute=!on}
$('.a-tip').textContent=TIPS[tip];paint();raf=requestAnimationFrame(loop);sound(get('mk:app:mute')!=='1');
$('.a-sound').onclick=function(e){e.stopPropagation();sound(window.MKMute)};
$('.a-low').onclick=function(e){e.stopPropagation();var on=get('mk:w3:light')!=='1';put('mk:w3:light',on?'1':'0');low()};
function low(){var on=get('mk:w3:light')==='1';$('.a-low').textContent=on?'Low data: on':'Low data: off';$('.a-low').setAttribute('aria-pressed',String(on))}low();
$('.a-account').onclick=function(e){e.stopPropagation();if(!window.MKCloud||!MKCloud.overlay)return;var v=h('div','a-sheet'),b=h('div','a-card'),x=h('button','a-x','✕');x.type='button';x.setAttribute('aria-label','Close');v.append(b);b.append(x);var body=h('div');b.append(body);var back=MKCloud.overlay(body);x.onclick=function(){back();v.remove()};v.onclick=function(q){q.stopPropagation()};root.append(v)};

/* ---------- from the first file to the first step ---------- */
function begin(o){
  cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);state='load';root.className='';root.hidden=false;fill=want=0;paint();ctl=null;html.classList.remove('a-on');$('.a-fail').hidden=true;
  upd=!o.have&&(get('mk:app:had')==='1'||!!get('mk:w3:quest'));if(o.have)put('mk:app:had','1');
  say(o.have?'Opening the village':upd?'New version: downloading '+mb(o.size)+' MB':'First visit: downloading '+mb(o.size)+' MB, once');
  o.load(function(k,got,total){want=Math.max(want,k*.72);if(!o.have)say((upd?'Updating the game: ':'Downloading ')+mb(got)+' of '+mb(total)+' MB')}).then(function(files){
    want=.76;say('Lighting the lanterns');
    return o.launch(files,{title:true,step:function(k){want=Math.max(want,.76+k*.2)},ready:function(c){ctl=c;want=1;say('Ready');var t0=Date.now();(function wait(){if(fill<.995&&Date.now()-t0<1600)return setTimeout(wait,60);title()})()}});
  }).then(function(){put('mk:app:had','1')}).catch(function(e){if(window.console)console.warn('app start',e);fail(o)});
}
function fail(o){say(navigator.onLine===false?'No connection':'The village could not be reached');var f=$('.a-fail');f.hidden=false;f.onclick=function(){begin(o)}}
function title(){if(state!=='load')return;state='title';root.classList.add('t-title');root.focus({preventScroll:true})}
function enter(){
  if(state!=='title'||!ctl)return;state='play';root.classList.add('t-out');html.classList.add('a-on');
  try{var d=document.documentElement;if(!/source=apk/.test(location.search)&&!document.fullscreenElement&&d.requestFullscreen&&matchMedia('(pointer:coarse)').matches)d.requestFullscreen({navigationUI:'hide'}).then(function(){return screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')}).catch(function(){})}catch(e){}
  ctl.begin();setTimeout(function(){root.hidden=true;cancelAnimationFrame(raf)},1100);
}
root.addEventListener('click',enter);root.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.tagName!=='BUTTON'){e.preventDefault();enter()}});addEventListener('keydown',function(e){if(state==='title'&&!root.querySelector('.a-sheet')&&/^(Enter|Space)$/.test(e.code)&&!/^(BUTTON|INPUT)$/.test(document.activeElement.tagName)){e.preventDefault();enter()}});
/* a run was finished: the result on a card, then straight on */
function end(panel,again){state='end';root.hidden=false;root.className='t-end';var c=h('div','a-card a-result');c.append(h('h2','','Run saved'),panel);var b=h('button','a-go2','Play on');b.type='button';b.onclick=function(e){e.stopPropagation();c.remove();again()};c.append(b);c.onclick=function(e){e.stopPropagation()};root.append(c);b.focus()}

/* ---------- the Android app: its version, and the last update by hand for apps from before the updater ---------- */
(function(){
  var A=window.MKApk,tools=$('.a-tools'),b;
  if(A&&A.canUpdate&&A.canUpdate()){b=h('button','a-ver','App '+A.version());b.type='button';b.setAttribute('aria-label','App version '+A.version()+', check for update');b.onclick=function(e){e.stopPropagation();A.check()};tools.append(b);return}
  if(A||!/source=apk/.test(location.search))return;
  /* those apps were each signed with their own key, so Android refuses a newer one over them: account first, then a fresh install */
  fetch('/games/aikos-quest/download/version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(n){
    if(!n||!n.code)return;
    function card(){
      if(root.querySelector('.a-sheet'))return;
      var v=h('div','a-sheet'),c=h('div','a-card a-move'),x=h('button','a-x','✕'),ol=h('ol'),s1=h('li'),s2=h('li'),g=h('button','a-go2','Get the new app ('+mb(n.size)+' MB)'),a=h('button','a-go2 a-plain','Open my account');
      x.type=g.type=a.type='button';x.setAttribute('aria-label','Close');
      s1.append(h('b','','Keep your progress. '),'Sign in under Account and wait for “Saved”.');s2.append(h('b','','Change the app. '),'Download the new one, remove this one, open the file, and sign in again.');ol.append(s1,s2);
      c.append(x,h('h2','','New app: move once'),h('p','','This old app cannot update itself. After this change, updates come by themselves.'),ol,a,g);v.append(c);
      x.onclick=function(){v.remove()};v.onclick=function(q){q.stopPropagation()};a.onclick=function(){v.remove();$('.a-account').click()};
      g.onclick=function(){location.href='https://github.com/divinegamingblogspot-dot/Prince-Resume/releases/download/aiko-apk/aikos-quest.apk'};root.append(v);
    }
    b=h('button','a-ver a-new','New app version');b.type='button';b.onclick=function(e){e.stopPropagation();card()};tools.append(b);
    if(Date.now()-(Number(get('mk:app:old'))||0)>72e6){var t=setInterval(function(){if(state==='title'){clearInterval(t);put('mk:app:old',String(Date.now()));card()}else if(state==='play')clearInterval(t)},400)}
  }).catch(function(){});
})();

/* ---------- the back button of the phone ---------- */
/* returns true when the game used it; the Android app closes only when this says no */
window.MKBack=function(){
  var s=root.querySelector('.a-sheet .a-x');if(s){s.click();return true}
  if(state!=='play')return false;
  var w=document.querySelector('.w3'),m=w&&(w.querySelector('.q-menu:not([style*="none"]) .q-close')||w.querySelector('.px-panel:not([hidden]) .px-x,.px-emotes:not([hidden]) .px-x')||w.querySelector('.w3-photo:not([hidden])')&&[].slice.call(w.querySelectorAll('.w3-photo-bar button')).filter(function(b){return b.textContent==='Close'})[0]);
  if(m){m.click();return true}
  if(Date.now()-leaving<2200)return false;leaving=Date.now();var t=h('div','a-toast','Press back once more to leave. Your progress is saved.');(w||document.body).append(t);setTimeout(function(){t.remove()},2200);return true;
};
/* an installed web app gets the same: one spare step in the history catches the back button */
if(!/source=apk/.test(location.search)){try{history.pushState({mk:1},'');addEventListener('popstate',function(){if(window.MKBack())history.pushState({mk:1},'');else history.back()})}catch(e){}}
window.MKApp={begin:begin,end:end,state:function(){return state}};
})();
