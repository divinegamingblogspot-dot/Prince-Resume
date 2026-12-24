/* Player pass for marketerr Play: one level across every game, three daily challenges and achievements.
   Everything stays in this browser. Finished daily challenges also leave Stardust for Aiko's Quest (mk:pass:dust). */
(function(){'use strict';
var KEY='mk:pass',DUST='mk:pass:dust';
/* a good but reachable score in each game */
var AIM={'nova-run':300,'space-shooter':500,'neon-racer':350,'tower-defence':400,'bubble-pop':500,'block-stack':20,'typing-blaster':400,'reflex-tap':250,'memory-match':2500,'code-breaker':800,'tic-tac-toe':300,'ludo':800,'city-drive':900,'aikos-quest':1500,'dungeon-raider':800,'arena-battle':1000,'survival-island':800,'marketerr-city':1000};
var MINI=['nova-run','space-shooter','neon-racer','tower-defence','bubble-pop','block-stack','typing-blaster','reflex-tap','memory-match','code-breaker','tic-tac-toe','ludo'];
var TITLES=[[1,'Newcomer'],[3,'Regular'],[5,'Player'],[8,'Challenger'],[12,'Veteran'],[16,'Master'],[20,'Legend']];
var ACH=[['first','First steps','Finish any game',function(p){return [p.n,1]}],['five','Curious','Finish 5 different games',function(p){return [count(p.games),5]}],['all','Seen it all','Finish all 12 mini-games',function(p){return [MINI.filter(function(s){return p.games[s]}).length,12]}],
  ['aim5','Sharp','Reach the goal score in 5 games',function(p){return [count(p.aimed),5]}],['aim12','Unstoppable','Reach the goal score in 12 games',function(p){return [count(p.aimed),12]}],['streak3','Three in a row','Play 3 days in a row',function(p){return [p.top||0,3]}],['streak7','A full week','Play 7 days in a row',function(p){return [p.top||0,7]}],
  ['daily10','Challenge fan','Finish 10 daily challenges',function(p){return [p.dailies||0,10]}],['daily50','Challenge hunter','Finish 50 daily challenges',function(p){return [p.dailies||0,50]}],['games50','Old friend','Finish 50 games',function(p){return [p.n,50]}],['lv5','Level 5','Reach player level 5',function(p){return [level(p.xp).lv,5]}],['lv12','Level 12','Reach player level 12',function(p){return [level(p.xp).lv,12]}]];
function count(o){return Object.keys(o||{}).length}
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function day(t){var d=new Date(t||Date.now());return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function load(){var p={};try{p=JSON.parse(get(KEY))||{}}catch(e){}if(typeof p!=='object'||Array.isArray(p))p={};
  p.xp=Math.max(0,Number(p.xp)||0);p.n=Number(p.n)||0;['games','aimed','ach'].forEach(function(k){if(!p[k]||typeof p[k]!=='object')p[k]={}});
  if(p.day!==day()){p.day=day();p.today={xp:0,played:{},n:0,best:0,score:{},done:{}}}if(!p.today)p.today={xp:0,played:{},n:0,best:0,score:{},done:{}};return p}
function save(p){put(KEY,JSON.stringify(p))}
function level(xp){var lv=1,need=60;while(xp>=need&&lv<99){xp-=need;lv++;need=60+30*(lv-1)}return {lv:lv,at:Math.floor(xp),need:need}}
function title(lv){var t='';TITLES.forEach(function(x){if(lv>=x[0])t=x[1]});return t}
/* the same three challenges for everyone on the same day, only from games that are switched on */
function daily(games){
  var on=games.filter(function(g){return MINI.indexOf(g.slug)>-1&&!g.coming_soon}),s=day(),out=[];function r(n){s=(s*16807+11)%2147483647;return s%n}for(var i=0;i<5;i++)r(7);
  if(on.length>1){var a=on[r(on.length)],rest=on.filter(function(g){return g!==a}),b=rest[r(rest.length)];[a,b].forEach(function(g){var n=Math.min(AIM[g.slug],g.max_score||1e9);out.push({id:'s:'+g.slug,text:'Score '+n+' in '+g.title,slug:g.slug,need:n,now:function(p){return p.today.score[g.slug]||0}})})}
  out.push([{id:'three',text:'Finish 3 different games',need:3,now:function(p){return count(p.today.played)}},{id:'four',text:'Finish 4 games',need:4,now:function(p){return p.today.n}},{id:'best',text:'Beat one of your own best scores',need:1,now:function(p){return p.today.best}}][r(3)]);return out;
}
function check(p,games){
  var got=[],list=daily(games),dust=0;
  list.forEach(function(t){if(!p.today.done[t.id]&&t.now(p)>=t.need){p.today.done[t.id]=1;p.dailies=(p.dailies||0)+1;p.xp+=40;dust+=100;got.push('Daily challenge done: '+t.text+' (+40 XP, ✦ 100)')}});
  if(!p.today.all&&list.every(function(t){return p.today.done[t.id]})){p.today.all=1;p.xp+=60;dust+=200;got.push('All three challenges done (+60 XP, ✦ 200)')}
  for(var again=true;again;){again=false;ACH.forEach(function(a){var v=a[3](p);if(!p.ach[a[0]]&&v[0]>=v[1]){p.ach[a[0]]=1;p.xp+=50;again=true;got.push('Achievement: '+a[1]+' (+50 XP)')}})}
  if(dust)put(DUST,String((Number(get(DUST))||0)+dust));return got;
}
function finish(g,n,isBest,games){
  var p=load(),was=level(p.xp).lv,aim=AIM[g.slug]||500;if(n<=0)return {lines:[],level:level(p.xp)};
  var y=day(Date.now()-864e5);if(p.last!==day()){p.streak=p.last===y?(p.streak||0)+1:1;p.last=day();p.top=Math.max(p.top||0,p.streak)}
  p.n++;p.today.n++;p.games[g.slug]=(p.games[g.slug]||0)+1;p.today.played[g.slug]=(p.today.played[g.slug]||0)+1;p.today.score[g.slug]=Math.max(p.today.score[g.slug]||0,n);if(isBest)p.today.best++;if(n>=aim)p.aimed[g.slug]=1;
  /* playing one game again and again pays a little less each time, and a day has a ceiling */
  var xp=Math.round((10+20*Math.min(1.5,n/aim))/Math.max(1,(p.today.played[g.slug]+1)/4));xp=Math.max(0,Math.min(xp,400-p.today.xp));p.today.xp+=xp;p.xp+=xp;
  var lines=(xp?['+'+xp+' XP']:[]).concat(check(p,games)),l=level(p.xp);if(l.lv>was)lines.push('Level '+l.lv+'! You are now a '+title(l.lv)+'.');save(p);return {lines:lines,level:l};
}
function h(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function bar(k){var b=h('span','g-meter'),i=h('i');i.style.width=Math.min(100,Math.round(k*100))+'%';b.appendChild(i);return b}
function card(games){
  var p=load(),l=level(p.xp),box=h('section','g-pass'),me=h('div','g-me'),ring=h('div','g-lv',String(l.lv)),who=h('div'),name=(get('mk:player')||'').slice(0,16);
  box.setAttribute('aria-label','Your progress');ring.setAttribute('aria-hidden','true');
  who.append(h('strong','',(name?name+' · ':'')+'Level '+l.lv+' '+title(l.lv)),bar(l.at/l.need),h('small','',l.at+' / '+l.need+' XP'+(p.last>=day(Date.now()-864e5)&&p.streak>1?' · '+p.streak+' days in a row 🔥':'')));me.append(ring,who);
  var d=h('div','g-daily');d.appendChild(h('strong','','Today\'s challenges'));daily(games).forEach(function(t){var done=!!p.today.done[t.id],v=Math.min(t.need,t.now(p)),row=h(t.slug?'a':'div','g-task'+(done?' done':''));if(t.slug)row.href='/play/'+t.slug;row.append(h('span','',(done?'✅ ':'▫️ ')+t.text),h('b','',done?'Done':v+'/'+t.need));d.appendChild(row)});
  d.appendChild(h('small','','Each one gives 40 XP and ✦ 100 for Aiko\'s Quest. New ones every day.'));
  var got=ACH.filter(function(a){return p.ach[a[0]]}).length,det=h('details','g-ach');det.appendChild(h('summary','','Achievements '+got+' / '+ACH.length));var ul=h('div','g-achs');
  ACH.forEach(function(a){var v=a[3](p),ok=!!p.ach[a[0]],e=h('div','g-achv'+(ok?' done':''));e.append(h('strong','',(ok?'🏅 ':'')+a[1]),h('span','',a[2]),bar(ok?1:v[0]/v[1]));ul.appendChild(e)});det.appendChild(ul);box.append(me,d,det);return box;
}
window.MKPass={card:card,finish:finish,aim:function(s){return AIM[s]||0}};
})();
