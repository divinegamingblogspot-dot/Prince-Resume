/* /play: game list, player, leaderboard. Game code loads only when a game is opened. Cards are grouped by category. */
(function(){"use strict";
var cfg=window.MARKETERR_SUPABASE||{},me=document.currentScript,V=(me.src.split('?v=')[1]||'1');
var FILES={'nova-run':'arcade','space-shooter':'arcade','neon-racer':'arcade','tower-defence':'arcade','bubble-pop':'arcade','block-stack':'arcade','typing-blaster':'arcade','reflex-tap':'classic','memory-match':'classic','code-breaker':'classic','tic-tac-toe':'classic','ludo':'classic','aikos-quest':'world3d','dungeon-raider':'world3d','survival-island':'world3d','city-drive':'world3d','arena-battle':'world3d','marketerr-city':'world3d'};
var HELP='Phone: left pad moves, drag the screen to look, buttons to act. Keyboard: WASD move, J attack, K skill, Q element, L dodge, E use, Space jump.';
var ICON={'nova-run':'🏃‍♀️','space-shooter':'🚀','neon-racer':'🏎️','tower-defence':'🏰','bubble-pop':'🫧','block-stack':'🧱','typing-blaster':'⌨️','reflex-tap':'🎯','memory-match':'🃏','code-breaker':'🔐','tic-tac-toe':'❌','ludo':'🎲','aikos-quest':'🗡️','arena-battle':'⚔️','marketerr-city':'🏙️','dungeon-raider':'🐉','survival-island':'🏝️','city-drive':'🚗'};
var root=document.getElementById('arcade'),games=[],stop=null,current=null,loaded={},run=0;
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function api(path,opt){opt=opt||{};opt.headers={apikey:cfg.anonKey,'Content-Type':'application/json'};return fetch(cfg.url+'/rest/v1/'+path,opt).then(function(r){if(!r.ok)throw new Error(r.status);return r.status===204?null:r.json()})}
function get(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function load(f){return loaded[f]||(loaded[f]=new Promise(function(ok,no){var s=h('script');s.src='/games/'+f+'.js?v='+V;s.onload=ok;s.onerror=function(){delete loaded[f];no()};document.head.appendChild(s)}))}
function quit(){document.body.classList.remove('g-playing')}
function leave(){quit();run++;if(stop){stop();stop=null}current=null}

var CATS=[['3d','3D worlds','Explore, fight and drive with Aiko'],['arcade','Arcade and action','Quick reflex runs'],['puzzle','Puzzle and board','Slow down and think']];
function cat(g){return g.category||(FILES[g.slug]==='world3d'?'3d':'arcade')}
function thumb(g,eager){var w=h('span','g-thumb',ICON[g.slug]||'🎮'),i=h('img');i.src='/images/games/'+g.slug+'.webp';i.alt='';i.width=480;i.height=300;if(!eager)i.loading='lazy';i.onerror=function(){i.remove()};w.appendChild(i);return w}
function card(g,hero){
  var soon=g.coming_soon||!FILES[g.slug],a=h(soon?'div':'a',(hero?'g-hero':'g-tile')+(soon?' g-soon':''));if(!soon)a.href='#'+g.slug;
  var best=get('mk:best:'+g.slug),body=h('span','g-body'),foot=h('span','g-foot');
  foot.append(h('span','g-badge',soon?'Coming soon':best?'Best: '+best:'Free'),h('span','g-cta',soon?'':'Play ▶'));
  if(hero)body.append(h('span','g-kicker','Featured game'));
  body.append(h('strong','',g.title),h('span','g-tag',g.tagline),foot);a.append(thumb(g,hero),body);return a;
}
function list(){
  leave();root.replaceChildren();document.title='Free Online Games | marketerr Play';
  var bar=h('div','g-bar'),chips=h('div','g-chips'),search=h('input','g-type g-search'),out=h('div'),pick='all';
  search.type='search';search.placeholder='Search games';search.setAttribute('aria-label','Search games');
  [['all','All games']].concat(CATS).forEach(function(c){var n=games.filter(function(g){return c[0]==='all'||cat(g)===c[0]}).length;if(!n)return;
    var b=h('button','g-chip'+(c[0]===pick?' on':''),c[1]+' ('+n+')');b.type='button';b.setAttribute('aria-pressed',String(c[0]===pick));
    b.onclick=function(){pick=c[0];[].forEach.call(chips.children,function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b))});draw()};chips.appendChild(b)});
  bar.append(chips,search);
  var f=games.filter(function(g){return g.featured&&!g.coming_soon&&FILES[g.slug]})[0];
  root.append(bar,out);
  function draw(){var q=search.value.toLowerCase(),any=false;out.replaceChildren();
    if(f&&pick==='all'&&!q)out.appendChild(card(f,true));
    CATS.forEach(function(c){if(pick!=='all'&&pick!==c[0])return;
      var set=games.filter(function(g){return cat(g)===c[0]&&(g.title+' '+g.tagline).toLowerCase().indexOf(q)>-1});if(!set.length)return;any=true;
      var sec=h('section','g-sec'),hd=h('div','g-sechead'),grid=h('div','g-cards');hd.append(h('h2','',c[1]),h('span','',c[2]));
      set.forEach(function(g){grid.appendChild(card(g))});sec.append(hd,grid);out.appendChild(sec)});
    if(!any)out.appendChild(h('p','g-info','No games found.'))}
  search.oninput=draw;draw();
}

function board(box,g,today){
  box.replaceChildren(h('p','g-info','Loading…'));
  var since=today?'&created_at=gte.'+new Date(new Date().setHours(0,0,0,0)).toISOString():'';
  api('game_scores?select=name,score&game=eq.'+g.slug+since+'&order=score.desc,created_at.asc&limit=10').then(function(r){
    if(!r.length)return box.replaceChildren(h('p','g-info','No scores yet. Be the first.'));
    var ol=h('ol','g-log');r.forEach(function(x){var li=h('li');li.append(h('span','',x.name),h('b','',x.score));ol.appendChild(li)});box.replaceChildren(ol)
  }).catch(function(){box.replaceChildren(h('p','g-info','Leaderboard is not reachable right now.'))});
}

function open(g){
  leave();root.replaceChildren();document.title=g.title+' | marketerr Play';
  var back=h('a','g-back','← All games');back.href='#';
  var head=h('h2','',g.title),tag=h('p','g-info',g.tagline),score=h('p','g-score','Score: 0'),stage=h('div','g-stage'),panel=h('div','g-panel'),side=h('aside','g-side'),tabs=h('div','g-row'),lb=h('div'),wrap=h('div','g-play'),main=h('div');
  var best=0,t1=h('button','g-btn g-alt','All time'),t2=h('button','g-btn g-alt','Today');t1.type=t2.type='button';
  t1.onclick=function(){board(lb,g,false)};t2.onclick=function(){board(lb,g,true)};tabs.append(t1,t2);
  side.append(h('h3','','Leaderboard'),tabs,lb);main.append(score,stage,panel);wrap.append(main,side);var is3d=FILES[g.slug]==='world3d';if(is3d){wrap.classList.add('g-wide');main.appendChild(h('p','g-info',HELP))}root.append(back,head,tag,wrap);current=g;board(lb,g,false);
  function start(){
    quit();var mine=++run;if(stop){stop();stop=null}stage.replaceChildren();panel.replaceChildren();score.textContent='Score: 0';
    var p=h('button','g-btn g-start','▶ Play');p.type='button';stage.appendChild(p);
    p.onclick=function(){if(is3d)score.scrollIntoView({block:'start'});
      p.disabled=true;p.textContent='Loading…';
      load(FILES[g.slug]).then(function(){
        if(mine!==run)return;stage.replaceChildren();api('rpc/log_play',{method:'POST',body:JSON.stringify({p_game:g.slug})}).catch(function(){});
        var ended=false,last=0;
        stop=window.MKGames[g.slug](stage,{speed:Number(g.speed)||1,config:g.config||{},
          score:function(n){if(mine===run&&n!==last){last=n;score.textContent='Score: '+n}},
          over:function(n){if(mine!==run||ended)return;ended=true;if(is3d)setTimeout(function(){if(mine===run){quit();if(document.fullscreenElement)document.exitFullscreen();panel.scrollIntoView({block:'center'})}},1800);finish(Math.min(g.max_score,Math.max(0,Math.round(n))))}});
        var w=stage.querySelector('.w3');if(w){document.body.classList.add('g-playing');var x=h('button','w3-close','✕');x.type='button';x.setAttribute('aria-label','Exit game');x.onclick=start;w.appendChild(x)}
      }).catch(function(){p.disabled=false;p.textContent='Could not load. Try again'});
    };
  }
  function finish(n){
    best=Number(get('mk:best:'+g.slug))||0;if(n>best){put('mk:best:'+g.slug,n);best=n}
    var f=h('form','g-row'),name=h('input','g-type'),save=h('button','g-btn','Save score'),msg=h('p','g-info','Game over. Score '+n+', your best '+best+'.');msg.setAttribute('role','status');
    name.maxLength=16;name.placeholder='Your nickname';name.value=get('mk:player');name.setAttribute('aria-label','Your nickname');
    f.onsubmit=function(e){e.preventDefault();var v=name.value.trim();if(!/^[A-Za-z0-9 _.-]{2,16}$/.test(v)){msg.textContent='Use 2 to 16 letters or numbers.';return}
      save.disabled=true;api('rpc/submit_score',{method:'POST',body:JSON.stringify({p_game:g.slug,p_name:v,p_score:n})}).then(function(ok){if(!ok){msg.textContent='That score could not be saved. Try another nickname.';save.disabled=false;return}put('mk:player',v);msg.textContent='Saved!';f.remove();board(lb,g,false)}).catch(function(){msg.textContent='Could not save. Check your connection.';save.disabled=false})};
    var again=h('button','g-btn','Play again');again.type='button';again.onclick=start;
    var share=h('a','g-btn g-alt','Share on WhatsApp');share.target='_blank';share.rel='noopener';share.href='https://wa.me/?text='+encodeURIComponent('I scored '+n+' in '+g.title+'. Can you beat me? '+location.origin+'/play#'+g.slug);
    var cta=h('p','g-info','Like this? '),l=h('a','','I can build one for your brand.');l.href='/start-a-project';cta.appendChild(l);
    var row=h('div','g-row');row.append(again,share);f.append(name,save);panel.replaceChildren(msg);if(n>0)panel.appendChild(f);panel.append(row,cta);
  }
  start();
}
function route(){var s=location.hash.slice(1),g=games.filter(function(x){return x.slug===s&&FILES[s]&&!x.coming_soon})[0];if(g){open(g);root.scrollIntoView()}else list()}
function fallback(){return Object.keys(FILES).map(function(s){return {slug:s,title:s.replace(/-/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase()}),tagline:'',speed:1,max_score:100000}})}
addEventListener('hashchange',route);
api('games?select=*&enabled=eq.true&order=sort.asc').then(function(r){games=r}).catch(function(){games=fallback()}).then(route);
})();
