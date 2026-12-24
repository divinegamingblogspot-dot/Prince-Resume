/* DOM games */
(function(G){"use strict";
function h(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function btn(cls,txt,fn){var b=h('button',cls,txt);b.type='button';if(fn)b.onclick=fn;return b}
function timers(){var t=[];return {later:function(f,ms){t.push(setTimeout(f,ms))},every:function(f,ms){var i=setInterval(f,ms);t.push(i);return i},stop:function(){t.forEach(function(x){clearTimeout(x);clearInterval(x)})}}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}

G['reflex-tap']=function(st,api){
  var T=timers(),s=0,end=Date.now()+30000,info=h('p','g-info'),field=h('div','g-field'),dot=btn('g-dot','',null);dot.setAttribute('aria-label','Target');
  function move(){dot.style.left=Math.random()*84+'%';dot.style.top=Math.random()*88+'%'}
  var idle;function arm(){clearTimeout(idle);idle=setTimeout(move,1100/api.speed)}
  dot.onpointerdown=function(e){e.preventDefault();s+=10;api.score(s);move();arm()};
  field.appendChild(dot);st.append(info,field);move();arm();
  var iv=T.every(function(){var l=Math.max(0,Math.ceil((end-Date.now())/1000));info.textContent=l+' seconds left';if(!l){clearInterval(iv);clearTimeout(idle);dot.remove();api.over(s)}},200);
  return function(){clearTimeout(idle);T.stop()};
};

G['memory-match']=function(st,api){
  var T=timers(),icons=['🎮','🚀','👾','🏎️','🗡️','🛡️','💎','⚡'],open=[],found=0,moves=0,start=Date.now(),info=h('p','g-info','Find all 8 pairs'),grid=h('div','g-grid g-four'),lock=false;
  shuffle(icons.concat(icons)).forEach(function(ic,i){
    var b=btn('g-card','?',function(){
      if(lock||b.classList.contains('up'))return;b.classList.add('up');b.textContent=ic;b.setAttribute('aria-label',ic);open.push(b);
      if(open.length<2)return;moves++;
      if(open[0].textContent===open[1].textContent){open=[];found++;var sc=found*200;
        if(found===8)sc=Math.max(1600,Math.round(5000-(Date.now()-start)/1000*30-moves*60));api.score(sc);if(found===8)T.later(function(){api.over(sc)},400)}
      else{lock=true;T.later(function(){open.forEach(function(c){c.classList.remove('up');c.textContent='?';c.setAttribute('aria-label','Hidden card')});open=[];lock=false},700/api.speed)}
      info.textContent='Moves: '+moves});
    b.setAttribute('aria-label','Hidden card');grid.appendChild(b)});
  st.append(info,grid);return T.stop;
};

G['code-breaker']=function(st,api){
  var code=shuffle('0123456789'.split('')).slice(0,4).join(''),tries=0,info=h('p','g-info','Guess 4 different digits. You have 10 tries.'),log=h('ol','g-log'),form=h('form','g-row'),inp=h('input','g-type'),go=h('button','g-btn','Guess');
  inp.inputMode='numeric';inp.maxLength=4;inp.setAttribute('aria-label','Your guess');form.append(inp,go);
  form.onsubmit=function(e){e.preventDefault();var g=inp.value;if(!/^\d{4}$/.test(g)||new Set(g).size<4){info.textContent='Use 4 different digits.';return}
    tries++;var right=0,near=0;for(var i=0;i<4;i++){if(g[i]===code[i])right++;else if(code.indexOf(g[i])>-1)near++}
    log.appendChild(h('li','',g+'   '+right+' in place, '+near+' wrong place'));inp.value='';
    if(right===4){var s=(11-tries)*200;api.score(s);api.over(s);go.disabled=true}
    else if(tries>=10){info.textContent='The code was '+code;go.disabled=true;api.over(0)}
    else info.textContent=(10-tries)+' tries left'};
  st.append(info,form,log);inp.focus();return function(){};
};

G['tic-tac-toe']=function(st,api){
  var T=timers(),b,busy,wins=0,info=h('p','g-info'),grid=h('div','g-grid g-three'),cells=[],L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function win(p){return L.some(function(l){return l.every(function(i){return b[i]===p})})}
  function free(){return b.map(function(v,i){return v?-1:i}).filter(function(i){return i>=0})}
  function draw(){cells.forEach(function(c,i){c.textContent=b[i]||'';c.setAttribute('aria-label','Square '+(i+1)+' '+(b[i]||'empty'))})}
  function reset(){b=Array(9).fill('');busy=false;info.textContent='You are X. Win streak: '+wins;draw()}
  function pick(){var f=free(),i;function find(p){return f.filter(function(i){b[i]=p;var w=win(p);b[i]='';return w})[0]}
    if(Math.random()<.78){i=find('O');if(i==null)i=find('X');if(i==null&&!b[4])i=4}
    return i!=null?i:f[Math.floor(Math.random()*f.length)]}
  function end(msg,lost){busy=true;info.textContent=msg;if(lost){var s=Math.min(1000,wins*100);api.over(s);wins=0}else T.later(reset,1100)}
  for(var i=0;i<9;i++)(function(i){var c=btn('g-card','',function(){
    if(busy||b[i])return;b[i]='X';draw();if(win('X')){wins++;api.score(wins*100);return end('You win! Keep the streak going.')}
    if(!free().length)return end('Draw. Play again.');busy=true;info.textContent='Nova is thinking…';
    T.later(function(){b[pick()]='O';draw();if(win('O'))return end('Nova wins. "Good game!"',true);if(!free().length)return end('Draw. Play again.');busy=false;info.textContent='Your turn'},350)});cells.push(c);grid.appendChild(c)})(i);
  st.append(info,grid);reset();return T.stop;
};

G['ludo']=function(st,api){
  /* 52 square track; step 0-50 on track, 51-55 home lane, 56 finished, -1 in yard */
  var T=timers(),N=['You','Red','Yellow','Blue'],C=['#22a06b','#e5484d','#e2a400','#3b82f6'],start=[0,13,26,39],safe=[0,8,13,21,26,34,39,47],pos=[0,1,2,3].map(function(){return [-1,-1,-1,-1]}),turn=0,die=0,rolls=0,done=false;
  var path=[[6,13],[6,12],[6,11],[6,10],[6,9],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8],[0,7],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,5],[6,4],[6,3],[6,2],[6,1],[6,0],[7,0],[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[9,6],[10,6],[11,6],[12,6],[13,6],[14,6],[14,7],[14,8],[13,8],[12,8],[11,8],[10,8],[9,8],[8,9],[8,10],[8,11],[8,12],[8,13],[8,14],[7,14],[6,14]];
  /* player 0 starts bottom, then left, top, right */
  var lane=[function(i){return [7,13-i]},function(i){return [1+i,7]},function(i){return [7,1+i]},function(i){return [13-i,7]}];
  var yard=[[1,10],[1,1],[10,1],[10,10]];
  var info=h('p','g-info'),cv=h('canvas','g-canvas'),roll=btn('g-btn','Roll dice',function(){if(turn===0&&!die&&!done)doRoll()}),x=cv.getContext('2d'),S=24,Q=Math.min(3,Math.max(1,window.devicePixelRatio||1)*1.2);cv.width=cv.height=Math.round(S*15*Q);x.scale(cv.width/360,cv.height/360);
  st.append(info,cv,roll);
  function cell(p,t,n){var s=pos[p][t];if(s<0){return [yard[p][0]+1+(t%2)*2,yard[p][1]+1+(t>1?2:0)]}if(s<=50)return path[(start[p]+s)%52];if(s<56)return lane[p](s-51);return [7+(p===1?-.6:p===3?.6:0),7+(p===0?.6:p===2?-.6:0)]}
  function can(p){return [0,1,2,3].filter(function(t){var s=pos[p][t];return s<0?die===6:s<56&&s+die<=56})}
  function paint(){x.fillStyle='#fff';x.fillRect(0,0,360,360);
    yard.forEach(function(y,p){x.fillStyle=C[p]+'55';x.fillRect(y[0]*S-S,y[1]*S-S,6*S,6*S)});
    path.forEach(function(c,i){var p=start.indexOf(i);x.fillStyle=p>-1?C[p]:safe.indexOf(i)>-1?'#cfd4e8':'#f1f2f8';x.fillRect(c[0]*S+1,c[1]*S+1,S-2,S-2)});
    for(var p=0;p<4;p++){x.fillStyle=C[p]+'99';for(var i=0;i<5;i++){var c=lane[p](i);x.fillRect(c[0]*S+1,c[1]*S+1,S-2,S-2)}}
    x.fillStyle='#222';x.fillRect(6*S+4,6*S+4,3*S-8,3*S-8);
    var movable=turn===0&&die?can(0):[],seen={};
    for(p=0;p<4;p++)for(var t=0;t<4;t++){var q=cell(p,t),key=q.join(),o=(seen[key]=(seen[key]||0)+1)-1,cx=q[0]*S+S/2+o*4,cy=q[1]*S+S/2-o*3;
      x.beginPath();x.arc(cx,cy,9,0,7);x.fillStyle=C[p];x.fill();x.lineWidth=p===0&&movable.indexOf(t)>-1?4:2;x.strokeStyle=p===0&&movable.indexOf(t)>-1?'#000':'#fff';x.stroke()}
    if(die){x.fillStyle='#fff';x.font='700 40px system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText(die,180,181)}}
  function next(){die=0;turn=(turn+1)%4;play()}
  function play(){if(done)return;roll.disabled=turn!==0;info.textContent=turn===0?'Your turn (green). Roll the dice.':N[turn]+' is playing…';paint();if(turn)T.later(doRoll,500)}
  function doRoll(){die=1+Math.floor(Math.random()*6);if(turn===0)rolls++;roll.disabled=true;paint();var m=can(turn);
    if(!m.length){info.textContent=N[turn]+' rolled '+die+', no move.';return T.later(next,700)}
    if(turn===0){if(m.length===1)T.later(function(){move(m[0])},350);else info.textContent='You rolled '+die+'. Tap a highlighted token.'}
    else T.later(function(){move(m.sort(function(a,b){return value(b)-value(a)})[0])},450)}
  function victims(s){if(s>50)return [];var at=(start[turn]+s)%52,out=[];if(safe.indexOf(at)>-1)return out;for(var p=0;p<4;p++)if(p!==turn)pos[p].forEach(function(v,t){if(v>=0&&v<=50&&(start[p]+v)%52===at)out.push([p,t])});return out}
  function value(t){var s=pos[turn][t],to=s<0?0:s+die;return (victims(to).length?100:0)+(to===56?80:0)+(s<0?60:0)+(to>50?30:0)+to}
  function move(t){var s=pos[turn][t],to=s<0?0:s+die,v=victims(to);pos[turn][t]=to;v.forEach(function(a){pos[a[0]][a[1]]=-1});
    if(turn===0)api.score(pos[0].reduce(function(a,v){return a+Math.max(0,v)*5},0));
    paint();if(pos[turn].every(function(v){return v===56})){done=true;roll.disabled=true;info.textContent=turn===0?'You win!':N[turn]+' wins.';var sc=pos[0].reduce(function(a,v){return a+Math.max(0,v)*5},0)+(turn===0?Math.max(500,3500-rolls*15):0);return api.over(Math.min(5000,sc))}
    var again=die===6||v.length||to===56;die=0;if(again)T.later(play,350);else T.later(next,450)}
  cv.onclick=function(e){if(turn!==0||!die)return;var r=cv.getBoundingClientRect(),mx=(e.clientX-r.left)*360/r.width,my=(e.clientY-r.top)*360/r.height,best=null,bd=30;can(0).forEach(function(t){var q=cell(0,t),d=Math.hypot(q[0]*S+12-mx,q[1]*S+12-my);if(d<bd){bd=d;best=t}});if(best!=null){T.stop();move(best)}};
  play();return T.stop;
};
})(window.MKGames=window.MKGames||{});
