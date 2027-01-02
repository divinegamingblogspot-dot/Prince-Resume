/* /play: game list, player, leaderboard. Game code loads only when a game is opened. Cards are grouped by category. */
(function(){"use strict";
var cfg=window.MARKETERR_SUPABASE||{},me=document.currentScript,V=(me.src.split('?v=')[1]||'1');
var FILES={'nova-run':'arcade','space-shooter':'arcade','neon-racer':'arcade','tower-defence':'arcade','bubble-pop':'arcade','block-stack':'arcade','typing-blaster':'arcade','reflex-tap':'classic','memory-match':'classic','code-breaker':'classic','tic-tac-toe':'classic','ludo':'classic','aikos-quest':'world3d','dungeon-raider':'world3d','survival-island':'world3d','city-drive':'world3d','arena-battle':'world3d','marketerr-city':'world3d','gali-monsters':'gali'};
var ICON={'nova-run':'🏃‍♀️','space-shooter':'🚀','neon-racer':'🏎️','tower-defence':'🏰','bubble-pop':'🫧','block-stack':'🧱','typing-blaster':'⌨️','reflex-tap':'🎯','memory-match':'🃏','code-breaker':'🔐','tic-tac-toe':'❌','ludo':'🎲','aikos-quest':'🗡️','arena-battle':'⚔️','marketerr-city':'🏙️','dungeon-raider':'🐉','survival-island':'🏝️','city-drive':'🚗','gali-monsters':'🪔'};
var root=document.getElementById('arcade'),PAGE=root.getAttribute('data-game')||'',games=[],stop=null,current=null,loaded={},run=0;
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function api(path,opt){opt=opt||{};opt.headers={apikey:cfg.anonKey,'Content-Type':'application/json'};return fetch(cfg.url+'/rest/v1/'+path,opt).then(function(r){if(!r.ok)throw new Error(r.status);return r.status===204?null:r.json()})}
function get(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function load(f){return loaded[f]||(loaded[f]=new Promise(function(ok,no){var s=h('script');s.src='/games/'+f+'.js?v='+V;s.onload=ok;s.onerror=function(){delete loaded[f];no()};document.head.appendChild(s)}))}
function quit(){if(window.MKCloud)MKCloud.stop();document.body.classList.remove('g-playing')}
function leave(){quit();run++;if(stop){stop();stop=null}current=null}

var CATS=[['3d','3D worlds','Explore, fight and drive with Aiko'],['arcade','Arcade and action','Quick reflex runs'],['puzzle','Puzzle and board','Slow down and think']];
var NAME={'3d':'3D world',arcade:'Arcade',puzzle:'Puzzle and board'};
function cat(g){return g.category||(FILES[g.slug]==='world3d'||g.slug==='gali-monsters'?'3d':'arcade')}
function playable(g){return !g.coming_soon&&!!FILES[g.slug]}
function thumb(g,eager){var w=h('span','g-thumb',ICON[g.slug]||'🎮'),i=h('img');i.src='/images/games/'+g.slug+'.webp';i.alt='';i.width=640;i.height=400;if(!eager)i.loading='lazy';i.onerror=function(){i.remove()};w.appendChild(i);return w}
/* 3D games install like app games: download once with a progress bar, then play. Files are kept in this browser. */
/* which build this page belongs to; games/build.json always names the newest one */
var BUILD=/*BUILD*/'65b9fede'/*BUILDEND*/;
var PACK=/*PACK*/{"engine":[2156347,"fc1a1e2d"],"models":{"active":[7767808,"0d108c18",4693778,"76545674",2078597,"2b557e5b"],"bathrobe":[6791612,"20904065",3952876,"2d980581",1799161,"cf7701e2"],"biker":[7496540,"ebfa4b57",4460473,"d8f121c8",2013712,"23fe6979"],"bikini":[7009180,"e1f69a2e",4172841,"fcdbd3ff",1876176,"09a59a4b"],"boss":[7409300,"263349f4",4368769,"605fd645",1980133,"8dc31acb"],"casual":[6818824,"beb7d100",4007566,"09600159",1810107,"ff3ad818"],"dress":[6751228,"29102e4d",3942995,"9bd227a9",1784022,"7a6f2f37"],"executive":[7322136,"26d1e2cd",4321432,"3f94dd77",1950987,"ddddac61"],"gown":[6845624,"865216bb",3979663,"23756bbe",1813221,"22ecf635"],"jumpsuit":[7726032,"b5f6abf6",4666673,"0e2f8c37",2068418,"afe5c2ae"],"kimono":[7129204,"2780f17f",4144313,"254ec7ff",1892820,"971003a4"],"kurti":[7318024,"0985836b",4296568,"f3de5d94",1996424,"4672d213"],"lehenga":[7003816,"89c0bd78",4088596,"ff6de4fd",1909454,"d502444c"],"office":[7084732,"51b37f98",4195937,"b1b187a5",1896698,"847bc8a5"],"party":[6770920,"cb731738",3946814,"59e1701d",1791398,"2363ef2f"],"saree":[7038784,"25cab9c1",4108932,"1e68f822",1920047,"f842b6a2"],"sassy":[6775208,"4f789142",3938863,"6c2ca6d5",1792925,"d4ac2cf2"],"sportswim":[7430116,"75f956fb",4473217,"4210b86f",1987863,"cbec2019"],"succubus":[8559892,"cb1653bc",5250980,"26832f50",2303323,"5dfccc13"],"surf":[7681048,"7ffa4b9a",4637508,"85d5c426",2056216,"4e1d0476"],"swimsuit":[7388660,"60056df7",4442367,"acf197e0",1980558,"63734da1"],"tracksuit":[7889616,"54d9b6a6",4774502,"639d463b",2115303,"9f74bfb7"]}}/*END*/,STORE='mk-games';
function packFiles(g){var out=[['/games/world3d.js',PACK.engine]];if(g.slug!=='city-drive'){var o;try{o=JSON.parse(get('mk:w3:outfit'))}catch(e){}o={trench:'office',winter:'office',cocktail:'party',bridal:'lehenga',armour:'jumpsuit',newyear:'gown',holi:'kurti',diwali:'saree',sleepwear:'tracksuit',midnight:'tracksuit',silkrobe:'kimono',captain:'office',hoodie:'tracksuit',cricket:'tracksuit',shinobi:'tracksuit',cyber:'tracksuit',mage:'tracksuit',snow:'tracksuit',anarkali:'tracksuit',rani:'tracksuit',republic:'tracksuit'}[o]||o;if(!(PACK.models||{})[o])o='boss';var m=(PACK.models||{})[o]||[],u='/models/aiko/'+o+'.glb';/* the small body first, so the game opens sooner; the engine fetches the full one while you play (unless low data mode is on) */out.push(ZIP&&m[5]?[u.replace('.glb','.lite.glbz'),[m[4],m[5]]]:ZIP&&m[3]?[u+'z',[m[2],m[3]],[u,m]]:[u,m[1]?m:null])}return out}
var ZIP=typeof DecompressionStream==='function';
/* Low data mode: smaller files. The player's own choice wins, otherwise the phone's data saver or a slow connection decides (same rule as src/games/plus/light.js) */
function lowData(){var v=get('mk:w3:light');if(v==='1')return true;if(v==='0')return false;var c=navigator.connection;return !!c&&(!!c.saveData||/2g|3g/.test(c.effectiveType||''))}
/* .glbz is the same model, gzipped */
function unzip(b){return b.slice(0,2).arrayBuffer().then(function(a){a=new Uint8Array(a);return a[0]===31&&a[1]===139?new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).blob():b})}
function cached(c,f){return c.match(keyOf(f)).then(function(hit){return hit||(f[2]?c.match(keyOf(f[2])):null)})}
function mb(n){return (n/1048576).toFixed(1)+' MB'}
function keyOf(f){return f[0]+'?pack='+(f[1]?f[1][1]:V)}
function installed(g){if(!window.caches)return Promise.resolve(false);return caches.open(STORE).then(function(c){return Promise.all(packFiles(g).map(function(f){return cached(c,f)})).then(function(a){return a.every(Boolean)})}).catch(function(){return false})}
function grab(f,step,fresh){
  return fetch(f[0]+'?v='+(f[1]?f[1][1]:V)+(fresh?'&t='+Date.now():''),fresh?{cache:'reload'}:{}).then(function(r){
    if(!r.ok)throw new Error(r.status);
    if(!r.body||!r.body.getReader)return r.blob().then(function(b){step(b.size);return b});
    var rd=r.body.getReader(),parts=[];
    return (function pump(){return rd.read().then(function(x){if(x.done)return new Blob(parts);parts.push(x.value);step(x.value.length);return pump()})})();
  });
}
function fetchFile(f,step){
  var key=keyOf(f);
  return (window.caches?caches.open(STORE):Promise.resolve(null)).catch(function(){return null}).then(function(c){
    return (c?cached(c,f):Promise.resolve(null)).then(function(hit){
      if(hit)return hit.blob().then(function(b){step(b.size);return b});
      return grab(f,step,false).then(function(b){return f[1]&&b.size!==f[1][0]?grab(f,function(){},true):b}).then(function(b){
        /* a copy of the wrong size is an older file from some cache: play it if we must, but never keep it */
        if(c&&(!f[1]||b.size===f[1][0]))c.put(key,new Response(b,{headers:{'Content-Type':f[0].slice(-3)==='.js'?'text/javascript':'model/gltf-binary'}})).catch(function(){});return b;
      });
    });
  });
}
function download(g,progress){
  var files=packFiles(g),total=files.reduce(function(n,f){return n+(f[1]?f[1][0]:0)},0)||1,got=0,urls={},i=0;
  return (function next(){if(i>=files.length)return Promise.resolve(urls);var f=files[i++];return fetchFile(f,function(n){got+=n;progress(Math.min(1,got/total),got,total)}).then(unzip).then(function(b){urls[f[0].replace(/(\.lite)?\.glbz$/,'.glb')]=URL.createObjectURL(b);return next()})})();
}
function uninstall(g){return caches.open(STORE).then(function(c){return Promise.all(packFiles(g).slice(1).concat(packFiles(g).slice(0,1)).map(function(f){return Promise.all([c.delete(keyOf(f)),f[2]&&c.delete(keyOf(f[2]))])}))})}
function runScript(f,url){return loaded[f]||(loaded[f]=new Promise(function(ok,no){var s=h('script');s.src=url;s.onload=ok;s.onerror=function(){delete loaded[f];s.remove();load(f).then(ok,no)};document.head.appendChild(s)}))}
function card(g,hero){
  var soon=!playable(g),a=h(soon?'div':'a',(hero?'g-hero':'g-tile')+(soon?' g-soon':''));if(!soon)a.href='/play/'+g.slug;
  var best=get('mk:best:'+g.slug),body=h('span','g-body'),foot=h('span','g-foot');
  foot.append(h('span','g-badge',soon?'Coming soon':best?'Your best '+best:'Free'),h('span','g-cta',soon?'':hero?'▶ Play now':'▶ Play'));
  if(hero)body.append(h('span','g-kicker','Featured · '+NAME[cat(g)]));
  body.append(h('strong','',g.title),h('span','g-tag',g.tagline),foot);a.append(thumb(g,hero),body);return a;
}
function section(title,sub,items,cls,num){
  var sec=h('section','g-sec'),hd=h('div','g-sechead'),grid=h('div','g-cards'+(cls?' '+cls:''));
  if(num)hd.appendChild(h('b','g-num',num));
  hd.append(h('h2','',title),h('span','',sub),h('em','',items.length+(items.length===1?' game':' games')));
  items.forEach(function(g){grid.appendChild(card(g))});sec.append(hd,grid);return sec;
}
function list(){
  leave();root.replaceChildren();document.body.classList.remove('g-single');if(!PAGE)document.title='Free Online Games | marketerr Play';
  var bar=h('div','g-bar'),chips=h('div','g-chips'),search=h('input','g-type g-search'),out=h('div'),pick='all';
  search.type='search';search.placeholder='Search games';search.setAttribute('aria-label','Search games');
  [['all','All games']].concat(CATS).forEach(function(c){var n=games.filter(function(g){return c[0]==='all'||cat(g)===c[0]}).length;if(!n)return;
    var b=h('button','g-chip'+(c[0]===pick?' on':''),c[1]);b.appendChild(h('i','',n));b.type='button';b.setAttribute('aria-pressed',String(c[0]===pick));
    b.onclick=function(){pick=c[0];[].forEach.call(chips.children,function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b))});draw()};chips.appendChild(b)});
  bar.append(chips,search);
  var f=games.filter(function(g){return g.featured&&playable(g)})[0]||games.filter(playable)[0];
  root.append(out);
  function draw(){var q=search.value.toLowerCase(),any=false;out.replaceChildren();
    if(pick==='all'&&!q){if(f)out.appendChild(card(f,true));if(window.MKPass)out.appendChild(MKPass.card(games))}
    out.appendChild(bar);
    if(pick==='all'&&!q){var mine=games.filter(function(g){return playable(g)&&get('mk:best:'+g.slug)}).slice(0,4);if(mine.length)out.appendChild(section('Continue playing','Beat your own score',mine,'g-list g-recent'))}
    var overview=pick==='all'&&!q,quick=h('div','g-duo');
    CATS.forEach(function(c,n){if(pick!=='all'&&pick!==c[0])return;
      var set=games.filter(function(g){return cat(g)===c[0]&&(g.title+' '+g.tagline).toLowerCase().indexOf(q)>-1&&!(overview&&g===f)});if(!set.length)return;any=true;
      var sec=section(c[1],c[2],set,c[0]==='3d'?'g-big g-flag':'g-list',overview?'0'+(n+1):'');
      if(overview&&c[0]!=='3d')quick.appendChild(sec);else out.appendChild(sec)});
    if(quick.children.length)out.appendChild(quick);
    if(!any)out.appendChild(h('p','g-info','No games found.'))}
  search.oninput=function(){draw();search.focus()};draw();
}
function controls(g){
  var f=FILES[g.slug];
  if(f==='gali')return [['Move','Left side of the screen, or W A S D'],['Look','Drag, or the mouse'],['Talk, open, catch','The button on screen, or E'],['Run and jump','Shift and Space'],['Phone, diary, camera','P, Tab and C'],['Save','By itself, in this browser']];
  if(f==='world3d')return g.slug==='city-drive'?[['Drive','Left pad, or W A S D / arrows'],['Look around','Drag the screen'],['Goal','Reach the glowing beacon in time']]:[['Move','Left pad, or W A S D'],['Look','Drag the screen'],['Attack and skill','⚔️ / 🔥, or J and K'],['Element','Element button, or Q'],['Dodge and jump','L and Space'],['Strong blow','Hold ⚔️ or J, then let go'],['Lock on','🎯 or T'],['Use','E'],['Gamepad','Works; keys can be changed in Settings']];
  return [['Phone','Tap or drag on the game'],['Computer','Mouse or keyboard'],['Goal',g.tagline||'Set the highest score']];
}
function board(box,g,today){
  box.replaceChildren(h('p','g-info','Loading…'));
  var from=new Date(new Date().setHours(0,0,0,0));if(today==='week')from.setDate(from.getDate()-(from.getDay()+6)%7);
  var since=today?'&created_at=gte.'+from.toISOString():'';
  api('game_scores?select=name,score&game=eq.'+g.slug+since+'&order=score.desc,created_at.asc&limit=10').then(function(r){
    if(!r.length)return box.replaceChildren(h('p','g-info','No scores yet. Be the first.'));
    var ol=h('ol','g-log');r.forEach(function(x){var li=h('li');li.append(h('span','',x.name),h('b','',x.score));ol.appendChild(li)});box.replaceChildren(ol)
  }).catch(function(){box.replaceChildren(h('p','g-info','Leaderboard is not reachable right now.'))});
}

function open(g){
  leave();root.replaceChildren();document.body.classList.add('g-single');if(!PAGE)document.title=g.title+' | marketerr Play';
  var is3d=FILES[g.slug]==='world3d',gali=FILES[g.slug]==='gali',kind=cat(g);
  var back=h('a','g-back','← All games');back.href='/play';
  var top=h('div','g-top'),titles=h('div'),stats=h('div','g-stats');
  titles.append(h('span','g-kicker',NAME[kind]),h(PAGE?'h1':'h2','g-title',g.title),h('p','g-lead',g.tagline));
  var score=h('b','','0'),bestEl=h('b','',get('mk:best:'+g.slug)||'0'),s1=h('div','g-stat'),s2=h('div','g-stat');
  s1.append(h('span','','Score'),score);s2.append(h('span','','Your best'),bestEl);stats.append(s1,s2);top.append(titles,stats);
  var stage=h('div','g-stage'),panel=h('div','g-panel'),tabs=h('div','g-tabs'),lb=h('div'),info=h('div','g-info2'),how=h('section','g-box'),ranks=h('section','g-box');
  var best=0,t1=h('button','g-tab on','All time'),t2=h('button','g-tab','Today'),t3=h('button','g-tab','This week');t1.type=t2.type=t3.type='button';
  function tab(today){t1.classList.toggle('on',!today);t2.classList.toggle('on',today===true);t3.classList.toggle('on',today==='week');board(lb,g,today)}
  t1.onclick=function(){tab(false)};t2.onclick=function(){tab(true)};t3.onclick=function(){tab('week')};tabs.append(t1,t3,t2);
  var dl=h('dl','g-controls');controls(g).forEach(function(c){var row=h('div');row.append(h('dt','',c[0]),h('dd','',c[1]));dl.appendChild(row)});
  how.append(h('h3','','How to play'),dl);ranks.append(h('h3','','Leaderboard'),tabs,lb);info.append(how,ranks);
  if(g.slug==='aikos-quest'&&!/^\/aiko/.test(location.pathname)){var ph=h('a','g-btn g-phone','📱 Install on your phone');ph.href='/aiko';how.appendChild(ph);[['/aikos-quest-guide','Beginner guide'],['/aikos-quest-world','Map, bosses and fish'],['/aikos-quest-news','What is new']].forEach(function(l){var a=h('a','g-btn g-alt g-phone',l[1]);a.href=l[0];how.appendChild(a)})}
  root.append(back,top,stage,panel,info);if(g.slug==='aikos-quest'&&window.MKCloud)MKCloud.mount(root);
  var more=games.filter(function(x){return x.slug!==g.slug&&playable(x)}).sort(function(x,y){return (cat(y)===kind)-(cat(x)===kind)}).slice(0,4);
  /* the download buttons are plain HTML below the game; they move up, right under it */
  var dlBox=window.MK_GET=window.MK_GET||document.getElementById('download');if(dlBox&&g.slug==='gali-monsters')root.appendChild(dlBox);
  if(more.length)root.appendChild(section('More to play','Picked for you',more,'g-small'));
  stage.className='g-stage'+(is3d||gali?' g-stage-wide':'');current=g;board(lb,g,false);
  /* the installed app shows no page around the game: loading screen, title, game */
  function launch(u,mine,extra){
    var ended=false,last=0,app=window.MKApp;
    return runScript('world3d',u['/games/world3d.js']).then(function(){return window.MKCloud?MKCloud.before():0}).then(function(){
      if(mine!==run)return;stage.replaceChildren();api('rpc/log_play',{method:'POST',body:JSON.stringify({p_game:g.slug})}).catch(function(){});if(window.MKCloud)MKCloud.start();document.body.classList.add('g-playing');
      stop=window.MKGames[g.slug](stage,{speed:Number(g.speed)||1,config:g.config||{},small:ZIP,files:u,title:extra.title,step:extra.step,ready:extra.ready,
        score:function(n){if(mine===run&&n!==last){last=n;score.textContent=n}},
        over:function(n){if(mine!==run||ended)return;ended=true;setTimeout(function(){if(mine!==run)return;quit();finish(Math.min(g.max_score,Math.max(0,Math.round(n))));app.end(panel,start)},1500)}});
    });
  }
  function start(){
    if(window.MKApp&&g.slug==='aikos-quest'){quit();var turn=++run;if(stop){stop();stop=null}stage.replaceChildren();panel.replaceChildren();return installed(g).then(function(y){if(turn!==run)return;MKApp.begin({have:y,size:packFiles(g).reduce(function(n,f){return n+(f[1]?f[1][0]:0)},0),load:function(p){return download(g,p)},launch:function(u,x){return launch(u,turn,x)}})})}
    quit();var mine=++run;if(stop){stop();stop=null}stage.replaceChildren();panel.replaceChildren();score.textContent='0';
    var cover=h('div','g-cover'),p=h('button','g-btn g-start','▶ Play'),dl=h('div','g-dl'),note=h('span'),meter=h('div','g-dlbar'),fill=h('i'),del=h('button','g-del','Delete downloaded files'),files=null,have=!is3d;
    p.type=del.type='button';meter.appendChild(fill);meter.hidden=true;del.hidden=true;dl.append(p,meter,note,del);if(is3d&&g.slug!=='city-drive'){var low=h('button','g-del g-low');low.type='button';var paintLow=function(){low.textContent=lowData()?'Low data mode: on':'Low data mode: off';low.setAttribute('aria-pressed',String(lowData()))};low.onclick=function(){put('mk:w3:light',lowData()?'0':'1');start()};paintLow();dl.appendChild(low)}cover.append(thumb(g,true),dl);stage.appendChild(cover);
    var size=is3d?packFiles(g).reduce(function(n,f){return n+(f[1]?f[1][0]:0)},0):0;
    function fresh(){have=false;files=null;meter.hidden=true;del.hidden=true;p.disabled=false;p.textContent='⬇ Start game';note.textContent=size?'One-time download · '+mb(size):''}
    function ready(){have=true;meter.hidden=true;p.disabled=false;p.textContent='▶ Play';note.textContent='Installed and ready';del.hidden=!window.caches}
    if(is3d){fresh();installed(g).then(function(y){if(y&&mine===run&&!files)ready()})}
    del.onclick=function(){uninstall(g).then(fresh)};
    function play(){
      if(is3d||gali)stage.scrollIntoView({block:'start'});
      p.disabled=true;p.textContent='Opening…';
      var go=is3d?download(g,function(){}).then(function(u){files=u;return runScript('world3d',u['/games/world3d.js'])}):load(FILES[g.slug]);
      (g.slug==='aikos-quest'&&window.MKCloud?go.then(function(){return MKCloud.before()}):go).then(function(){
        if(mine!==run)return;stage.replaceChildren();api('rpc/log_play',{method:'POST',body:JSON.stringify({p_game:g.slug})}).catch(function(){});
        var ended=false,last=0;if(g.slug==='aikos-quest'&&window.MKCloud)MKCloud.start();
        stop=window.MKGames[g.slug](stage,{speed:Number(g.speed)||1,config:g.config||{},small:ZIP,files:files,
          score:function(n){if(mine===run&&n!==last){last=n;score.textContent=n}},
          over:function(n){if(mine!==run||ended)return;ended=true;if(is3d)setTimeout(function(){if(mine===run){quit();if(document.fullscreenElement)document.exitFullscreen();panel.scrollIntoView({block:'center'})}},1800);finish(Math.min(g.max_score,Math.max(0,Math.round(n))))}});
        var w=stage.querySelector('.w3');if(w){document.body.classList.add('g-playing');var x=h('button','w3-close','✕');x.type='button';x.setAttribute('aria-label','Exit game');x.onclick=gali?function(){var n=ended?0:last;start();if(n>0)finish(Math.min(g.max_score,n))}:start;w.appendChild(x)}
      }).catch(function(){p.disabled=false;p.textContent='Could not load. Try again'});
    }
    p.onclick=function(){
      if(have)return play();
      p.disabled=true;p.textContent='Downloading… 0%';meter.hidden=false;fill.style.width='0';
      download(g,function(k,got,total){if(mine!==run)return;var pc=Math.floor(k*100);fill.style.width=pc+'%';p.textContent='Downloading… '+pc+'%';note.textContent=mb(got)+' of '+mb(total)})
        .then(function(){if(mine===run)ready()}).catch(function(){p.disabled=false;p.textContent='Download failed. Try again';meter.hidden=true});
    };
  }
  function finish(n){
    best=Number(get('mk:best:'+g.slug))||0;var isBest=n>best&&best>0;if(n>best){put('mk:best:'+g.slug,n);best=n}bestEl.textContent=best;
    var f=h('form','g-row'),name=h('input','g-type'),save=h('button','g-btn','Save score'),msg=h('p','g-info','Game over. Score '+n+', your best '+best+'.');msg.setAttribute('role','status');
    name.maxLength=16;name.placeholder='Your nickname';name.value=get('mk:player');name.setAttribute('aria-label','Your nickname');
    f.onsubmit=function(e){e.preventDefault();var v=name.value.trim();if(!/^[A-Za-z0-9 _.-]{2,16}$/.test(v)){msg.textContent='Use 2 to 16 letters or numbers.';return}
      save.disabled=true;api('rpc/submit_score',{method:'POST',body:JSON.stringify({p_game:g.slug,p_name:v,p_score:n})}).then(function(ok){if(!ok){msg.textContent='That score could not be saved. Try another nickname.';save.disabled=false;return}put('mk:player',v);msg.textContent='Saved!';f.remove();board(lb,g,false)}).catch(function(){msg.textContent='Could not save. Check your connection.';save.disabled=false})};
    var again=h('button','g-btn','Play again');again.type='button';again.onclick=start;
    if(window.MKPass){var got=MKPass.finish(g,n,isBest,games),pl=h('ul','g-gains');got.lines.forEach(function(t){pl.appendChild(h('li','',t))});var lk=h('a','','Your level and today\'s challenges');lk.href='/play';if(got.lines.length){var li=h('li');li.appendChild(lk);pl.appendChild(li)}}
    var share=h('a','g-btn g-alt','Share on WhatsApp');share.target='_blank';share.rel='noopener';share.href='https://wa.me/?text='+encodeURIComponent('I scored '+n+' in '+g.title+'. Can you beat me? '+location.origin+'/play/'+g.slug);
    var cta=h('p','g-info','Like this? '),l=h('a','','I can build one for your brand.');l.href='/start-a-project';cta.appendChild(l);
    var row=h('div','g-row');row.append(again,share);f.append(name,save);panel.replaceChildren(msg);if(n>0)panel.appendChild(f);if(pl)panel.appendChild(pl);panel.append(row,cta);
  }
  start();
}
function route(){var s=location.hash.slice(1)||PAGE;/* a game's own page also has ordinary #links, such as #download: those stay on the game */if(PAGE&&!MERGED[s]&&!games.some(function(x){return x.slug===s})){if(current&&current.slug===PAGE)return;s=PAGE}if(MERGED[s]&&!games.some(function(x){return x.slug===s}))s='aikos-quest';var g=games.filter(function(x){return x.slug===s&&FILES[s]&&!x.coming_soon})[0];if(g){open(g);if(!PAGE)root.scrollIntoView()}else{list();if(PAGE)root.prepend(h('p','g-info','This game is taking a short break. Try one of the others.'))}}
/* Dungeon Raider and Arena Battle now live inside Aiko's Quest (Party & Wishes, endgame). Their code and scores are kept. */
var MERGED={'dungeon-raider':1,'arena-battle':1};
function fallback(){return Object.keys(FILES).filter(function(s){return !MERGED[s]}).map(function(s){return {slug:s,title:s.replace(/-/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase()}),tagline:'',speed:1,max_score:100000}})}
/* new version: refresh by itself on the start screen; during a game, offer a button (progress is saved all the time) */
function reloadFresh(v){
  try{sessionStorage.setItem('mk:build',v+'|'+Date.now())}catch(e){}
  var go=function(){location.reload()};
  if(!window.caches)return go();
  caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==STORE}).map(function(n){return caches.delete(n)}))}).then(go,go);
}
function checkBuild(){
  if(BUILD==='dev'||document.hidden)return;
  fetch('/games/build.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
    if(!j||!j.v||j.v===BUILD)return;
    var last=(function(){try{return (sessionStorage.getItem('mk:build')||'').split('|')}catch(e){return []}})();
    if(last[0]===j.v&&Date.now()-last[1]<90000)return;
    if(!document.querySelector('.w3')&&!stop||window.MKApp&&MKApp.state()==='title')return reloadFresh(j.v);
    if(document.querySelector('.g-update'))return;
    var b=h('button','g-update','✨ New version ready. Tap to update, your progress is saved.');b.type='button';b.onclick=function(){reloadFresh(j.v)};(document.querySelector('.w3')||document.body).appendChild(b);
  }).catch(function(){});
}
checkBuild();setInterval(checkBuild,120000);document.addEventListener('visibilitychange',checkBuild);addEventListener('focus',checkBuild);
/* the stylesheet carries the build it was made for; fetch it again if an older one came out of a cache */
(function(){var got=getComputedStyle(document.documentElement).getPropertyValue('--mk-games').trim().replace(/["']/g,''),want=/*CSS*/'134ddcd7'/*CSSEND*/,l=document.querySelector('link[href*="games/games.css"]');
  if(want&&got!==want&&l){var n=l.cloneNode();n.href='/games/games.css?v='+want+'&t='+Date.now();n.onload=function(){l.remove()};l.after(n)}})();
addEventListener('hashchange',route);
var asked=api('games?select=*&enabled=eq.true&order=sort.asc').then(function(r){r=r.filter(function(g){return !/^aiko-(gauntlet|daily|arena)$/.test(g.slug)});if(window.MKApp)put('mk:games',JSON.stringify(r));return r});
/* the installed app never waits for the list: it starts with the one from last time (or after two seconds with the built-in one) */
if(window.MKApp){var kept=null;try{kept=JSON.parse(get('mk:games'))}catch(e){}(kept&&kept.length?(asked.catch(function(){}),Promise.resolve(kept)):Promise.race([asked,new Promise(function(ok){setTimeout(function(){ok(fallback())},2000)})])).catch(fallback).then(function(r){games=r;route()})}
else asked.then(function(r){games=r}).catch(function(){games=fallback()}).then(route);
})();
