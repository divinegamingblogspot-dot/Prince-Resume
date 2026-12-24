/* Canvas action games. Each: MKGames[slug](stage, api) -> stop function. api: {speed, score(n), over(n), kit} */
(function(G){"use strict";
var W=360,H=540;
function kit(stage,hint){
  var c=document.createElement('canvas'),R=Math.min(3,Math.max(1,window.devicePixelRatio||1)*1.1);c.width=Math.round(W*R);c.height=Math.round(H*R);c.className='g-canvas';c.tabIndex=0;c.setAttribute('aria-label',hint);stage.appendChild(c);
  var x=c.getContext('2d');x.scale(c.width/W,c.height/H);var keys={},p={x:W/2,y:H-60,down:false,tap:false},raf=0,last=0,dead=false;
  function pos(e){var r=c.getBoundingClientRect();p.x=(e.clientX-r.left)*W/r.width;p.y=(e.clientY-r.top)*H/r.height}
  c.onpointerdown=function(e){pos(e);p.down=true;p.tap=true;c.focus();try{c.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()};
  c.onpointermove=pos;c.onpointerup=c.onpointercancel=function(){p.down=false};
  function kd(e){if(e.target.tagName==='INPUT')return;if(/^(Arrow|Space)/.test(e.code))e.preventDefault();if(!e.repeat&&(e.code==='Space'||e.code==='ArrowUp'))p.tap=true;keys[e.code]=true}
  function ku(e){keys[e.code]=false}
  addEventListener('keydown',kd);addEventListener('keyup',ku);
  return {c:c,x:x,keys:keys,p:p,
    rect:function(a,b,w,h,col){x.fillStyle=col;x.fillRect(a,b,w,h)},
    dot:function(a,b,r,col){x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,7);x.fill()},
    text:function(t,a,b,size,col,al){x.fillStyle=col||'#fff';x.font='600 '+(size||16)+'px system-ui,sans-serif';x.textAlign=al||'left';x.textBaseline='middle';x.fillText(t,a,b)},
    bg:function(){x.fillStyle='#0d1020';x.fillRect(0,0,W,H)},
    loop:function(fn){function f(t){if(dead)return;var dt=Math.min(.05,(t-last)/1000||0);last=t;var more=fn(dt);p.tap=false;if(more!==false)raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f)},
    stop:function(){dead=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd);removeEventListener('keyup',ku)}};
}
function rnd(a,b){return a+Math.random()*(b-a)}

G['nova-run']=function(st,api){
  var k=kit(st,'Nova Run: tap or press space to jump'),y=420,v=0,obs=[],coins=[],t=0,next=1,s=0,bonus=0,jumps=0;
  k.loop(function(dt){
    t+=dt;var sp=(200+t*7)*api.speed;
    if(k.p.tap&&jumps<2){v=-520;jumps++}
    v+=1500*dt;y+=v*dt;if(y>=420){y=420;v=0;jumps=0}
    next-=dt;if(next<=0){obs.push({x:W+20,h:rnd(24,52)});if(Math.random()<.7)coins.push({x:W+120,y:rnd(280,400)});next=rnd(1,1.7)/api.speed}
    k.bg();k.rect(0,446,W,H-446,'#1c2340');
    for(var i=0;i<6;i++)k.rect((i*80-(t*sp*.5)%80),470,34,4,'#2e3866');
    var hit=false;
    obs.forEach(function(o){o.x-=sp*dt;k.dot(o.x,446-o.h/2,o.h/2,'#ff5d73');k.text('🐞',o.x,446-o.h/2,o.h*.7,'#fff','center');if(Math.abs(o.x-70)<o.h/2+10&&y+24>446-o.h+6)hit=true});
    coins.forEach(function(o){o.x-=sp*dt;if(!o.got&&Math.abs(o.x-70)<22&&Math.abs(o.y-y)<34){o.got=1;bonus+=25}if(!o.got)k.dot(o.x,o.y,10,'#ffd166')});
    obs=obs.filter(function(o){return o.x>-40});coins=coins.filter(function(o){return o.x>-20&&!o.got});
    k.rect(56,y-6,28,32,'#7c6cff');k.dot(70,y-18,15,'#ffd9c4');k.rect(55,y-34,30,10,'#3b2a66');k.dot(76,y-18,3,'#222');
    s=Math.floor(t*10)+bonus;api.score(s);k.text('Tap to jump, tap again to double jump',W/2,515,13,'#8b93c4','center');
    if(hit){api.over(s);return false}
  });return k.stop;
};

G['space-shooter']=function(st,api){
  var k=kit(st,'Space Shooter: drag or use arrow keys to move'),px=W/2,sh=[],en=[],es=[],s=0,hp=3,cd=0,wave=0,inv=0;
  function spawn(){wave++;if(wave%4===0)en.push({x:W/2,y:-50,r:42,hp:20+wave*2,boss:1,vx:80});else for(var i=0;i<4+wave;i++)en.push({x:rnd(30,W-30),y:-rnd(20,300),r:15,hp:1,vx:rnd(-40,40)})}
  k.loop(function(dt){
    if(k.p.down)px+=(k.p.x-px)*Math.min(1,dt*14);
    if(k.keys.ArrowLeft)px-=300*dt;if(k.keys.ArrowRight)px+=300*dt;px=Math.max(18,Math.min(W-18,px));
    cd-=dt;if(cd<=0){sh.push({x:px,y:H-70});cd=.22}
    if(!en.length)spawn();inv-=dt;k.bg();
    for(var i=0;i<30;i++)k.rect((i*97)%W,(i*53+performance.now()*.03*(1+i%3))%H,2,2,'#5b648f');
    sh.forEach(function(b){b.y-=520*dt;k.rect(b.x-2,b.y,4,12,'#6ef3d6')});
    en.forEach(function(e){
      if(e.boss){e.y+=(e.y<90?60:0)*dt;e.x+=e.vx*dt;if(e.x<50||e.x>W-50)e.vx*=-1}else{e.y+=70*api.speed*dt*(1+wave*.06);e.x+=e.vx*dt;if(e.x<16||e.x>W-16)e.vx*=-1;if(e.y>H+20)e.y=-20}
      if(e.y>0&&Math.random()<(e.boss?1.6:.12)*dt*api.speed)es.push({x:e.x,y:e.y+e.r});
      sh.forEach(function(b){if(!b.u&&Math.abs(b.x-e.x)<e.r&&Math.abs(b.y-e.y)<e.r){b.u=1;e.hp--;if(e.hp<=0){s+=e.boss?500:20}}});
      if(inv<=0&&Math.hypot(e.x-px,e.y-(H-50))<e.r+14){hp--;inv=1.2}
      k.dot(e.x,e.y,e.r,e.boss?'#c14cff':'#ff5d73');k.dot(e.x,e.y,e.r*.4,'#0d1020')});
    es.forEach(function(b){b.y+=240*dt*api.speed;k.dot(b.x,b.y,5,'#ffd166');if(inv<=0&&Math.hypot(b.x-px,b.y-(H-50))<18){hp--;inv=1.2;b.y=H+99}});
    en=en.filter(function(e){return e.hp>0});sh=sh.filter(function(b){return !b.u&&b.y>-20});es=es.filter(function(b){return b.y<H+10});
    if(inv<=0||Math.floor(inv*10)%2){k.x.fillStyle='#7c6cff';k.x.beginPath();k.x.moveTo(px,H-75);k.x.lineTo(px+18,H-32);k.x.lineTo(px-18,H-32);k.x.fill()}
    api.score(s);k.text('Wave '+wave+'   Lives '+Math.max(0,hp),10,18,14,'#cfd4ff');
    if(hp<=0){api.over(s);return false}
  });return k.stop;
};

G['neon-racer']=function(st,api){
  var k=kit(st,'Neon Racer: drag or use arrow keys to steer'),px=W/2,cars=[],t=0,next=0,off=0,bonus=0;
  function car(x,y,col){k.rect(x-18,y-30,36,60,col);k.rect(x-12,y-14,24,18,'#0d1020');k.rect(x-22,y-24,5,14,'#999');k.rect(x+17,y-24,5,14,'#999');k.rect(x-22,y+12,5,14,'#999');k.rect(x+17,y+12,5,14,'#999')}
  k.loop(function(dt){
    t+=dt;var sp=(260+t*9)*api.speed,boost=k.keys.ArrowUp?1.4:1;sp*=boost;
    if(k.p.down)px+=(k.p.x-px)*Math.min(1,dt*10);
    if(k.keys.ArrowLeft)px-=280*dt;if(k.keys.ArrowRight)px+=280*dt;px=Math.max(62,Math.min(W-62,px));
    off=(off+sp*dt)%60;k.bg();k.rect(40,0,W-80,H,'#1a1f38');k.rect(36,0,4,H,'#6ef3d6');k.rect(W-40,0,4,H,'#ff5dd1');
    for(var y=-60;y<H;y+=60){k.rect(130,y+off,4,30,'#46507f');k.rect(226,y+off,4,30,'#46507f')}
    next-=dt*boost;if(next<=0){var lane=Math.floor(rnd(0,3));cars.push({x:84+lane*96,y:-60,c:['#ff5d73','#ffd166','#7c6cff'][Math.floor(rnd(0,3))]});next=Math.max(.45,1.05-t*.008)/api.speed}
    var hit=false;cars.forEach(function(c){c.y+=sp*.75*dt;car(c.x,c.y,c.c);if(Math.abs(c.x-px)<34&&Math.abs(c.y-(H-80))<56)hit=true;if(!c.p&&c.y>H-20){c.p=1;bonus+=20}});
    cars=cars.filter(function(c){return c.y<H+60});car(px,H-80,'#6ef3d6');
    var s=Math.floor(t*12*boost)+bonus;api.score(s);k.text(Math.round(sp/2.4)+' km/h',W-48,18,14,'#cfd4ff','right');
    if(hit){api.over(s);return false}
  });return k.stop;
};

G['block-stack']=function(st,api){
  var k=kit(st,'Block Stack: tap or press space to drop'),stack=[{x:80,w:200}],cur={x:0,w:200,d:1},s=0,flash=0;
  k.loop(function(dt){
    var sp=(150+s*9)*api.speed;cur.x+=cur.d*sp*dt;if(cur.x<0){cur.x=0;cur.d=1}if(cur.x+cur.w>W){cur.x=W-cur.w;cur.d=-1}
    var base=Math.max(0,stack.length-12);
    if(k.p.tap){var top=stack[stack.length-1],l=Math.max(cur.x,top.x),r=Math.min(cur.x+cur.w,top.x+top.w);
      if(r-l<=0){api.over(s);return false}
      if(Math.abs(cur.x-top.x)<5){l=top.x;r=top.x+top.w;s+=2;flash=.3}else s+=1;
      stack.push({x:l,w:r-l});cur={x:0,w:r-l,d:1}}
    k.bg();for(var i=base;i<stack.length;i++)k.rect(stack[i].x,H-30-(i-base+1)*26,stack[i].w,24,'hsl('+(230+i*11)%360+',75%,62%)');
    k.rect(cur.x,H-30-(stack.length-base+1)*26,cur.w,24,'#fff');
    flash-=dt;if(flash>0)k.text('Perfect! +2',W/2,60,22,'#ffd166','center');api.score(s);
  });return k.stop;
};

G['bubble-pop']=function(st,api){
  var k=kit(st,'Bubble Pop: aim and tap to shoot'),R=20,COLS=9,cols=['#ff5d73','#ffd166','#6ef3d6','#7c6cff'],g=[],shot=null,nx=pick(),s=0,miss=0;
  function pick(){return Math.floor(Math.random()*cols.length)}
  function row(){var a=[];for(var i=0;i<COLS;i++)a.push(pick());return a}
  for(var r=0;r<5;r++)g.push(row());
  function xy(r,c){return {x:R+c*R*2,y:R+30+r*36}}
  function near(r,c){return [[r,c-1],[r,c+1],[r-1,c],[r+1,c],[r-1,c-1],[r+1,c+1],[r-1,c+1],[r+1,c-1]].filter(function(a){return g[a[0]]&&g[a[0]][a[1]]!=null})}
  function flood(starts,same){var seen={},q=starts.slice(),out=[];q.forEach(function(a){seen[a]=1});while(q.length){var a=q.pop();out.push(a);near(a[0],a[1]).forEach(function(b){if(!seen[b]&&(same==null||g[b[0]][b[1]]===same)){seen[b]=1;q.push(b)}})}return out}
  function land(){
    var best=null,bd=1e9;for(var r=0;r<=g.length;r++)for(var c=0;c<COLS;c++){if(g[r]&&g[r][c]!=null)continue;if(r>0&&!near(r,c).length)continue;var q=xy(r,c),d=Math.hypot(q.x-shot.x,q.y-shot.y);if(d<bd){bd=d;best=[r,c]}}
    while(g.length<=best[0])g.push([]);g[best[0]][best[1]]=shot.c;
    var grp=flood([best],shot.c);
    if(grp.length>=3){grp.forEach(function(a){g[a[0]][a[1]]=null});s+=grp.length*10;
      var top=[];for(var i=0;i<COLS;i++)if(g[0]&&g[0][i]!=null)top.push([0,i]);var held={};flood(top,null).forEach(function(a){held[a]=1});
      g.forEach(function(rw,r){rw.forEach(function(v,c){if(v!=null&&!held[[r,c]]){rw[c]=null;s+=20}})})}
    else if(++miss%Math.max(3,Math.round(6/api.speed))===0)g.unshift(row());
    while(g.length&&g[g.length-1].every(function(v){return v==null}))g.pop();
    if(!g.length){s+=500;for(var j=0;j<5;j++)g.push(row())}
    shot=null}
  k.loop(function(dt){
    var ox=W/2,oy=H-36,a=Math.atan2(Math.min(-20,k.p.y-oy),k.p.x-ox);
    if(k.p.tap&&!shot){shot={x:ox,y:oy,vx:Math.cos(a)*620,vy:Math.sin(a)*620,c:nx};nx=pick()}
    if(shot){for(var st2=0;st2<4&&shot;st2++){shot.x+=shot.vx*dt/4;shot.y+=shot.vy*dt/4;if(shot.x<R||shot.x>W-R){shot.vx*=-1;shot.x=Math.max(R,Math.min(W-R,shot.x))}
      var hit=shot.y<=R+30;g.forEach(function(rw,r){rw.forEach(function(v,c){if(v!=null){var q=xy(r,c);if(Math.hypot(q.x-shot.x,q.y-shot.y)<R*1.7)hit=true}})});if(hit)land()}}
    k.bg();g.forEach(function(rw,r){rw.forEach(function(v,c){if(v!=null){var q=xy(r,c);k.dot(q.x,q.y,R-1,cols[v])}})});
    k.x.strokeStyle='#46507f';k.x.setLineDash([4,8]);k.x.beginPath();k.x.moveTo(ox,oy);k.x.lineTo(ox+Math.cos(a)*90,oy+Math.sin(a)*90);k.x.stroke();k.x.setLineDash([]);
    if(shot)k.dot(shot.x,shot.y,R-1,cols[shot.c]);k.dot(ox,oy,R-1,cols[nx]);api.score(s);
    if(g.length>12){api.over(s);return false}
  });return k.stop;
};

G['typing-blaster']=function(st,api){
  var list='code pixel design server cloud react brand click funnel ranking search market invoice stock order game level boss arena turbo shield rocket planet neon laser combo quest hero nova script deploy branch merge query table button layout'.split(' ');
  var inp=document.createElement('input');inp.className='g-type';inp.placeholder='Type the falling word';inp.autocomplete='off';inp.autocapitalize='off';inp.spellcheck=false;inp.setAttribute('aria-label','Type the falling word');
  var k=kit(st,'Typing Blaster'),w=[],next=0,s=0,hp=3,t=0;st.appendChild(inp);inp.focus();
  inp.oninput=function(){var v=inp.value.trim().toLowerCase();for(var i=0;i<w.length;i++)if(w[i].t===v){s+=v.length*10;w.splice(i,1);inp.value='';break}};
  inp.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){inp.value='';e.preventDefault()}};
  k.loop(function(dt){
    t+=dt;next-=dt;if(next<=0){w.push({t:list[Math.floor(Math.random()*list.length)],x:rnd(50,W-50),y:0});next=Math.max(.9,2.2-t*.02)/api.speed}
    k.bg();w.forEach(function(o){o.y+=(34+t*.8)*api.speed*dt;k.text(o.t,o.x,o.y,20,o.t.indexOf(inp.value.toLowerCase())===0&&inp.value?'#6ef3d6':'#fff','center')});
    w=w.filter(function(o){if(o.y>H-20){hp--;return false}return true});k.rect(0,H-10,W,10,'#ff5d73');k.text('Lives '+Math.max(0,hp),10,18,14,'#cfd4ff');api.score(s);
    if(hp<=0){api.over(s);return false}
  });return k.stop;
};

G['tower-defence']=function(st,api){
  var k=kit(st,'Tower Defence: tap empty ground to place a turret, tap a turret to upgrade'),S=45,path=[[-20,67],[292,67],[292,202],[67,202],[67,337],[292,337],[292,472],[-20,472]],tw=[],en=[],fx=[],gold=120,lives=10,wave=0,left=0,next=0,gap=3,s=0;
  function onPath(x,y){for(var i=1;i<path.length;i++){var a=path[i-1],b=path[i];if(x>Math.min(a[0],b[0])-32&&x<Math.max(a[0],b[0])+32&&y>Math.min(a[1],b[1])-32&&y<Math.max(a[1],b[1])+32)return true}return false}
  k.loop(function(dt){
    if(k.p.tap){var cx=Math.floor(k.p.x/S)*S+S/2,cy=Math.floor(k.p.y/S)*S+S/2,t=tw.filter(function(o){return o.x===cx&&o.y===cy})[0];
      if(t){var c=40*t.l;if(gold>=c&&t.l<4){gold-=c;t.l++}}else if(gold>=50&&!onPath(cx,cy)&&cy<H){gold-=50;tw.push({x:cx,y:cy,l:1,cd:0})}}
    if(!left&&!en.length){gap-=dt;if(gap<=0){wave++;left=6+wave*2;gap=4;if(wave>1)gold+=30}}
    next-=dt;if(left&&next<=0){var h=(2+wave*wave*.6)*(left===1&&wave%5===0?8:1);en.push({x:path[0][0],y:path[0][1],i:1,hp:h,max:h,v:(48+wave*2)*api.speed});left--;next=.7/api.speed}
    en.forEach(function(e){var b=path[e.i],dx=b[0]-e.x,dy=b[1]-e.y,d=Math.hypot(dx,dy),m=e.v*dt;if(d<=m){e.x=b[0];e.y=b[1];if(++e.i>=path.length){e.hp=0;e.out=1;lives--}}else{e.x+=dx/d*m;e.y+=dy/d*m}});
    tw.forEach(function(t){t.cd-=dt;if(t.cd>0)return;var e=en.filter(function(e){return e.hp>0&&Math.hypot(e.x-t.x,e.y-t.y)<70+t.l*12})[0];if(e){e.hp-=t.l*1.4;t.cd=.55-t.l*.06;fx.push({a:t,x:e.x,y:e.y,l:.08});if(e.hp<=0){gold+=8;s+=10*wave}}});
    en=en.filter(function(e){return e.hp>0});k.bg();
    k.x.strokeStyle='#2b335c';k.x.lineWidth=34;k.x.beginPath();path.forEach(function(p,i){k.x[i?'lineTo':'moveTo'](p[0],p[1])});k.x.stroke();
    tw.forEach(function(t){k.rect(t.x-16,t.y-16,32,32,'#3a4478');k.dot(t.x,t.y,6+t.l*2,['#6ef3d6','#ffd166','#ff9f5d','#ff5dd1'][t.l-1])});
    en.forEach(function(e){k.dot(e.x,e.y,e.max>60?16:11,'#ff5d73');k.rect(e.x-12,e.y-22,24*e.hp/e.max,4,'#6ef3d6')});
    k.x.lineWidth=2;fx.forEach(function(f){f.l-=dt;k.x.strokeStyle='#fff';k.x.beginPath();k.x.moveTo(f.a.x,f.a.y);k.x.lineTo(f.x,f.y);k.x.stroke()});fx=fx.filter(function(f){return f.l>0});
    k.text('Gold '+gold+'   Lives '+lives+'   Wave '+wave,10,16,14,'#cfd4ff');k.text('Tap ground: turret 50. Tap turret: upgrade.',W/2,H-14,12,'#8b93c4','center');api.score(s);
    if(lives<=0){api.over(s);return false}
  });return k.stop;
};
})(window.MKGames=window.MKGames||{});
