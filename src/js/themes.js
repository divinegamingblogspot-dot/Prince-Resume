/* marketerr THEME SYSTEM v2 - single controller. Tokens live in themes.css.
   Loaded in <head> so the saved theme is applied before first paint (no flash). */
(function(){
  if(window.PrinceTheme)return;
  /* Visitors who chose Hindi: go to the Hindi version before anything is drawn, so they never see the English page load first. */
  try{
    if(localStorage.getItem('mk:lang')==='hi'){
      var lp=location.pathname.replace(/\/index(\.html)?$/,'/').replace(/\.html$/,'').replace(/(.)\/$/,'$1');
      if(/^\/(studio|contact|start-a-project|free-audit|roas-calculator|free-templates|book|quote-estimator|hiring|seo-checklist)?$/.test(lp)){document.documentElement.style.visibility='hidden';location.replace('/hi'+lp+location.search+location.hash);return}
      if(!/^\/(hi|admin|portal)(\/|$)/.test(lp))document.documentElement.classList.add('mk-hi-wait');
    }
  }catch(e){}
  var LIST=[
    ['violet','Violet','#0E0B1F','#BEACEF',false],['midnight','Midnight','#070B16','#82ABE7',false],
    ['aurora','Aurora','#061314','#67CBB9',false],['cyber','Cyber','#06080F','#43BBCD',false],
    ['gold','Obsidian Gold','#0A0A0A','#D4BB7E',false],['rose','Rose','#150C14','#EDA1C2',false],
    ['graphite','Graphite','#0F1115','#A1BAED',false],['pearl','Pearl','#F5F7FB','#4969B6',true],
    ['cream','Cream','#F6F1E8','#9C5B33',true]
  ];
  try{if(sessionStorage.getItem('marketerr:intro')==='1')document.documentElement.classList.add('intro-seen')}catch(e){}
  var DEFAULT='cream',K='princeTheme',MK='princeThemeMode',OLD='prince-os-theme';
  var LEGACY={light:'pearl'};
  function ids(){return LIST.map(function(t){return t[0]})}
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var theme=get(K)||get(OLD)||DEFAULT; theme=LEGACY[theme]||theme;
  if(ids().indexOf(theme)<0)theme=DEFAULT;
  var mode=get(MK)==='day'?'day':'night';
  function isLight(){var t=LIST[ids().indexOf(theme)];return t[4]}
  function paint(){
    var h=document.documentElement;
    h.setAttribute('data-prince-theme',theme);h.setAttribute('data-prince-mode',isLight()||mode==='day'?'day':'night');
    var b=document.body;if(b){b.setAttribute('data-prince-theme',theme);b.setAttribute('data-prince-mode',h.getAttribute('data-prince-mode'));b.dataset.princeTheme=theme}
    var m=document.querySelector('meta[name="theme-color"]');
    if(m){var ric=window.requestIdleCallback||function(f){setTimeout(f,300)};ric(function(){var cs=getComputedStyle(h).getPropertyValue('--theme-bg').trim();if(cs)m.setAttribute('content',cs)})}
  }
  /* give <body> its theme attributes the moment it exists, so the header never paints in a default look first */
  if(!document.body&&window.MutationObserver){var bo=new MutationObserver(function(){if(document.body){bo.disconnect();paint()}});bo.observe(document.documentElement,{childList:true})}
  function save(){put(K,theme);put(MK,mode)}
  function set(name,opts){
    if(ids().indexOf(name)<0)return;
    document.documentElement.classList.add('theme-switching');
    theme=name;if(!(opts&&opts.keepMode))mode='night';paint();save();refresh();
    setTimeout(function(){document.documentElement.classList.remove('theme-switching')},450);
    document.dispatchEvent(new CustomEvent('themechange',{detail:{theme:theme,mode:mode}}));
  }
  function toggleMode(){
    if(isLight())return;
    document.documentElement.classList.add('theme-switching');
    mode=mode==='day'?'night':'day';paint();save();refresh();
    setTimeout(function(){document.documentElement.classList.remove('theme-switching')},450);
    document.dispatchEvent(new CustomEvent('themechange',{detail:{theme:theme,mode:mode}}));
  }
  var dock=null;
  function refresh(){
    if(!dock)return;
    var t=LIST[ids().indexOf(theme)];
    dock.querySelector('.theme-trigger-label').textContent=t[1];
    dock.querySelectorAll('.theme-option').forEach(function(b){b.classList.toggle('active',b.dataset.theme===theme)});
    var mb=dock.querySelector('.theme-mode');
    mb.hidden=isLight();
    mb.innerHTML='<span>'+(mode==='day'?'Day mode':'Night mode')+'</span><span>Switch</span>';
    document.querySelectorAll('.pro-theme-swatch').forEach(function(b){b.classList.toggle('active',b.dataset.theme===theme)});
  }
  function build(){
    if(document.querySelector('.theme-dock'))return;
    dock=document.createElement('div');dock.className='theme-dock';
    dock.innerHTML='<button class="theme-trigger" type="button" aria-expanded="false" aria-label="Change website theme"><span class="theme-trigger-dot"></span><span class="theme-trigger-label">Theme</span></button>'+
      '<div class="theme-panel" role="dialog" aria-label="Website themes"><div class="theme-panel-title">APPEARANCE</div><div class="theme-options">'+
      LIST.map(function(t){return '<button class="theme-option" type="button" data-theme="'+t[0]+'"><span class="theme-pv" aria-hidden="true" style="background:'+t[2]+'"><i style="background:'+(t[4]?'#1a1a1a':'#fff')+'"></i><i style="background:'+(t[4]?'#1a1a1a':'#fff')+'"></i><b style="background:'+t[3]+'"></b></span><span>'+t[1]+'</span></button>'}).join('')+
      '</div><div class="theme-divider"></div><button class="theme-mode" type="button"></button></div>';
    document.body.appendChild(dock);
    var trg=dock.querySelector('.theme-trigger');
    function close(){dock.classList.remove('open');trg.setAttribute('aria-expanded','false')}
    trg.addEventListener('click',function(e){e.stopPropagation();var o=dock.classList.toggle('open');trg.setAttribute('aria-expanded',String(o))});
    /* hover or keyboard focus shows the theme on the page for a moment; clicking keeps it */
    function peek(name){var i=ids().indexOf(name);if(i<0)return;var h=document.documentElement,bd=document.body,md=LIST[i][4]?'day':mode;h.setAttribute('data-prince-theme',name);h.setAttribute('data-prince-mode',md);if(bd){bd.setAttribute('data-prince-theme',name);bd.setAttribute('data-prince-mode',md)}}
    dock.querySelectorAll('.theme-option').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.theme);close()});
      b.addEventListener('mouseenter',function(){peek(b.dataset.theme)});b.addEventListener('focus',function(){peek(b.dataset.theme)});
      b.addEventListener('mouseleave',paint);b.addEventListener('blur',paint)});
    dock.querySelector('.theme-options').addEventListener('mouseleave',paint);
    dock.querySelector('.theme-mode').addEventListener('click',toggleMode);
    document.addEventListener('click',function(e){if(!dock.contains(e.target))close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
    refresh();
  }
  window.PrinceTheme={set:set,toggleMode:toggleMode,get:function(){return theme},mode:function(){return mode},list:LIST.map(function(t){return[t[0],t[1]]})};
  window.PrinceOSTheme={set:set,themes:window.PrinceTheme.list};
  paint();
  /* Give <body> its theme attributes the moment the parser creates it, i.e. before the first paint (no flash of the unthemed page). */
  if(!document.body&&window.MutationObserver){var bo=new MutationObserver(function(){if(document.body){paint();bo.disconnect()}});bo.observe(document.documentElement,{childList:true})}
  function ready(){paint();build()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
