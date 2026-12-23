/* Admin > Games: switch games on or off, tune them, moderate the leaderboard, see plays. Access is enforced by RLS. */
(function(){'use strict';
window.MKGamesAdmin={async render(ctx){
  const {sb,el,view,header,toast,part='games'}=ctx,again=()=>window.MKGamesAdmin.render(ctx);
  const since=new Date(Date.now()-29*864e5).toISOString().slice(0,10),week=new Date(Date.now()-6*864e5).toISOString().slice(0,10);
  const [g,p]=await Promise.all([sb.from('games').select('*').order('sort'),sb.from('game_plays').select('game,day,plays').gte('day',since).limit(5000)]);
  if(!view())return;
  if(g.error)return view().replaceChildren(header('Games'),el('p',{class:'empty'},'Could not load games: '+g.error.message));
  const sum=(slug,from)=>(p.data||[]).filter(r=>(!slug||r.game===slug)&&r.day>=from).reduce((a,r)=>a+r.plays,0);
  const must=(r)=>{if(r.error){alert(r.error.message);throw r.error}return r};
  const set=async(slug,patch)=>{must(await sb.from('games').update(patch).eq('slug',slug));toast('Saved.')};
  const num=(row,key,label,min,max,step)=>el('label',{},label,el('input',{type:'number',min,max,step,value:row[key],style:'width:90px',onchange:(e)=>{const n=Number(e.target.value);if(e.target.value===''||n<min||n>max)return alert(label+' must be between '+min+' and '+max);set(row.slug,{[key]:n})}}));
  const CATS=[['3d','3D worlds'],['arcade','Arcade and action'],['puzzle','Puzzle and board']];
  const pick=el('select',{'aria-label':'Game',onchange:()=>scores()},g.data.filter(r=>!r.coming_soon).map(r=>el('option',{value:r.slug},r.title))),box=el('div');
  async function scores(){
    const r=await sb.from('game_scores').select('*').eq('game',pick.value).order('score',{ascending:false}).limit(50);
    if(r.error)return box.replaceChildren(el('p',{class:'empty'},r.error.message));
    box.replaceChildren(r.data.length?el('ul',{class:'list'},r.data.map(s=>el('li',{},el('span',{},s.name+' · '+s.score+(s.hidden?' · hidden':'')),
      el('span',{class:'row'},el('button',{class:'btn ghost sm',type:'button',onclick:async()=>{must(await sb.from('game_scores').update({hidden:!s.hidden}).eq('id',s.id));scores()}},s.hidden?'Show':'Hide'),
        el('button',{class:'btn ghost sm',type:'button',onclick:async()=>{if(!confirm('Delete this score for good?'))return;must(await sb.from('game_scores').delete().eq('id',s.id));scores()}},'Delete'))))):el('p',{class:'empty'},'No scores yet'));
  }
  const reset=el('button',{class:'btn ghost sm',type:'button',onclick:async()=>{if(!confirm('Hide every score for this game? The leaderboard starts fresh.'))return;must(await sb.from('game_scores').update({hidden:true}).eq('game',pick.value));toast('Leaderboard reset.');scores()}},'Reset leaderboard');
  const refresh=el('button',{class:'btn ghost sm',type:'button',onclick:again},'Refresh');
  if(part==='scores'){view().replaceChildren(header('Leaderboards','Hide, delete or reset scores.',refresh),el('div',{class:'card'},el('div',{class:'row',style:'gap:10px;flex-wrap:wrap'},pick,reset),box));return scores()}
  /* library: totals, then one compact row per game, grouped as on /play, with its settings folded away */
  const total=g.data.filter(r=>r.enabled&&!r.coming_soon).length;
  const tile=(v,l)=>el('div',{class:'card gm-stat'},el('b',{},String(v)),el('span',{},l));
  const conf=(row,key,label,min,max,step,def)=>el('label',{},label,el('input',{type:'number',min,max,step,value:(row.config||{})[key]??def,onchange:(e)=>{const n=Number(e.target.value);if(e.target.value===''||n<min||n>max)return alert(label+' must be between '+min+' and '+max);row.config=Object.assign({},row.config,{[key]:n});set(row.slug,{config:row.config})}}));
  const THREE=['aikos-quest','dungeon-raider','survival-island','city-drive','arena-battle'];
  const flag=(row,key,label)=>el('label',{class:'gm-switch'},el('input',{type:'checkbox',checked:row[key],onchange:async(e)=>{await set(row.slug,{[key]:e.target.checked});row[key]=e.target.checked;paint()}}),el('span',{},label));
  const items=[],secs=[];
  const item=(row)=>{
    const state=el('span',{class:'gm-state'}),plays=el('div',{class:'gm-plays'},el('b',{},String(sum(row.slug,week))),el('span',{},'7 days'),el('b',{},String(sum(row.slug,since))),el('span',{},'30 days'));
    const drawer=el('div',{class:'gm-drawer',hidden:true},
      el('div',{class:'gm-group'},el('h4',{},'Listing'),el('label',{},'Category',el('select',{onchange:async(e)=>{await set(row.slug,{category:e.target.value});row.category=e.target.value;again()}},CATS.map(([v,l])=>el('option',{value:v,selected:row.category===v},l)))),num(row,'sort','Order',0,999,1)),
      el('div',{class:'gm-group'},el('h4',{},'Play'),num(row,'speed','Speed',0.5,2,0.1),num(row,'max_score','Max score',1,1000000,1)),
      THREE.includes(row.slug)?el('div',{class:'gm-group'},el('h4',{},'3D difficulty'),conf(row,'difficulty','Enemy strength',.5,3,.1,1),row.slug==='aikos-quest'?[conf(row,'quest_kills','Enemies in first quest',1,50,1,6),conf(row,'boss_hp','Boss health',.5,4,.1,1)]:null):null);
    const more=el('button',{class:'btn ghost sm',type:'button','aria-expanded':'false',onclick:()=>{drawer.hidden=!drawer.hidden;more.setAttribute('aria-expanded',String(!drawer.hidden));more.textContent=drawer.hidden?'Settings ▾':'Close ▴'}},'Settings ▾');
    const node=el('li',{class:'gm-item'},el('div',{class:'gm-line'},
      el('img',{class:'gm-thumb',src:'/images/games/'+row.slug+'.webp',alt:'',loading:'lazy'}),
      el('div',{class:'gm-name'},el('h3',{},row.title,state),el('p',{},row.tagline||'')),plays,
      el('div',{class:'gm-flags'},flag(row,'enabled','On site'),flag(row,'featured','Featured'),flag(row,'coming_soon','Coming soon')),more),drawer);
    items.push({row,node,state});return node;
  };
  const sections=CATS.map(([v,l])=>{const list=g.data.filter(r=>(r.category||'arcade')===v),sec=el('section',{class:'card gm-sec'},el('header',{},el('h2',{},l),el('span',{},list.length+(list.length===1?' game':' games'))),el('ul',{class:'gm-list'},list.map(item)));secs.push({v,sec,list});return sec});
  let pickCat='all';
  const search=el('input',{type:'search',placeholder:'Search games','aria-label':'Search games',oninput:()=>paint()});
  const chips=[['all','All']].concat(CATS,[['off','Not on site']]).map(([v,l])=>el('button',{class:'gm-chip',type:'button','data-v':v,onclick:()=>{pickCat=v;paint()}},l));
  const empty=el('p',{class:'empty',hidden:true},'No games match.');
  function paint(){
    const q=search.value.toLowerCase();let shown=0;
    chips.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.v===pickCat)));
    items.forEach(({row,node,state})=>{const off=!row.enabled||row.coming_soon,ok=(pickCat==='all'||(pickCat==='off'?off:(row.category||'arcade')===pickCat))&&row.title.toLowerCase().includes(q);node.hidden=!ok;if(ok)shown++;
      state.textContent=row.coming_soon?'Coming soon':!row.enabled?'Hidden':row.featured?'Featured':'Live';state.dataset.s=off?'off':row.featured?'star':'on'});
    secs.forEach(({sec})=>{sec.hidden=!sec.querySelector('li:not([hidden])')});empty.hidden=!!shown;
  }
  view().replaceChildren(header('Game library','Grouped the same way visitors see them on /play.',el('span',{class:'row',style:'gap:8px'},el('a',{class:'btn sm',href:'/play',target:'_blank',rel:'noopener'},'Open games page'),refresh)),
    el('div',{class:'gm-stats'},tile(total,'games live'),tile(g.data.length-total,'hidden or coming soon'),tile(sum(null,week),'plays in 7 days'),tile(sum(null,since),'plays in 30 days')),
    el('div',{class:'gm-toolbar'},el('div',{class:'gm-chips'},chips),search),...sections,empty);
  paint();
}};
})();
